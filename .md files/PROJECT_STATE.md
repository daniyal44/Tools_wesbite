# Leadtools SEO Project — State

**Last updated:** 25 November 2026
**Scope:** SEO + AEO + GEO + indexing + CTR + AdSense + competitor intelligence + product
**Repository:** local working copy, project root (Next.js 16.3.8, React 19.2.8, Netlify)

> Read this file first after any restart. It is the authoritative record of what is
> done, what is not, and why. Nothing here is deployed.

---

## 1. Environment — what this session can and cannot do

| Capability | Status |
|---|---|
| Read/inspect project files | **Available** |
| Write/edit project files | **Available** |
| Create documentation and CSV | **Available** |
| Run shell (`bash`) on Windows | **UNAVAILABLE** — `Bash is required but was not found on this Windows system` |
| `npm run build` / lint / typecheck | **UNAVAILABLE** (needs the shell) |
| `git` status / branch / commit / push | **UNAVAILABLE** (needs the shell; `.git/` not present in the project root) |
| Delete or rename files | **UNAVAILABLE** (the file tools cannot delete; included a Node script instead) |
| GSC API, URL Inspection, Page Indexing export | **NOT CONNECTED / NOT SUPPLIED** |
| Ahrefs / OpenSEO / Semrush / Similarweb MCP | **NOT CONNECTED** |
| Live HTML crawl of production | **NOT PERFORMED** (no HTTP client that reaches the site from this session) |
| Browser / Core Web Vitals field data | **NOT AVAILABLE** |

Consequence: every code change described below is **inspection-verified only**. No
build has been run against them in this session.

---

## 2. Data sources actually used

1. **GSC export** `https://leadtools.netlify.app-Performance-on-Search-2026-11-24` —
   7 CSVs, Web search, 13 Oct – 22 Nov 2026. Baseline: **8 clicks / 11,707
   impressions / 0.07 % CTR / avg position ≈ 50.6**.
2. **Tail slice** (query rows 501–1000): 1,130 impressions, 3 clicks, 499
   zero-click queries.
3. **Repository source** — tool registry, AI directory, route handlers, metadata.
4. **Live competitor pages** fetched 25 Nov 2026 (TinyWow, 10015.io) and observed
   SERP composition for the transcription cluster.
5. **Google policy/help documentation** as cited in `ADSENSE_COMPLIANCE_AUDIT.md`
   and `MASTER_SEO_AUDIT.md`.

The **Page Indexing report was never supplied**, so the 234 non-indexed URLs remain
an inference, not an audit (see `NON_INDEXED_URL_REGISTER.csv`).

---

## 3. Verified inventory — single source of truth

Computed from the repository on 25 Nov 2026, replacing the conflicting marketing
claims (213+/305+/11 vs 16 built-in tools).

| Entity | Verified value | How it was counted |
|---|---|---|
| General tools | **213** | 213 `src/tools/**/*.definition.ts` files; `getAllTools()` drives every rendered count |
| General tool categories declared | **62** | `src/lib/tools/categories.ts` top-level keys |
| General tool categories populated | **18** | sitemap builder emits "one entry per tool-category pair (18 categories → 18 URLs)"; `src/app/layout.tsx` copy says 18 |
| AI directory rows | **305** | `name:` occurrences in `src/lib/ai-directory/database.ts` |
| AI directory unique entries | **≤ 305** | `AI_TOOLS_DATABASE` de-duplicates by `name`; the exact post-dedupe length was **not computed** (needs execution) |
| AI categories | **23** | `AI_CATEGORIES` entries in `src/lib/ai-directory/categories.ts` |
| AI-powered built-in tools | **1** | `executionMode: 'ai'` → `src/tools/ai_powered_utilities` (`ai-utility`, requires auth + upload) |
| Analytics product installed | **0** | no `gtag`/`dataLayer`/`analytics` script in `src/`; `src/app/privacy/page.tsx:203` states none is run |
| Ad units rendered | **0** | AdSense loader exists (`src/app/layout.tsx:191`), zero `ins.adsbygoogle` elements |

