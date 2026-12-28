# Competitor Gap Report

**Date:** 25 November 2026 · **Geography:** global English · **Method:** pages fetched
live on 25 Nov 2026; SERP composition observed; Leadtools data from its own GSC export.

**This file is the canonical report.** `COMPETITOR_GAP_ANALYSIS.md` is retained as
the detailed appendix (line-by-line quotations of the fetched pages).

---

## 1. What is evidence, and what is not

**Evidence used:** (a) Leadtools's GSC export — its own impressions, positions and
clicks; (b) competitor pages fetched and read on 25 Nov 2026, quoted below; (c) SERP
*composition* for the transcription cluster (which kinds of result occupy the page).

**Not available, not asserted:** any competitor's organic positions, traffic,
keyword volumes, backlink counts or referring domains. No Ahrefs, OpenSEO, Semrush or
Similarweb connection exists in this session. No number of that kind appears here.

Confidence levels below: **HIGH** = directly observed; **MEDIUM** = observed pattern
inferred to a broader class; **LOW** = hypothesis requiring measurement.

---

## 2. The two SERPs Leadtools actually competes on

| SERP | Leadtools queries (from export) | Who wins it | Leadtools asset |
|---|---|---|---|
| Utility / file-tool | `generate robot.txt` (54), `ascii art generator` (61), `barcode generator 128` (30), `online alarm clock` (35), `csv to json` (25) | TinyWow, 10015.io, PDF24, SmallPDF, online-convert, plus single-purpose sites | 213 browser tools |
| AI product research | `casetext cocounsel` (79), `hugging face review` (45), `se ranking review 2023` (38), `janitor ai` (20), `nomi ai` (20) | Toolify, Futurepedia, There's An AI For That, FutureTools | 301 AI profiles |
| Speech-to-text (spans both) | ~360 impressions combined | Dedicated transcription products + "best free" listicles | one live-mic widget |

---

## 3. Verified competitor observations (HIGH confidence)

### 3.1 TinyWow — `https://tinywow.com/`

- Self-reported **"200+ online tools"**, **"250+ PDF, video, image, file, and AI
  tools"**, 1M active users, 10M files converted, 190+ countries.
- Organisation is **by job**, not file type: PDF (45+), Image (30+), Video (10+),
  AI Write (10+), File (15+).
- **Server-side processing**, disclosed as "All files and text are deleted after 1
  hour".
- Free tier requires **CAPTCHA**; premium removes ads and CAPTCHAs.
- Two different premium prices appeared on the same crawl ($5.99/$4.17 vs
  $15/$10.42 monthly/yearly).

**Read-through:** Leadtools matches TinyWow on tool count (213 vs 200–250) and beats it
on privacy (client-side vs upload-and-store). It loses on file-size headroom,
because server-side tools accept large video/PDF files that a browser tab cannot.

### 3.2 10015.io — `https://10015.io/`

- Self-reported **"290+ online tools"**, "298 tools, sorted into 9 drawers", plus a
  **Product Finder listing 430+ products**.
- Runs **both** a toolbox and a product directory — the same two-directory strategy
  as Leadtools, with more depth on the directory side.
- Distribution: Chrome and Firefox extensions; featured on Product Hunt, YC, Indie
  Hackers, Reddit, SitePoint.
- Deliberately long-tail tool surface (string-art generator, paint-by-numbers,
  pixel-art converter) and a public **Tool Feed** publishing each new tool as a
  dated one-liner.
- Single-developer project since 2020, no sign-up, donation-funded.

**Read-through:** 10015.io is the closest structural analogue. Its advantages are
distribution and a public freshness feed; both are non-content levers Leadtools
currently does not use.

### 3.3 The transcription SERP (largest Leadtools cluster)

Observed composition: dedicated products and listicles — oTranscribe (open-source,
desktop-oriented, on-device), Speechnotes (browser dictation), Otter.ai, Notta,
Descript, MirrorCaption.

Every result does one of two jobs: **transcribe an uploaded recording**, or **dictate
live**. Leadtools's `/tools/audio/voice-to-text` does only the second, yet its title
targets both ("Free Voice to Text & Audio Speech Transcriber"), and the query mix is
mostly the first.

