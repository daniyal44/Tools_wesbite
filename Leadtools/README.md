# LEADTOOLS

**One place. Every useful tool.**

[![Live site](https://img.shields.io/badge/live-leadtools.netlify.app-blue?style=flat-square)](https://leadtools.netlify.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.8-black?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)

LEADTOOLS is a free collection of browser-based utilities, plus a directory of AI
products. Most tools process their input inside the browser tab — no upload queue,
no account, and no subscription.

- **Production:** <https://leadtools.netlify.app>
- **Repository:** <https://github.com/daniyal44/Tools_wesbite>
- **Owner:** Muhammad Daniyal ([@daniyal44](https://github.com/daniyal44))

## What is in the repository

| Area | Count | Notes |
|---|---|---|
| Interactive tools | 213 | Each has a working interface, not a placeholder |
| Tool categories | 18 | `text`, `developer`, `image`, `pdf`, `calculators`, … |
| AI directory listings | 305 | Descriptions, pricing model, limitations, vendor link |
| AI directory categories | 23 | |
| Icon/logo assets | 2 | `public/images/Leadtools_logo.png`, `public/images/Leadtools.png` |

Counts are generated from the tool registry, so they stay accurate as tools are
added. They are the values the site itself renders.

## How processing works

`ToolDefinition.executionMode` records where each tool's work happens, and the tool
page renders that fact rather than a generic claim:

| Mode | Where the input goes |
|---|---|
| `client` | Processed in the page. Not sent to an application server. |
| `hybrid` | Partly in the page, partly on a server. |
| `server` | Sent to a server for processing. |
| `external-api` | Sent to a third-party provider. |
| `ai` | Sent to an AI model provider. |

The site does **not** claim "100% private" or "zero bytes leave the device". Hosting
logs, the contact form, and advertising all involve data leaving the browser, and
network-dependent tools are labelled as such.

## Technology

- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react
- **Client-side processing:** `pdf-lib`, `pdfjs-dist`, Canvas API, Web Audio, Web Crypto
- **Validation:** `zod`
- **Hosting:** Netlify (`@netlify/plugin-nextjs`)

Large processing libraries are loaded through `next/dynamic` in
`src/lib/tools/component-map.tsx`, so they are only fetched when a tool is opened.

## Project structure

```
src/
  app/                     App Router routes
    tools/[category]/[slug]        individual tool page
    ai-tools/tool/[slug]           AI directory profile
    sitemap.ts, robots.ts          generated SEO endpoints
    manifest.ts, feed.xml/         PWA manifest, RSS
  components/              layout, tool shells, UI primitives
  lib/
    site.ts                single source of truth for URL and brand
    tools/
      types.ts             ToolDefinition contract
      registry.ts          registration and lookup
      component-map.tsx    slug → lazily loaded component
    seo/meta.ts            title/description clamping
  tools/<category>/        one *.definition.ts and one *.tsx per tool
scripts/                   audit, verify, and submission helpers
public/                    static assets, robots.txt, llms.txt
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
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | TypeScript check |
| `npm run verify:deploy` | Post-deploy route, sitemap and redirect checks |
| `npm run audit:titles` | Check every tool title against the SERP length rule |
| `npm run indexnow` | Submit changed URLs to IndexNow |

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | Recommended | Canonical origin. Read only by `src/lib/site.ts`; defaults to `https://leadtools.netlify.app`. |

No secret keys are required to build or run the site. Do not commit `.env` files —
they are ignored.

## Deployment

Netlify builds from `main` using the configuration in `netlify.toml`:

- Build command: `npm run build`
- Node version: 22
- Next.js plugin: `@netlify/plugin-nextjs`

After a deploy, run `npm run verify:deploy` to confirm the sitemap host, redirects,
and route availability before requesting indexing.

## SEO and discovery

- `src/app/sitemap.ts` generates a canonical-only sitemap from the tool registry.
- `src/app/robots.ts` is the dynamic robots route. `public/robots.txt` currently
  also exists and takes precedence over it, because Next.js serves `public/`
  before route handlers — the two files must be kept in sync.
- `public/llms.txt` and `public/llms-full.txt` describe the site for AI crawlers.
- Structured data is emitted per page: `Organization` and `WebSite` in the root
  layout; `WebApplication`, `BreadcrumbList`, `HowTo` and `FAQPage` on tool pages.

Listing a URL in a sitemap does not guarantee it is indexed by any search engine.

## Contributing

1. Add `<name>.definition.ts` and `<name>.tsx` under the appropriate
   `src/tools/<category>/` directory.
2. Register the definition in that category's `index.ts`.
3. Add the slug to `src/lib/tools/component-map.tsx`.
4. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`.

Every released tool must perform the operation it advertises. Do not add
definitions without a working component.

## License

No licence file is currently included in this repository. All rights are reserved
by the owner until one is added.
