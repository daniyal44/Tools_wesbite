# LeadTools — Master Prompt (condensed for any agent)

This file is a self-contained brief. It is not a substitute for reading the repository; inspect the code before changing it.

## 1. Mission

LeadTools is a static Next.js/React tools ecosystem at https://leadtools.netlify.app/. The goal is a genuinely useful, licensed, open-source collection of client-side tools, professional applications (rice/diesel management), documentation, and content architecture — not a keyword-spun directory.

## 2. Non-negotiables

- Preserve working functionality. Do not replace a working architecture without a technical reason.
- Implement, do not only plan. Every batch must leave the repository verified.
- Never fabricate functionality, data, statistics, test results, rankings or backlinks.
- Do not copy competitor source code, copyrighted text, brand assets or protected media. Build original functionality and use licensed/original icons.
- Do not add duplicate tools. Check slug, id, component path and icon content before adding.
- Every tool: dedicated route, definition, component, unique icon, registration in the category index, component-map entry, generated docs, tests when it computes, and related tools.
- Every feature/page gets a real Markdown document. Avoid meaningless duplicates.
- Build is not deployment. Do not claim a live update unless deployed and verified.
- No credentials, no guessed logins, no secrets in the repo.

## 3. Stack and structure

- Next.js 16 App Router, React 19, TypeScript, Tailwind v4, static/SSG.
- Tool definitions: `src/tools/<category>/<slug>.definition.ts`.
- Components: `src/tools/<category>/<slug>.tsx` (default export, often client).
- Registry: `src/lib/tools/registry.ts`; category indexes: `src/tools/<category>/index.ts` (import + export array + `registerTools`).
- Component map: `src/lib/tools/component-map.tsx` (dynamic import + loading fallback).
- Icons: `public/icons/<category>/<slug>.svg`, unique content, non-empty valid SVG.
- Docs generator: `node scripts/generate-tool-docs.mjs` → `docs/tools/<category>/<slug>.md`.
- Calculations: pure module under `src/lib/...` with `node --test` coverage.
- Apps: `src/components/applications/*` with shared accounting engine, localStorage persistence, CSV/PDF/print.

## 4. Adding one tool (mandatory order)

1. Choose slug/id/category/sort order; check duplicates in definitions, component map and icons.
2. Extract calculation/logic into a pure module; add tests for normal, boundary and invalid inputs.
3. Add the definition with all registry fields: id, slug, name, short/long description, category, icon, keywords, searchableText, version, execution mode, flags, SEO, FAQ, relatedTools, status, visibility, sortOrder, component.
4. Add the component (client when interactive) with clear inputs, results, formula/notes, errors, copy/export where relevant.
5. Add a unique SVG icon; do not copy another tool's icon.
6. Register: import and append in the category index, export it, add the component-map entry.
7. Regenerate docs; confirm the new doc exists and duplicate slugs are zero.
8. Run: typecheck, ESLint on changed files, full tests, catalog/icons/SEO checks, production build.
9. Verify counts reconcile (registered tools == component entries == definitions), built HTML exists, and docs exist.
10. Report build and live/deploy separately. State the exact counts and commands.

## 5. Content, SEO, AEO/GEO

- One clear H1, unique title/description, canonical, Open Graph, breadcrumbs, structured data where appropriate.
- Answer the user's real question; use original writing, examples and accurate limitations.
- Do not create thin pages for keyword variants. Do not index internal search/filter pages.
- AEO: direct answers, definitions, steps, FAQs, comparison tables where useful.
- GEO: consistent entity, transparent sourcing, author/publishing information, no fake qualifications or citations.
- Internal links must be contextual; related tools should be genuinely relevant.
- Blog/sub-blog/article/sub-article content must be original and maintained; do not spin articles.

## 6. Applications and data

- Rice and diesel apps use a shared accounting engine, browser-local storage, explicit schema/migration, vouchers, ledgers, reconciliation, reports, CSV/PDF/print.
- Keep actual vs estimated consumption separate. Do not double-count or silently overwrite data.
- Document migration, privacy limits and remaining gaps.

## 7. Security/privacy

- Client-side where possible; validate inputs; sanitize rendered content; avoid `dangerouslySetInnerHTML` with user data.
- File tools: size/MIME limits and safe processing; no server-side trust assumptions.
- OAuth integrations only through official flows; never collect passwords or expose tokens.
- Health/legal/defence/location content must be educational, non-diagnostic/non-operational, and privacy-preserving.

## 8. Verification gate

Run at minimum:

```bash
npm run typecheck
npm run check
npm run build
```

`npm run check` includes catalog, icons, SEO, banned strings and tests. Also run the specific new test file. Reconcile counts with the catalog output, not by eye. Confirm the built HTML route exists. If any check fails, the batch is not done.

## 9. Honest scoring

Use the prompt's weights (functionality 15, category coverage 10, architecture 10, differentiation 10, SEO 15, AEO 10, GEO 10, UI/UX 5, security 5, performance 5, docs/OSS 5). Score evidence, not intentions. Separate implementation quality from search ranking performance. Never claim 95+ without the corresponding evidence.

## 10. Delivery report

Include: audit findings, tools/categories added, files/docs updated, commands and exact results, build vs live status, what is partial/not done, blockers/credentials, remaining work, and an honest score.

## 11. Current batch rule

Work in small batches. One batch = one coherent deliverable + docs + tests + gate + report. Do not leave half-registered tools or stale generated docs.
