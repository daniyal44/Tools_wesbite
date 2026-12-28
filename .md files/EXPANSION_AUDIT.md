# Expansion audit — 2026-12-18 (honest snapshot)

This is the read-only audit that preceded the expansion plan in
[`MASTER_PROMPT_EXPANSION.md`](./MASTER_PROMPT_EXPANSION.md). Nothing in the repository was
deleted or refactored during this audit; counts come from parsing the definition files.

## Registry snapshot

| Metric | Value | How counted |
|---|---:|---|
| Tool definition files | 245 | `Leadtools/src/tools/**/*.definition.ts` |
| Active categories (with ≥1 tool) | 23 | `category:` field in each definition |
| Category definitions (incl. reserved) | 63 | `Leadtools/src/lib/tools/categories.ts` |
| AI directory listings | 305 | `Leadtools/src/lib/ai-directory/database.ts` |
| AI directory categories | 23 | `Leadtools/src/lib/ai-directory/categories.ts` |
| Definitions with `icon: '@/icons/...'` | 245 | regex scan of definitions |
| `src/icons/` directory exists | No | checked `Leadtools/src/icons` |
| `Leadtools/icons/` SVG files | 798 | `find icons -name '*.svg'` |
| `Leadtools/icons/` category folders | 105 | `ls icons` |
| `Leadtools/public/icons/` files | 1 (`icon.png`) | checked `public/icons` |

### Tools per active category

| Category | Tools |
|---|---:|
| image | 39 |
| developer | 30 |
| calculators | 22 |
| text | 22 |
| ai | 17 |
| video | 17 |
| seo | 14 |
| converters | 11 |
| pdf | 11 |
| audio | 8 |
| productivity | 8 |
| generators | 7 |
| date-time | 6 |
| color | 5 |
| business | 4 |
| marketing | 4 |
| translation | 4 |
| aeo_tools | 3 |
| education | 3 |
| geo_tools | 3 |
| website_auditing | 3 |
| keyword_research | 2 |
| security | 2 |
| **Total** | **245** |

## Critical findings

1. **Icon paths cannot resolve.** Every definition sets `icon: '@/icons/<category>/<slug>.svg'`.
   `Leadtools/tsconfig.json` maps `@/*` to `./src/*`, but no `src/icons/` exists. Icons live in
   `Leadtools/icons/` (project root) and are not copied to `public/`. `tool-icon.tsx` passes the
   string straight into `next/image`, so the browser receives an unusable `@/icons/...` src.
   **Fix:** serve from `public/icons/...` via `/icons/...` (plan §7).
2. **Generated icons are placeholders.** Many SVGs are byte-identical category shapes; e.g.
   `icons/developer/base64.svg` and `icons/developer/json-formatter.svg` share the same content.
   A hash check would show large duplicate groups. They must be replaced with distinct, real icons.
3. **Icon folder taxonomy ≠ category taxonomy.** 105 generated folders include duplicates/synonyms
   (`coding` vs `developer`, `aeo` vs `aeo_tools`, `geo` vs `geo_tools`, `languages` vs `translation`,
   `prompt` vs `ai`, `business` vs `business_management`). The expansion plan consolidates these.
4. **Folder vs declared-category mismatches** (route category is the declared `category:`):
   - `src/tools/developer/prompt-enhancer.definition.ts` → `category: 'ai'`
   - `src/tools/calculators/date-difference-calculator.definition.ts` → `category: 'date-time'`
   - `src/tools/calculators/gpa-calculator.definition.ts` → `category: 'education'`
   - `src/tools/calculators/profit-loss-calculator.definition.ts` → `category: 'business'`
   - `src/tools/converters/timestamp-converter.definition.ts` → `category: 'date-time'`
   - `src/tools/converters/timezone-converter.definition.ts` → `category: 'date-time'`
   - `src/tools/generators/utm-builder.definition.ts` → `category: 'marketing'`
   - `src/tools/productivity/invoice-generator.definition.ts` → `category: 'business'`
   - `src/tools/converters/number-to-words.definition.ts` icon → `@/icons/text/number-to-words.svg`
5. **Near-duplicate intents to review before adding tools:**
   `seo/keyword-density-analyzer` vs `keyword_research/keyword-density-checker`;
   `ai/ai-prompt-generator` vs `developer/prompt-enhancer` (declared `ai`).
6. **Counts are stale in shipped copy:**
   - `public/llms.txt` and `public/llms-full.txt` said 224 tools / 19 categories (patched in this
     documentation pass to 245 / 23).
   - Root `README.md` table said 234 / 19 (patched to 245 / 23).
   - `.md files/TOOLS_CATALOG.md` said 224 / 19 (patched summary to 245 / 23).
   - `.md files/README.md` had 213 / 18 and 206+ (patched snapshot to 245 / 23).
   - `Leadtools/.md files/TOOL_REGISTRY.md` said 224 / 19 (patched).
7. **Blog is retired:** `next.config.ts` redirects `/blog` → `/ai-tools`; `src/app/blog/[slug]/route.ts`
   resolves legacy slugs to AI profiles or `/ai-tools`. `src/app/articles/[slug]/route.ts` redirects
   legacy article slugs to tool pages. A new authored blog hierarchy is specified in plan §9.
8. **Requested categories missing:** the existing 23 active categories cover only part of the user's
   requested list. The canonical mapping and waves (requested → slug → waves) are in plan §5.

## Commands to re-verify (run in `Leadtools/`)

```bash
npm run check:catalog
npm run check:banned-strings
npm run typecheck
npm run lint
npm run build
node scripts/audit-icons.mjs   # added in this pass (read-only)
```

> Note: this audit was done by reading source and counting files directly; the quality-gate commands
> above were not fully executed in the same session due to environment tool-classifier availability.
> Re-run them before/after edits and report real output.
