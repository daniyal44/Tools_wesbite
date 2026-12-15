# Audit report

Performed before any change in this release. Every statement below was checked
against the repository itself; where a count is given it came from the source
files or the tool registry.

## 1. Architecture as found

- **Framework:** Next.js 16.3.8 (App Router), React 19.2.8, TypeScript strict.
- **Styling:** Tailwind CSS 4 via `@tailwindcss/postcss`, design tokens in
  `src/app/globals.css`.
- **Tools:** a module-level registry (`src/lib/tools/registry.ts`) populated by
  `import '@/tools'`, which imports one index per category. Each tool is a
  `*.definition.ts` (metadata) plus a component loaded lazily through
  `src/lib/tools/component-map.tsx`.
- **Routing:** `/tools/[category]/[slug]` renders a shared `ToolPage` shell and
  the tool component; `/tools/[category]` is the category hub.
- **SEO:** metadata in `src/lib/site.ts`, per-route `generateMetadata`,
  JSON-LD (`Organization`, `WebSite`, `WebApplication`, `BreadcrumbList`,
  `HowTo`, `FAQPage`), `sitemap.ts`, `robots.ts`, `feed.xml`, `llms.txt`.
- **Hosting:** Netlify with `@netlify/plugin-nextjs`.

## 2. Catalogue as found

- **213 registered tools** across **18 categories with tools**
  (image 38, developer 28, calculators 22, text 21, video 17, ai 16, converters
  12, seo 11, pdf 9, audio 8, productivity 7, generators 7, color 5, marketing 3,
  date-time 3, security 2, education 2, business 2).
- **63 category definitions** existed, of which **45 had no tools** (`website`,
  `seo_tools`, `translation`, `automation`, …). They were imported, listed and
  indexed anyway.
- **305 AI directory listings** in 23 categories (separate database, unchanged
  by this release).
- Every registered tool had a component map entry at the time of the audit
  except tools imported under `src/tools/image/*` whose components live under
  `src/tools/images/*`; those entries existed and were verified by the new
  catalogue check.

## 3. Defects found

### 3.1 Brand and domain

- **219 source files** contained the retired brand. About 200 were tool
  `seo.title` strings of the form `… | OldBrand`, patched at render time by
  `withBrand()` in `src/lib/site.ts`.
- The render-time patch did **not** cover every surface. Real, user-visible
  leaks found:
  - `src/tools/audio/text-to-speech.tsx` — sample sentence began
    "Welcome to <old brand>!".
  - `src/tools/generators/barcode-generator.tsx` — default barcode value.
  - `src/tools/images/image-combiner.tsx`, `image-to-pdf.tsx`,
    `pdf/pdf-merge-split.tsx` — downloaded filenames.
  - `src/tools/text/text-extractor.tsx` — sample social handle.
  - `public/__forms.html`, `public/blog/index.md` — titles.
  - `public/robots.txt` — at the time already on the new host.
- **Storage keys** (`oldbrand-theme`, `oldbrand_favorite_tools`, …) were
  brand-prefixed in six components plus the privacy policy.

### 3.2 Empty category pages

- `src/app/page.tsx`, `/categories`, `/sitemap` (HTML), `sitemap.ts` and the
  category route all iterated `categoryList` (63 entries) rather than the
  categories that contain tools. Consequences:
  - homepage rendered 45 cards reading "0 tools";
  - `/categories` listed them;
  - `sitemap.xml` advertised ~45 empty hub URLs;
  - `/tools/website` etc. returned 200 with an empty grid — thin pages that
    compete with real ones.
- The homepage claimed 18 categories in metadata but computed 63 in the body,
  so the visible count and the structured copy disagreed.

### 3.3 robots.txt conflict

- Both `public/robots.txt` and `src/app/robots.ts` existed. Next.js serves
  `public/` first, so the dynamic route was dead code and the two could drift.
  The static file's own comment warned about this.

### 3.4 Claims that were not supported

- Homepage section "Popular & Trending Utilities" and per-card badges
  ("Trending", "Popular", "New") were hand-written with no first-party usage
  data.
- `tool-interactive-bar.tsx` shared tools with the title
  "Free 100% Private Browser Tool" and described the embed widget as
  "100% in-browser with zero tracking". Neither is true for every tool, and the
  site itself documents hosting logs and advertising.
- `public/blog/index.md` claimed "Total tools: 313" while the AI database held
  305.

### 3.5 Stale generated content

- `public/blog/` contained **314 generated markdown stubs** for a retired
  `/blog` route, with the old brand and stale counts.
- `.github/workflows/blog-generation.yml` regenerated and committed them on
  **every push**.
- `next.config.ts` already retires `/blog` and `/articles` with redirects and
  route handlers, so the files were orphaned from navigation but still
  crawlable as `.md` URLs.

### 3.6 Automation

- `.github/workflows/automatic-updates.yml`:
  - used a non-existent action (`sty/cancel-in-progress@v4`);
  - ran audit steps that only printed text (`"SEO audit - verifying…"`);
  - wrote and pushed a log commit under the identity `Codebuff`;
  - had `TODO` placeholders in the competitor-research step.
- No workflow ran type checking, linting, tests or catalogue validation.
- There were **no unit tests** and no catalogue/integrity check.

### 3.7 Project hygiene

- Documentation was split between `docs/` (454 files including generated tool
  docs), several root-level reports (`ADSENSE-READINESS-REPORT.md`,
  `website-performance-summary.md`, `memory.md`, `rules.md`) and
  `reports/`. There was no organised documentation folder.
- `README.md` stated "No licence file is currently included"; the project is
  licensed Apache-2.0.
- `src/tools/index.ts` imported 45 empty category modules, which registered
  nothing but made the catalogue look larger than it was.

### 3.8 Internationalisation

- No locale routing, no dictionaries and no language selector. Several
  placeholder categories (`translation`, `aeo_tools`, `geo_tools`) suggested
  capabilities that did not exist.

## 4. Preserved deliberately

- All 213 working tools and their components.
- The AI directory database and its pages.
- The lazy `component-map` loading model (keeps tool code out of shared
  bundles).
- `src/lib/site.ts` as the single source of truth for the host.
- The existing JSON-LD strategy and `clampTitle`/`clampDescription` helpers.
- Deliberate retirement of `/blog` and `/articles` (thin generated content).

## 5. Risks and dependencies

| Risk | Mitigation in this release |
|---|---|
| Brand may conflict with an existing trademark (LEADTOOLS is an established imaging vendor) | Documented in DOMAIN_MIGRATION.md; a name/trademark review is required before a large paid launch. |
| Unauthenticated GitHub API rate limits for the activity graph | 1-hour cache, server-only optional `GITHUB_TOKEN`, explicit unavailable state. |
| Interface translations are chrome-only | Labelled in the selector and documented; no hreflang is emitted. |
| Large client-side tools on low-memory devices | Existing per-tool limits continue; documented in PERFORMANCE.md. |
| Netlify Free plan function limits for server-side features | No new server routes were added; activity page is cached. |

## 6. Improvements delivered

See [CHANGELOG.md](./CHANGELOG.md) and [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md)
for what was actually implemented and verified.