**Stale claims found:** strings `305`, `16 built-in`, `11 built-in` do **not** exist
anywhere in `src/`. The homepage and AI hub derive their numbers dynamically from
the data, so no hardcoded mismatch is live. The "213+" badge in
`src/app/badges/badge-copy-section.tsx:126` is accurate (exactly 213).

**Open discrepancy:** 62 categories are declared but only 18 are populated. This is
a taxonomy-hygiene issue, not an SEO bug — empty categories are not rendered. Do
not "fix" it by creating tools for empty categories.

---

## 4. Completed work (code in repo, not deployed)

| # | Change | File(s) | Evidence of correctness |
|---|---|---|---|
| 1 | `/articles/<slug>` → exact live tool (308), unknown slug → `/tools` | `src/app/articles/[slug]/route.ts` (new) | inspection: `getToolBySlug` from registry |
| 2 | `/blog/<slug>` → matching AI profile (308), unknown → `/ai-tools` | `src/app/blog/[slug]/route.ts` (new) | inspection |
| 3 | `/blog` hub retired → `/ai-tools`; `/ai-tools/article*` redirects kept | `next.config.ts` | inspection |
| 4 | Sitemap rebuilt: no fake `lastModified`, `/blog` removed, `/badges` added | `src/app/sitemap.ts` | expected 567 URLs (12 + 18 + 23 + 213 + 301); **not counted at runtime** |
| 5 | Static `robots.txt` corrected: `/_next/` unblocked, dead rules removed | `public/robots.txt` | inspection |
| 6 | `/badges` canonical added | `src/app/badges/page.tsx` | inspection |
| 7 | Tool pages de-boilerplated: competitor table → data-handling panel; how-to/FAQ derive from tool flags | `src/components/tools/tool-page.tsx` | inspection only; rendered schema not validated |
| 8 | Aspect-ratio reference anchors (`#16-9` … `#3-2`) | `src/tools/images/aspect-ratio-calculator.tsx` | inspection |
| 9 | Post-deploy verification script | `scripts/verify-deploy.mjs` + `npm run verify:deploy` | **never executed** |
| 10 | One-shot stub pruner | `scripts/prune-blog-stubs.mjs` | **never executed** |

---

## 5. Blocked work

| Task | Blocker | What unblocks it |
|---|---|---|
| Delete 314 `public/blog/*.md`, `src/app/blog/page.tsx`, `src/app/robots.ts`, and the 4 regenerators | No shell; file tools cannot delete | Run `node scripts/prune-blog-stubs.mjs --yes` |
| Build / lint / typecheck verification | No shell | Install Git for Windows (`winget install --id Git.Git -e --source winget`) |
| Deploy and verify 308s, sitemap count, robots | No shell + no deployment authorisation | Explicit deploy approval |
| 234-URL register | No Page Indexing export | Export *Indexing → Pages* to CSV, or grant GSC API access |
| Competitor rankings / volumes | No Ahrefs/OpenSEO/Semrush | Connect one, or accept SERP-composition evidence only |
| AdSense account status, ads.txt publisher ID | No authenticated AdSense | Owner supplies the exact `ads.txt` line |
| EEA/UK/CH consent (CMP) | No CMP in codebase | Owner decision + certified CMP integration |

---

## 6. Immediate next action

1. Run `node scripts/prune-blog-stubs.mjs --yes`, then `npm run build`, then
   `npm run verify:deploy`.
2. Reconcile the four "Not done — cannot" statements in
   `SEO_CHANGELOG.md` §2, `MASTER_SEO_AUDIT.md` §10,
   `ADSENSE_COMPLIANCE_AUDIT.md` §2/§5 and `SEO_QA_REPORT.md` §5 with 314 as the
   real count.
3. Export the Page Indexing report and populate
   `NON_INDEXED_URL_REGISTER.csv` for all 234 URLs — this is the largest remaining
   evidence gap.
4. Only then consider content batches (`TASK_LEDGER.md`, `SEO_MONITORING_PLAN.md`
   Day 7 onward).

Do not start new feature work before step 1 completes: shipping onto an unbuilt
tree risks a broken deploy.
