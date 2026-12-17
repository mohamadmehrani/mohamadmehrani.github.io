import { pageSize, projectSlug } from './pagination'

type SearchEntry = { categories: string[]; text: string }
const normalize = (s: string) =>
  s.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s‌]+/g, ' ').trim()

// A filter change can move the visitor from a numbered static route back to
// the first page without navigation. Keep the head in sync with that route.
function restoreFirstPageHead() {
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')!
  const title = description.dataset.firstTitle
  if (!title || !description.dataset.first) return
  document.title = title
  description.content = description.dataset.first
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')!.content = title
  document.querySelector<HTMLMetaElement>('meta[property="og:description"]')!.content = description.content
  for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"], link[hreflang]'))
    link.href = link.href.replace(/\/page\/\d+\/$/, '/')
  document.querySelector<HTMLMetaElement>('meta[property="og:url"]')!.content =
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href
}

export function initProjects(filters: HTMLElement) {
  const search = filters.querySelector<HTMLInputElement>('#search')!
  const category = filters.querySelector<HTMLSelectElement>('#category')!
  const grid = document.querySelector<HTMLElement>('.project-list')!
  const empty = document.querySelector<HTMLElement>('#empty')!
  const noMatches = empty.textContent
  const pager = document.querySelector<HTMLElement>('.project-pages')
  const language = document.querySelector<HTMLAnchorElement>('a.language')!
  const fa = document.documentElement.lang === 'fa'
  const path = (n: number, persian = fa) => `${persian ? '/fa' : ''}/${projectSlug(n)}/`
  const index: SearchEntry[] = JSON.parse(filters.dataset.index!)
  for (const entry of index) entry.text = normalize(entry.text)
  const current = Number(filters.dataset.current)
  const cards = new Map<number, Element[]>([[current, Array.from(grid.children)]])
  const pending = new Map<number, Promise<void>>()
  let generation = 0

  // Reuse Astro's generated cards and responsive images instead of rendering a
  // second client-side template. Only load pages needed for these 12 results.
  function load(n: number) {
    if (!pending.has(n)) {
      const request = fetch(path(n))
        .then(async response => {
          if (!response.ok) throw Error('Missing project page')
          const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
          const list = doc.querySelectorAll('.project-list > .project')
          if (list.length !== Math.min(pageSize, index.length - (n - 1) * pageSize))
            throw Error('Project list changed')
          cards.set(n, Array.from(list))
        })
        .finally(() => pending.delete(n))
      pending.set(n, request)
    }
    return pending.get(n)!
  }

  async function render(requested: number) {
    const request = ++generation
    const term = normalize(search.value)
    const key = category.value
    const matches = index.flatMap((entry, i) =>
      (!key || entry.categories.includes(key)) && entry.text.includes(term) ? [i] : [],
    )
    const total = Math.ceil(matches.length / pageSize)
    const page = requested <= total ? requested : 1
    const result = matches.slice((page - 1) * pageSize, page * pageSize)
    const source = (i: number) => Math.floor(i / pageSize) + 1
    const missing = [...new Set(result.map(source))].filter(n => !cards.has(n))
    const params = new URLSearchParams()
    if (term) params.set('q', search.value)
    if (key) params.set('category', key)
    const query = params.size ? `?${params}` : ''
    if (missing.length) {
      grid.setAttribute('aria-busy', 'true')
      try {
        await Promise.all(missing.map(load))
      } catch {
        if (request !== generation) return
        grid.removeAttribute('aria-busy')
        grid.replaceChildren()
        if (pager) pager.hidden = true
        empty.hidden = false
        empty.textContent = fa ? 'نتایج بارگیری نشد. صفحه را تازه کنید.' : 'Could not load results. Reload the page.'
        return
      }
    }
    if (request !== generation) return
    grid.removeAttribute('aria-busy')
    grid.replaceChildren(...result.map(i => cards.get(source(i))![i % pageSize]))
    empty.textContent = noMatches
    empty.hidden = matches.length > 0
    if (pager) {
      pager.hidden = total <= 1
      for (const link of pager.querySelectorAll('a')) {
        const n = link.rel === 'prev' ? page - 1 : link.rel === 'next' ? page + 1 : Number(link.dataset.page)
        link.hidden = n < 1 || n > total
        if (!link.hidden) link.href = path(n) + query
        if (n === page) link.setAttribute('aria-current', 'page')
        else link.removeAttribute('aria-current')
      }
    }
    language.href = path(page, !fa) + query
    if (current !== 1 && page === 1) restoreFirstPageHead()
    const url = path(page) + query
    if (location.pathname + location.search !== url) history.replaceState(history.state, '', url)
  }

  const params = new URLSearchParams(location.search)
  search.value = params.get('q') || ''
  category.value = params.get('category') || ''
  if (!category.value) category.value = ''
  if (params.has('q') || params.has('category')) void render(current)
  search.addEventListener('input', () => render(1))
  category.addEventListener('change', () => render(1))
}
