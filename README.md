# Mohamad Mehrani — portfolio 1.4.0

The owner's local installation also supports `npm run admin` and, in a separate terminal, `npm run admin:pair`. The private manager, its Persian operator guide and recovery store are intentionally absent from public clones. Public builds require none of them. Keep a separate private copy before moving machines or replacing `.git`. Do not serve the repository root. Preview only `dist/` with `npm run preview -- --host 127.0.0.1 --port 4321`. Public manager saves rebuild this output automatically. Reload open tabs after confirmation. For changes made outside the manager, rebuild manually. Local preview does not require a release.

Static Astro 7 portfolio, English at `/`, Persian at `/fa/`. Use Node 24 LTS and npm. No credentials, server database, GitHub API, or external fonts are needed.

```sh
npm ci
npm run dev -- --port 4321
```

Open the URL printed by Astro. To validate a change:

```sh
npm run check
npm run build
npm test
npm run preview
```

Tests read **freshly built** `dist/`. They inspect static routes, local links, image candidates, draft exclusion, headings, locale metadata, sitemap and missing resume behavior. Browser checks are separate.

## Map

- `src/pages/[...route].astro` generates localized routes. `404.astro` writes the root GitHub Pages error document. `robots.txt.ts` uses `site` in `astro.config.mjs`.
- `src/content.config.ts` validates Markdown; `src/lib/content.ts` filters, sorts and resolves optional media. `src/data` stores structured personal content; `src/i18n.ts` maps routes and labels.
- `src/layouts/Site.astro` provides metadata and navigation. `src/components` renders pages. Small browser scripts handle navigation and search. `src/styles/site.css` uses Tailwind and CSS.
- `src/media` is processed by Astro; `public` is copied verbatim. Never put confidential material in either location.

Read [راهنمای محتوا](CONTENT_GUIDE.md), [design notes](DESIGN_SYSTEM.md) and [status](PROJECT_STATUS.md) before editing.

## Project evidence and media

An item's publication, development status and project type are independent. `projectType` is optional; existing entries do not need migration. Use `concept` for proposed work, `demo` for a tested technical sample, `personal` for owner-authored work and `verified` only after reviewing evidence. A local example is not a hosted service or proof of client work. Mark planned technologies as proposed in both languages. Leave unsupported outcomes and unavailable links empty.

Only published Markdown feeds the static routes, 12-item pagination, search, categories and counters. Do not copy private records or demo programs into `src` or `public`. Owner-reviewed covers should be local, preferably 1200×800 WebP, with bilingual alt and captions distinguishing real screenshots from illustrations. Keep a private record of origin and reuse permission for each asset. GitHub Pages serves files only; it cannot run Python or model inference.

For a pre-release check, inspect `git ls-files --cached --others --exclude-standard` and the actual staged diff separately. Build from the reviewed public file set in a clean folder. Verify `dist/` recursively, compare both languages and check the manual-only Pages workflow. Before substantial changes, store an offline archive outside the checkout and verify extraction and hashes. Exclude live session material, rebuildable caches and installed dependencies.

## Maintenance and recovery

- Replace the transparent `src/media/portrait.webp` only with owner approval. Keep originals private. Files under `src/content` are public even with `published: false`. Select keys from `src/data/categories.ts`, add a body under `src/content/fa/projects`, review media rights and set `published: true`. Counts, filters, related projects and routes derive from published entries.
- Use SemVer: PATCH for fixes, MINOR for compatible features, MAJOR for breaking routes or content contracts. Run `npm version <patch|minor|major> --no-git-tag-version`, update the status report and tag approved releases `vX.Y.Z` only with authorization.
- Monthly and before releases run `npm outdated`, `npm audit`, `npm ls --depth=0`. Review advisories and Node/Astro/Vite compatibility. Update one related group on an isolated branch, inspect the lockfile, run `npm ci` and repeat validation. Avoid forced downgrades.
- Back up the uncommitted workspace privately now. Later keep approved tagged sources, assets, configuration and lockfile in Git plus a separate backup. Keep raw photos and private documents outside Git. Restore a known-good release or private backup into a clean directory, use its lockfile, rebuild, test both locales, then request approval before redeploying. Never reset unrelated work.
- Migration: serve `dist/` at a static origin root supporting directory indexes and `404.html`. Set `site` to the verified origin, rebuild, recheck links, canonicals, robots and sitemap. Subpath hosting requires separate base-path review.

## Deployment after explicit approval

Repository: `mohamadmehrani/mohamadmehrani.github.io`. Root deployment, trailing slashes, no custom domain. After owner approval and review, publish the reviewed commit to main, set Pages source to GitHub Actions and manually dispatch **Publish reviewed portfolio**. Build has read-only repository access; only deployment has Pages and OIDC write permissions. Push alone does not deploy. Recheck live URLs after deployment. Change `site` only after verifying a future domain and DNS.
