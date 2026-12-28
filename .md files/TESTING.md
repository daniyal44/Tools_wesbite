# Testing

## Commands

| Command | What it does |
|---|---|
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Next config) |
| `npm run check:catalog` | Registry, slug/id uniqueness, component-map coverage |
| `npm run check:banned-strings` | Fails on the retired brand/host in shipped files |
| `npm test` | Node test runner over pure language/Unicode logic |
| `npm run build` | Production build |
| `npm run verify:sitemap -- --base URL [--check-status]` | Validates the served sitemap |
| `npm run check` | Typecheck + lint + catalogue + banned strings + tests |
| `npm run verify:deploy` | Post-deploy route/redirect checks (existing script) |
| `node scripts/audit-icons.mjs` | Read-only icon audit: `@/icons` paths, missing icon files, duplicate icon content hashes (added 2026-12-18) |
| `npm run check:icons` | Fails on missing/duplicate/placeholder icons or legacy `@/icons` paths |
| `npm run check:seo` | Per-page SEO/AEO/GEO audit: unique titles/descriptions, ≥3 keywords, ≥2 FAQs, related tools, category copy coverage |

## Unit tests

`tests/language.test.mts` uses `node:test` and imports the TypeScript modules
directly through Node's type stripping (Node 22.6+; on by default in 22.18+ and
23+). It covers:

- language detection for English, Urdu vs Arabic, Japanese vs Chinese;
- empty-input behaviour;
- script counting;
- RLM prefixing, LRI/PDI isolation and direction statistics;
- Arabic diacritic removal and alef unification;
- grapheme vs code-point vs UTF-16 vs UTF-8 counting;
- code-point reporting.

These modules are DOM-free by design so they can be tested without a browser
harness.

## Catalogue check

`scripts/validate-catalog.mjs` parses the category index files and definitions
(it does not require a build) and verifies:

- imported definition files exist;
- slugs and ids are unique;
- declared categories exist;
- every registered slug has a lazy component;
- every component-map entry points at a real `.tsx` file.

It exits non-zero on error and is wired into CI.

## Sitemap check

`scripts/validate-sitemap.mjs` fetches `/sitemap.xml` and asserts absolute
HTTPS URLs on the expected host, no duplicates, no query strings, no `/api/` or
`/_next/` entries. With `--check-status` it requests every URL (concurrency 6)
and fails on any non-200 response.

## Manual checks per release

- Home, category, tool, AI directory, activity and contact pages at 360 px and
  1440 px.
- One text tool, one upload tool, one video tool (if changed).
- Language selector: English → Urdu → Arabic → reload; verify `dir` and
  persistence.
- Contact form submission (or verify the Netlify declaration matches fields).
- `/robots.txt`, `/sitemap.xml`, `/llms.txt` return the expected content.

## Not covered

- No end-to-end browser automation is configured.
- No accessibility audit tool is run automatically; rely on manual keyboard
  testing and Lighthouse until a harness is added.
- No load testing.

## CI

`.github/workflows/ci.yml` runs typecheck, lint, catalogue, banned strings,
tests and build on every push and pull request to `main`.
`.github/workflows/automatic-updates.yml` runs the same checks weekly and
validates the live sitemap.
