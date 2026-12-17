# v1.4.0 — local review, 2026-12-14

## Final local release check

Current scope: 22 public projects (16 concepts, six technical demos), one article, six unpublished source templates. One private project and its cover are excluded. Final review moved the draft-only cover back to private storage and removed Finder metadata copied into the build. The 44 reviewed localized project files matched the editorial archive.

Manager release checks passed: no type diagnostics, 70 HTML documents, 75 site and 14 manager test results passing. Checked 2,294 internal references, decoded 163 WebP outputs and exercised 50 bilingual page/width combinations in Chrome. The GitHub profile responded successfully. Four moderate transitive audit findings remain. The manual-only main-branch workflow publishes only `dist`. Hosted settings, runner execution and live deployment remain unverified. Earlier counts below are historical.

## Bilingual editorial review

At the start of this review, all 22 additional projects were already in public source. The 16 proposed designs and six in-development demonstrations retain their original classifications. Updated English and Persian case studies and descriptions, preserving identity, publication, media, ordering, categories and technology lists. Reviewed actual demo behavior separately from proposed outcomes. The earlier private-library counts below are historical.

The manager’s strict content validation passed. The production build produced 72 pages, the type check reported no diagnostics and 77 site tests passed. Chrome verified the localized text, metadata, language links and images on 44 detail pages, plus localized listings and combined search, with 240 page/width checks across 320, 390, 768, 1366 and 1920px. The local ledger and three Python utility tests passed. No deployment.

## Local publication workflow follow-up

Final regression: fixed a commented template example incorrectly keeping a shared cover public after removal of the last live use. All 14 manager test results passed, including denial of missing or mismatched approvals, rollback after a forced build failure, gallery/screenshots/poster decoding, shared-media archival and republication. Final diagnostics were clean, the production build generated 26 pages and all 31 site tests passed.

Reproduced the missing-public-image failure in a disposable checkout: saving only moved the content while its approved derivative remained in private storage. The manager now lists private attachments for explicit, revision-bound consent. Manual visibility remains available. An entry save validates the named media, moves approved bytes and rebuilds the bilingual preview within the recovery transaction. Removing the last public reference returns jointly promoted media to private storage; manual public assets remain under manual control.

In isolation, each of the 22 drafts passed individual authenticated saves, automatic builds, both localized detail routes and image decoding. Adding two fixtures yielded 25 unique projects across 12/12/1 pages per language and 83 passing site tests. A separate Chrome session checked the confirmation list, cancellation in both languages, approval and 20 listing/detail renders at 320–1920px. A local MP4 fixture exercised approval, archival, restoration and manual visibility. MP4 validation still rejects embedded URLs, including some encoder metadata. Owner content and media matched the pre-change copy. No actual publication or deployment.

## Pre-release library and security review

A clean copy of the 55 public candidates, without the manager or its data, passed offline `npm ci`, `npm run check`, `npm run build` (26 pages) and `npm test` (31 passed). Temporary builds and browser profiles were removed. A separate pre-change archive was extracted and verified against original hashes.

The owner-only library remains outside the public repository and build. The public source contains one published portfolio project and one article. Existing template Markdown is public scaffolding, not confidential content. No owner content was promoted by the audit. The optional `projectType` distinguishes proposed stacks, technical demonstrations, personal projects and verified work. Covers are local illustrations, formatted program output or demonstration screenshots; no external imagery was added.

- Two-pass checks: clean TypeScript diagnostics, static production build (26 HTML documents), 31 site tests and 13 local manager suite results passing. The isolated 25-project case produced 78 HTML documents and passed 83 tests. Tested editor lifecycle and auto-refresh, replacement, reference guards, featured placement, visibility, restore, auth/CSRF, unsafe input rejection and failed-build recovery.
- Browser review: 140 page/width checks across production and disposable builds, localized pagination (12/12/1), combined filters, history, counters, image loading, language links, menu focus and admin library at 320, 390, 768, 1024, 1366 and 1920px. Offline utilities tested separately. The original portrait, portfolio source and profile matched the pre-change backup.
- Improved media indexing, corrected the visibility guard for private-only references and narrowed Git source eligibility. Recursive output checks allow the empty resume placeholder. Compared 55 candidate files and 58 distribution files to private markers and media hashes. No matches or flagged credential patterns in that review. The reviewed Git list is not staged. No Git write, real remote operation, GitHub Actions execution or live deployment was tested. Audit still reports four moderate Astro/SVGO transitive issues; no high or critical results. Manual approval and review of the final diff remain required.

## Projects pagination review

The bilingual listing uses 12 published projects per static page. Page one retains its original URL; subsequent pages use `projects/page/N/` under each locale. Search and category filters combine across pages, reset to the first results page, and persist in links. The listing grid uses one column below 640px, two below 1024px and three above. Featured and related layouts remain independent.

