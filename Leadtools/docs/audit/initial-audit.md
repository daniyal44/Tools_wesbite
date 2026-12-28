# LeadTools — Initial Project Audit

Date: 2026-12-28
Scope: read-only audit of the live site and the Leadtools/ Next.js codebase, before large-scale expansion.

---

## 1. Live site

- URL: https://leadtools.netlify.app/
- Title: "LEADTOOLS — Free Online Tools That Run in Your Browser"
- Claimed inventory: 354 tools across 101 categories, browser-local, no signup.
- Homepage sections: hero, featured tools, category grid, AI directory teaser, differentiation (browser-local / no queue / free with ads), on-demand request CTA, footer.
- Observed: site is live, static/SSG-rendered, Arabic/Urdu/RTL aware (language detection tests exist), advertising-separated from tool controls.

## 2. Codebase

- App: Next.js 16.3.8 (App Router), React 19.2.8, TypeScript 5, Tailwind v4, static export/SSG.
- Tool registry: `src/lib/tools/registry.ts` (central Map), categories in `src/lib/tools/categories.ts`, component map in `src/lib/tools/component-map.tsx`.
- Tool sources: `src/tools/<category>/<slug>/*.definition.ts` plus components. 353 definition files, 0 duplicate slugs (generator report).
- Routes: `/tools/[category]`, `/tools/[category]/[slug]`, `/ai-tools`, `/ai-tools/[category]`, `/ai-tools/tool/[slug]`, `/blog/...`, `/categories`, `/search`, `/resources`, `/about`, `/contact`, `/privacy`, `/terms`.
- Build output: 353 tool routes, 101 category routes, blog routes, sitemap/robots/feed/RSS generated. Build succeeds.
- Docs: `docs/tools/<category>/<slug>.md` plus a flat `_by-slug/` mirror; 353 tool docs after regeneration (353 definitions, 0 duplicate slugs).
- Tests: `node --test` — language detection (12 tests), new-tools, wave1-tools.
- Existing guards: `check:catalog`, `check:icons`, `check:seo`, `check:banned-strings`, `verify:sitemap`, `verify:deploy`, `audit-tool-titles`, `test-live-schemas`.

## 3. Verification results (this session)

- `npm run check` (typecheck, lint, catalog, icons, SEO, banned strings, tests): passes. Warnings only: a few `starter` tools have short SEO descriptions (34 chars).
- `npm run build`: passes; 353 tool pages + 101 category pages prerendered.
- `node scripts/generate-tool-docs.mjs`: 353 docs generated, 0 duplicate slugs. (Note: an earlier folder move had emptied `docs/tools/_by-slug`; regeneration restored the mirror.)

## 4. Gaps against the master prompt

1. **Management applications absent.** `/applications/rice-management/` and `/applications/diesel-management/` do not exist. They need a data model, persistence, ledgers, vouchers, reports and export. The site is static/SSG; there is no database or auth layer today. This is the largest architectural decision in the prompt.
2. **Category breadth.** 101 categories exist, but the prompt lists 17 mandatory discovery areas with hundreds of subcategories (engineering, real estate, health/fitness, home/kitchen, language, legal/government, defence, etc.). Many are only partially covered.
3. **Conversion/calculation engine.** Conversions exist per tool, but there is no single audited conversion/calculation registry with formula, units and rounding metadata visible for every calculator.
4. **Documentation depth.** Tool docs exist (353), but feature/page docs (`docs/features/*`, `docs/pages/*`) and the prompt's competitor reports (`docs/competitor-*.md`, `docs/seo/backlink-opportunities.md`, etc.) are not present in the form requested.
5. **Python tooling.** Only `scripts/generate-icons.py` exists. The prompt asks for validation scripts (tools, duplicates, icons, internal links, metadata, sitemap, docs, broken routes, categories, accessibility). The repo already has several Node equivalents, so Python should be added only where it adds value.
6. **Icons.** Central registry and validation exist (`validate-icons`, `generate-real-icons.mjs`). Prompt requirements (licence columns, attribution, GitHub logo asset) need a formal registry audit.
7. **Open-source/GitHub.** LICENSE is Apache-2.0, package metadata is consistent. Need to verify the in-site GitHub contribution section uses the real repo URL and that issue/PR templates and workflows are complete.
8. **Search.** Search exists; prompt asks for autocomplete, filters, recently added/popular from real analytics, keyboard navigation, comparisons. Analytics-dependent features must be labelled as such, not fabricated.
9. **SEO/AEO/GEO.** Technical checks pass; the prompt asks for entity/GEO work, original research and citation hygiene that cannot be claimed without actual research.
10. **Security/privacy.** Client-side tools are a strength (no uploads). Any future management app introduces PII/financial data — needs explicit privacy design and, if multi-user, auth.

