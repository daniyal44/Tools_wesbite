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

## Contents

- [What is in the repository](#what-is-in-the-repository)
- [Why LEADTOOLS](#why-leadtools)
- [Pages and features](#pages-and-features)
- [Latest content update](#latest-content-update-2-january-2027)
- [Recent release](#recent-release-2026-12-15)
- [Live codebase graph](#live-codebase-graph)
- [Real-time commit activity](#real-time-commit-activity)
- [Tool categories](#tool-categories)
- [How processing works](#how-processing-works)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [SEO and discovery](#seo-and-discovery)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## What is in the repository

| Area | Count | Notes |
|---|---|---|
| Interactive tools | 363 | Each has a working interface; verified by `npm run check:catalog` |
| Categories with tools | 100 | Empty reserved categories are not public |
| AI directory listings | 305 | Descriptions, pricing model, limitations, vendor link |
| AI directory categories | 23 | |
| Interface languages | 10 | Header/footer chrome, with RTL for Urdu and Arabic |

Counts come from the registry and the AI database, and the catalogue check fails
if a tool has no component.

## Why LEADTOOLS

- **363 tool entries across 100 categories** — image, video, PDF, developer,
  text, AI, SEO, calculators and more, all reachable from one catalog and
  search.
- **Honest processing modes** — every tool page states whether input stays in
  the browser, goes to a server, or calls an external/AI provider. The site
  does not blanket-claim "zero bytes leave the device".
- **No account or upload queue** — most tools run locally in the tab; the rest
  say exactly when data leaves the browser.
- **AI products, not just AI buttons** — a 305-listing directory with pricing
  model, limitations and vendor links, separate from the 363 utilities.
- **10 interface languages** — including RTL for Urdu and Arabic, so the UI is
  usable beyond English.
- **Open and auditable** — Apache-2.0, strict TypeScript, and CI checks for
  catalogue integrity, icons, SEO metadata, banned strings, tests, build and
  sitemap.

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
[`.md files/MASTER_PROMPT_EXPANSION.md`](./.md%20files/MASTER_PROMPT_EXPANSION.md).
It includes the audited current state, icon-wiring fixes, duplicate policy, phased waves, and an
honest scoring rubric.

## Latest content update (2 January 2027)

- All **70 starter category tools** now have real names, descriptions, FAQs,
  and keywords instead of the generic "Starter" labels.
- Each has a **tool guide**, a **FAQ sub-page**, a **blog article**, and a
  **quick-tips sub-article**, with cross-links and last-updated dates.
- The old "coming soon" placeholder on those tool pages is replaced by a guide
  overview; the full guide and FAQ sub-pages render the complete content.
- Production build: **1184 static pages**; all 70 tool pages and 140 guide/FAQ
  sub-pages were verified, with no remaining "coming soon" text on those routes.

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
%% Dynamic Codebase Graph — Generated on 2027-01-02 (363 tools across 100 categories)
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

    subgraph ToolCategories["Active Tool Suites (363 In-Browser Tools)"]
        CAT_Image["🖼️ Image Suite (39 tools)"]
        CAT_Dev["💻 Developer Suite (33 tools)"]
        CAT_Calc["🧮 Calculator Suite (26 tools)"]
        CAT_Text["📝 Text & Markdown Suite (22 tools)"]
        CAT_Video["🎥 Video & GIF Suite (17 tools)"]
        CAT_AI["🤖 AI Utility Suite (19 tools)"]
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

187 commits in the last 30 days. The chart is redrawn from the repository git history on every push.
<!-- END_COMMIT_ACTIVITY_GRAPH -->

## Tool categories

<!-- BEGIN_CATEGORY_TABLE -->
| Category | Tool Count | Sample Tools | Directory |
|:---|:---:|:---|:---|
| **IMAGE** | 39 | `ascii-art-generator`, `aspect-ratio-calculator`, `avif-to-jpg`... | [`Leadtools/src/tools/image`](Leadtools/src/tools/image) |
| **DEVELOPER** | 33 | `base64`, `chmod-calculator`, `code-minifier`... | [`Leadtools/src/tools/developer`](Leadtools/src/tools/developer) |
| **CALCULATORS** | 26 | `age-calculator`, `average-calculator`, `bmi-calculator`... | [`Leadtools/src/tools/calculators`](Leadtools/src/tools/calculators) |
| **TEXT** | 22 | `bionic-reading-converter`, `bulk-find-replace`, `bulk-text-case-converter`... | [`Leadtools/src/tools/text`](Leadtools/src/tools/text) |
| **AI** | 19 | `ai-article-writer`, `ai-bio-generator`, `ai-business-name-generator`... | [`Leadtools/src/tools/ai`](Leadtools/src/tools/ai) |
| **VIDEO** | 17 | `crop-video`, `cut-video`, `gif-to-mp4`... | [`Leadtools/src/tools/video`](Leadtools/src/tools/video) |
| **SEO** | 14 | `canonical-tag-checker`, `hashtag-generator`, `heading-structure-analyzer`... | [`Leadtools/src/tools/seo`](Leadtools/src/tools/seo) |
| **CONVERTERS** | 11 | `binary-text-converter`, `braille-translator`, `currency-converter`... | [`Leadtools/src/tools/converters`](Leadtools/src/tools/converters) |
| **PDF** | 11 | `compress-pdf`, `crop-pdf`, `pdf-merge-split`... | [`Leadtools/src/tools/pdf`](Leadtools/src/tools/pdf) |
| **AUDIO** | 8 | `audio-speed-changer`, `audio-trimmer`, `metronome`... | [`Leadtools/src/tools/audio`](Leadtools/src/tools/audio) |
| **PRODUCTIVITY** | 8 | `bulk-rename`, `coin-flip`, `online-stopwatch`... | [`Leadtools/src/tools/productivity`](Leadtools/src/tools/productivity) |
| **GENERATORS** | 7 | `barcode-generator`, `bulk-qr-generator`, `password-generator`... | [`Leadtools/src/tools/generators`](Leadtools/src/tools/generators) |
| **DATE-TIME** | 6 | `date-difference-calculator`, `timestamp-converter`, `timezone-converter`... | [`Leadtools/src/tools/date-time`](Leadtools/src/tools/date-time) |
| **COLOR** | 5 | `color-contrast-checker`, `color-converter`, `color-generator`... | [`Leadtools/src/tools/color`](Leadtools/src/tools/color) |
| **PHYSICAL_FITNESS** | 5 | `bmr-calculator`, `body-fat-navy-calculator`, `heart-rate-zones-calculator`... | [`Leadtools/src/tools/physical_fitness`](Leadtools/src/tools/physical_fitness) |
| **BUSINESS** | 4 | `price-estimator`, `resume-cv-builder`, `profit-loss-calculator`... | [`Leadtools/src/tools/business`](Leadtools/src/tools/business) |
| **CHEMICAL** | 4 | `dilution-calculator`, `ideal-gas-law-calculator`, `molarity-calculator`... | [`Leadtools/src/tools/chemical`](Leadtools/src/tools/chemical) |
| **CIVIL_ENGINEER** | 4 | `brick-calculator`, `concrete-volume-calculator`, `rebar-weight-calculator`... | [`Leadtools/src/tools/civil_engineer`](Leadtools/src/tools/civil_engineer) |
| **ELECTRICAL_ENGINEER** | 4 | `led-resistor-calculator`, `ohms-law-calculator`, `resistor-color-code-calculator`... | [`Leadtools/src/tools/electrical_engineer`](Leadtools/src/tools/electrical_engineer) |
| **MARKETING** | 4 | `utm-builder`, `bulk-email-generator`, `social-video-downloader-helper`... | [`Leadtools/src/tools/marketing`](Leadtools/src/tools/marketing) |
| **MATHEMATICS** | 4 | `gcd-lcm-calculator`, `prime-factorization-calculator`, `quadratic-equation-solver`... | [`Leadtools/src/tools/mathematics`](Leadtools/src/tools/mathematics) |
| **PHYSICS** | 4 | `density-calculator`, `force-calculator`, `kinetic-energy-calculator`... | [`Leadtools/src/tools/physics`](Leadtools/src/tools/physics) |
| **REAL_ESTATE** | 4 | `cap-rate-calculator`, `property-appreciation-calculator`, `rent-to-income-ratio-calculator`... | [`Leadtools/src/tools/real_estate`](Leadtools/src/tools/real_estate) |
| **TRANSLATION** | 4 | `arabic-diacritics-remover`, `language-detector`, `rtl-text-formatter`... | [`Leadtools/src/tools/translation`](Leadtools/src/tools/translation) |
| **AEO_TOOLS** | 3 | `aeo-answer-readiness`, `aeo-faq-builder`, `direct-answer-snapshot`... | [`Leadtools/src/tools/aeo_tools`](Leadtools/src/tools/aeo_tools) |
| **EDUCATION** | 3 | `gpa-calculator`, `assignment-writing-helper`, `handwriting-generator`... | [`Leadtools/src/tools/education`](Leadtools/src/tools/education) |
| **GEO_TOOLS** | 3 | `ai-search-readiness-checklist`, `geo-citation-prompt-tester`, `geo-entity-prompt-tester`... | [`Leadtools/src/tools/geo_tools`](Leadtools/src/tools/geo_tools) |
| **WEBSITE_AUDITING** | 3 | `broken-link-checker`, `indexability-checker`, `redirect-checker`... | [`Leadtools/src/tools/website_auditing`](Leadtools/src/tools/website_auditing) |
| **CRICKET_TOOLS** | 2 | `cricket-run-rate-calculator`, `cricket-tools-starter`... | [`Leadtools/src/tools/cricket_tools`](Leadtools/src/tools/cricket_tools) |
| **FOOTBALL_TOOLS** | 2 | `football-goal-difference-calculator`, `football-tools-starter`... | [`Leadtools/src/tools/football_tools`](Leadtools/src/tools/football_tools) |
| **KEYS_TOOLS** | 2 | `encryption-key-length-calculator`, `keys-tools-starter`... | [`Leadtools/src/tools/keys_tools`](Leadtools/src/tools/keys_tools) |
| **KEYWORD_RESEARCH** | 2 | `keyword-density-checker`, `keyword-idea-generator`... | [`Leadtools/src/tools/keyword_research`](Leadtools/src/tools/keyword_research) |
| **MOUSE_TOOLS** | 2 | `mouse-dpi-calculator`, `mouse-tools-starter`... | [`Leadtools/src/tools/mouse_tools`](Leadtools/src/tools/mouse_tools) |
| **MUSIC_TOOLS** | 2 | `music-tools-starter`, `playlist-duration-calculator`... | [`Leadtools/src/tools/music_tools`](Leadtools/src/tools/music_tools) |
| **NOTES_TOOLS** | 2 | `notes-tools-starter`, `online-notepad`... | [`Leadtools/src/tools/notes_tools`](Leadtools/src/tools/notes_tools) |
| **PAINT_TOOLS** | 2 | `paint-tools-starter`, `wall-paint-calculator`... | [`Leadtools/src/tools/paint_tools`](Leadtools/src/tools/paint_tools) |
| **PAYMENT_TOOLS** | 2 | `payment-processing-fee-calculator`, `payment-tools-starter`... | [`Leadtools/src/tools/payment_tools`](Leadtools/src/tools/payment_tools) |
| **SECURITY** | 2 | `hmac-generator`, `password-strength`... | [`Leadtools/src/tools/security`](Leadtools/src/tools/security) |
| **SWIMMING_TOOLS** | 2 | `swimming-pace-calculator`, `swimming-tools-starter`... | [`Leadtools/src/tools/swimming_tools`](Leadtools/src/tools/swimming_tools) |
| **WEATHER_TOOLS** | 2 | `temperature-converter`, `weather-tools-starter`... | [`Leadtools/src/tools/weather_tools`](Leadtools/src/tools/weather_tools) |
| **ADVANCED_TOOLS** | 1 | `advanced-tools-starter`... | [`Leadtools/src/tools/advanced_tools`](Leadtools/src/tools/advanced_tools) |
| **AI_LATEST_TOOLS** | 1 | `ai-latest-tools-starter`... | [`Leadtools/src/tools/ai_latest_tools`](Leadtools/src/tools/ai_latest_tools) |
| **ANIME_TOOLS** | 1 | `anime-tools-starter`... | [`Leadtools/src/tools/anime_tools`](Leadtools/src/tools/anime_tools) |
| **BAG_TOOLS** | 1 | `bag-tools-starter`... | [`Leadtools/src/tools/bag_tools`](Leadtools/src/tools/bag_tools) |
| **BASIC_TOOLS** | 1 | `basic-tools-starter`... | [`Leadtools/src/tools/basic_tools`](Leadtools/src/tools/basic_tools) |
| **BEACH_TOOLS** | 1 | `beach-tools-starter`... | [`Leadtools/src/tools/beach_tools`](Leadtools/src/tools/beach_tools) |
| **BEAUTY_PARLOR_TOOLS** | 1 | `beauty-parlor-tools-starter`... | [`Leadtools/src/tools/beauty_parlor_tools`](Leadtools/src/tools/beauty_parlor_tools) |
| **BEGINNER_TOOLS** | 1 | `beginner-tools-starter`... | [`Leadtools/src/tools/beginner_tools`](Leadtools/src/tools/beginner_tools) |
| **BODY_TOOLS** | 1 | `body-tools-starter`... | [`Leadtools/src/tools/body_tools`](Leadtools/src/tools/body_tools) |
| **CAMPFIRE_TOOLS** | 1 | `campfire-tools-starter`... | [`Leadtools/src/tools/campfire_tools`](Leadtools/src/tools/campfire_tools) |
| **CANDY_TOOLS** | 1 | `candy-tools-starter`... | [`Leadtools/src/tools/candy_tools`](Leadtools/src/tools/candy_tools) |
| **CARTOON_TOOLS** | 1 | `cartoon-tools-starter`... | [`Leadtools/src/tools/cartoon_tools`](Leadtools/src/tools/cartoon_tools) |
| **CLOTHING_TOOLS** | 1 | `clothing-tools-starter`... | [`Leadtools/src/tools/clothing_tools`](Leadtools/src/tools/clothing_tools) |
| **COIN_TOOLS** | 1 | `coin-tools-starter`... | [`Leadtools/src/tools/coin_tools`](Leadtools/src/tools/coin_tools) |
| **COUNTDOWN_TOOLS** | 1 | `countdown-tools-starter`... | [`Leadtools/src/tools/countdown_tools`](Leadtools/src/tools/countdown_tools) |
| **EMOJI_TOOLS** | 1 | `emoji-tools-starter`... | [`Leadtools/src/tools/emoji_tools`](Leadtools/src/tools/emoji_tools) |
| **EXTENSION_TOOLS** | 1 | `extension-tools-starter`... | [`Leadtools/src/tools/extension_tools`](Leadtools/src/tools/extension_tools) |
| **EYES_TOOLS** | 1 | `eyes-tools-starter`... | [`Leadtools/src/tools/eyes_tools`](Leadtools/src/tools/eyes_tools) |
| **FACEBOOK_TOOLS** | 1 | `facebook-tools-starter`... | [`Leadtools/src/tools/facebook_tools`](Leadtools/src/tools/facebook_tools) |
| **FINDING_ANYTHING_TOOLS** | 1 | `finding-anything-tools-starter`... | [`Leadtools/src/tools/finding_anything_tools`](Leadtools/src/tools/finding_anything_tools) |
| **FIRE_TOOLS** | 1 | `fire-tools-starter`... | [`Leadtools/src/tools/fire_tools`](Leadtools/src/tools/fire_tools) |
| **GAMING_TOOLS** | 1 | `gaming-tools-starter`... | [`Leadtools/src/tools/gaming_tools`](Leadtools/src/tools/gaming_tools) |
| **GLASSES_TOOLS** | 1 | `glasses-tools-starter`... | [`Leadtools/src/tools/glasses_tools`](Leadtools/src/tools/glasses_tools) |
| **HANDFREE_TOOLS** | 1 | `handfree-tools-starter`... | [`Leadtools/src/tools/handfree_tools`](Leadtools/src/tools/handfree_tools) |
| **HANGING_TOOLS** | 1 | `hanging-tools-starter`... | [`Leadtools/src/tools/hanging_tools`](Leadtools/src/tools/hanging_tools) |
| **HOTPOT_TOOLS** | 1 | `hotpot-tools-starter`... | [`Leadtools/src/tools/hotpot_tools`](Leadtools/src/tools/hotpot_tools) |
| **INSTAGRAM_TOOLS** | 1 | `instagram-tools-starter`... | [`Leadtools/src/tools/instagram_tools`](Leadtools/src/tools/instagram_tools) |
| **INTERMEDIATE_TOOLS** | 1 | `intermediate-tools-starter`... | [`Leadtools/src/tools/intermediate_tools`](Leadtools/src/tools/intermediate_tools) |
| **INTERNATIONAL_TOOLS** | 1 | `international-tools-starter`... | [`Leadtools/src/tools/international_tools`](Leadtools/src/tools/international_tools) |
| **INTERNET_TOOLS** | 1 | `internet-tools-starter`... | [`Leadtools/src/tools/internet_tools`](Leadtools/src/tools/internet_tools) |
| **LIGHT_TOOLS** | 1 | `light-tools-starter`... | [`Leadtools/src/tools/light_tools`](Leadtools/src/tools/light_tools) |
| **MAP_TOOLS** | 1 | `map-tools-starter`... | [`Leadtools/src/tools/map_tools`](Leadtools/src/tools/map_tools) |
| **MASTER_TOOLS** | 1 | `master-tools-starter`... | [`Leadtools/src/tools/master_tools`](Leadtools/src/tools/master_tools) |
| **MATCH_MAKING_TOOLS** | 1 | `match-making-tools-starter`... | [`Leadtools/src/tools/match_making_tools`](Leadtools/src/tools/match_making_tools) |
| **MEDIA_TOOLS** | 1 | `media-tools-starter`... | [`Leadtools/src/tools/media_tools`](Leadtools/src/tools/media_tools) |
| **MOBILE_ACCESSORY_TOOLS** | 1 | `mobile-accessory-tools-starter`... | [`Leadtools/src/tools/mobile_accessory_tools`](Leadtools/src/tools/mobile_accessory_tools) |
| **MOBILE_TOOLS** | 1 | `mobile-tools-starter`... | [`Leadtools/src/tools/mobile_tools`](Leadtools/src/tools/mobile_tools) |
| **MOTOR_TOOLS** | 1 | `motor-tools-starter`... | [`Leadtools/src/tools/motor_tools`](Leadtools/src/tools/motor_tools) |
| **NAME_SUGGEST_TOOLS** | 1 | `name-suggest-tools-starter`... | [`Leadtools/src/tools/name_suggest_tools`](Leadtools/src/tools/name_suggest_tools) |
| **NINJA_TOOLS** | 1 | `ninja-tools-starter`... | [`Leadtools/src/tools/ninja_tools`](Leadtools/src/tools/ninja_tools) |
| **PINTEREST_TOOLS** | 1 | `pinterest-tools-starter`... | [`Leadtools/src/tools/pinterest_tools`](Leadtools/src/tools/pinterest_tools) |
| **PLUMBER_TOOLS** | 1 | `plumber-tools-starter`... | [`Leadtools/src/tools/plumber_tools`](Leadtools/src/tools/plumber_tools) |
| **PROFESSIONAL_TOOLS** | 1 | `professional-tools-starter`... | [`Leadtools/src/tools/professional_tools`](Leadtools/src/tools/professional_tools) |
| **REDDIT_TOOLS** | 1 | `reddit-tools-starter`... | [`Leadtools/src/tools/reddit_tools`](Leadtools/src/tools/reddit_tools) |
| **REELS_TOOLS** | 1 | `reels-tools-starter`... | [`Leadtools/src/tools/reels_tools`](Leadtools/src/tools/reels_tools) |
| **SCREEN_RECORDING_TOOLS** | 1 | `screen-recording-tools-starter`... | [`Leadtools/src/tools/screen_recording_tools`](Leadtools/src/tools/screen_recording_tools) |
| **SEAT_TOOLS** | 1 | `seat-tools-starter`... | [`Leadtools/src/tools/seat_tools`](Leadtools/src/tools/seat_tools) |
| **SKINCARE_TOOLS** | 1 | `skincare-tools-starter`... | [`Leadtools/src/tools/skincare_tools`](Leadtools/src/tools/skincare_tools) |
| **SMOKING_TOOLS** | 1 | `smoking-tools-starter`... | [`Leadtools/src/tools/smoking_tools`](Leadtools/src/tools/smoking_tools) |
| **SPORTS_TOOLS** | 1 | `sports-tools-starter`... | [`Leadtools/src/tools/sports_tools`](Leadtools/src/tools/sports_tools) |
| **STICKER_TOOLS** | 1 | `sticker-tools-starter`... | [`Leadtools/src/tools/sticker_tools`](Leadtools/src/tools/sticker_tools) |
| **SYSTEM_TOOLS** | 1 | `system-tools-starter`... | [`Leadtools/src/tools/system_tools`](Leadtools/src/tools/system_tools) |
| **THINKING_TOOLS** | 1 | `thinking-tools-starter`... | [`Leadtools/src/tools/thinking_tools`](Leadtools/src/tools/thinking_tools) |
| **TOSS_TOOLS** | 1 | `toss-tools-starter`... | [`Leadtools/src/tools/toss_tools`](Leadtools/src/tools/toss_tools) |
| **TOWER_TOOLS** | 1 | `tower-tools-starter`... | [`Leadtools/src/tools/tower_tools`](Leadtools/src/tools/tower_tools) |
| **VENDING_MACHINE_TOOLS** | 1 | `vending-machine-tools-starter`... | [`Leadtools/src/tools/vending_machine_tools`](Leadtools/src/tools/vending_machine_tools) |
| **VIEW_TOOLS** | 1 | `view-tools-starter`... | [`Leadtools/src/tools/view_tools`](Leadtools/src/tools/view_tools) |
| **WALLET_TOOLS** | 1 | `wallet-tools-starter`... | [`Leadtools/src/tools/wallet_tools`](Leadtools/src/tools/wallet_tools) |
| **WATCHING_TOOLS** | 1 | `watching-tools-starter`... | [`Leadtools/src/tools/watching_tools`](Leadtools/src/tools/watching_tools) |
| **YOUTUBE_TOOLS** | 1 | `youtube-tools-starter`... | [`Leadtools/src/tools/youtube_tools`](Leadtools/src/tools/youtube_tools) |
| **TOTAL** | **363** | *Fully client-side & in-browser* | 100 Active Suites |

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

## Documentation

| Document | What it covers |
|---|---|
| [`.md files/README.md`](./.md%20files/README.md) | Project notes and operating documentation |
| [`.md files/ARCHITECTURE.md`](./.md%20files/ARCHITECTURE.md) | Architecture, data flow, and module map |
| [`.md files/CHANGELOG.md`](./.md%20files/CHANGELOG.md) | Release history and recent changes |
| [`.md files/FINAL_QA_REPORT.md`](./.md%20files/FINAL_QA_REPORT.md) | Verification results and known caveats |
| [`.md files/MASTER_PROMPT_EXPANSION.md`](./.md%20files/MASTER_PROMPT_EXPANSION.md) | Expansion plan, rubric, and phased waves |
| [`.md files/DOMAIN_MIGRATION.md`](./.md%20files/DOMAIN_MIGRATION.md) | Domain and migration notes |
| [`.md files/INTERNATIONAL_SEO.md`](./.md%20files/INTERNATIONAL_SEO.md) | International SEO and localization decisions |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | Contribution guide and quality gates |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). CI runs typecheck, lint, catalog/icon/docs coverage, SEO/banned-string checks, unit tests, production build, and sitemap validation.

Current build: 363 registered tools, 363 component-map entries, 70 passing tests, and 1184 prerendered static pages. The 70 starter category tools each have a guide, FAQ sub-page, blog article, and quick-tips sub-article. The app lives in `Leadtools/`; root scripts delegate to it.

Keep changes focused, tested, documented, and free of secrets or copied competitor assets. Every released tool must perform the operation it advertises. Do not add definitions without a working component.

## License

Apache License 2.0 — see [LICENSE](./LICENSE).

The name "LEADTOOLS" is also used by an unrelated commercial software vendor.
Before a large paid launch, review the trademark note in
[`.md files/DOMAIN_MIGRATION.md`](./.md%20files/DOMAIN_MIGRATION.md).
