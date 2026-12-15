# Changelog (canonical)

Chronological record of every change made under this engagement.
**Nothing here is deployed.** No push and no deploy has been performed.

For the reasoning, evidence and per-fix before/after data behind entries 1–6, see
`SEO_CHANGELOG.md` (retained as the detailed narrative). This file is the index of
record; when the two disagree, this file's dates and statuses win.

Status key: `code` = written in the repo · `verified` = checked by inspection ·
`built` = compiled · `live` = deployed. **No entry is `built` or `live`.**

---

## 2026-11-25

### Indexing and redirects

| # | Change | Files | Status |
|---|---|---|---|
| 1 | `/articles/<slug>` 308s to the exact live tool page; unknown slug falls back to `/tools` | `src/app/articles/[slug]/route.ts` (new), `next.config.ts` | code, verified |
| 2 | `/blog/<slug>` 308s to the matching AI profile; unknown slug → `/ai-tools` | `src/app/blog/[slug]/route.ts` (new) | code, verified |
| 3 | `/blog` hub 308s to `/ai-tools` | `next.config.ts` | code, verified |
| 4 | `/ai-tools/article` and `/ai-tools/article/<slug>` keep their redirects to AI profiles | `next.config.ts` | code, verified |
| 5 | Sitemap rebuilt: `/blog` removed, `/badges` added, false `lastModified` dropped, expected 567 URLs | `src/app/sitemap.ts` | code, verified by inspection; **URL count not measured** |
| 6 | `robots.txt` corrected: `/_next/` unblocked, dead `/ai-detection*` rules removed | `public/robots.txt` | code, verified |
| 7 | `/badges` canonical set | `src/app/badges/page.tsx` | code, verified |

### Content quality

| # | Change | Files | Status |
|---|---|---|---|
| 8 | Tool pages de-boilerplated: competitor comparison table replaced with a "how this tool handles your data" panel derived from `executionMode` / `requiresUpload` / `supportsBatch`; how-to steps, FAQ fallbacks and intro copy now derive per tool | `src/components/tools/tool-page.tsx` | code, verified by inspection; rendered schema **not** validated |
| 9 | Aspect-ratio calculator gains a "standard aspect ratio reference" with anchor headings `#16-9`, `#4-3`, `#1-1`, `#9-16`, `#21-9`, `#3-2`, each with an apply-to-calculator button | `src/tools/images/aspect-ratio-calculator.tsx` | code, verified |
| 10 | YouTube/Twitter/OpenGraph images no longer claim "In-Browser" in the caption | `src/components/tools/tool-page.tsx` | code, verified |
| 10a | Tool-page canonical/OG origin now follows `NEXT_PUBLIC_BASE_URL` instead of a hardcoded Netlify URL (the other five URL sources already did) | `src/app/tools/[category]/[slug]/page.tsx:34` | code, verified by re-read |
| 10b | Tool titles clamped to the ~60 char SERP limit: trailing clauses (brand suffix, then qualifiers, then a trailing parenthetical) are dropped so the leading tool/keyword phrase survives; only a single over-long clause is cut, on a word boundary. Applies to all 213 tool pages in one place, including the fallback title | `src/lib/seo/meta.ts` (`clampTitle`), `src/app/tools/[category]/[slug]/page.tsx` | code, verified by re-read; **effect not measured** — run `npm run audit:titles` |

### Tooling

| # | Change | Files | Status |
|---|---|---|---|
| 11 | `npm run verify:deploy` — checks status codes, redirect landing pages, canonical/`noindex`, sitemap membership, robots.txt | `scripts/verify-deploy.mjs`, `package.json` | code; **never executed** |
| 12 | `scripts/prune-blog-stubs.mjs` — one-shot, Node-only remover for 314 stubs + `src/app/blog/page.tsx` + `src/app/robots.ts` + the four regenerators (`blog-generation.yml`, `scripts/generate-blog.mjs`, `src/app/api/blog/generate/route.ts`, the `blog` npm script, the `npm run blog` CI step) | `scripts/prune-blog-stubs.mjs` | code; **never executed** |

### Documentation

| # | Change |
|---|---|
| 13 | `MASTER_SEO_AUDIT.md` — query tail (§6.3), inventory source of truth, transcription-intent correction |
| 14 | `NON_INDEXED_URL_REGISTER.csv` created (12 evidenced rows; 234 URLs still need the Page Indexing export) |
| 15 | `COMPETITOR_GAP_REPORT.md` created as canonical; `COMPETITOR_GAP_ANALYSIS.md` retained as detailed appendix |
| 16 | `DOMAIN_STRATEGY.md`, `GA4_EVENT_PLAN.md`, `PROJECT_STATE.md`, `TASK_LEDGER.md`, `DECISION_LOG.md`, `CHANGELOG.md` created |

---

## Corrections made to earlier records

| Earlier statement | Corrected to | Why |
|---|---|---|
| "~280 blog stubs" (in `SEO_CHANGELOG`, `ADSENSE_COMPLIANCE_AUDIT`, `MASTER_SEO_AUDIT`, `SEO_QA_REPORT`) | **314** | `glob public/blog/*.md` returned exactly 314, including `index.md` |
| "305+ AI tools" (marketing claim) | **305 raw rows, deduped to ≤ 305** | `AI_TOOLS_DATABASE` filters by `name`; exact unique count not computed |
| "16 built-in tools" vs "11 built-in tools" (two homepage claims reported) | **1 AI-powered built-in tool** (`ai-utility`); 213 general browser tools total | source inspection; neither "16" nor "11" exists in `src/` |
| "18 categories" | **18 populated of 62 declared** | `src/lib/tools/categories.ts` declares 62; sitemap emits 18 |

---

## Not yet done

- The pruner has not been run — the 314 stubs, `page.tsx`, `robots.ts` and the four
  regenerators are **all still on disk**.
- No build, lint, typecheck or test run on this host (no shell).
- Nothing deployed; no `verify:deploy` run.
- Tool titles are clamped at render time (`clampTitle`), but the underlying `seo.title` strings in the 208 definitions are unchanged. `npm run audit:titles` has not been run, so the 208 → 0 claim is unverified.
- AI-directory verification: 18 of the top 25 profiles are now verified against vendor pages (25 Nov 2026) — 13 corrected across 27 field edits, 2 partial, 3 already consistent. 7 remain unverified because the page returned 403/429, is JS-only, or publishes no price: janitor, hugging-face, nomi, chai, blackbox, finchat, gamma. See `AI_PROFILE_AUDIT.csv`.
- No CMP for EEA/UK/CH.
- The 234-URL register holds only 12 evidenced rows; the other 222 need the Page
  Indexing export.
