# International SEO

## Current state

| Item | State |
|---|---|
| Default language | English (`<html lang="en">`) |
| Localized URLs | None |
| hreflang | Not emitted — correct, because there are no alternate-language URLs |
| `x-default` | Not applicable yet |
| Localized metadata | Not applicable yet |
| Language selector | Present, interface chrome only |
| RTL | Supported for the interface (`dir` on `<html>`) |

## Why there is no hreflang yet

hreflang describes relationships between *pages*. Google requires a
self-referencing entry for every language version. Emitting hreflang for a
single English page, or pointing several hreflang entries at the same English
URL, is an error and can suppress the page or waste crawl budget.

The correct prerequisite is localized URLs with genuinely translated content.
Until those exist, the site must not claim them.

## Planned route shape (not implemented)

```
/en/tools/:category/:slug
/ur/tools/:category/:slug
/ar/tools/:category/:slug
```

Rules for the implementation:

1. English stays the default and remains reachable at the current paths (or via
   a permanent redirect from them).
2. Each localized page is complete: title, description, H1, tool explanation,
   FAQ. Translating only the metadata is worse than not translating.
3. Self-referencing canonical; reciprocal hreflang; `x-default` on English.
4. No automatic IP redirect. A language suggestion may be shown, and the
   selector must work on every page.
5. Localized sitemap entries or hreflang annotations in the sitemap.
6. Do not publish machine output without review. The interface translations in
   this release are short, reviewed labels; tool copy is not translated yet.

## Interface translation scope (shipped)

- Header navigation, search button, theme/menu labels.
- Footer headings, primary link labels, rights line.
- Language names in each language, plus a note that tool pages are English.

This improves usability for RTL readers without producing thin duplicate
pages. It is not an international SEO feature and is not presented as one.

## Fonts and rendering

- Latin subset first; RTL text renders with system fonts that support Arabic
  script.
- No webfont is loaded for CJK or Arabic, avoiding megabyte-scale font files.
- Direction is applied via the `dir` attribute, not CSS-only hacks, so
  punctuation and number ordering follow the Unicode bidi algorithm.

## QA checklist for a future localized release

- [ ] Every locale has an identical tool set and working components.
- [ ] Canonicals self-reference.
- [ ] hreflang reciprocity checked by a script.
- [ ] `lang` and `dir` correct on every page.
- [ ] Screenshots of RTL layouts at 360 px and 1440 px.
- [ ] Sitemap contains localized URLs and validates.
- [ ] No untranslated placeholder strings in the UI.
