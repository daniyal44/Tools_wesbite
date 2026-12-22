# LEADTOOLS

**One place. Every useful tool.**

[![Live site](https://img.shields.io/badge/live-leadtools.netlify.app-blue?style=flat-square)](https://leadtools.netlify.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.8-black?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square)](./LICENSE)

LEADTOOLS is a free collection of browser-based utilities plus a directory of AI
products. Most tools process their input inside the browser tab — no upload
queue, no account, no subscription. Every tool page states where its input
actually goes.

- **Production:** <https://leadtools.netlify.app>
- **Repository:** <https://github.com/daniyal44/Tools_wesbite>
- **Owner:** Muhammad Daniyal ([@daniyal44](https://github.com/daniyal44))
- **Contact:** m.daniyalkhan490@gmail.com
- **Documentation:** [`.md files/`](./.md%20files/README.md)

## What is in the repository

| Area | Count | Notes |
|---|---|---|
| Interactive tools | 353 | Each has a working interface; verified by `npm run check:catalog` |
| Categories with tools | 100 | Empty reserved categories are not public |
| AI directory listings | 305 | Descriptions, pricing model, limitations, vendor link |
| AI directory categories | 23 | |
| Interface languages | 10 | Header/footer chrome, with RTL for Urdu and Arabic |

Counts come from the registry and the AI database, and the catalogue check fails
if a tool has no component.

## Pages and features

| Route | What it shows |
|---|---|
| `/` | Home page with featured tools, categories and the AI directory entry |
| `/tools` | All tools, with search and filters |
| `/tools/<category>` | Tools in one category |
| `/tools/<category>/<slug>` | A single tool, its instructions, limits and FAQs |
| `/categories` | All categories that contain tools |
| `/ai-tools` | AI product directory with search and filters |
| `/ai-tools/categories` | All AI categories |
| `/ai-tools/<category>` | AI products in one category |
| `/ai-tools/tool/<slug>` | AI product profile |
| `/activity` | Repository commit activity from the GitHub commits API |
| `/resources`, `/badges` | Guides and embeddable badges |
| `/search` | Site search |
| `/sitemap` | HTML sitemap |
| `/about`, `/contact`, `/privacy`, `/terms` | Static pages; contact uses Netlify Forms |
| `/sitemap.xml`, `/robots.txt` | Generated SEO endpoints |
| `/feed.xml`, `/rss` | RSS feed |
| `/manifest.webmanifest` | PWA manifest (from `src/app/manifest.ts`) |
| `/llms.txt`, `/llms-full.txt` | Machine-readable site summaries for AI readers |
| `/ads.txt`, `/api/health`, `/api/tools` | Ads file, health check and tools JSON |

Other features:

- **Favorites and recents.** Starred tools and recently opened tools are stored
  in `localStorage`, with a one-time migration from the old storage keys.
- **Dark and light theme.**
- **Interface language selector** for 10 languages, with right-to-left layout
  for Urdu and Arabic. It translates site chrome only, not tool interfaces.
- **Legacy URL handling.** Retired `/articles`, `/blog` and
  `/ai-tools/article` URLs redirect to live pages (`next.config.ts` plus route
  handlers).
- **Advertising.** Google AdSense is installed; no ad units are shown while the
  publisher account is under review.

`.md files/CHANGELOG.md` has the full list of recent changes, and
`.md files/FINAL_QA_REPORT.md` records what was verified.

The expansion plan for adding new tools, real per-tool icons, blog/sub-blog/article/sub-article
content, and SEO/AEO/GEO work is documented in
[`Leadtools/.md files/MASTER_PROMPT_EXPANSION.md`](./Leadtools/.md%20files/MASTER_PROMPT_EXPANSION.md).
It includes the audited current state, icon-wiring fixes, duplicate policy, phased waves, and an
honest scoring rubric.

## Recent release (2026-12-15)

- **Rebrand completed at source.** The retired brand and host are gone from
  shipped files; a CI check enforces it.
- **No empty category pages.** Category hubs, navigation and the sitemap only
  include categories that contain tools; other reserved slots return 404.
- **Eleven new working tools**, including a language detector, RTL formatter,
  Unicode inspector, Arabic/Urdu diacritics remover, heading and canonical
  checkers, an llms.txt generator, `.gitignore` and header analyzers, a
  user-agent parser and a line-break remover.
- **Interface language selector** for 10 languages with right-to-left support.
- **Real repository activity** at `/activity`, built from the GitHub commits API
  and clearly labelled as commit activity, not traffic.
- **Quality gates**: type check, lint, catalogue validation, banned-string
  scan, unit tests, production build and sitemap validation in CI.

## Live codebase graph

The graph below is generated from the tool definitions in `Leadtools/src/tools` and updates automatically on every push.

<!-- BEGIN_DYNAMIC_CODEBASE_GRAPH -->
```mermaid
%% Dynamic Codebase Graph — Generated on 2026-12-22 (273 tools across 30 categories)
flowchart TB
    subgraph ClientLayer["Client-Side Browser Execution (Zero-Upload Privacy Sandbox)"]
        UserBrowser["🌐 User Web Browser"]
    end

    subgraph AppRouter["Next.js 16 App Router (Leadtools/src/app)"]
        Landing["/ — Main Catalog & Hub"]
        CategoryPage["/[category] — Category Portals"]
        ToolDynamicRoute["/tool/[slug] — Universal Dynamic Tool Engine"]
        AIPage["/ai-tools — AI Frontier Directory (A-to-Z)"]
    end

    subgraph CoreComponents["Core UI & Layout Architecture (Leadtools/src/components)"]
        Header["Header & Theme Provider"]
        SearchFilter["Global Live Search & Filter Bar"]
        CategoryGrid["Categorized Tool Grid & Badges"]
        ToolWrapper["Tool Playground Shell (Fullscreen, Reset, Export)"]
    end

    subgraph ToolRegistry["Tool Registry & Dynamic Loader (Leadtools/src/lib/tools)"]
        ComponentMap["component-map.tsx (Lazy Dynamic Imports)"]
        DefinitionRegistry["*.definition.ts (Metadata, SEO, FAQ, Inputs)"]
    end

    subgraph ToolCategories["Active Tool Suites (273 In-Browser Tools)"]
        CAT_Image["🖼️ Image Suite (39 tools)"]
        CAT_Dev["💻 Developer Suite (30 tools)"]
        CAT_Calc["🧮 Calculator Suite (22 tools)"]
        CAT_Text["📝 Text & Markdown Suite (22 tools)"]
        CAT_Video["🎥 Video & GIF Suite (17 tools)"]
        CAT_AI["🤖 AI Utility Suite (17 tools)"]
        CAT_Convert["🔄 Converters Suite (11 tools)"]
        CAT_SEO["📈 SEO & Web Suite (14 tools)"]
        CAT_PDF["📄 PDF Document Suite (11 tools)"]
        CAT_Audio["🎵 Audio Suite (8 tools)"]
        CAT_Prod["⚡ Productivity Suite (8 tools)"]
        CAT_Gen["🎲 Generators Suite (7 tools)"]
        CAT_Color["🎨 Color Suite (5 tools)"]
        CAT_Other["🛠️ Date, Math, Security, Marketing (23 tools)"]
    end

    subgraph ProcessingEngines["Browser Processing Engines (No Cloud Server Needed)"]
        WASM["⚙️ FFmpeg WebAssembly (Video/Audio Decoding/Encoding)"]
        CanvasAPI["🎨 HTML5 Canvas 2D Engine (Image Resizing, Filters, Icons)"]
        PDFLib["📑 PDF-Lib / PDFJS (Client-side Merging, Splitting, Watermarking)"]
        WebCrypto["🔐 Web Crypto API (Hashes, HMAC, Password Generator)"]
        ClientStorage["💾 IndexedDB / LocalStorage (Offline State & Favorites)"]
    end

    UserBrowser --> AppRouter
    AppRouter --> CoreComponents
    CoreComponents --> ToolWrapper
    ToolWrapper --> ToolRegistry
    ToolRegistry --> ToolCategories
    ToolCategories --> ProcessingEngines

    classDef modern fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#f8fafc;
    classDef engine fill:#0f172a,stroke:#10b981,stroke-width:2px,color:#f8fafc;
    classDef client fill:#0369a1,stroke:#38bdf8,stroke-width:2px,color:#ffffff;
    class UserBrowser client;
    class WASM,CanvasAPI,PDFLib,WebCrypto,ClientStorage engine;
    class Landing,CategoryPage,ToolDynamicRoute,AIPage,ComponentMap,DefinitionRegistry modern;
```
<!-- END_DYNAMIC_CODEBASE_GRAPH -->

## Real-time commit activity

Built from the real git history of this repository. The graph is redrawn on every push.

<!-- BEGIN_COMMIT_ACTIVITY_GRAPH -->
![Real-time commit activity](docs/commit-activity-graph.svg)

169 commits in the last 30 days. The chart is redrawn from the repository git history on every push.
<!-- END_COMMIT_ACTIVITY_GRAPH -->

## Tool categories

<!-- BEGIN_CATEGORY_TABLE -->
| Category | Tool Count | Sample Tools | Directory |
|:---|:---:|:---|:---|
| **IMAGE** | 39 | `ascii-art-generator`, `aspect-ratio-calculator`, `avif-to-jpg`... | [`Leadtools/src/tools/image`](Leadtools/src/tools/image) |
| **DEVELOPER** | 30 | `base64`, `chmod-calculator`, `code-minifier`... | [`Leadtools/src/tools/developer`](Leadtools/src/tools/developer) |
| **CALCULATORS** | 22 | `age-calculator`, `average-calculator`, `bmi-calculator`... | [`Leadtools/src/tools/calculators`](Leadtools/src/tools/calculators) |
| **TEXT** | 22 | `bionic-reading-converter`, `bulk-find-replace`, `bulk-text-case-converter`... | [`Leadtools/src/tools/text`](Leadtools/src/tools/text) |
| **AI** | 17 | `ai-article-writer`, `ai-bio-generator`, `ai-business-name-generator`... | [`Leadtools/src/tools/ai`](Leadtools/src/tools/ai) |
| **VIDEO** | 17 | `crop-video`, `cut-video`, `gif-to-mp4`... | [`Leadtools/src/tools/video`](Leadtools/src/tools/video) |
| **SEO** | 14 | `canonical-tag-checker`, `hashtag-generator`, `heading-structure-analyzer`... | [`Leadtools/src/tools/seo`](Leadtools/src/tools/seo) |
| **CONVERTERS** | 11 | `binary-text-converter`, `braille-translator`, `currency-converter`... | [`Leadtools/src/tools/converters`](Leadtools/src/tools/converters) |
| **PDF** | 11 | `compress-pdf`, `crop-pdf`, `pdf-merge-split`... | [`Leadtools/src/tools/pdf`](Leadtools/src/tools/pdf) |
| **AUDIO** | 8 | `audio-speed-changer`, `audio-trimmer`, `metronome`... | [`Leadtools/src/tools/audio`](Leadtools/src/tools/audio) |
| **PRODUCTIVITY** | 8 | `bulk-rename`, `coin-flip`, `online-stopwatch`... | [`Leadtools/src/tools/productivity`](Leadtools/src/tools/productivity) |
| **GENERATORS** | 7 | `barcode-generator`, `bulk-qr-generator`, `password-generator`... | [`Leadtools/src/tools/generators`](Leadtools/src/tools/generators) |
| **DATE-TIME** | 6 | `date-difference-calculator`, `timestamp-converter`, `timezone-converter`... | [`Leadtools/src/tools/date-time`](Leadtools/src/tools/date-time) |
| **COLOR** | 5 | `color-contrast-checker`, `color-converter`, `color-generator`... | [`Leadtools/src/tools/color`](Leadtools/src/tools/color) |
| **BUSINESS** | 4 | `price-estimator`, `resume-cv-builder`, `profit-loss-calculator`... | [`Leadtools/src/tools/business`](Leadtools/src/tools/business) |
| **CHEMICAL** | 4 | `dilution-calculator`, `ideal-gas-law-calculator`, `molarity-calculator`... | [`Leadtools/src/tools/chemical`](Leadtools/src/tools/chemical) |
| **CIVIL_ENGINEER** | 4 | `brick-calculator`, `concrete-volume-calculator`, `rebar-weight-calculator`... | [`Leadtools/src/tools/civil_engineer`](Leadtools/src/tools/civil_engineer) |
| **ELECTRICAL_ENGINEER** | 4 | `led-resistor-calculator`, `ohms-law-calculator`, `resistor-color-code-calculator`... | [`Leadtools/src/tools/electrical_engineer`](Leadtools/src/tools/electrical_engineer) |
| **MARKETING** | 4 | `utm-builder`, `bulk-email-generator`, `social-video-downloader-helper`... | [`Leadtools/src/tools/marketing`](Leadtools/src/tools/marketing) |
| **MATHEMATICS** | 4 | `gcd-lcm-calculator`, `prime-factorization-calculator`, `quadratic-equation-solver`... | [`Leadtools/src/tools/mathematics`](Leadtools/src/tools/mathematics) |
| **PHYSICAL_FITNESS** | 4 | `body-fat-navy-calculator`, `heart-rate-zones-calculator`, `one-rep-max-calculator`... | [`Leadtools/src/tools/physical_fitness`](Leadtools/src/tools/physical_fitness) |
| **PHYSICS** | 4 | `density-calculator`, `force-calculator`, `kinetic-energy-calculator`... | [`Leadtools/src/tools/physics`](Leadtools/src/tools/physics) |
| **REAL_ESTATE** | 4 | `cap-rate-calculator`, `property-appreciation-calculator`, `rent-to-income-ratio-calculator`... | [`Leadtools/src/tools/real_estate`](Leadtools/src/tools/real_estate) |
| **TRANSLATION** | 4 | `arabic-diacritics-remover`, `language-detector`, `rtl-text-formatter`... | [`Leadtools/src/tools/translation`](Leadtools/src/tools/translation) |
| **AEO_TOOLS** | 3 | `aeo-answer-readiness`, `aeo-faq-builder`, `direct-answer-snapshot`... | [`Leadtools/src/tools/aeo_tools`](Leadtools/src/tools/aeo_tools) |
| **EDUCATION** | 3 | `gpa-calculator`, `assignment-writing-helper`, `handwriting-generator`... | [`Leadtools/src/tools/education`](Leadtools/src/tools/education) |
| **GEO_TOOLS** | 3 | `ai-search-readiness-checklist`, `geo-citation-prompt-tester`, `geo-entity-prompt-tester`... | [`Leadtools/src/tools/geo_tools`](Leadtools/src/tools/geo_tools) |
| **WEBSITE_AUDITING** | 3 | `broken-link-checker`, `indexability-checker`, `redirect-checker`... | [`Leadtools/src/tools/website_auditing`](Leadtools/src/tools/website_auditing) |
| **KEYWORD_RESEARCH** | 2 | `keyword-density-checker`, `keyword-idea-generator`... | [`Leadtools/src/tools/keyword_research`](Leadtools/src/tools/keyword_research) |
| **SECURITY** | 2 | `hmac-generator`, `password-strength`... | [`Leadtools/src/tools/security`](Leadtools/src/tools/security) |
| **TOTAL** | **273** | *Fully client-side & in-browser* | 30 Active Suites |

<!-- END_CATEGORY_TABLE -->

## How processing works

`ToolDefinition.executionMode` records where each tool's work happens, and the
tool page renders that fact instead of a generic claim:

| Mode | Where the input goes |
|---|---|
| `client` | Processed in the page. Not sent to an application server. |
| `hybrid` | Partly in the page, partly on a server. |
| `server` | Sent to a server for processing. |
| `external-api` | Sent to a third-party provider. |
| `ai` | Sent to an AI model provider. |

The site does **not** claim "100% private" or "zero bytes leave the device".
Hosting logs, the contact form, advertising and network-dependent tools all
involve data leaving the browser, and the pages say so.

## Technology

- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react
- **Client-side processing:** `pdf-lib`, `pdfjs-dist`, `qrcode`, `heic2any`, Canvas API, Web Audio, Web Crypto, FFmpeg WASM (video routes only)
- **Validation:** `zod`
- **Hosting:** Netlify (`@netlify/plugin-nextjs`)
- **Tests:** Node's built-in test runner over DOM-free modules

Large processing libraries are loaded through `next/dynamic` in
`src/lib/tools/component-map.tsx`, so they are only fetched when a tool is
opened.

## Project structure

```
src/
  app/                     App Router routes
    tools/                 tool list, category and tool pages
    ai-tools/              AI directory, categories and product profiles
    activity/              repository commit graph
    about/, contact/, privacy/, terms/, resources/, badges/, search/, sitemap/
    articles/[slug]/, blog/[slug]/   legacy redirect handlers
    feed.xml/, rss/        RSS routes
    api/                   health, tools, indexnow, blog generation
    sitemap.ts, robots.ts, manifest.ts
  components/
    layout/                header, footer, sidebar
    i18n/                  locale provider and language selector
    search/                search dialog
    tools/                 tool shell, renderer, icons, interaction bar, favorites strip
    ai/                    AI directory logo helper
    ui/                    primitives, theme provider
  lib/
    site.ts                single source of truth for URL and brand
    storage.ts             storage keys + legacy migration
    i18n/                  locales and dictionaries
    language/              detection, bidi, Unicode, Arabic helpers
    ai-directory/          AI listings and categories
    github/activity.ts     commit-history aggregation
    seo/meta.ts            title/description clamping
    search/, analytics/, crypto/, image/, hooks/, utils/
    tools/                 types, registry, categories, component map
  tools/<category>/        one *.definition.ts and one *.tsx per tool
scripts/                   checks, codemods, deploy helpers
tests/                     unit tests
public/                    static assets, llms.txt, llms-full.txt, ads.txt
.md files/                 project documentation
```

## Getting started

Requires **Node.js 22** (the version used by Netlify and CI).

```bash
npm install
npm run dev          # http://localhost:3000
```

### Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for language/Unicode logic |
| `npm run check` | Typecheck, lint, catalogue, brand scan and tests |
| `npm run check:catalog` | Registry and component-map integrity |
| `npm run check:icons` | Icon path/existence/uniqueness validation |
| `npm run check:seo` | Per-page SEO/AEO/GEO audit (titles, descriptions, keywords, FAQs, category copy) |
| `npm run check:banned-strings` | Fail on retired brand/host references |
| `npm run verify:sitemap` | Validate `/sitemap.xml` of a running server |
| `npm run verify:deploy` | Post-deploy route, sitemap and redirect checks |
| `npm run audit:titles` | Check tool titles against the SERP length rule |
| `npm run docs:catalog` | Regenerate `.md files/TOOLS_CATALOG.md` |
| `npm run indexnow` | Submit sitemap URLs to IndexNow (key lives in `scripts/submit-indexnow.mjs`) |
| `npm run rebrand` | Rewrite retired brand strings at source |

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | Recommended | Canonical origin. Read by `src/lib/site.ts`; defaults to `https://leadtools.netlify.app`. |
| `GITHUB_TOKEN` | Optional | Server-only. Raises GitHub API limits for `/activity`; never exposed to the browser. |
| `BLOG_GENERATION_ENABLED` | Optional | Set to `true` to allow `/api/blog/generate` in production. Disabled by default. |
| `VERIFY_BASE_URL` | Optional | Default base URL for `scripts/verify-deploy.mjs`. |
| `SITEMAP_EXPECTED_URLS` | Optional | Expected sitemap URL count for `scripts/verify-deploy.mjs` (default 567). |

No other secret keys are required to build or run the site. Do not commit
`.env` files — they are ignored.

## Deployment

Netlify builds from `main` using `netlify.toml`:

- Build command: `npm run build`
- Node version: 22
- Next.js plugin: `@netlify/plugin-nextjs`

CI (`.github/workflows/ci.yml`) runs typecheck, lint, catalogue check,
banned-string scan, unit tests, production build and sitemap validation on
every push and pull request to `main`. A weekly workflow
(`automatic-updates.yml`) repeats the checks and validates the live sitemap.

After a deploy, run `npm run verify:deploy` and
`npm run verify:sitemap -- --base https://leadtools.netlify.app --check-status`.

## SEO and discovery

- `src/app/sitemap.ts` generates a canonical-only sitemap from the registry;
  empty categories are excluded and `lastModified` is omitted.
- `src/app/robots.ts` is the only robots source (no static `public/robots.txt`).
- `public/llms.txt` and `public/llms-full.txt` describe the site for automated
  readers; llms.txt is a proposal, not a standard.
- Per-page JSON-LD: `Organization` and `WebSite` in the layout;
  `WebApplication`, `BreadcrumbList`, `HowTo` and `FAQPage` on tools
  (`src/components/tools/tool-page.tsx`); `BreadcrumbList` on hub pages.
- Interface translation does not create localized URLs and no hreflang is
  emitted — see `.md files/INTERNATIONAL_SEO.md` for why.

Listing a URL in a sitemap does not guarantee indexing.

## Contributing

1. Add `<name>.definition.ts` and `<name>.tsx` under the right
   `src/tools/<category>/`.
2. Register the definition in that category's `index.ts`.
3. Add the slug to `src/lib/tools/component-map.tsx`.
4. Run `npm run check` and `npm run build`.

Every released tool must perform the operation it advertises. Do not add
definitions without a working component. Full guide:
[`.md files/TOOL_DEVELOPMENT_GUIDE.md`](./.md%20files/TOOL_DEVELOPMENT_GUIDE.md).

## License

Apache License 2.0 — see [LICENSE](./LICENSE).

The name "LEADTOOLS" is also used by an unrelated commercial software vendor.
Before a large paid launch, review the trademark note in
[`.md files/DOMAIN_MIGRATION.md`](./.md%20files/DOMAIN_MIGRATION.md).
