# 🗺️ Product Roadmap & Vision

> **Live Production Website**: [https://leadtools.netlify.app/](https://leadtools.netlify.app/)  
> **Source Repository**: [https://github.com/daniyal44/Tools_wesbite](https://github.com/daniyal44/Tools_wesbite)

This roadmap outlines the milestones, upcoming features, and long-term vision for **Leadtools**.

---

## 🧭 Project Vision
To build the world's most capable, private, and open-source in-browser utility suite — replacing dozens of fragmented, ad-ridden, paywalled cloud services with an instant, zero-upload local tool OS.

---

## 📌 Milestones & Progress

### 🟢 Phase 1: Foundation & Scale (Completed)
- [x] **Next.js 16 App Router & React 19 Core**
- [x] **245 Interactive Built-in Tools across 23 Active Categories** (Image, Video, Audio, PDF, Dev, Math, AI, Text, SEO, AEO, GEO, Auditing, Keyword Research, Language, …)
- [x] **WebAssembly Engine**: Multi-threaded FFmpeg WASM for in-browser video/audio processing.
- [x] **Dynamic Component Loader**: Lazy loading to preserve fast initial page loads (<100ms FCP).
- [x] **A-to-Z AI Directory**: 305 curated AI products in 23 categories with dedicated profile pages.
- [x] **Single Source of Truth (`*.definition.ts`)**: Programmatic SEO metadata, JSON-LD, FAQs, and sitemaps.
- [x] **Automated Codebase Graph CI**: Dynamic Mermaid diagrams updating on git push.

---

### 🟠 Phase 1.5: Expansion waves, real icons, authored blog (Planned — see `Leadtools/.md files/MASTER_PROMPT_EXPANSION.md`)
- [ ] **Icon pipeline migration**: serve unique per-tool SVGs at `/icons/<category>/<slug>.svg` from `public/icons/`; add `check:icons`.
- [ ] **Category expansion waves**: activate/define the requested categories (science, engineering, real estate,
  home/kitchen, legal/court, safety/education, data, dev/AI tooling, etc.) using the canonical slug map.
- [ ] **Duplicate audit automation**: `check:duplicates` for normalized names/slugs/intents.
- [ ] **Authored blog hierarchy**: `/blog`, `/blog/<sub-blog>`, `/blog/<sub-blog>/<article>`,
  `/blog/<sub-blog>/<article>/<sub-article>` with original, reviewed content, schema, sitemap and RSS.
- [ ] **SEO/AEO/GEO audit**: unique titles/descriptions, schema validation, keyword map, llms.txt sync.

---

### 🟡 Phase 2: Offline PWA & Local Storage (Current Focus)
- [ ] **Full Progressive Web App (PWA)**:
  - Service Worker caching for offline tool execution.
  - Installable on desktop (Windows, macOS) and mobile devices (iOS, Android).
- [ ] **IndexedDB File Vault**:
  - Optional local history and workspace for saved calculations, converted files, and palette favorites.
- [ ] **Batch Processing Queue**:
  - Multithreaded parallel processing for batch image/video conversions.

---

### 🔵 Phase 3: WebGPU & Local In-Browser AI Models
- [ ] **WebLLM Integration**:
  - Run quantized small language models (Phi-3, Gemma-2, Llama-3.2) directly on user GPU via WebGPU.
  - 100% private local summarization, translation, and code explanation.
- [ ] **Whisper WebAssembly**:
  - Real-time client-side speech-to-text transcription without API keys.
- [ ] **Client-Side Optical Character Recognition (OCR)**:
  - Tesseract.js integration for extracting text from images and scanned PDFs.

---

### 🟣 Phase 4: Desktop & Native Distribution
- [ ] **Tauri Desktop Application**:
  - Lightweight (<15MB) native desktop application for Windows, macOS, and Linux.
- [ ] **Chrome & Firefox Browser Extension**:
  - Side-panel quick-launch popup for instant color picking, regex testing, JSON formatting, and unit conversion.

---

## 💡 Proposing New Features & Tools

Have an idea for a utility or improvement?
1. Open an issue on our [GitHub Issues](https://github.com/daniyal44/Tools_wesbite/issues) page using the **Feature Request** template.
2. Read [CONTRIBUTING.md](CONTRIBUTING.md) to learn how to build and submit your own tool.
