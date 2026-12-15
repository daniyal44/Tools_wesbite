# LEADTOOLS

**One place. Every useful tool.**

[![Live site](https://img.shields.io/badge/live-leadtools.netlify.app-blue?style=flat-square)](https://leadtools.netlify.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.8-black?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square)](./LICENSE)

LEADTOOLS is a free collection of browser-based utilities plus a directory of AI
products. Most tools process their input inside the browser tab — no upload
queue, no account, no subscription. Every tool page states where its input
actually goes.

- **Production:** <https://leadtools.netlify.app>
- **Repository:** <https://github.com/daniyal44/Tools_wesbite>
- **Owner:** Muhammad Daniyal ([@daniyal44](https://github.com/daniyal44))
- **Documentation:** [`.md files/`](./.md%20files/README.md)

## What is in the repository

| Area | Count | Notes |
|---|---|---|
| Interactive tools | 224 | Each has a working interface; verified by `npm run check:catalog` |
| Categories with tools | 19 | Empty reserved categories are not public |
| AI directory listings | 305 | Descriptions, pricing model, limitations, vendor link |
| AI directory categories | 23 | |
| Interface languages | 10 | Header/footer chrome, with RTL for Urdu and Arabic |

Counts come from the registry and the AI database, and the catalogue check fails
if a tool has no component.

## Highlights in this release

- **Rebrand completed at source.** The retired brand and host are gone from
  shipped files; a CI check enforces it.
- **No empty category pages.** Category hubs, navigation and the sitemap only
  include categories that contain tools; other reserved slots return 404.
- **Eleven new working tools**, including a language detector, RTL formatter,
  Unicode inspector, Arabic/Urdu diacritics remover, heading and canonical
  checkers, an llms.txt generator, `.gitignore` and header analyzers, a
  user-agent parser and a line-break remover.
- **Interface language selector** for 10 languages with right-to-left support.
- **Real repository activity** at `/activity`, built from the GitHub commits API
  and clearly labelled as commit activity, not traffic.
- **Quality gates**: type check, lint, catalogue validation, banned-string
  scan, unit tests, production build and sitemap validation in CI.

See [`.md files/CHANGELOG.md`](./.md%20files/CHANGELOG.md) for the full list and
[`FINAL_QA_REPORT.md`](./.md%20files/FINAL_QA_REPORT.md) for what was verified.

## How processing works

`ToolDefinition.executionMode` records where each tool's work happens, and the
tool page renders that fact instead of a generic claim:

| Mode | Where the input goes |
|---|---|
| `client` | Processed in the page. Not sent to an application server. |
| `hybrid` | Partly in the page, partly on a server. |
| `server` | Sent to a server for processing. |
| `external-api` | Sent to a third-party provider. |
| `ai` | Sent to an AI model provider. |

The site does **not** claim "100% private" or "zero bytes leave the device".
Hosting logs, the contact form, advertising and network-dependent tools all
involve data leaving the browser, and the pages say so.

## Technology

- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react
- **Client-side processing:** `pdf-lib`, `pdfjs-dist`, Canvas API, Web Audio, Web Crypto, FFmpeg WASM (video routes only)
- **Validation:** `zod`
- **Hosting:** Netlify (`@netlify/plugin-nextjs`)
- **Tests:** Node's built-in test runner over DOM-free modules

Large processing libraries are loaded through `next/dynamic` in
`src/lib/tools/component-map.tsx`, so they are only fetched when a tool is
opened.

## Project structure

```
src/
  app/                     App Router routes
    tools/[category]/[slug]        individual tool page
    ai-tools/tool/[slug]           AI directory profile
    activity/                      repository commit graph
    sitemap.ts, robots.ts          generated SEO endpoints
    manifest.ts, feed.xml/         PWA manifest, RSS
  components/
    layout/                header, footer, sidebar
    i18n/                  locale provider and language selector
    tools/                 tool shell, renderer, icons, interactive bar
    ui/                    primitives
  lib/
    site.ts                single source of truth for URL and brand
    storage.ts             storage keys + legacy migration
    i18n/                  locales and dictionaries
    language/              detection, bidi, Unicode, Arabic helpers
    github/activity.ts     commit-history aggregation
    tools/                 types, registry, categories, component map
    seo/meta.ts            title/description clamping
  tools/<category>/        one *.definition.ts and one *.tsx per tool
scripts/                   checks, codemods, deploy helpers
tests/                     unit tests
public/                    static assets, llms.txt
.md files/                 project documentation
```

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

### Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for language/Unicode logic |
| `npm run check` | Typecheck, lint, catalogue, brand scan and tests |
| `npm run check:catalog` | Registry and component-map integrity |
| `npm run check:banned-strings` | Fail on retired brand/host references |
| `npm run verify:sitemap` | Validate `/sitemap.xml` of a running server |
| `npm run verify:deploy` | Post-deploy route, sitemap and redirect checks |
| `npm run audit:titles` | Check tool titles against the SERP length rule |
| `npm run docs:catalog` | Regenerate `.md files/TOOLS_CATALOG.md` |
| `npm run indexnow` | Submit changed URLs to IndexNow (requires key) |

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | Recommended | Canonical origin. Read only by `src/lib/site.ts`; defaults to `https://leadtools.netlify.app`. |
| `GITHUB_TOKEN` | Optional | Server-only. Raises GitHub API limits for `/activity`; never exposed to the browser. |

No other secret keys are required to build or run the site. Do not commit
`.env` files — they are ignored.

## Deployment

Netlify builds from `main` using `netlify.toml`:

- Build command: `npm run build`
- Node version: 22
- Next.js plugin: `@netlify/plugin-nextjs`

After a deploy, run `npm run verify:deploy` and
`npm run verify:sitemap -- --base https://leadtools.netlify.app --check-status`.

## SEO and discovery

- `src/app/sitemap.ts` generates a canonical-only sitemap from the registry;
  empty categories are excluded and `lastModified` is omitted.
- `src/app/robots.ts` is the only robots source (the duplicate static file was
  removed).
- `public/llms.txt` and `public/llms-full.txt` describe the site for automated
  readers; llms.txt is a proposal, not a standard.
- Per page JSON-LD: `Organization` and `WebSite` in the layout;
  `WebApplication`, `BreadcrumbList`, `HowTo` and `FAQPage` on tools.
- Interface translation does not create localized URLs and no hreflang is
  emitted — see `.md files/INTERNATIONAL_SEO.md` for why.

Listing a URL in a sitemap does not guarantee indexing.

## Contributing

1. Add `<name>.definition.ts` and `<name>.tsx` under the right
   `src/tools/<category>/`.
2. Register the definition in that category's `index.ts`.
3. Add the slug to `src/lib/tools/component-map.tsx`.
4. Run `npm run check` and `npm run build`.

Every released tool must perform the operation it advertises. Do not add
definitions without a working component. Full guide:
[`.md files/TOOL_DEVELOPMENT_GUIDE.md`](./.md%20files/TOOL_DEVELOPMENT_GUIDE.md).

## License

Apache License 2.0 — see [LICENSE](./LICENSE).

The name "LEADTOOLS" is also used by an unrelated commercial software vendor.
Before a large paid launch, review the trademark note in
[`.md files/DOMAIN_MIGRATION.md`](./.md%20files/DOMAIN_MIGRATION.md).
