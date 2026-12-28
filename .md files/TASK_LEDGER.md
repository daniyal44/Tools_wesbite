# Task Ledger

Statuses: `NOT_STARTED` · `IN_PROGRESS` · `DONE` · `BLOCKED` · `NEEDS_APPROVAL`

`DONE` requires evidence recorded in the Evidence column. "Code written" is not
`DONE` when the change has not been built or deployed — those are marked
`IN_PROGRESS` with the remaining step named.

| ID | Task | Status | Evidence | Owner action |
|---|---|---|---|---|
| T-01 | Project discovery (framework, routes, registry, config) | DONE | `PROJECT_STATE.md` §1, §3 | — |
| T-02 | GSC export parsed, baseline recorded | DONE | `MASTER_SEO_AUDIT.md` §2–3 | — |
| T-03 | Query→page analysis | DONE (inferred mapping) | `GSC_QUERY_PAGE_ANALYSIS.csv`; mapping is inference, flagged | Verify in GSC UI |
| T-04 | Retired `/articles/*` → exact tool redirects | IN_PROGRESS | `src/app/articles/[slug]/route.ts` | build + deploy |
| T-05 | Retired `/blog/*` handled (hub retired, slug → profile) | IN_PROGRESS | `next.config.ts`, `src/app/blog/[slug]/route.ts` | build + deploy |
| T-06 | Sitemap reconciliation | IN_PROGRESS | `src/app/sitemap.ts` rewritten; expected 567 URLs | deploy, then `verify:deploy` |
| T-07 | robots.txt correction | IN_PROGRESS | `public/robots.txt` rewritten | deploy, then fetch once cache clears (1 h) |
| T-08 | Delete 314 blog stubs + `page.tsx` + `robots.ts` + 4 regenerators | BLOCKED | `scripts/prune-blog-stubs.mjs` written; nothing deleted | run `node scripts/prune-blog-stubs.mjs --yes` |
| T-09 | Build / lint / typecheck | BLOCKED | no shell on host | install Git for Windows |
| T-10 | Post-deploy verification (`verify:deploy`) | BLOCKED | `scripts/verify-deploy.mjs` exists, never run | after deploy |
| T-11 | 234-URL non-indexed register | BLOCKED | `NON_INDEXED_URL_REGISTER.csv` seeded with 12 evidenced rows only | export Page Indexing report |
| T-12 | Tool-page de-boilerplating | IN_PROGRESS | `src/components/tools/tool-page.tsx`; derived copy block, `howToSteps`, `generatedFaqs` | build; validate schema in Rich Results Test |
| T-13 | Aspect-ratio anchor section | IN_PROGRESS | `src/tools/images/aspect-ratio-calculator.tsx` | build + deploy |
| T-14 | Metadata audit across all page types | DONE (audit) | `SEO_METADATA_AUDIT.csv` | — |
| T-15 | 208 titles over 60 chars | IN_PROGRESS | `clampTitle()` in `src/lib/seo/meta.ts`, applied in `src/app/tools/[category]/[slug]/page.tsx`; measurement script `scripts/audit-tool-titles.mjs` (`npm run audit:titles`) | run the audit, then build (T-09); source strings left unchanged |
| T-16 | Competitor gap report | DONE | `COMPETITOR_GAP_REPORT.md` (2 competitors fetched live; no rank data) | connect a rank source for positions |
| T-17 | New tool opportunities (weighted shortlist) | DONE (research) | `NEW_TOOL_OPPORTUNITIES.csv` | approve which to build |
| T-18 | Speech-to-text: file-upload transcription | NEEDS_APPROVAL | `COMPETITOR_GAP_REPORT.md` §4; biggest cluster (~360 impressions, 785-impression page) | approve scope; it needs a server or WASM model |
| T-19 | AdSense compliance audit | DONE | `ADSENSE_COMPLIANCE_AUDIT.md` | supply ads.txt line |
| T-20 | ads.txt verification | BLOCKED | publisher ID known (`ca-pub-5869892726772309`) but the account's exact line is not | owner pastes ads.txt content |
| T-21 | CMP for EEA/UK/CH | NEEDS_APPROVAL | `ADSENSE_COMPLIANCE_AUDIT.md` §5 | pick a certified CMP |
| T-22 | GA4 event plan | DONE (plan) | `GA4_EVENT_PLAN.md`; nothing implemented | approve analytics + consent |
| T-23 | Domain strategy | DONE (proposal) | `DOMAIN_STRATEGY.md`; no DNS/domain change | approve or reject |
| T-24 | Single source of truth for counts | DONE | `PROJECT_STATE.md` §3 (213 / 18 / 305 / 23 / 1) | — |
| T-25 | Base URL hardcoded in one page | IN_PROGRESS | fixed: `src/app/tools/[category]/[slug]/page.tsx:34` now reads `process.env.NEXT_PUBLIC_BASE_URL` with the Netlify origin as fallback — all six URL sources now agree | build (T-09) |
| T-26 | IndexNow after sitemap change | NOT_STARTED | `scripts/submit-indexnow.mjs` exists | run post-deploy |
| T-27 | International / language opportunity | DONE (analysis) | `MASTER_SEO_AUDIT.md` §8; no translated pages created | none |
| T-28 | AI-directory pricing/feature verification (top 25) | DONE (7 unverified) | `AI_PROFILE_AUDIT.csv`: 18 of 25 verified — 13 corrected (27 field edits across 15 profiles), 2 partial, 3 consistent; 7 still unverified: janitor, hugging-face, nomi, chai, blackbox, finchat, gamma | re-check those 7 when their pricing pages render; do not guess values |
| T-29 | Badge/embed link-spam review | DONE (assessment) | `MASTER_SEO_AUDIT.md` §9 | — |
| T-30 | Deploy to production | NEEDS_APPROVAL | — | explicit approval |

## Rules for this ledger

- Never flip a row to `DONE` on the strength of a written file alone.
- Any new task gets the next free ID; do not renumber.
- When a `BLOCKED` row unblocks, record the command that proved it.
