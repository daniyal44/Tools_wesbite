# Contributing

## Before you start

- Read `TOOL_DEVELOPMENT_GUIDE.md` and `TOOL_REGISTRY.md`.
- Check `KNOWN_ISSUES.md` and the roadmap to avoid duplicate work.
- Every tool must work; a definition without a component is rejected.

## Local setup

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 22+ is recommended (type stripping for the tests).

## Definition of done

1. Tool definition + component + registry entry + component-map entry.
2. Accurate `executionMode` and support flags.
3. Unique title/description within SERP limits.
4. Error, empty and large-input states handled.
5. Copy/download/reset where applicable.
6. Private data never leaves the browser unless the tool says it does.
7. `npm run check` and `npm run build` pass.
8. No retired brand, no fake statistics, no placeholder copy.

## Coding conventions

- TypeScript strict; no `any` without a comment explaining why.
- Prefer server components; add `'use client'` only at the leaf that needs it.
- Do not import tool components outside `component-map.tsx`.
- Shared logic that can be tested without the DOM goes in `src/lib/`.
- Follow the existing Tailwind token usage (`--color-*` in `globals.css`).
- Accessibility: label controls, keep focus visible, do not trap focus, respect
  `prefers-reduced-motion`.

## Commit and PR

- Small, focused commits with a clear message.
- Describe user-visible behaviour and how it was verified.
- Include screenshots for visual changes.
- Do not commit `.env` files, credentials or generated reports.

## Documentation

- Project docs live in `.md files/`.
- Update `CHANGELOG.md` for user-visible changes.
- Update `TOOLS_CATALOG.md` by re-running the generator when tools change.

## Licence

Contributions are accepted under Apache-2.0. By opening a pull request you
confirm you have the right to submit the code.