## 5. Honest initial score (out of 100)

| Evaluation | Weight | Score | Basis |
|---|---:|---:|---|
| Tool functionality | 15 | 11 | 353 tools build and render; depth/edge cases not exhaustively tested |
| Category coverage | 10 | 5 | 101 categories, but mandatory mega-categories/subcategories mostly incomplete |
| Architecture and scalability | 10 | 8 | Central registry + generator; management apps absent |
| Competitive differentiation | 10 | 4 | No competitor research database yet |
| SEO | 15 | 11 | Technical checks pass; content/keyword/entity work thin |
| AEO | 10 | 6 | Some FAQ/schema; no answer-engine audit |
| GEO | 10 | 5 | No entity/research/citation work |
| UI/UX | 5 | 4 | Professional shell; breadth of pages uneven |
| Security and privacy | 5 | 4 | Client-local strength; no threat model for future apps |
| Performance | 5 | 4 | Build/static output good; no Core Web Vitals run |
| Documentation and open source | 5 | 7 | 353 tool docs, license, CI-ish guards; feature/page/competitor docs missing |
| **Total** | **100** | **62** | Initial, unaudited-per-tool |

This score separates implementation quality from search ranking performance. Rankings are not measured and must not be inferred.

## 6. Recommended execution batches

1. **Foundation integrity (done this turn):** regenerate tool docs, restore `_by-slug` mirror, verify build/checks.
2. **Management apps:** decide persistence (browser-local vs database), then build rice and diesel modules with one shared accounting core.
3. **Conversion/calculation registry:** one data-driven engine with formula/unit/rounding metadata and tests.
4. **Category expansion:** highest-demand categories first (engineering, real estate, health/fitness, home/kitchen, language), deduplicated against existing tools.
5. **Docs/SEO/AEO/GEO:** feature/page docs, competitor research (real, sourced), backlink opportunity list, schema/answer-block audit.
6. **Tooling:** only scripts that add coverage beyond existing Node checks; run full `npm run check:all` and a production build before any deploy claim.

## 7. Constraint

No deployment was performed. No credentials were used. No ranking or citation claims are made.

## 8. Phase 2 status (management applications)

Built and verified in this batch:

- `src/lib/accounting/*` — shared types, moving-average engine, storage, app config.
- `src/components/applications/*` — shared shell, overview, purchases, sales, inventory, parties/ledgers, reports, CSV export, print.
- Routes `/applications/rice-management` and `/applications/diesel-management`, linked in the footer and added to the sitemap.
- `tests/accounting.test.mts` — 6 tests covering purchase/sale flows, receivables, payments without double counting, moving average, opening stock, and expenses/income.
- Docs under `docs/applications/`.

Known limits: single-entry accounting (documented in-app), browser-local storage only (no multi-user sync/auth), and diesel vehicle-wise reporting is represented by the reference field rather than a separate vehicle module. These are intentional first-batch boundaries, not claims of full prompt coverage.

## 9. Batch 3 status (transactions and reconciliation)

Added to both applications:

- Transactions tab: search, type filter, inclusive date range, live count and CSV export of the filtered set.
- Reports: stock reconciliation with editable physical counts, quantity/value variance and totals, using the same moving-average cost as the engine.
- Engine additions: `filterByRange` and `reconcileStock`, covered by 2 new tests (20 total).
- Docs updated for both applications and the shared README.

Verified: typecheck pass, 20 tests pass, build pass, full `npm run check` pass. Still not built: sub-routes, PDF export, diesel vehicle-wise consumption module, multi-user sync, and deployment.

