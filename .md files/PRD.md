# Product requirements document

## 1. Vision

A fast, free, privacy-honest collection of browser utilities under one brand,
usable without an account on any modern device, in the visitor's interface
language, with every tool describing exactly what it does with the input.

## 2. Goals for this release

1. Make every public category page contain tools (no empty hubs indexed).
2. Remove the retired brand and old host from everything that ships.
3. Be explicit about where each tool processes its input.
4. Add genuinely functional tools in under-served categories, especially
   language/direction utilities that are not served well by large competitors.
5. Give the site a real, automated quality gate (types, lint, catalogue,
   tests, build, sitemap).
6. Offer an honest interface-language selector with RTL support.
7. Publish real repository activity without fabricating engagement data.

## 3. Non-goals

- Machine translation without a translation engine.
- Per-tool generated blog articles. The previous generated stubs were retired
  because they were templated and unverified; they are not being reintroduced
  as filler.
- Paid or authenticated features.
- Claiming Google rankings, indexing status or Core Web Vitals without the
  corresponding first-party data.

## 4. Users and personas

| Persona | Need | Path through the product |
|---|---|---|
| Developer (global) | Format, validate and inspect payloads; check response headers | `/tools/developer/*`, header analyzer, UA parser |
| Office user | Convert and compress files without installing software | `/tools/pdf/*`, `/tools/image/*` |
| Student / writer | Count, clean and structure text | word counter, remove line breaks, readability |
| SEO / content marketer | Check headings, canonicals and social tags | `/tools/seo/*` |
| Urdu/Arabic speaker | Correct bidi rendering, clean diacritics, identify script | `/tools/translation/*`, interface in اردو/العربية |
| Small-business owner | Invoices, resumes, calculators | `/tools/business/*`, `/tools/calculators/*` |

## 5. Core user journeys

1. **Find a tool** → search dialog (⌘K) or `/tools` filters by category and
   text → open a tool page.
2. **Use a tool** → enter data or choose a file → process locally → copy or
   download → related tools suggested.
3. **Understand privacy** → the tool page states where processing happens,
   derived from `executionMode`; the privacy page lists storage keys.
4. **Change language** → header selector → navigation and footer labels switch,
   `lang`/`dir` update, choice persists in `localStorage`.
5. **Request a tool** → `/contact` form (Netlify Forms), topic "Tool Request".
6. **Inspect repository activity** → `/activity` shows real commits from the
   GitHub API with per-year navigation.

## 6. Functional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| F1 | Every registered tool has a route and a component | `npm run check:catalog` passes; route renders the tool, not the maintenance notice |
| F2 | Empty categories are not public | `/tools/website` → 404; not in sitemap; not in navigation |
| F3 | Sitemap is canonical-only | validator: HTTPS, expected host, no duplicates, no query strings |
| F4 | Tool metadata is unique | title/description come from the definition, clamped to SERP limits |
| F5 | Interface language persists | reload keeps the selection; `html[dir]` matches RTL locales |
| F6 | Language tools work offline | detector, RTL formatter, Unicode inspector, diacritics remover run with no network |
| F7 | Activity graph uses real data | GitHub API, cached one hour, explicit unavailable state |
| F8 | Contact form delivers | Netlify Forms declaration stays in sync with the React form |
| F9 | Licence is declared | `LICENSE` (Apache-2.0) and `package.json` agree |

## 7. Non-functional requirements

- **Performance:** tool code is loaded per route; no tool component may be
  imported by the shared layout. Targets (not measurements) are in
  PERFORMANCE.md.
- **Accessibility:** WCAG 2.2 AA target; keyboard-operable dialogs, labelled
  controls, visible focus, reduced-motion-safe animation.
- **Security:** no uploaded file is persisted; headers in `netlify.toml`;
  server-only secrets never enter the client bundle.
- **Privacy:** no analytics or tracking scripts beyond Google AdSense (already
  present); storage keys documented.
- **Maintainability:** one source of truth for the host (`src/lib/site.ts`), the
  registry and the category map.

## 8. Data model

```
ToolDefinition  → id, slug, name, descriptions, category, icon, keywords,
                  executionMode, requiresUpload, supportsCopy/Download/Share,
                  seo{title,description}, faq[], relatedTools[], status,
                  visibility, sortOrder, component
CategoryDefinition → id, name, slug, description, icon, sortOrder, color
```

Tools are compiled in, not stored in a database. There is no user account model.

## 9. Tool registration workflow

1. Create `src/tools/<category>/<slug>.definition.ts`.
2. Create the component `src/tools/<category>/<slug>.tsx`.
3. Register the definition in the category `index.ts`.
4. Add the slug to `src/lib/tools/component-map.tsx`.
5. Run `npm run check` and `npm run build`.

## 10. Editorial architecture

- One canonical page per tool.
- Category hubs list tools with short descriptions.
- Supporting content is authored, not generated: see ROADMAP for the guide
  plan. No article is published unless it adds information that is not already
  on the tool page.

## 11. Analytics

None configured. No numbers are shown that would require analytics (no
"visitors", "uses" or popularity ranking). If privacy-friendly analytics are
added later, they must be documented in PRIVACY.md and must not collect input
contents.

## 12. Acceptance criteria for this release

- `npm run typecheck`, `npm run lint`, `npm run check`, `npm test`,
  `npm run build` pass.
- Catalogue check reports zero missing component-map entries.
- No retired brand or host in shipped files (`npm run check:banned-strings`).
- `/sitemap.xml` validates against the built server.
- New tools manually verified in a browser (see FINAL_QA_REPORT.md).
