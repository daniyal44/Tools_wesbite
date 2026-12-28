# Privacy

## Processing model

Each tool declares `executionMode`:

| Mode | Meaning |
|---|---|
| `client` | Processed in the page; not sent to an application server |
| `hybrid` | Partly in the page, partly on a server |
| `server` | Sent to a server for processing |
| `external-api` | Sent to a third-party provider |
| `ai` | Sent to an AI model provider |

The tool page renders this, plus whether a file is involved, and never uses a
sitewide "everything stays local" claim.

## What actually leaves the browser

- Normal HTTP requests to the hosting provider (IP, user agent, requested URL)
  and to the CDN for assets.
- Google AdSense requests (the publisher script is installed sitewide).
- The contact form, delivered to Netlify Forms.
- `/activity` calls the GitHub API **from the server**, not the browser.
- Tools that require a network request (for example, fetching a URL the user
  supplies) state that on their page.

## Local storage keys

| Key | Contents |
|---|---|
| `leadtools-theme` | `light` / `dark` / `system` |
| `leadtools_favorite_tools` | JSON array of tool slugs |
| `leadtools_recent_tools` | JSON array of `{slug,name,category,timestamp}` |
| `leadtools_tool_feedback` | JSON object of per-slug `up`/`down` |
| `leadtools_saved_ai_tools` | JSON array of AI listing slugs |
| `leadtools_retro_cards` | JSON array of retrospective cards |
| `leadtools_video_frames_settings` | JSON object of frame-extractor settings |
| `leadtools_locale` | interface language code |

None of these are transmitted. They are readable only by this origin and can be
cleared through browser site-data settings.

Legacy keys from the previous brand are migrated once on first access and then
deleted; the migration is implemented in `src/lib/storage.ts`.

## Advertising

Google AdSense is loaded through a script in the root layout. Ad personalisation
and consent are governed by Google's own consent flow; the site does not add
additional trackers. No tool input, file content or clipboard content is sent to
any advertising system.

## Analytics

No analytics package is installed and no engagement numbers are displayed.
`/activity` shows repository commits, which are public GitHub data.

## Children

The site is a general-purpose utility site and does not knowingly collect
personal data from anyone, including children. The contact form is the only
place a visitor can submit personal information, and it is optional.

## Requests

To ask what data is held about you, or to have a contact-form submission
removed, email `m.daniyalkhan490@gmail.com`.