---

## 4. Gap table

| Area | Competitor standard (verified) | Leadtools today | Verdict | Confidence |
|---|---|---|---|---|
| Tool count | TinyWow 200–250+, 10015.io ~298 | **213** | Parity — not a gap | HIGH |
| Category navigation | Job-based drawers ("Solve Your PDF problems") | File-type paths (`/tools/pdf`, `/tools/image`) | Slightly worse intent match | MEDIUM |
| Processing privacy | Upload, delete after 1 h | **In-browser for 213 tools** | **Leadtools is genuinely stronger and does not lead with it** | HIGH |
| File-size ceiling | Server-side, large files fine | Device memory | Real weakness on video/PDF queries | HIGH |
| Speech-to-text | Upload + transcription | Live mic only | **Product gap on the biggest cluster** | HIGH |
| Directory breadth | 430+ products (10015) | 301 profiles | Breadth gap — not fixable by copy | HIGH |
| Finder UX | Product Finder + 225 tags | Filters on `/ai-tools` | Minor | MEDIUM |
| Distribution | Extensions, Product Hunt, YC | None verified | Distribution gap, not an SEO gap | MEDIUM |
| Freshness signal | Dated Tool Feed | None | Cheap to add | MEDIUM |
| Page trust | Bylines, dated updates | "compiled from public information" disclosure | Comparable honesty, less depth | MEDIUM |

---

## 5. Prioritised actions

| # | Action | Why | Effort | Risk | Confidence in benefit |
|---|---|---|---|---|---|
| 1 | Make **"your files never leave your device"** the claim on every tool page and in the tool-page title pattern | Only durable advantage competitors do not have; already true in code | Low | None | MEDIUM-HIGH |
| 2 | Ship **file-upload transcription** (or honestly re-scope the page to dictation only) | ~360 cluster impressions, 785-impression page at position 67; wrong job-to-be-done | High (WASM or server) | Medium (cost, privacy claim) | MEDIUM |
| 3 | Add a **dated tool feed / changelog page** | Freshness + aggregator link target; 10015.io proves the pattern | Low | None | LOW-MEDIUM |
| 4 | Rewrite category intros in **problem language** | 18 category hubs currently open with a one-line description | Low | None | MEDIUM |
| 5 | Fix the **`casetext cocounsel`** profile (position 10.1, 79 impressions, 0 clicks) | Best CTR opportunity in the export | Low | None | MEDIUM-HIGH |
| 6 | Verify **top 25 AI profiles** against vendor sources | 301 profiles compiled from public information; errors are a trust and AdSense risk | Medium | None | MEDIUM |

Actions 1, 3, 4, 5 are safe local work. Action 2 needs approval (cost/privacy
implications). Action 6 needs a verification pass, not code.

---

## 6. Verification backlog for AI profiles

Highest-impression profiles, to be checked vendor-by-vendor (pricing, product vs
company vs model, availability):

`janitor-ai`, `casetext-cocounsel`, `hugging-face`, `nomi-ai`, `chai-ai`,
`vectorizer-ai`, `se-ranking-ai`, `blackbox-ai`, `deepl`, `ironclad-ai`,
`finchat-finance`, `harvey-ai`, `flux-schnell`, `gamma-app`, `chroma-db`,
`perplexity-ai`, `midjourney`, `cursor-ai`, `elevenlabs`, `suno-ai`,
`notion-ai`, `synthesia`, `descript-ai`, `runway-gen3`, `character-ai`.

Rule: if a claim cannot be confirmed on the vendor's official page, label it
"unverified" rather than keeping a confident-sounding guess.

---

## 7. Not measured — stated plainly

- Any competitor's ranking position or traffic: **not measured**.
- Whether Leadtools loses those SERPs because of content, authority, or both:
  **unknown**. At average position ~50 with 8 clicks, authority and content depth
  are both plausible; the export cannot separate them.
- Core Web Vitals of competitor pages: **not measured**.
