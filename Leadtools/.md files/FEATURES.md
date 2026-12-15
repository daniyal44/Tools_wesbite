# Features

Only behaviour that exists in the repository is listed. Counts are verified by
`npm run check:catalog`.

## Discovery

- Search dialog (⌘K / Ctrl-K) over tool names, descriptions and keywords.
- `/tools` directory with text search and category filters.
- `/categories` lists categories that contain tools.
- HTML sitemap at `/sitemap`; XML sitemap at `/sitemap.xml`.
- Related-tool grids on every tool page (explicit relations first, then the
  same category).
- Favourites and a recent-tools strip, stored locally.
- 305-entry AI directory with search, pricing/country filters and profiles.

## Tool experience

- Shared page shell: breadcrumbs, category badge, version, H1, processing
  location, how-to steps, data-handling panel, FAQ, previous/next within the
  category.
- Copy and download actions where the tool supports them.
- Favourite, feedback, share, embed and citation dialogs.
- Per-tool privacy statement derived from `executionMode` and
  `requiresUpload`, not from a global claim.
- Client-side processing for text, JSON, encoding, colour, most image work,
  PDF operations and audio analysis.

## Language

- Interface-language selector: English, Urdu, Arabic, Spanish, French, German,
  Portuguese, Hindi, Chinese (Simplified), Japanese.
- RTL layout direction for Urdu and Arabic (`dir` on `<html>`).
- Choice persisted in `leadtools_locale`; tool pages remain English and this is
  stated in the selector.
- Language tools: detector, RTL formatter, Unicode inspector, Arabic/Urdu
  diacritics remover.

## Trust and transparency

- `executionMode` shown on every tool page, with a specific panel explaining
  what each flag means for that tool.
- No "100% private" claim; hosting logs, the contact form and advertising are
  described in the privacy policy.
- AI directory entries are described as compiled public information, not
  benchmarks.
- `/activity` shows real commit history and labels it as repository activity,
  not traffic.
- Contact form with a "Tool Request" topic; delivered through Netlify Forms.

## Developer and SEO utilities added in this release

- Heading structure analyzer.
- Canonical and meta-tag checker.
- llms.txt generator.
- `.gitignore` generator.
- HTTP header analyzer.
- User-agent parser.
- Remove line breaks.

## Not present (do not claim otherwise)

- Machine translation, OCR of scanned PDFs, server-side video transcoding,
  live URL fetching for SEO checks, rank tracking, backlink data, website
  traffic analytics, user accounts, payments, comments.
