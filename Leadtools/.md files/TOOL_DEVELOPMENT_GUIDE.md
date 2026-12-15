# Tool development guide

## 1. Do the work first

A tool does not exist until its component performs the advertised operation.
Do not add a definition "for later": the page would render the maintenance
notice, which is exactly the fake functionality this project avoids.

## 2. Create the definition

`src/tools/<category>/<slug>.definition.ts`

```ts
import { ToolDefinition } from '@/lib/tools/types';

export const exampleDefinition: ToolDefinition = {
  id: 'example',
  slug: 'example',
  name: 'Example Tool',
  shortDescription: 'One sentence describing the result.',
  longDescription: 'Two or three sentences: what it does, how, and any limit.',
  category: 'developer',
  icon: 'code',
  keywords: ['example', 'example tool'],
  searchableText: 'example tool keyword phrase',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Example Tool — What It Produces | LEADTOOLS',
    description: 'What the tool does and the main benefit, in one sentence.',
  },
  faq: [
    { question: 'Is my input uploaded?', answer: 'No. It is processed in the page.' },
  ],
  relatedTools: ['json-formatter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 40,
  component: 'developer/example',
};
```

### Copy rules

- Title: unique, describes the outcome, ≤ 60 characters before the brand.
- Description: 50–160 characters, no keyword lists.
- FAQ answers must match the implementation. If the tool is not client-side,
  say where the input goes.
- No claims about rankings, accuracy percentages or "100% private" unless
  measured or structurally guaranteed.

## 3. Create the component

`src/tools/<category>/<slug>.tsx`, default-exported, `'use client'` if it uses
state or browser APIs.

Requirements:

- validate input and show a useful error, not a crash;
- label every control (`<label htmlFor>` or `aria-label`);
- keyboard-operable buttons and dialogs;
- copy/download where it makes sense;
- reset action;
- no network request unless the tool advertises one;
- handle empty and very large input (cap processing or warn);
- use `COPY` helpers from `@/lib/utils` rather than reimplementing clipboard
  access.

## 4. Register it

1. Add the import, array entry and export in `src/tools/<category>/index.ts`.
2. Add the slug to `src/lib/tools/component-map.tsx`:
   ```tsx
   'example': dynamic(() => import('@/tools/developer/example'), {
     ssr: false,
     loading: LoadingFallback,
   }),
   ```
3. Add an icon in `src/components/tools/tool-icon.tsx` if the slug has no
   match; otherwise the category fallback is used.

## 5. Test it

```bash
npm run check:catalog     # registry + component coverage
npm run typecheck
npm run lint
npm test                  # pure logic tests, if you extracted any
npm run build
npm run verify:sitemap -- --base http://localhost:3000 --check-status
```

Then open the tool in a browser at desktop and phone width, run it with sample
data, and confirm copy/download output.

## 6. Categories

- Prefer an existing category unless the tool genuinely belongs to a reserved
  one (`translation`, `aeo_tools`, …). Registering the first tool in a reserved
  category activates its hub automatically.
- Do not create a new category to make the catalogue look larger. Empty
  categories are no longer public, so an unused definition only adds noise.

## 7. Shared logic

If logic is more than trivial and can be tested without the DOM, place it in
`src/lib/` (see `src/lib/language/*`) and import it from the component. That is
what the unit tests target.

## 8. Review checklist

- [ ] Definition metadata is accurate and unique.
- [ ] Component performs the operation.
- [ ] Errors and empty states handled.
- [ ] Copy/download/reset work.
- [ ] Privacy statement matches `executionMode`.
- [ ] Catalogue check passes.
- [ ] Sitemap includes the route after build.
- [ ] No retired brand, no fake statistics.
