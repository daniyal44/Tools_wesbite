# Contributing to LeadTools

Thanks for helping improve LeadTools. This project is a static, browser-side tools platform. Good contributions are small, tested, documented, and easy to review.

## Ground rules

- Keep changes focused. One pull request should solve one problem or add one coherent batch.
- Preserve existing working behavior. Do not replace a working architecture without a technical reason.
- Do not copy competitor source code, copyrighted text, brand assets, or protected media. Build original functionality and use original/licensed icons.
- Do not commit secrets, `.env` files, tokens, or personal data. If a credential may have been committed, stop and rotate it.
- Do not fabricate functionality, measurements, statistics, test results, rankings, or backlinks.
- Follow the project license (see `LICENSE`). By contributing, you agree that your contribution is licensed under the same license.

## Local setup

- Node.js 24 (or the version in `package.json`/CI) and npm.
- Clone the repository and install:

```bash
npm ci
```

- Run the app:

```bash
npm run dev
```

- Verify before opening a pull request:

```bash
npm run check
npm run build
```

`npm run check` includes typecheck, lint, catalog/icon/docs coverage, SEO checks, banned-string checks, and unit tests. The production build must also pass.

## Adding a tool (mandatory checklist)

1. Check for duplicates: slug/id, component path, icon content, docs, and semantic overlap. Extend or link an existing tool if one already solves the task.
2. Put calculation/logic in a pure module and add tests for normal, boundary, and invalid inputs.
3. Add a definition with id, slug, name, descriptions, category, icon, keywords, searchable text, SEO, FAQ, related tools, status, visibility, sort order, and component.
4. Add a component with clear inputs, results, errors/empty states, and a disclaimer where needed.
5. Add a unique, original SVG icon under `public/icons/<category>/<slug>.svg`.
6. Register the definition in the category index (import, array, export) and add the component-map entry.
7. Regenerate docs (`node scripts/generate-tool-docs.mjs`) and update affected README counts if the project README lists them.
8. Run the full gate: typecheck, lint, `npm run check`, build, and confirm the new HTML route is generated.
9. Update audit/analysis docs when the change affects coverage, counts, or known limitations.

## Commits and history

- Use a concise imperative subject and explain the why in the body.
- Include `Co-authored-by` trailers for human collaborators and AI assistants when they contributed. Example:

```
Co-authored-by: Solar Mini4.5 <solar-mini4-5@users.noreply.github.com>
```

- A local commit-msg hook may append trailers. The hook is local and not tracked.
- Do not rewrite published history or force-push shared branches unless a maintainer explicitly asks.

## Tests and documentation

- Add tests for pure logic; do not only rely on manual clicking.
- Keep documentation accurate: tool docs, category counts, limitations, and deployment status.
- Distinguish local build from live deployment. Do not claim a live update unless it has been deployed and verified.
- Blog/article content must be original, useful, and maintained. Do not generate repetitive keyword variants.

## Security and privacy

- Prefer client-side execution. Validate inputs and avoid `dangerouslySetInnerHTML` with user data.
- File tools need size/type limits and safe processing; do not assume client-side validation is enough for sensitive uploads.
- Use official OAuth/API flows only. Never ask for passwords or expose tokens.
- Health, legal, financial, and safety content must be educational, clearly limited, and non-diagnostic/non-operational where appropriate.

## Pull request process

1. Create a branch from `main`.
2. Make the change and run the full gate locally.
3. Open a PR with: what changed, why, how it was verified, screenshots/GIFs for UI changes, and any follow-up work.
4. Keep the diff reviewable; avoid unrelated reformatting.
5. Address review feedback. CI must pass before merge.
6. A maintainer may ask for changes, split the PR, or decline it for scope/duplication/licensing reasons.

## Definition of done

- New/changed behavior works locally.
- Tests pass and coverage is appropriate for the logic.
- Docs and counts are accurate.
- No duplicate tool/icon/content.
- Build passes and the relevant route prerenders.
- No secrets or fabricated claims.
- Commit and PR clearly describe the change and verification.

## AI assistance

AI assistants may help with code, tests, documentation, and review. AI-generated changes must still be reviewed, tested, and attributable. Include a `Co-authored-by` trailer for the AI tool/identity when it contributed. Do not use AI to invent results or bypass review.
