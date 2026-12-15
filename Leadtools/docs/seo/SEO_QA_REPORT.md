# SEO QA Report

**Date:** 25 November 2026
**Verdict: NOT production-ready to declare "tested".** The repository edits are
internally consistent by inspection, but **no build, typecheck, lint, test or HTTP
check could be executed in this environment** — this machine has no bash/Git Bash,
so `run_terminal_command` refuses every command. Everything below is separated
into what was actually verified and what remains unverified.

---

## 1. Why nothing could be executed

Attempted: `cd "D:/Games/httpsLeadtools.netlify.app-Performance-on-Search-2026-11-24" && wc -l *.csv && …`

Result:

```
Bash is required but was not found on this Windows system.
```

No shell means no `npm run build`, no `tsc`, no `eslint`, no local server, no
`curl`, no git. The GSC CSVs were therefore read with file-reading tools and
analysed by inspection rather than scripted, and the code changes were reviewed by
reading them back.

---

## 2. Verified by inspection

| Check | Result |
|---|---|
| Every edited file re-read after writing | **Pass** — contents match intent, no truncated or malformed JSX/TS |
| `next.config.ts` redirect array is still a single valid `return [...]` | **Pass** |
| Config no longer contains `/articles/:slug` (which would shadow the new handler) | **Pass** |
| Config contains `/blog` → `/ai-tools` but **not** `/blog/:slug` (which would shadow the blog handler) | **Pass** |
| Route handler param signature matches the repo convention (`params: Promise<…>`) | **Pass** — same shape as `tools/[category]/[slug]/page.tsx` |
| `getToolBySlug` exists and is exported from `src/lib/tools/registry.ts` | **Pass** |
| `AI_TOOLS_DATABASE` exists and is exported from `src/lib/ai-directory/database.ts`, each record has `slug` | **Pass** — already used this way in `sitemap.ts` |
| `@/tools` imports definitions only (no React components pulled into a server route) | **Pass** — `src/tools/index.ts` imports category barrels |
| No live navigation link points at `/blog`, so retiring the hub breaks no menu | **Pass** — only stale `.definition.md` design notes mention it |
| `/badges` now has its own `alternates.canonical` | **Pass** |
| No `lastModified` remains in `sitemap.ts`, no unused `now` variable left behind | **Pass** |
| `public/robots.txt` no longer disallows `/_next/` | **Pass** |
| No tool component, API route, ad code, privacy/terms text or AI record was touched | **Pass** |
| No fabricated metrics introduced in any document | **Pass** — every figure traces to a CSV row or is labelled inference |

## 3. NOT verified — must be run before deploying

| Check | Command | Why it matters |
|---|---|---|
| Production build | `npm run build` | Two new route handlers and a rewritten sitemap are compiled for the first time. Watch for a route conflict on `/articles/[slug]` and `/blog/[slug]`. |
| TypeScript | `npx tsc --noEmit` | `Response.redirect` and the `params: Promise<…>` signature are unverified against this project's TS config. |
| Lint | `npm run lint` | `sitemap.ts` lost a variable; confirm nothing unused remains. |
| Sitemap output | `npm run build && npm start`, then `curl -s localhost:3000/sitemap.xml \| grep -c "<url>"` | Confirm the expected **567** URLs (12 static + 18 tool categories + 23 AI categories + 213 tools + 301 AI profiles) and that no `/articles/`, `/blog` or `/ai-tools/article` URL appears. |
| Redirect status codes | `curl -sI localhost:3000/articles/robots-txt-generator` | Expect `308` and `location: /tools/seo/robots-txt-generator`. |
| Legacy review redirect | `curl -sI localhost:3000/blog/janitor-ai` | Expect `308` → `/ai-tools/tool/janitor-ai`. |
| Hub retirement | `curl -sI localhost:3000/blog` | Expect `308` → `/ai-tools`. |
| Canonical correctness | `curl -s localhost:3000/badges \| grep canonical` | Expect `/badges`, not the site root. |
| Robots | `curl -s localhost:3000/robots.txt` | Expect no `/_next/` rule. |
| Tool functionality regression | manual pass on the highest-impression tools | No tool source was modified, so risk is low, but the build is the first compile of the new routes. |

The sitemap and redirect rows above are automated once the build is live:
`node scripts/verify-deploy.mjs` (or `npm run verify:deploy`) fetches the deployed
`sitemap.xml`, checks the URL count and that no retired family is listed, requests
every derived `/articles/*`, `/blog/*` and `/ai-tools/article/*` URL and asserts a
308 to the expected target, then confirms each target returns 200. It exits
non-zero on any failure, so it can gate a deploy.

## 4. Claims in these documents that remain unproven

| Claim | Status |
|---|---|
| "The 234 non-indexed URLs are mainly retired template pages" | **Inference** from `1,093 deployed sitemap URLs − 842 indexed = 251` and the dominant reason "Discovered – currently not indexed". Not confirmed: no Page Indexing export was supplied. |
| "The non-indexed count will fall after deploy" | **Expectation only.** Google controls indexing. Some retired URLs may stay in the report for months as they are recrawled and see the 308. |
| "`/_next/` blocking hurt rendering" | Reasonable and documented by Google, but **not measured** for this site. |
| "File-based transcription is the right next tool" | **Evidence**: ~360 impressions in the query export, 785-impression tool page, SERP composition observed. Demand size and conversion rate remain unmeasured. |
| Competitor rankings/traffic | **Not measured at all.** See `COMPETITOR_GAP_ANALYSIS.md` §Method. |

## 5. Known remaining issues after these edits

1. `public/blog/*.md` (314 files) and `src/app/blog/page.tsx` are unreachable but
   still on disk. No shell here → could not delete. **Owner action.**
2. `src/app/robots.ts` is now dead code shadowed by `public/robots.txt`. Either
   delete one or keep them in sync.
3. The duplicated tool-page blocks are all generated per tool now: the comparison
table became a data-handling panel, and the how-to box and FAQ fallbacks derive
from the tool's flags and category (`src/components/tools/tool-page.tsx`).
Verified by inspection only — the rendered `HowTo`/`FAQPage` output has not been
seen in a browser nor validated with the Rich Results Test.
4. 208 tool titles were over 60 characters. Now clamped at render time by
   `clampTitle()` (`src/lib/seo/meta.ts`), which drops the brand suffix and then
   trailing qualifiers before cutting anything. The underlying `seo.title`
   strings are deliberately untouched. **Not measured** — `npm run audit:titles`.
5. AI directory pricing/features unverified per entry (top 25 should be checked).
6. No consent management platform for EEA/UK/CH ads.
