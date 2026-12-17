import { defineConfig } from 'astro/config'
import tailwind from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'
import sanitize from 'rehype-sanitize'
import { unified } from '@astrojs/markdown-remark'

export default defineConfig({
  site: 'https://mohamadmehrani.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { processor: unified({ rehypePlugins: [sanitize] }), syntaxHighlight: false },
  integrations: [sitemap({ filter: (url) => !url.includes('/404/') })],
  vite: {
    plugins: [tailwind()],
    server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/.local/**', '**/private/**', '**/admin/**', '**/mohamad-mehrani-portrait.jpg'] } },
  },
})
