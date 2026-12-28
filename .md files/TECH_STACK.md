# Technology stack

Versions are the ones declared in `package.json`; do not upgrade them in a
patch release without re-running the full check suite.

| Layer | Choice | Version | Used for |
|---|---|---|---|
| Framework | Next.js | 16.3.8 | App Router, metadata, static generation, route handlers |
| UI runtime | React / React DOM | 19.2.8 | components |
| Language | TypeScript | ^5 (strict) | all application code |
| Styling | Tailwind CSS + `@tailwindcss/postcss` | v4 | utility styling, design tokens |
| Icons | lucide-react | ^1.52.0 | interface icons |
| Validation | zod | ^4.6.5 | input schema validation where used |
| PDF engine | pdf-lib | ^1.17.1 | create/modify PDFs in the browser |
| PDF rendering | pdfjs-dist | ^6.4.299 | render PDF pages to canvas |
| Video | @ffmpeg/ffmpeg + @ffmpeg/util | ^0.12.x | in-browser transcoding (loaded only on video tool routes) |
| HEIC | heic2any | ^0.0.4 | HEIC → JPEG in the browser |
| QR | qrcode | ^1.5.4 | QR generation |
| MDX | next-mdx-remote | ^6.0.0 | structured content rendering helpers |
| Reading time | reading-time | ^1.5.0 | text statistics |
| Lint | eslint + eslint-config-next | ^9 / 16.3.8 | static analysis |
| Types | @types/node, @types/react, @types/react-dom | ^20 / ^19 | type definitions |
| Hosting | @netlify/plugin-nextjs | ^5.16.8 | Netlify runtime integration |

## Why these, briefly

- **pdf-lib over a server renderer:** PDFs never need to leave the device for
  merging, rotating, watermarking, numbering or metadata edits.
- **ffmpeg.wasm:** the only practical way to transcode video in a static site;
  it is dynamically imported so its multi-megabyte payload is never in the
  initial route bundle.
- **No state library:** registry data is compile-time; UI state is local. The
  only global contexts are theme and locale.
- **No analytics SDK:** nothing is installed, so nothing collects tool input.

## Removed or avoided

- No CSS-in-JS runtime.
- No moment.js; date formatting uses `Intl` and native `Date`.
- No client-side router other than the App Router.
- No server database; there is no user data store to breach.

## Node version

Netlify builds with Node 22 (`netlify.toml`). Development on Node 20+ works;
the test runner uses Node's built-in test module and TypeScript type stripping,
which requires Node 22.6+ (22.18+ for it to be on by default).
