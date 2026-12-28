# LeadTools Expansion Analysis

Date: 2026-12-28

## 1. Verified snapshot

- Registered tools / component-map entries: 363 (catalog check, 0 errors).
- Categories with tools: 100.
- Tool docs generated: 363, duplicate slugs: 0.
- Icon validation: 363 definitions, 363 unique icon hashes, 0 errors.
- Tests: 70 passing (including prompt, developer-generator, BMR and water-tank suites).
- Production build: passes; new AI pages generate HTML.
- Live Netlify site: previous deployment; not updated in this workspace without authorization.
- Remaining catalog warning: `ai_powered_utilities/index.ts` registers inline without importing a definition file.

## 2. Method

- Searched `src/tools/**/*.definition.ts` for the requested slugs/keywords.
- Ran `npm run check:catalog`, `check:icons`, `npm run check`, and a production build.
- Compared the requested list with definitions, docs and related links.
- Did not treat the user's long list as 300 unique tools: many entries overlap (e.g., tools, generators, calculators, converters) or are sub-features of one tool.

## 3. Duplicate and overlap rule

Before adding anything, check:

1. exact slug/id and component path;
2. icon content hash (the icon validator rejects duplicates);
3. docs and sitemap entries;
4. semantic overlap: if an existing tool already solves the task, extend or link it instead of creating a near-copy.

Examples: "prompt tools" includes prompt generation, enhancement, checking, injection testing and library/template tools; they should be distinct or clearly linked. "Tiles tools" overlaps tile quantity, tile layout and tile calculator. "Business tools" overlaps the rice/diesel applications and finance calculators.

## 4. Requested areas — status and next batch

This is a prioritization map, not a claim that every listed item exists.

| Area | Current state | Next |
|---|---|---|
| Coding/development tools | Existing JSON/Base64/regex/curl/YAML/TypeScript tools | Add code-review/formatting/README/Skills.md generators only if no duplicate |
| AI, prompts | Prompt generator, enhancer, detector, FAQ/schema, etc. | Prompt Quality Checker and Defensive Injection Tester (added this batch) |
| SEO/AEO/GEO | SEO/meta/schema/redirect tools and docs | Add AEO/GEO audit and citation/entity helpers with real content |
| Business/finance | Calculators plus rice/diesel apps | Add invoice/receipt/voucher generators and pricing tools |
| Marketing/social | Hook/caption/email generators | Add content calendar/UTM/campaign helpers |
| Image quality/design | Image converter/compressor/watermark tools | Add upscale/background/enhancement only with honest client-side limits |
| Data/web/scraping | CSV/JSON/YAML/URL tools | Add data cleaning/validation and duplicate detection |
| Math/physics/chemistry/engineering | Calculators and science tools | Add tank/paint/tile (done), concrete/steel/mortar, unit/power/circuit calculators |
| Real estate | Mortgage/loan/ROI calculators | Add rent/yield/land-measurement tools |
| Health/fitness | BMI/TDEE/calories | Add BMR/hydration/walking-steps/diet-plan helpers with education-first copy |
| Home/kitchen/household | Paint/tile/fuel-tank calculators | Add water-tank/laundry/cleaning/dustbin/appliance tools |
| Language/writing | Case/word/count/converters | Add grammar/spell helpers, letter/email/request generators |
| Personal/entertainment | Games/puzzles/name generators | Add joke/comedy/topic picker/relationship helpers (respectful) |
| Legal/government/country | Limited | Add court document organization/country comparison with clear "not legal advice" |
| Defence/security/safety | Limited | Add history/education/awareness only; no operational weapon content |
| Productivity/Google/browser | Notes/extension-ish tools | Add bookmarks/Keep/Gmail helpers using official APIs only |
| Rice/diesel applications | Built with tabs, vouchers, PDF, reports | Add sub-routes only when the shell is verified |

## 5. Per-tool requirements (every new entry)

Definition + component + unique icon + category index registration + component-map entry + generated docs + tests (if computational) + related tools + SEO/FAQ. No "definition only" entries. Verify catalog counts reconcile and the built HTML exists.

## 6. SEO/AEO/GEO per page

