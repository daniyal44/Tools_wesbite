# Multilingual guide

## What ships

A client-side interface-language selector for:

| Code | Language | Direction |
|---|---|---|
| en | English | LTR |
| ur | Urdu | RTL |
| ar | Arabic | RTL |
| es | Spanish | LTR |
| fr | French | LTR |
| de | German | LTR |
| pt | Portuguese | LTR |
| hi | Hindi | LTR |
| zh | Chinese (Simplified) | LTR |
| ja | Japanese | LTR |

It translates navigation and footer labels only. The selector states this in
its own note, and the privacy policy lists the storage key
(`leadtools_locale`).

## Implementation

```
src/lib/i18n/config.ts        locales, native names, direction
src/lib/i18n/dictionaries.ts  typed Dictionary per locale
src/lib/storage.ts            STORAGE_KEYS.locale + legacy migration
src/components/i18n/locale-provider.tsx
src/components/i18n/language-selector.tsx
```

- English renders on the server and on first client render, so hydration
  matches.
- On mount, the stored locale is applied and `document.documentElement.lang`
  and `.dir` are updated.
- Missing keys are impossible: TypeScript requires a complete `Dictionary` for
  every locale.
- The footer is a client component that receives counts as props, so no tool
  definitions enter the browser bundle for translation.

## Translation policy for tool pages

1. Do not translate tool copy by machine and publish it.
2. A translated tool page must be reviewed by a speaker and must include every
   section the English page has.
3. Until then, tool pages are English and are marked as English in the
   interface.
4. Do not add hreflang for the interface language. It is not a URL variant.

## Translation policy for the chrome

- Labels are short, stable nouns; avoid idioms.
- Keep the language's own script; do not transliterate language names into
  Latin for RTL locales.
- Numbers and formatting use `Intl` where a value is formatted dynamically.
- Review changes with a native speaker before release when possible. Current
  translations were written for this release and should be re-reviewed before
  a large campaign.

## Adding a locale

1. Add the code, native name and direction to `LOCALES` in `config.ts`.
2. Add a complete `Dictionary` in `dictionaries.ts` (the compiler enforces it).
3. Run `npm run typecheck` and open the selector to verify the label.
4. For RTL locales, check the header, dropdown alignment (`end-0`) and footer
   at mobile width.

## Adding translated tool pages (future)

Do this as a separate, scoped project:

- route structure `/[locale]/tools/...` with English as default;
- content storage per locale with a review flag;
- sitemap + hreflang generation from the same registry;
- a completeness check that fails CI when a locale is missing a page.