## 10. Batch 4 status (diesel vehicles and fuel usage)

Added:

- Schema v2 with `vehicles` and `fuelUsage`; version 1 local ledgers migrate in memory on load.
- `computeVehicleUsage(vehicles, fuelUsage)` in the shared engine: distance, actual litres, estimated litres, variance and km/L for each base, keeping the two litre figures separate.
- Diesel-only Vehicles tab: add vehicle, add fuel-usage record (end odometer must be >= start), usage history and vehicle-wise summary.
- Reports: vehicle-wise fuel usage table for diesel.
- Tests: 1 new vehicle test (21 total).
- Docs updated for diesel and the shared applications README.

Verified: typecheck pass, 21 tests pass, eslint clean on new/changed files, build pass. Still not built: sub-routes, PDF vouchers/exportable statements, per-vehicle tank-refill linkage, multi-user sync, and deployment.

## 11. Batch 5 status (PDF export and printable statements)

Added:

- `src/lib/accounting/pdf.ts` — client-side A4 table PDF renderer (jsPDF), with page-break handling and column fractions.
- Reports: a printable-statements panel with P&L, balance sheet, party ledgers, stock reconciliation, and (diesel only) vehicle fuel usage. Print uses a print stylesheet that shows only `#printable-statement`; PDF downloads the same data.
- Transactions: choose a transaction to open a printable voucher with line items, party, status and method, plus Print and Download PDF (`#printable-voucher`).
- Print stylesheet in `src/app/globals.css` scoped to the statement/voucher IDs.
- jsPDF added as a runtime dependency; package.json/lockfile updated.
- Docs updated for both applications and the shared README.

Verified: typecheck pass, eslint clean on changed files, build pass, full `npm run check` pass (21 tests). PDF generation is browser-side only; the print/PDF path depends on the browser's print implementation. Still not built: sub-routes, server-side PDF generation, per-vehicle tank-refill linkage, multi-user sync, and deployment.

## 12. Batch 6 status (conversion engine)

Added:

- `src/lib/conversion/engine.ts`: shared, dependency-free engine with length, weight, area, volume, speed, time, pressure, energy, data size and temperature categories. Linear categories use base-unit factors; temperature uses offset conversions.
- `convertValue`, `convertTemperature`, `convertAll`, `getCategory`, `getUnitIds` exports. Invalid category/unit/non-finite input returns `null`.
- Unit converter rewritten to use the engine (removed its hardcoded tables and temperature logic); temperature converter now uses `convertTemperature`.
- `tests/conversion.test.mts`: 8 tests covering exact factors, US/UK volumes, temperature scales, decimal/binary data, invalid inputs and unit lists.
- `docs/conversion-engine.md` with categories, API, limits and test instructions.
- Package test script includes the new suite.

Verified: typecheck pass, eslint clean on changed files, build pass, `npm test` 29 pass (21 prior + 8 conversion). Still not built: compound-unit conversion (density/flow), currency/live rates, a standalone conversion application page, and batch/multi-value conversion mode.

## 13. Batch 7 status (fuel tank calculator + catalog integrity)

Added:

- `src/lib/calculators/fuel-tank.ts` — pure calculation engine for rectangular, vertical-cylinder and horizontal-cylinder tanks, with unit conversion (cm/m/in/ft), fill percentage, litre/m³/mL/US/UK gallon outputs, and optional cost.
- `src/tools/calculators/fuel-tank-calculator.definition.ts` and `.tsx` — dedicated tool with shape/unit controls, result cards, formula, note about partial horizontal tanks, and copy.
- `public/icons/calculators/fuel-tank-calculator.svg` — original icon.
- Registered the definition in `src/tools/calculators/index.ts` and added a component-map entry.
- `tests/fuel-tank.test.mts` — 6 tests: rectangular volume, cylinder equivalence, fill scaling, cost, imperial conversion, invalid input.
- Tool docs regenerated (`docs/tools/calculators/fuel-tank-calculator.md`).

