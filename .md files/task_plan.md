# Task Plan: Toolify.ai Full Integration & Search Engine Benchmark Completion

## Goal
Build a genuinely useful tools ecosystem across many categories, with real browser-side tools, correct wiring, and honest documentation.

## Latest Phase: New Browser-Side Tools (keyword_research, website_auditing, aeo_tools, geo_tools)
- [x] Phase NEW-1: Replace placeholder/empty category implementations with real tools.
  - `keyword_research`: Keyword Idea Generator, Keyword Density Checker
  - `website_auditing`: Broken Link Checker, Redirect Checker, Indexability Checker
  - `aeo_tools`: AEO Answer Readiness Checker, AEO FAQ Builder, Direct Answer Snapshot
  - `geo_tools`: GEO Entity Prompt Tester, GEO Citation Prompt Tester, AI Search Readiness Checklist
  - Add matching `.definition.ts` + `.tsx` files per tool.
  - Add matching category `index.ts` imports.
  - Add matching `component-map.tsx` dynamic entries.
  - Add matching `tool-icon.tsx` icon entries.
- [x] Phase NEW-2: Verification & Testing
  - `npm run typecheck` — 0 errors
  - `npm run lint` — 0 errors (121 pre-existing warnings)
  - `npm run check:catalog` — 245 tools / 245 entries / 23 categories / 0 errors / 1 pre-existing warning
  - `npm run build` — succeeded; all 11 new tool pages generated as static HTML/RSC with `.meta`
  - `node --test tests/new-tools.test.mts` — 19/19 helper smoke tests pass
  - `node --test tests/language.test.mts` — 12/12 pass
  - `node scripts/generate-tool-docs.mjs` — 245 tool docs, 0 duplicate slugs
  - `tests/new-tools.test.mts` — added typed deterministic helper smoke tests for the new tools

## Notes
- The project's `npm run test` currently only runs `tests/language.test.mts`. The new smoke file `tests/new-tools.test.mts` can be run directly with `node --test` and should be added to the test harness later.
- The new tools are honest in scope: they run in the browser, reflect the input, and do not claim live search data or AI model calls where none exist.
