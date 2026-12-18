# 🏛️ Leadtools — System Architecture & Codebase Graph

> **Live Production Website**: [https://leadtools.netlify.app/](https://leadtools.netlify.app/)  
> **Source Repository**: [https://github.com/daniyal44/Tools_wesbite](https://github.com/daniyal44/Tools_wesbite)  
> **Status note (2026-12-18):** This legacy architecture document may lag the live code. Current
> snapshot: 245 tools / 23 active categories; icon pipeline migration and expansion plan are in
> `Leadtools/.md files/MASTER_PROMPT_EXPANSION.md`. Every tool page shows its real `executionMode`
> (client / hybrid / server / external-api / ai) — do not assume all are 100% in-browser.

---

## 📊 Live Codebase Architecture Graph

The diagram below reflects the live architecture of the codebase and updates automatically via our CI/CD pipeline whenever tools, definitions, or modules are added or modified.

<!-- BEGIN_DYNAMIC_CODEBASE_GRAPH -->
```mermaid
%% Dynamic Codebase Graph — snapshot 2026-12-18 (245 tools across 23 categories; see root README for live graph)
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

    subgraph ToolCategories["Active Tool Suites (245 In-Browser Tools, 23 Categories)"]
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
        CAT_Other["🛠️ Other active categories (49 tools)"]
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

## 📁 Active Tool Category Distribution

<!-- BEGIN_CATEGORY_TABLE -->
| Category | Tool Count | Sample Tools | Directory |
|:---|:---:|:---|:---|
| **IMAGE** | 38 | `ascii-art-generator`, `aspect-ratio-calculator`, `avif-to-jpg`... | [`Leadtools/src/tools/image`](Leadtools/src/tools/image) |
| **DEVELOPER** | 27 | `base64`, `chmod-calculator`, `code-minifier`... | [`Leadtools/src/tools/developer`](Leadtools/src/tools/developer) |
| **TEXT** | 21 | `bionic-reading-converter`, `bulk-find-replace`, `bulk-text-case-converter`... | [`Leadtools/src/tools/text`](Leadtools/src/tools/text) |
| **CALCULATORS** | 19 | `age-calculator`, `average-calculator`, `bmi-calculator`... | [`Leadtools/src/tools/calculators`](Leadtools/src/tools/calculators) |
| **AI** | 17 | `ai-article-writer`, `ai-bio-generator`, `ai-business-name-generator`... | [`Leadtools/src/tools/ai`](Leadtools/src/tools/ai) |
| **VIDEO** | 17 | `crop-video`, `cut-video`, `gif-to-mp4`... | [`Leadtools/src/tools/video`](Leadtools/src/tools/video) |
| **SEO** | 11 | `hashtag-generator`, `hreflang-generator`, `keyword-density-analyzer`... | [`Leadtools/src/tools/seo`](Leadtools/src/tools/seo) |
| **CONVERTERS** | 10 | `binary-text-converter`, `currency-converter`, `data-size-converter`... | [`Leadtools/src/tools/converters`](Leadtools/src/tools/converters) |
| **PDF** | 9 | `crop-pdf`, `pdf-merge-split`, `pdf-metadata-editor`... | [`Leadtools/src/tools/pdf`](Leadtools/src/tools/pdf) |
| **AUDIO** | 8 | `audio-speed-changer`, `audio-trimmer`, `metronome`... | [`Leadtools/src/tools/audio`](Leadtools/src/tools/audio) |
| **DATE-TIME** | 6 | `date-difference-calculator`, `timestamp-converter`, `timezone-converter`... | [`Leadtools/src/tools/date-time`](Leadtools/src/tools/date-time) |
| **GENERATORS** | 6 | `barcode-generator`, `bulk-qr-generator`, `password-generator`... | [`Leadtools/src/tools/generators`](Leadtools/src/tools/generators) |
| **PRODUCTIVITY** | 6 | `bulk-rename`, `coin-flip`, `pomodoro-timer`... | [`Leadtools/src/tools/productivity`](Leadtools/src/tools/productivity) |
| **COLOR** | 5 | `color-contrast-checker`, `color-converter`, `color-generator`... | [`Leadtools/src/tools/color`](Leadtools/src/tools/color) |
| **BUSINESS** | 4 | `price-estimator`, `resume-cv-builder`, `profit-loss-calculator`... | [`Leadtools/src/tools/business`](Leadtools/src/tools/business) |
| **MARKETING** | 4 | `utm-builder`, `bulk-email-generator`, `social-video-downloader-helper`... | [`Leadtools/src/tools/marketing`](Leadtools/src/tools/marketing) |
| **EDUCATION** | 3 | `gpa-calculator`, `assignment-writing-helper`, `handwriting-generator`... | [`Leadtools/src/tools/education`](Leadtools/src/tools/education) |
| **SECURITY** | 2 | `hmac-generator`, `password-strength`... | [`Leadtools/src/tools/security`](Leadtools/src/tools/security) |
| **TOTAL** | **245** | *See tool pages for executionMode* | 23 Active Suites |

<!-- END_CATEGORY_TABLE -->

---

## 🧩 Architectural Layers

The Leadtools platform is structured into four distinct, decoupled layers:

```
┌─────────────────────────────────────────────────────────────────┐
│                       1. Presentation Layer                     │
│   Next.js 16 App Router • Tailwind CSS v4 • Lucide React Icons  │
│   Theme Provider • Fullscreen Playground Shell • Dynamic Views  │
├─────────────────────────────────────────────────────────────────┤
│                       2. Orchestration Layer                    │
│   Dynamic Component Map (Lazy Imports) • Registry Definition    │
│   Universal Route Engine (/tool/[slug]) • Search & Filter State │
├─────────────────────────────────────────────────────────────────┤
│                       3. Processing Core                        │
│   WebAssembly (FFmpeg) • PDF-Lib • HTML5 Canvas • Web Audio     │
│   Web Crypto API • QR Engine • Zod Schema Validation            │
├─────────────────────────────────────────────────────────────────┤
│                       4. Persistence & Cache                    │
│   Browser IndexedDB • LocalStorage • SessionStorage             │
│   Zero External Server Dependencies • 100% Offline Capable      │
└─────────────────────────────────────────────────────────────────┘
```

### 1. Presentation & Routing Layer (`Leadtools/src/app`)
- **Universal Route (`/tool/[slug]/page.tsx`)**: Every tool shares a standardized, high-performance container with dedicated SEO metadata, OpenGraph tags, Breadcrumb JSON-LD, and FAQ schema.
- **Category Portals (`/[category]/page.tsx`)**: Curated hubs aggregating tools by discipline with live filtering, tag search, and quick launch.
- **AI Frontier Directory (`/ai-tools`)**: Dynamic alphabetical index (A through Z) cataloging frontier AI tools and services.

### 2. Tool Definition & Registry Layer (`Leadtools/src/tools`)
Every tool adheres to a strict contract defined by its `*.definition.ts` file:
```typescript
export interface ToolDefinition {
  id: string;              // Unique identifier (e.g., 'image-resizer')
  slug: string;            // URL slug matching route (/tool/image-resizer)
  name: string;            // User-friendly display title
  category: ToolCategory;  // e.g., 'image', 'developer', 'pdf', 'video'
  subcategory: string;     // Fine-grained grouping
  icon: string;            // Lucide icon identifier
  shortDescription: string;// Concise card description
  longDescription: string; // Exhaustive SEO & instructional overview
  features: string[];      // Bullet highlights
  keywords: string[];      // Search indexing terms
  faq: Array<{ question: string; answer: string }>;
}
```

### 3. Dynamic Component Loader (`Leadtools/src/lib/tools/component-map.tsx`)
- Heavy processing libraries (e.g., `@ffmpeg/ffmpeg`, `pdf-lib`) are **never bundled in the main bundle**.
- Each tool component is loaded on-demand via `next/dynamic` with `ssr: false`, ensuring instant initial page loads (<100ms FCP) and minimal JavaScript payload.

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Router as Next.js App Router
    participant Engine as Universal Shell (/tool/[slug])
    participant Loader as Dynamic Component Map
    participant WASM as WebAssembly / Canvas Engine

    User->>Router: Navigates to /tool/video-to-gif
    Router->>Engine: Resolve tool metadata from *.definition.ts
    Engine-->>User: Render Shell, SEO, Breadcrumbs & Skeleton
    User->>Engine: Interacts with Tool Playground
    Engine->>Loader: Lazy load tool component on demand
    Loader->>WASM: Initialize FFmpeg / Canvas Worker in Browser
    WASM-->>Engine: Stream progress & deliver converted blob
    Engine-->>User: Trigger instant browser download (0 server uploads)
```

---

## 🔒 Security & Privacy Model

```mermaid
flowchart LR
    subgraph ClientSandbox["Browser Sandboxed Environment (User Device)"]
        FileSelect["User Selects File"] --> Memory["In-Memory Blob / Buffer"]
        Memory --> Engine["Local WebAssembly / Canvas / PDF Worker"]
        Engine --> Output["Processed Output / Direct Download"]
    end

    subgraph Internet["External Cloud Servers"]
        ZeroServers["NO Files Transferred (0 Bytes)"]
    end

    ClientSandbox -. No Network Traffic .-> Internet

    classDef secure fill:#064e3b,stroke:#10b981,color:#ecfdf5;
    classDef blocked fill:#450a0a,stroke:#f87171,color:#fef2f2;
    class ClientSandbox secure;
    class Internet blocked;
```

1. **Zero Cloud Uploads**: Files never leave user RAM. Processing occurs via WebAssembly, Web Audio API, Canvas 2D, or pure TypeScript algorithms.
2. **CSP Hardening**: Strict Content Security Policy preventing unauthorized script injections or external exfiltration.
3. **Ephemeral State**: Refreshing or closing the tab instantly clears all file blobs and buffers from memory.

---

## 🔄 Dynamic Graph Automation

To keep this document synchronized with the growing tool ecosystem:
- **Local Hook**: [`github.bat`](github.bat) triggers `node scripts/generate-codebase-graph.mjs` before committing.
- **CI Workflow**: [`.github/workflows/update-graph.yml`](.github/workflows/update-graph.yml) validates and updates diagrams on every push to `main`.