Verified: `check:catalog` reports 354 registered tools / 354 component entries, 0 errors, 1 pre-existing warning (`ai_powered_utilities/index.ts` registers inline without importing definitions). `npm test` 35 pass, typecheck clean, eslint clean on changed files, build exit 0, and `.next/server/app/tools/calculators/fuel-tank-calculator.html` is generated.

Findings/remaining:

- The live Netlify site is still the previous deployment (353-tool registry) until a deploy is authorized/performed; the local build includes the new tool.
- `ai_powered_utilities/index.ts` registers `ai-utility` inline and does not import a definition file; that is the remaining catalog warning. Its AI component also needs a real implementation or a clear unavailable state.
- Paint, tile, mortar and material-estimate calculators are still not built.
- No deployment, commit or push was performed.

## 14. Batch 8 status (paint calculator)

Added:

- `src/lib/calculators/paint.ts` — pure calculation of gross area, openings, net area, paint per coat and total litres, with wall count, coverage, coats and wastage.
- `src/tools/calculators/paint-calculator.definition.ts` and `.tsx` — dedicated tool with inputs, result cards, formula, copy and a note that coverage depends on the paint/surface.
- `public/icons/calculators/paint-calculator.svg` — original icon.
- Registered the definition in `src/tools/calculators/index.ts` and added a component-map entry.
- `tests/paint.test.mts` — 5 tests: base calculation, openings, wastage, zero-paint boundary, invalid inputs.
- Tool docs regenerated (`docs/tools/calculators/paint-calculator.md`).

Verified: `check:catalog` 355 registered / 355 component entries, 0 errors, 1 pre-existing warning (`ai_powered_utilities` inline registration). `check:icons` 355 definitions, 355 unique icon hashes, 0 errors. `npm test` 40 pass, typecheck clean, eslint clean on changed files, build exit 0, and `.next/server/app/tools/calculators/paint-calculator.html` is generated.

Findings/remaining:

- The live Netlify site is still the previous deployment (353-tool registry) until a deploy is authorized/performed; the local build includes the new tool.
- The `ai_powered_utilities` warning and the unimplemented inline `ai-utility` component remain.
- Tile, mortar, concrete, steel and other material calculators are still not built.
- No deployment, commit or push was performed.

## 15. Batch 9 status (tile calculator)

Added:

- `src/lib/calculators/tile.ts` — pure room/tile area calculation, exact tile count, rounded-up quantity with wastage.
- `src/tools/calculators/tile-calculator.definition.ts` and `.tsx` — dedicated tool with room/tile dimensions, wastage, result cards, formula and copy.
- `public/icons/calculators/tile-calculator.svg` — original icon.
- Registered the definition in `src/tools/calculators/index.ts` and added a component-map entry.
- `tests/tile.test.mts` — 4 tests: exact count, fractional rounding, wastage rounding, invalid inputs.
- Tool docs regenerated (`docs/tools/calculators/tile-calculator.md`).

Verified: `check:catalog` 356 component entries, 0 errors, 1 pre-existing warning. `check:icons` 356 definitions, 356 unique icon hashes, 0 errors. `npm test` 44 pass, typecheck clean, eslint clean on changed files, build exit 0, and `.next/server/app/tools/calculators/tile-calculator.html` is generated.

Findings/remaining:

- The live Netlify site is still the previous deployment (353-tool registry) until a deploy is authorized/performed; the local build includes the new tools.
- The `ai_powered_utilities` warning and unimplemented inline `ai-utility` component remain.
- Mortar, concrete, steel and other material calculators are still not built.
- No deployment, commit or push was performed.

## 16. Batch 10 status (prompt tools, master brief, expansion analysis)

Added:

- `src/lib/prompts/quality.ts` — deterministic heuristic prompt-quality assessment (action, context, constraints, format, examples, audience, specifics).
- `src/lib/prompts/injection.ts` — defensive prompt-injection scanner with risk levels, findings and recommendations. It does not generate or improve attacks.
- `src/tools/ai/prompt-quality-checker.definition.ts` / `.tsx` and icon.
- `src/tools/ai/prompt-injection-tester.definition.ts` / `.tsx` and icon.
- Registered both in `src/tools/ai/index.ts` and the component map.
- `tests/prompt-quality.test.mts` (4 tests) and `tests/prompt-injection.test.mts` (5 tests).
- `docs/PROJECT_MASTER_PROMPT.md` — condensed brief for any agent (rules, stack, tool checklist, verification gate, honest scoring).
- `docs/audit/expansion-analysis.md` — snapshot, duplicate/overlap policy, requested-area map, per-tool/content/SEO/security/deployment rules.
- README tool/component counts updated to 358.

