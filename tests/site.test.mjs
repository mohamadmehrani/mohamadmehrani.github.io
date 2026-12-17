import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import config from '../astro.config.mjs'
const read = (file) => readFileSync(file, 'utf8')
const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))
const index = (path) => 'dist' + path + (path.endsWith('/') ? 'index.html' : '')
const sitemap = read('dist/sitemap-0.xml')
test('Static output excludes manager, vault and private workspace', () => {
  for(const path of readdirSync('dist',{recursive:true})){
    assert.doesNotMatch(path,/(^|\/)(?:\.git|\.local|private|mehrani-manager|admin|snapshots|backups?|originals|\.env[^/]*)(\/|$)|\.(?:log|py|pem|key|tmp|bak|sqlite|zip|tar|gz)$|mohamad-mehrani-portrait\.jpg$/i)
    if(/\.(html|js|css|xml|txt)$/.test(path))
      assert.doesNotMatch(read('dist/'+path),/\.git\/mehrani-manager|admin:pair|X-Mehrani|127\.0\.0\.1:4322/)
  }
})
for (const prefix of ['/', '/fa/']) {
  test(`Published categories, counters and relations: ${prefix}`, () => {
    const routes = files.filter(file => file.startsWith(prefix.slice(1) + 'projects/') &&
      /projects\/[^/]+\/index\.html$/.test(file))
    const base = prefix + 'projects/'
    const pageURL = n => n === 1 ? base : `${base}page/${n}/`
    const countPages = Math.max(1, Math.ceil(routes.length / 12))
    const listings = Array.from({length:countPages}, (_,i) => read(index(pageURL(i+1))))
    assert.equal(new Set(listings.map(html => html.match(/<title>([^<]+)<\/title>/)?.[1])).size, countPages)
    assert.equal(existsSync(index(base + 'page/1/')), false)
    assert.equal(existsSync(index(pageURL(countPages+1))), false)
    const projects = listings.flatMap((listing,i) => {
      const cards = [...listing.matchAll(/data-cats="([^"]+)" href="([^"]+)"/g)].map(([, cats, url]) => ({
        cats: cats.split('|'), url,
      }))
      assert.equal(cards.length, Math.min(12, routes.length - i*12))
      assert.ok(sitemap.includes(config.site + pageURL(i+1) + '<'))
      if (i) assert.ok(listing.includes(`rel="prev" href="${pageURL(i)}"`))
      if (i+1 < countPages) assert.ok(listing.includes(`rel="next" href="${pageURL(i+2)}"`))
      return cards
    })
    assert.deepEqual(projects.map(p => index(p.url)).sort(), routes.map(f => 'dist/' + f).sort())
    for (const listing of listings) {
      const options = [...listing.matchAll(/<option value="([^"]+)"/g)].map(m => m[1])
      assert.deepEqual(new Set(options), new Set(projects.flatMap(p => p.cats)))
    }
    for (const project of projects) {
      const html = read(index(project.url))
      const related = projects.filter(p => p !== project && p.cats.some(c => project.cats.includes(c)))
      const cards = [...html.matchAll(/data-cats="[^"]+" href="([^"]+)"/g)].map(m => m[1])
      assert.deepEqual(cards, related.slice(0, 3).map(p => p.url))
    }
    const home = read(index(prefix))
    const count = projects.length.toLocaleString(prefix === '/' ? 'en' : 'fa')
    const stats = home.split('class="wrap stats">')[1].split('</section>')[0]
    const projectStats = stats.split(`href="${prefix}projects/"`).at(-1).split('</a>')[0]
    assert.ok(projectStats.includes(`<strong>${count}</strong>`))
    const cv = read(index(prefix + 'resume/'))
    const download = html => html.match(/href="(\/resume\/[^"]+\.pdf)" download/)?.[1]
    assert.equal(download(home), download(cv))
    if (download(cv)) assert.ok(existsSync(index(download(cv))))
    const hero = home.match(/<img [^>]*class="portrait"[^>]*>/)?.[0]
    if (hero) {
      assert.match(hero, /alt="[^"]+"/)
      assert.match(hero, /fetchpriority="high"/)
      assert.match(hero, /srcset="/)
      assert.doesNotMatch(home, /\/knot\.webp/)
    }
  })
}
test('Pages output and robots', () => {
  assert.ok(files.includes('404.html'))
  assert.ok(read('dist/robots.txt').includes(config.site + '/sitemap-index.xml'))
  for (const page of [
    '',
    'projects/',
    'about/',
    'services/',
    'experience/',
    'blog/',
    'resume/',
    'contact/',
    'skills/',
    'achievements/',
  ]) {
    for (const prefix of ['/', '/fa/']) assert.ok(existsSync(index(prefix + page)), prefix + page)
  }
})
test('Published and draft entries, including translations', () => {
  for (const type of ['projects', 'blog']) {
    for (const file of readdirSync('src/content/' + type).filter((f) => f.endsWith('.md'))) {
      const content = read(`src/content/${type}/${file}`).split('---')[1]
      const published = /^published:\s*true\s*$/m.test(content)
      for (const prefix of ['/', '/fa/']) {
        const url = prefix + type + '/' + file.slice(0, -3) + '/'
        assert.equal(existsSync(index(url)), published, url)
        assert.equal(sitemap.includes(config.site + url + '<'), published, url)
      }
    }
  }
})
for (const file of files)
  test(file, () => {
    const html = read('dist/' + file)
    const fa = file.startsWith('fa/')
    assert.match(html, fa ? /<html lang="fa" dir="rtl"/ : /<html lang="en" dir="ltr"/)
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.match(html, /<title>[^<]+<\/title>/)
    assert.match(html, /<meta name="description" content="[^"]+"/)
    if (!file.includes('404')) {
      const path = '/' + file.replace(/index\.html$/, '')
      assert.ok(html.includes(`rel="canonical" href="${config.site}${path}"`))
      const other = fa ? path.slice(3) : '/fa' + path
      assert.ok(html.includes(`hreflang="${fa ? 'en' : 'fa'}" href="${config.site}${other}"`))
      assert.ok(existsSync(index(other)))
    }
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      assert.match(url, /^(https:\/\/|mailto:|\/(?!\/)|#)/)
      if (url.startsWith('/')) assert.ok(existsSync(index(url.split(/[?#]/)[0])), url)
    }
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, /\balt="/)
    const og = html.match(/property="og:image" content="([^"]+)"/)
    assert.ok(og && existsSync(index(new URL(og[1]).pathname)))
    for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of set.split(',')) {
        const url = candidate.trim().split(/\s+/)[0]
        assert.ok(existsSync(index(url)), url)
      }
    }
    assert.doesNotMatch(
      html,
      /template-(computer-vision|data-science|backend|automation|ecommerce|article)/,
    )
    if (!existsSync('public/resume/Mohamad-Mehrani-CV.pdf') && !fa)
      assert.doesNotMatch(html, /Download Resume/)
  })
