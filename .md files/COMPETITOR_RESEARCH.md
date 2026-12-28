# Competitor research

This document records **publicly observable** structure and gaps. It contains no
scraped code, no proprietary assets and no invented traffic or revenue figures.
Anything that requires a paid account is marked as unavailable rather than
guessed.

## Platforms reviewed (public pages only)

| Platform | Observed strengths | Observed cost to the user |
|---|---|---|
| iLovePDF / Smallpdf | Deep PDF suite, familiar one-task-per-page UX, batch flows | Upload required; free tier limits; accounts for larger jobs |
| iLoveIMG | Fast image tasks, clear before/after previews | Upload required; size limits |
| TinyWow | Very broad catalogue, fast task pages | Upload required; heavy ad density |
| PDF24 | Large set of free PDF utilities, some offline installer | Desktop-first UX on some tools |
| FreeConvert / CloudConvert / Convertio | Wide format matrix, API products | Upload required; paid tiers |
| Photopea | Full editor in the browser | Heavy client; not a task-oriented tool set |
| Canva | Design templates | Account and paid tiers |
| Browser dev utilities (JSON/formatter sites) | Instant, no account | Ad-heavy, limited explanations |

## Where this site can be genuinely better

1. **No upload for the tools that can run locally.** Text, JSON, encoding,
   colour, most PDF edits, audio analysis and much image work happen in the
   page. Competitors generally upload.
2. **Honest data-handling copy per tool.** Most competitors use a single
   privacy badge sitewide. Here the statement is derived from the tool's
   configuration, and tools that do call out are labelled.
3. **Language and RTL utilities.** Large suites rarely provide bidi formatting,
   Arabic/Urdu diacritic removal, Unicode inspection or script detection as
   first-class tools. These are underserved and fit a browser-only model.
4. **Explanation quality.** Every tool has steps, limits and FAQs, not just a
   drop zone.
5. **Interface languages with RTL.** Even partial chrome translation is rare on
   utility sites of this size.

## Where competitors remain stronger

- PDF→Office conversion and OCR: require engines this site does not ship.
- Video transcoding performance: server farms beat in-browser FFmpeg for large
  files.
- Brand trust and backlink profiles built over years.
- Native mobile apps.

## Gaps not filled deliberately

| Requested capability | Why it is not shipped |
|---|---|
| PDF → Word/Excel/PowerPoint | Needs a conversion engine or server; a client-only imitation would produce broken output |
| OCR for scanned PDFs | Needs a model; not connected |
| Machine translation | Needs an engine; a dictionary would be a fake |
| Rank tracking / backlinks / search volume | Needs paid APIs; would be invented data |
| Live URL fetching for SEO checks | CORS prevents reliable client fetching; a server proxy would need rate limiting and abuse controls |
| Currency conversion | Needs a live rate source; the existing currency tool's dependency must be verified before marketing it |

## Method notes

- Observations are from public product pages and free flows, at the time of
  this release.
- No competitor code, design or copy is reproduced.
- Re-verify this table before using it in marketing.