Verified: docs generator reports 358 docs and 0 duplicate slugs; `check:catalog` 358 component entries, 0 errors, 1 pre-existing warning; `check:icons` 358 definitions/hashes, 0 errors; `npm test` 53 pass, 0 fail; typecheck clean; eslint clean on changed files; build exit 0; both new HTML routes generated.

Findings/remaining:

- The live Netlify site is still the previous deployment; this is not deployed.
- The `ai_powered_utilities` warning and inline `ai-utility` remain.
- The user's full list is not implemented: thousands of tools, per-word SEO, competitor tool cloning, acquired backlinks, ranking claims, and the full blog/article/sub-article system are not done. Competitor code/assets are not copied; backlinks were not purchased or claimed.
- Next batches: 2–4 coherent tools per batch (code-quality/README/Skills.md, AEO/GEO audit, invoice/voucher, BMR/walking, water-tank/laundry), each with tests/docs/registration and the full gate.
- No deployment, commit or push was performed.

## 17. Batch 11 status (code quality, README, Skills.md generators)

Added:

- `src/lib/developers/code-quality.ts` — heuristic line checks (trailing whitespace, long lines, TODO/FIXME, empty blocks, tab indentation, console.log) with score and line-specific issues.
- `src/lib/developers/readme.ts` — README.md generator with validation and optional sections.
- `src/lib/developers/skills-md.ts` — Skills.md generator with frontmatter, instructions, optional constraints/examples.
- `src/tools/developer/code-quality-checker.definition.ts` / `.tsx`, `readme-generator.definition.ts` / `.tsx`, `skills-md-generator.definition.ts` / `.tsx` and three original icons.
- Registered all three in `src/tools/developer/index.ts` (array and exports) and the component map.
- `tests/code-quality.test.mts` (5) and `tests/developers-generators.test.mts` (6).
- README counts updated to 361; `docs/audit/expansion-analysis.md` updated.

Verified: docs 361 with 0 duplicate slugs; `check:catalog` 361/361, 0 errors, 1 pre-existing warning; `check:icons` 361 unique, 0 errors; `npm test` 64 pass, 0 fail; typecheck clean; eslint clean on changed files; build exit 0; all three HTML routes generated.

Issues fixed during verification: the new definitions were missing from the `developerTools` array (so prerender omitted them), and `CheckScan` is not a lucide-react export (replaced with `ClipboardCheck`).

Findings/remaining: live site still previous deployment; `ai_powered_utilities` warning remains; full requested list, blogs/articles, backlinks/rankings/deploy not done. No commit/push.

## 18. Batch 12 status (contribution docs/CI, BMR, water tank)

Added:

- Root `CONTRIBUTING.md`, issue/PR templates and issue config.
- Root `.github/workflows/ci.yml` and `automatic-updates.yml` with `working-directory: Leadtools`, Node 24, icon/docs checks, catalog/SEO/banned/tests/build/sitemap.
- Root `README.md` updated to 363 tools and a contributing section; `Leadtools/README.md` link updated.
- Moved GitHub metadata from `Leadtools/.github` to the repo root (GitHub does not read workflows under a subfolder).
- `src/lib/fitness/bmr.ts`, `src/lib/calculators/water-tank.ts`, their tools/components/icons/registration/docs, and `tests/fitness-water-tank.test.mts` (7 tests).

Verified: docs 363/0 duplicates; catalog 363/363, 0 errors, 1 pre-existing warning; icons 363 unique, 0 errors; `npm run check` exit 0, 70/70 tests, 0 errors (128 pre-existing ESLint warnings); build exit 0; both new HTML routes generated; CI/config YAML parses.

Findings/remaining: live site/deploy not performed; full requested list/blogs/backlinks/rankings not done; 128 pre-existing lint warnings remain. No commit/push yet.