Two passes: type check clean, production build 30 HTML pages, 35 site tests and 12 isolated admin tests passed. A separate 27-project build produced 12/12/3 cards in each language and passed 87 tests. Fixed stale page metadata when filtering from a numbered URL. Retested 48 fixture and 48 production browser cases across 320, 390, 768, 1024, 1366 and 1920px, including localized filtering and layout. Four existing moderate transitive audit findings. No push or deployment.

## Follow-up: local preview synchronization

The static preview served a build older than a public save. Rebuilding without cache removal restored both locale routes. The local manager now rebuilds public mutations in a temporary output directory, switches the preview after success and reports build failures separately from source saves. Refresh existing browser tabs after saving. Private-only saves do not publish content.

Two isolated API runs passed (11 tests, then 12 with HTTP preview and failed-build recovery). Both exercised project and article lifecycles, profile, contacts, social links, resume, skills, achievements, statistics, media and restoration. The second kept Astro preview running across changes. Owner workspace: type check clean, production build 28 HTML pages, 33 site tests passed. Browser checks covered home, listing, new detail and resume in both languages at five widths, including category/search behavior and image loads. Full release validation still requires missing Persian gallery metadata in owner content. No Git writes or deployment.

## Initial manager review

- Static Astro output; local bilingual manager and its illustrated operator guide excluded from Git and `dist`. The private installation needs a separate backup. No owner content was published. No commits, push, deployment, DNS changes or real remote synchronization.
- `npm ci`, `npm run check` (34 files, clean), `npm run build` (26 pages), `npm test` (31 passed), `npm run test:admin` (9 passed including parent suite). Temporary repository tests included private drafts, collisions, rollback, media references, PDF rejection and visibility, selective restore, generated config, static release and invalid Git origin. No live Git write tests. Audit: four moderate transitive findings via Astro/SVGO; no high or critical issues.
- Chrome: 26 manager sections × two languages × five widths (320, 390, 768, 1366, 1920), plus project editor; 26 static pages × five widths. Checked overflow, image decoding, locale destinations, mobile menu focus, project search/filter and absent PDF links. Saved a draft in an isolated browser fixture. PDF presence tested with a generated file. Homepages visually reviewed at desktop width. No real resume supplied, remote link ownership and deployment remain unverified.
- Handoff: manager `http://127.0.0.1:4322/`, static preview `http://127.0.0.1:4321/`. Rebuild for updated static preview. Use `npm run admin:pair` locally to unlock. The main branch has no commits; reconcile any remote history before the first release.

## Previous review — v1.1.0, 2026-12-14

No public deployment, push, DNS change or custom domain configuration. Local development URL at handoff: `http://localhost:4321/`. Use `npm run dev -- --port 4321` to restart.

## Engineering

- Empty starting tree, main, configured GitHub origin. Local Node 23.7.0, npm 10.9.2, Git 2.50.1. Use Node 24 LTS for CI.
- Same dependencies as v1.0 (`npm ci` verified then). `npm run check`: 24 files, no diagnostics. Static build: 26 HTML documents, 12 optimized images. `npm outdated` flags major versions outside the declared ranges for Node types and TypeScript.
- Portrait refinement: rebuilt from the 1980×3520 original (SHA-256 verified unchanged), with local background masking, modest overall sharpening and no facial regeneration. Responsive variants: 360/560/720/960/1120/1440px, 35–326 kB. Updated portfolio screenshot. Reviewed enlarged face edges and both homepages in Chromium at all five widths; full MacBook and chair arms visible. Type check, build and 30 tests passed again.
- `npm audit` still reports four moderate findings along the Astro → SVGO → css-select / css-what dependency chain, no high or critical findings. No forced downgrade. Use only trusted assets. npm lists the Sharp WASM fallback as extraneous even after clean install; image generation worked.

## Separate output review

- `npm test`: 30/30 passing. A duplicate content fixture in a disposable separate copy exercised 11 categories, related links, counters and translation fallback; 32/32 passed. A truncated PDF produced no download link. Fixtures excluded from the site.
- Chromium preview: screenshots, all 26 routes at 320/390/768/1366/1920 CSS pixels in frames. No horizontal overflow or portrait overlap with header, name or title. Images decoded, language links matched, only GitHub configured. Checked empty, combined and category searches in both languages.
- Local production Lighthouse, both homepages: 100 accessibility, 100 best practices, 100 SEO. Single local LCP observations: 204 ms EN / 180 ms FA with cache reuse. Not field data or a Lighthouse performance score. No live Pages, physical device, screen reader, full cross-browser, real PDF or external video playback tests.

## Owner review needed

Review the portrait, portfolio project (in development) and Python tutorial. Five project templates and one article template remain drafts. Add verified project links when public. Supply publishable PDFs, contact channels beyond GitHub, education, employment, certifications, achievements and confirmed statistics. Empty professional records are hidden on home. Verify the final content, recheck dependencies and rerun QA before authorizing deployment.
