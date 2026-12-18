<div align="center">

# ⚡ Leadtools (Tools Website)
### *One Place. Every Useful Tool. (100% Free & In-Browser)*

[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.8-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.8-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![WebAssembly](https://img.shields.io/badge/WebAssembly-FFmpeg_WASM-654FF0?style=for-the-badge&logo=webassembly&logoColor=white)](https://webassembly.org/)
[![Desktop App](https://img.shields.io/badge/Desktop_App-Windows%20%7C%20macOS%20%7C%20Linux-9333EA?style=for-the-badge&logo=electron&logoColor=white)](DESKTOP.md)
[![Live Web App](https://img.shields.io/badge/Live_Website-Leadtools.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://leadtools.netlify.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![Privacy: 100% Client-Side](https://img.shields.io/badge/Privacy-100%25_Client--Side-10B981?style=for-the-badge)](SECURITY_AND_PRIVACY.md)

<p align="center">
  <b>A comprehensive, open-source browser utility ecosystem featuring 273 tools across 30 active categories.</b><br>
  Available as both a modern web app and an <b>open-source desktop application</b>.<br>
  Convert, calculate, generate, analyze, optimize, and create without uploading your files to third-party servers.
</p>

<p align="center">
  🚀 <b>Live Production Website:</b> <a href="https://leadtools.netlify.app/"><b>https://leadtools.netlify.app/</b></a>
</p>

[🌐 Live Website](https://leadtools.netlify.app/) • [Explore Tools](TOOLS_DIRECTORY.md) • [Desktop App](DESKTOP.md) • [Architecture](ARCHITECTURE.md) • [Features](FEATURES.md) • [Contributing](CONTRIBUTING.md) • [Security & Privacy](SECURITY_AND_PRIVACY.md)

---

</div>

## 🌟 Why Leadtools?

Most popular online converters and utilities (such as SmallSEOTools, iLovePDF, Ezgif, TinyPNG) force you to upload private photos, confidential PDFs, and personal videos to their remote cloud servers.

**Leadtools operates on an entirely different paradigm:**
- 🛡️ **100% Client-Side Privacy**: All file conversions, video rendering, PDF manipulations, and calculations run inside your browser. No files are ever uploaded anywhere.
- ⚡ **Zero Cloud Latency**: Instant processing powered by **WebAssembly (FFmpeg)**, **HTML5 Canvas**, **PDF-Lib**, and **Web Crypto APIs**.
- 🚫 **Zero Paywalls & Zero Artificial Limits**: No file size caps, no hourly limits, no subscription popups.
- 📱 **Responsive & Accessible**: Dark/Light mode, mobile-first design, keyboard accessible.

---

## 📊 Live Codebase Architecture Graph

The graph below visualizes how requests route from the client browser through the Next.js 16 App Router, into the lazy-loaded Tool Registry, and execute on the browser's local processing engines. **This graph is synchronized with the repository automatically.**

<!-- BEGIN_DYNAMIC_CODEBASE_GRAPH -->
```mermaid
%% Dynamic Codebase Graph — snapshot 2026-12-18 (273 tools across 30 categories; see root README for live graph)
flowchart TB
    subgraph ClientLayer["Client-Side Browser Execution (Zero-Upload Privacy Sandbox)"]
        UserBrowser["🌐 User Web Browser"]
    end

    subgraph AppRouter["Next.js 16 App Router (Leadtools/src/app)"]
        Landing["/ — Main Catalog & Hub"]
        CategoryPage["/[category] — Category Portals"]
        ToolDynamicRoute["/tools/[category]/[slug] — Universal Dynamic Tool Engine"]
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

    subgraph ToolCategories["Active Tool Suites (273 In-Browser Tools, 30 Categories)"]
        CAT_Image["🖼️ Image Suite (39 tools)"]
        CAT_Dev["💻 Developer Suite (30 tools)"]
        CAT_Calc["🧮 Calculator Suite (22 tools)"]
        CAT_Text["📝 Text & Markdown Suite (22 tools)"]
        CAT_Video["🎥 Video & GIF Suite (17 tools)"]
        CAT_AI["🤖 AI Utility Suite (17 tools)"]
        CAT_SEO["📈 SEO Suite (14 tools)"]
        CAT_Convert["🔄 Converters Suite (11 tools)"]
        CAT_PDF["📄 PDF Document Suite (11 tools)"]
        CAT_Audio["🎵 Audio Suite (8 tools)"]
        CAT_Prod["⚡ Productivity Suite (8 tools)"]
        CAT_Gen["🎲 Generators Suite (7 tools)"]
        CAT_Color["🎨 Color Suite (5 tools)"]
        CAT_Other["🛠️ Date-Time (6), Business/Marketing/Translation (12), AEO/GEO/Auditing/Education (12), Keyword Research/Security (4)"]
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

---

## 🗂️ Active Tool Categories (273 Built-in Tools)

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
| **MARKETING** | 4 | `utm-builder`, `bulk-email-generator`, `social-video-downloader-helper`... | [`Leadtools/src/tools/marketing`](Leadtools/src/tools/marketing) |
| **TRANSLATION** | 4 | `arabic-diacritics-remover`, `language-detector`, `rtl-text-formatter`... | [`Leadtools/src/tools/translation`](Leadtools/src/tools/translation) |
| **AEO_TOOLS** | 3 | `aeo-answer-readiness`, `aeo-faq-builder`, `direct-answer-snapshot`... | [`Leadtools/src/tools/aeo_tools`](Leadtools/src/tools/aeo_tools) |
| **EDUCATION** | 3 | `gpa-calculator`, `assignment-writing-helper`, `handwriting-generator`... | [`Leadtools/src/tools/education`](Leadtools/src/tools/education) |
| **GEO_TOOLS** | 3 | `ai-search-readiness-checklist`, `geo-citation-prompt-tester`, `geo-entity-prompt-tester`... | [`Leadtools/src/tools/geo_tools`](Leadtools/src/tools/geo_tools) |
| **WEBSITE_AUDITING** | 3 | `broken-link-checker`, `indexability-checker`, `redirect-checker`... | [`Leadtools/src/tools/website_auditing`](Leadtools/src/tools/website_auditing) |
| **KEYWORD_RESEARCH** | 2 | `keyword-density-checker`, `keyword-idea-generator`... | [`Leadtools/src/tools/keyword_research`](Leadtools/src/tools/keyword_research) |
| **SECURITY** | 2 | `hmac-generator`, `password-strength`... | [`Leadtools/src/tools/security`](Leadtools/src/tools/security) |
| **PHYSICS** | 4 | `kinetic-energy-calculator`, `force-calculator`, `density-calculator`... | [`Leadtools/src/tools/physics`](Leadtools/src/tools/physics) |
| **CHEMICAL** | 4 | `molarity-calculator`, `dilution-calculator`, `ph-calculator`... | [`Leadtools/src/tools/chemical`](Leadtools/src/tools/chemical) |
| **ELECTRICAL_ENGINEER** | 4 | `ohms-law-calculator`, `voltage-divider-calculator`, `led-resistor-calculator`... | [`Leadtools/src/tools/electrical_engineer`](Leadtools/src/tools/electrical_engineer) |
| **CIVIL_ENGINEER** | 4 | `concrete-volume-calculator`, `brick-calculator`, `slope-calculator`... | [`Leadtools/src/tools/civil_engineer`](Leadtools/src/tools/civil_engineer) |
| **REAL_ESTATE** | 4 | `rental-yield-calculator`, `cap-rate-calculator`, `property-appreciation-calculator`... | [`Leadtools/src/tools/real_estate`](Leadtools/src/tools/real_estate) |
| **MATHEMATICS** | 4 | `quadratic-equation-solver`, `gcd-lcm-calculator`, `standard-deviation-calculator`... | [`Leadtools/src/tools/mathematics`](Leadtools/src/tools/mathematics) |
| **PHYSICAL_FITNESS** | 4 | `one-rep-max-calculator`, `heart-rate-zones-calculator`, `body-fat-navy-calculator`... | [`Leadtools/src/tools/physical_fitness`](Leadtools/src/tools/physical_fitness) |
| **TOTAL** | **273** | *See live registry for exact executionMode per tool* | 30 Active Suites |

<!-- END_CATEGORY_TABLE -->

> **Source of truth (2026-12-18 audit + wave 1):** `npm run check:catalog` in `Leadtools/`.
> 273 tool definitions across 30 active categories. Each tool page states its `executionMode`
> (client / hybrid / server / external-api / ai); do not assume every tool is 100% local.

> 📖 **Browse the complete tools catalog with detailed descriptions in [TOOLS_DIRECTORY.md](TOOLS_DIRECTORY.md).**

---

## 📂 Project Repository Structure

```
Tools_wesbite/
├── .github/
│   └── workflows/
│       └── update-graph.yml       # Automated CI workflow to update graph & tool docs
├── docs/                          # Architecture & design documentation
├── scripts/
│   └── generate-codebase-graph.mjs# Live codebase graph & metrics generator
├── Leadtools/                        # Next.js 16 core web application
│   ├── public/                    # Static assets, icons, fonts, llms.txt
│   ├── scripts/
│   │   └── generate-tool-docs.mjs # Tool definition parser & markdown doc generator
│   ├── src/
│   │   ├── app/                   # App Router pages (/tool/[slug], /ai-tools, /[category])
│   │   ├── components/            # UI components, layout, header, footer, shell
│   │   ├── lib/                   # Utilities, AI directory data, dynamic component map
│   │   └── tools/                 # 206+ modular tool components & *.definition.ts files
│   │       ├── ai/                # AI generators, prompts, schema tools
│   │       ├── audio/             # Audio converters, trim, pitch, BPM
│   │       ├── calculators/       # Math, finance, health, time calculators
│   │       ├── color/             # Color picker, converter, contrast, palettes
│   │       ├── converters/        # File, unit, number, encoding converters
│   │       ├── developer/         # JSON, SQL, Base64, RegEx, diff checkers
│   │       ├── image/             # Resizer, crop, filters, SVG, ICO, WebP
│   │       ├── pdf/               # Merge, split, compress, watermark, rotate
│   │       ├── productivity/      # Timers, boards, signatures, notes
│   │       ├── text/              # Word count, case converter, lorems, slugify
│   │       └── video/             # FFmpeg WASM video trimmer, crop, reverse, GIF
│   ├── package.json               # Next.js dependencies & scripts
│   └── tsconfig.json              # TypeScript strict configuration
├── .gitignore                     # Git exclusion rules
├── ARCHITECTURE.md                # In-depth architectural design & data flow
├── CHANGELOG.md                   # Release history & feature log
├── CONTRIBUTING.md                # Guide to adding new tools & submitting PRs
├── DEPLOYMENT.md                  # Production deployment guide (Vercel, Netlify, Docker)
├── github.bat                     # 1-Click Git push & sync script for Windows
├── package.json                   # Root monorepo workspace orchestration
├── PROJECT_STRUCTURE.md           # Deep dive into folder architecture & file roles
├── README.md                      # Flagship presentation documentation (this file)
├── ROADMAP.md                     # Upcoming features, PWA, local AI models
├── SECURITY_AND_PRIVACY.md        # Detailed security & client-side privacy audit
└── TOOLS_DIRECTORY.md             # Complete alphabetical directory of all 206 tools
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.18.0 or higher
- **npm**, **pnpm**, or **yarn**

### 1. Clone the Repository
```bash
git clone https://github.com/daniyal44/Tools_wesbite.git
cd Tools_wesbite
```

### 2. Install Dependencies
You can install dependencies for the Next.js app:
```bash
cd Leadtools
npm install
```

### 3. Start the Development Server
From the root directory:
```bash
npm run dev
# or from inside /Leadtools:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🛠️ Adding a New Tool (3 Simple Steps)

Leadtools is designed to make contributing new tools effortless:

1. **Create the Tool Definition** (`Leadtools/src/tools/<category>/my-tool.definition.ts`):
   Define tool metadata, SEO descriptions, keywords, and FAQs.
2. **Create the Tool Component** (`Leadtools/src/tools/<category>/my-tool.tsx`):
   Build your interactive React component using Tailwind CSS and local state.
3. **Register the Tool**:
   Export it in `Leadtools/src/tools/<category>/index.ts` and register dynamic import in `Leadtools/src/lib/tools/component-map.tsx`.

Run doc generator:
```bash
npm run docs:all
```
Your tool will automatically appear in the catalog, search index, sitemap, and architecture graphs!

---

## 📚 Complete Documentation Suite

| Document | Purpose |
|:---|:---|
| ⚠️ [**UNIVERSAL_RULE.md**](UNIVERSAL_RULE.md) | **Permanent preservation law — Zero deletion invariant for project and code** |
| 👑 [**CONTRIBUTORS.md**](CONTRIBUTORS.md) | Lead architect & author profile (**Muhammad Daniyal @daniyal44**) |
| 🌟 [**FEATURES.md**](FEATURES.md) | Exhaustive breakdown of all platform features, search, routing, and workspaces |
| 🎨 [**DESIGN_SYSTEM.md**](DESIGN_SYSTEM.md) | Design tokens, dark/light themes, typography, spacing, and component styling |
| 🔘 [**BUTTONS_AND_CONTROLS.md**](BUTTONS_AND_CONTROLS.md) | Comprehensive catalog of all buttons, inputs, modals, sliders, and controls |
| ⚙️ [**FUNCTIONS_AND_ENGINES.md**](FUNCTIONS_AND_ENGINES.md) | Technical reference for FFmpeg WASM, Canvas 2D math, PDF-Lib, and Web Crypto |
| 🏛️ [**ARCHITECTURE.md**](ARCHITECTURE.md) | In-depth architectural breakdown, sequence diagrams, and dynamic codebase graphs |
| 🗂️ [**PROJECT_STRUCTURE.md**](PROJECT_STRUCTURE.md) | Detailed directory conventions, file roles, and monorepo design |
| 🧰 [**TOOLS_DIRECTORY.md**](TOOLS_DIRECTORY.md) | Complete master catalog of tools across 23 active categories (counts may lag; run `npm run docs:catalog`) |
| 🤝 [**CONTRIBUTING.md**](CONTRIBUTING.md) | Step-by-step contribution guide, code standards, and PR instructions |
| 🔒 [**SECURITY_AND_PRIVACY.md**](SECURITY_AND_PRIVACY.md) | Client-side execution proof, WASM sandbox, zero-cloud architecture |
| 🖥️ [**DESKTOP.md**](DESKTOP.md) | **Cross-platform desktop application guide (Windows, macOS, Linux)** |
| 🚢 [**DEPLOYMENT.md**](DEPLOYMENT.md) | Production setup for Vercel, Netlify, Cloudflare, and Docker |
| 🗺️ [**ROADMAP.md**](ROADMAP.md) | Future milestones: PWA offline support, WebGPU local models |
| 📜 [**CHANGELOG.md**](CHANGELOG.md) | Version history and milestone documentation |

---

## 💻 Tech Stack & Open Source Libraries

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server-Side Rendering & Static Generation)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Video & Audio Processing**: [`@ffmpeg/ffmpeg`](https://ffmpegwasm.netlify.app/) (WebAssembly build of FFmpeg)
- **PDF Manipulation**: [`pdf-lib`](https://pdf-lib.js.org/) & [`pdfjs-dist`](https://mozilla.github.io/pdf.js/)
- **Image Conversion**: [`heic2any`](https://github.com/alexcorvi/heic2any) & HTML5 Canvas API
- **QR Code Engine**: [`qrcode`](https://github.com/soldair/node-qrcode)
- **Validation**: [Zod](https://zod.dev/)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

<div align="center">
  <b>Built with ❤️ by Muhammad Daniyal (<a href="https://github.com/daniyal44">@daniyal44</a>)</b>
</div>
