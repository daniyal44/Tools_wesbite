# Changelog

## 2026-12-15 — rebrand, catalogue integrity, language tools, quality gates

### Brand and domain

- Rewrote the retired brand at source in all tool definitions and components
  (`scripts/rebrand-leadtools.mjs`); render-time normalisation is now only a
  safety net.
- Replaced legacy storage keys with `leadtools*` keys plus a one-time migration
  (`src/lib/storage.ts`), so favourites, recents, theme and saved AI tools
  survive the rename.
- Removed the static `public/robots.txt` that shadowed `src/app/robots.ts`.
- Removed 314 stale generated markdown stubs under `public/blog/` and the
  workflow that re-committed them on every push.
- Updated the privacy policy's storage-key list and the Netlify form
  declaration title.

### Catalogue and navigation

- Added `getActiveCategories()`; home, `/categories`, the HTML sitemap, the XML
  sitemap and category routes now only expose categories that contain tools.
- Empty reserved categories now return 404 and are excluded from the sitemap.
- Category counts in metadata and visible copy are computed from the registry.
- Home: removed unsupported "Trending/Popular/New" badges; renamed the section
  to "Featured Tools".
- Removed "100% private" and "zero tracking" claims from share and embed copy.

### New tools (11)

- Language: language detector, RTL text formatter, Unicode text inspector,
  Arabic & Urdu diacritics remover.
- SEO: heading structure analyzer, canonical & meta-tag checker, llms.txt
  generator.
- Developer: `.gitignore` generator, HTTP header analyzer, user-agent parser.
- Text: remove line breaks.

### Internationalisation

- Added `LocaleProvider`, a typed dictionary and a header language selector for
  10 languages, including RTL layout for Urdu and Arabic.
- Documented that tool pages remain English and that no hreflang is emitted.

### Repository activity

- Added `/activity`, a contribution graph built from the real GitHub commits
  API (cached one hour, optional server-only `GITHUB_TOKEN`, explicit
  unavailable state). Clearly labelled as repository activity, not traffic.

### Quality and automation

- Added `scripts/validate-catalog.mjs` (registry/component integrity) and
  `npm run check:catalog`.
- Added `scripts/check-banned-strings.mjs` and `npm run check:banned-strings`.
- Added `scripts/validate-sitemap.mjs` and `npm run verify:sitemap`.
- Added unit tests for the language/Unicode modules (`npm test`).
- Added `.github/workflows/ci.yml` (typecheck, lint, catalogue, brand, tests,
  build, sitemap).
- Replaced the fake "automatic update engine" workflow with real weekly checks.
- Added `npm run check` and `npm run typecheck`.

### Documentation

- Created `.md files/` with the PRD, architecture, SEO/AEO/GEO, international
  SEO, multilingual guide, performance, security, privacy, testing, deployment,
  migration record, competitor research, roadmap and QA report.
- Added `LICENSE` (Apache-2.0) and set `license` in `package.json`.

### Fixes

- Removed retired-brand sample text, barcode defaults and download filenames.
- Fixed the text-extractor sample social handle.
- Renamed the duplicate-line sentinel to a neutral value.