- Unique title/description, one H1, logical H2/H3, canonical, OG, breadcrumbs, schema where relevant.
- Direct answer, definition, steps, examples, limitations and FAQ for AEO.
- Entity consistency, author/publishing information, transparent sourcing, original examples for GEO.
- No keyword stuffing, no thin variant pages, no indexed search/filter URLs.
- Internal links only where contextually relevant.

## 7. Content architecture

Blog/sub-blog/article/sub-articles live under `src/content/blog` (MDX) and route through `src/lib/blog`. New content must be original, dated only when actually updated, and linked to relevant tools. Do not generate repetitive articles for keyword variations.

## 8. Open source / GitHub

Existing license is Apache-2.0; do not change it without owner authority. Contribution docs, issue/PR templates and workflows should be complete. The site should use the verified repository URL and the official GitHub logo. No invented links.

## 9. Backlinks

Backlinks must be earned or legitimately pursued (directories, communities, original resources, partnerships). Do not purchase spam, build PBNs, insert links into competitor sites, or claim links that were not obtained. A research/opportunity document is acceptable; a "backlink" claim is not.

## 10. Deployment

Deploy only with authorization and credentials. After deploy, verify the live routes/sitemap/robots and report live vs local build separately.

## 11. Honest score basis

Current implementation quality is strong for the existing surface (build/tests/catalog/icons), but coverage of the prompt's thousands of tools, full content architecture, competitor research depth and ranking performance are not complete. Do not inflate the score to 100. Keep implementation quality separate from ranking performance.

## 12. Batch 11 (code quality, README, Skills.md)

Added three developer tools with pure logic and tests:

- `code-quality-checker` — heuristic line checks (trailing whitespace, long lines, TODO/FIXME, empty blocks, tabs, console.log) with a score and line-specific issues.
- `readme-generator` — builds a README.md draft from name/description/features/install/usage/license, with null validation.
- `skills-md-generator` — builds a Skills.md draft with JSON-quoted frontmatter, instructions, optional constraints/examples.

Added definitions, components, unique icons, registration in `src/tools/developer/index.ts`, component-map entries and docs. Tests: `code-quality.test.mts` (5) and `developers-generators.test.mts` (6).

Verified: docs 361/0 duplicates; catalog 361/361, 0 errors, 1 pre-existing warning; icons 361 unique, 0 errors; `npm test` 64/64; typecheck clean; eslint clean; build exit 0; all three HTML routes generated. Fixed two issues found by verification: the new definitions were missing from the `developerTools` array (so prerender omitted them), and a non-existent `CheckScan` lucide import. README counts updated to 361.

## 13. Batch 12 (contribution docs/CI, BMR, water tank)

Added contribution infrastructure at the repository root (the GitHub workflow root):

- `CONTRIBUTING.md` — setup, duplicate checks, tool checklist, commit trailers, tests/docs, security/privacy, PR process, AI-assistance disclosure.
- `.github/ISSUE_TEMPLATE/{bug_report,feature_request}.md` and `config.yml`.
- `.github/pull_request_template.md`.
- Root `README.md` — updated to 363 tools and a contributing section linking `CONTRIBUTING.md`.
- CI now runs from the repo root with `defaults.run.working-directory: Leadtools`, Node 24, and adds icon/docs checks alongside catalog/SEO/banned/tests/build/sitemap. Fixed a placement bug: workflows were inside `Leadtools/.github`, where GitHub does not read them; they moved to the root `.github/workflows`.

Added:

- `src/lib/fitness/bmr.ts` — Mifflin-St Jeor BMR/TDEE with activity multipliers and validation.
- `src/lib/calculators/water-tank.ts` — rectangular/cylindrical volume in m3, litres, US/imperial gallons.
- `bmr-calculator` and `water-tank-calculator` definitions, components, icons, category registrations, component-map entries, and generated docs.
- `tests/fitness-water-tank.test.mts` (7 tests).

Verified: docs 363/0 duplicates; catalog 363/363, 0 errors, 1 pre-existing warning; icons 363 unique, 0 errors; `npm run check` exit 0 with 70/70 tests and 0 errors (128 pre-existing ESLint warnings); build exit 0; both new HTML routes generated; workflow/config YAML parses.
