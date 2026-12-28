# Changelog

## 2026-12-18 — per-page SEO / AEO / GEO enrichment for every tool and category

### Added

- `src/lib/seo/tool-keywords.ts` — builds natural, deduplicated keyword phrases per tool
  (name variants, online/free modifiers, guide/alternatives phrases, definition keywords,
  category terms) and a visible related-search term list.
- `src/lib/seo/category-seo.ts` — unique intro copy, keyword list and 2 FAQs for all 30 active
  categories.
- `scripts/audit-seo.mjs` + `npm run check:seo` — audits every definition for unique title/description,
  ≥3 keywords, ≥2 FAQs, ≥1 related tool, and category SEO copy coverage. Added to CI.
- Authored FAQ entries added to the 17 legacy definitions that previously relied only on generated
  fallback FAQs (base64, hash-generator, json-formatter, jwt-decoder, regex-tester,
  password-generator, qr-code-generator, utm-builder, uuid-generator, password-strength,
  meta-tag-generator, og-generator, robots-txt-generator, serp-preview, case-converter,
  text-diff, word-counter).

### Changed

- Tool metadata now emits a richer keyword set plus explicit robots directives.
- Tool JSON-LD `WebApplication` now includes `keywords`, `alternateName`, `applicationSubCategory`,
  `about` entities, `audience`, `isPartOf`, `mainEntityOfPage` and `speakable` (Quick Answer section
  has class `quick-answer`).
- Tool pages render a visible "Key Terms & Related Searches" section built from the tool's own
  keywords (no hidden text or stuffing).
- Category hubs render unique intro copy, keyword chips and FAQ sections with `FAQPage` JSON-LD.

## 2026-12-18 — expansion wave 1 + real icon pipeline

### Added

- 28 new browser-side tools across 7 new categories:
  - **physics**: kinetic-energy-calculator, force-calculator, density-calculator, wavelength-frequency-calculator
  - **chemical**: molarity-calculator, dilution-calculator, ideal-gas-law-calculator, ph-calculator
  - **electrical_engineer**: ohms-law-calculator, voltage-divider-calculator, resistor-color-code-calculator, led-resistor-calculator
  - **civil_engineer**: concrete-volume-calculator, brick-calculator, slope-calculator, rebar-weight-calculator
  - **real_estate**: rental-yield-calculator, cap-rate-calculator, rent-to-income-ratio-calculator, property-appreciation-calculator
  - **mathematics**: quadratic-equation-solver, gcd-lcm-calculator, prime-factorization-calculator, standard-deviation-calculator
  - **physical_fitness**: one-rep-max-calculator, heart-rate-zones-calculator, running-pace-calculator, body-fat-navy-calculator
- `scripts/generate-real-icons.mjs`: generates unique per-tool SVGs from Lucide icons into
  `public/icons/<category>/<slug>.svg`, writes category icons, and rewrites definition `icon` paths to `/icons/...`.
- `scripts/validate-icons.mjs` + `npm run check:icons`: fails on missing/duplicate/placeholder icons or legacy `@/icons` paths.
- Shared tool UI helper `src/components/tools/mini-tool-ui.tsx`.

### Changed

- `src/components/tools/tool-icon.tsx` now resolves `/icons/...` public SVGs (and legacy `@/icons/...` defensively) with
  a plain lazy `<img>`; category fallback uses `/icons/<category>/<category>.svg`.
- Registry expanded: `ToolCategory` union and `categories.ts` gained physics, chemical, electrical_engineer,
  civil_engineer, real_estate, mathematics, physical_fitness; `src/tools/index.ts` and `component-map.tsx` updated.
- Counts synced to 273 tools / 30 categories in README, docs, llms.txt.

## 2026-12-18 — expansion plan, audit and documentation sync

### Added

- `MASTER_PROMPT_EXPANSION.md`: copy-paste master prompt for any coding agent covering
  - canonical mapping of all requested categories (coding, business, SEO/AEO/GEO, science,
    engineering, home, legal, safety, data, etc.);
  - duplicate-prevention and alias rules, tool implementation contract (6 touchpoints),
    real per-tool icon contract, SEO/AEO/GEO playbook;
  - blog → sub-blog → article → sub-article architecture (authored only, no thin stubs);
  - phased execution waves, quality gates, required documentation updates and an honest
    0–10 scoring rubric.
- `EXPANSION_AUDIT.md`: read-only audit snapshot (245 definitions, 23 active categories,
  105 icon folders / 798 SVGs, icon path defect, folder-vs-category mismatches, duplicate
  intents, stale counts).
- `scripts/audit-icons.mjs`: read-only icon reference audit (counts `@/icons` paths, missing
  files, and duplicate icon content hashes).

### Changed

- Counts synchronised with the registry (245 tools / 23 active categories) in:
  root `README.md`, root `.md files/README.md`, `.md files/TOOLS_CATALOG.md`,
  root `.md files/PROJECT_STRUCTURE.md` (status note added), `Leadtools/README.md`,
  `TOOL_REGISTRY.md`, `public/llms.txt`, `public/llms-full.txt`.
- `ROADMAP.md`: added authored blog hierarchy, icon pipeline migration and category expansion
  waves; removed the blanket "generated blog articles not planned" line in favour of
  "authored, reviewed blog content is allowed; thin generated stubs stay retired".
- `scripts/generate-icons.py`: docstring now states it is a placeholder category-shape
  generator and describes the intended real icon pipeline.

### Not changed in this pass

- No tools, components, definitions or icons were deleted or refactored.
- The icon path migration (`@/icons/...` → `/icons/...` under `public/icons/`) and real icon
  generation are specified in `MASTER_PROMPT_EXPANSION.md` §7 and remain to be implemented.
- Unit tests, typecheck, lint and production build were not all re-run in this documentation
  pass; see `EXPANSION_AUDIT.md` for the verification commands.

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
