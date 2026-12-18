# LeadTools — Global AI Tools Directory & Online Utilities

**Live site:** https://leadtools.netlify.app/

LeadTools is a Next.js + React + TypeScript + Tailwind tools platform. It has two main parts:

1. A curated international AI-tools directory.
2. A growing set of real, browser-side online tools across many categories.

This repo contains both. All in-browser tools run 100% client-side. No user input is sent to a server to do the work.

## Current state

- **Registered tools:** 245
- **Component-map entries:** 245
- **Active categories with tools:** 23
- **Category definitions (incl. reserved slots):** 63
- **AI directory listings:** 305 across 23 categories
- **Icon source archive:** `icons/` (105 category folders, 798 SVGs — many are placeholder shapes)
- **Tool icon wiring:** definitions currently use `@/icons/...` paths; no `src/icons/` exists, so this
  must be migrated to `public/icons/<category>/<slug>.svg` (served at `/icons/...`) as specified in
  [`.md files/MASTER_PROMPT_EXPANSION.md`](./.md%20files/MASTER_PROMPT_EXPANSION.md) §7.
- **Catalog errors:** 0 (run `npm run check:catalog` after changes)
- **Catalog warnings:** 1 (pre-existing in `ai_powered_utilities/index.ts`)
- **Typecheck:** run `npm run typecheck` to verify current state
- **Lint:** run `npm run lint` to verify current state
- **Build:** run `npm run build` to verify current state
- **Tests:** `tests/language.test.mts`, `tests/new-tools.test.mts` (run with `node --test <file>`)

## Expansion plan

The master prompt for adding new tools, real per-tool icons, blog/sub-blog/article/sub-article
architecture, and SEO/AEO/GEO work is in
[`.md files/MASTER_PROMPT_EXPANSION.md`](./.md%20files/MASTER_PROMPT_EXPANSION.md). It contains the
audited current state, requested-category-to-slug mapping, duplicate policy, phased execution waves,
quality gates, and an honest scoring rubric.

A read-only icon audit script is available at `scripts/audit-icons.mjs`:

```bash
node scripts/audit-icons.mjs
```

## What changed recently

Four previously empty or placeholder categories now have real tools:

- **keyword_research**
  - Keyword Idea Generator
  - Keyword Density Checker
- **website_auditing**
  - Broken Link Checker
  - Redirect Checker
  - Indexability Checker
- **aeo_tools**
  - AEO Answer Readiness Checker
  - AEO FAQ Builder
  - Direct Answer Snapshot
- **geo_tools**
  - GEO Entity Prompt Tester
  - GEO Citation Prompt Tester
  - AI Search Readiness Checklist

## What each tool actually is

Every tool in this project has:

- a `.definition.ts` with metadata, SEO, FAQ, and flags
- a `.tsx` component with real client-side logic
- a registration in its category `index.ts`
- a matching dynamic import in `src/lib/tools/component-map.tsx`
- a matching icon entry in `src/components/tools/tool-icon.tsx`

A tool is only fully wired if all five touchpoints are present. Missing one creates a silent gap, not a crash.

## New helper smoke tests

`tests/new-tools.test.mts` contains deterministic regression tests for the helper logic behind the new tools.

The project's `npm run test` currently only runs `tests/language.test.mts`. Run the new file directly with:

```bash
node --test tests/new-tools.test.mts
```

## Docs

- Tool reference docs auto-generated under `docs/tools/`.
- Agent workflow doc: `docs/AGENT_TOOLBOOK.md`.
- Session progress: `docs/progress.md`.
- Task plan: `docs/task_plan.md`.

## Verification

```bash
npm install
node scripts/generate-tool-docs.mjs
npm run typecheck
npm run lint
npm run check:catalog
npm run build
node --test tests/language.test.mts
node --test tests/new-tools.test.mts
```

## Honest note

The build artifacts for the new tools exist locally. The live deploy reachable at `leadtools.netlify.app` currently returns a redirect loop for the new tool paths. That means the new pages are not yet confirmed as live and serving correctly from the deployed site. Update the deploy and re-check the live URLs before claiming they are live.

## License

Apache-2.0
