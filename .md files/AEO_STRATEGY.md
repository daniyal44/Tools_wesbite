# Answer engine optimization (AEO)

## Goal

A reader or an answer engine should be able to answer "what does this tool do
and what happens to my data?" from the page alone, without scrolling through
marketing copy.

## Structure every tool page follows

1. **Definition** — H1 plus one sentence naming the operation.
2. **Direct answer** — a highlighted "Quick Answer" paragraph: what to do, where
   processing happens, what you get.
3. **Steps** — three numbered steps, identical to the `HowTo` schema.
4. **Data handling** — six factual rows derived from the definition:
   where work happens, what you provide, getting the result, batch, account,
   cost.
5. **Limitations** — capacity and quality caveats specific to the tool.
6. **FAQ** — four questions, either authored in the definition or generated
   from its flags. Visible text and `FAQPage` are the same array.
7. **Related tools.**

## Rules

- Schema must not contain anything a reader cannot see.
- Do not emit FAQ schema for questions the tool cannot answer.
- Prefer short declarative sentences over keyword strings.
- Numbers must come from the tool (counts, sizes) or be absent.
- Where the answer depends on a third party (GitHub, a browser API), say so.

## Question patterns used in copy

- "Is X free to use?"
- "What happens to the input I choose/enter?"
- "Does X work on mobile browsers?"
- "What affects how long X takes?"
- Tool-specific: formats supported, limits, accuracy caveats.

## What was removed

- Generic comparison tables repeated on every tool page.
- A sitewide assertion that all inputs stay on the device.
- FAQ answers that referenced the retired brand or claimed capabilities the
  tool does not have.

## Verifying

- `npm run check:catalog` — every tool has a component and metadata.
- Manual spot check: compare the FAQ section with the JSON-LD in page source.
- Google Rich Results Test / Schema Markup Validator for vocabulary validity.

## Expansion (2026-12-18)

Per-page AEO rules for new tools and the blog hierarchy are in
[MASTER_PROMPT_EXPANSION.md](./MASTER_PROMPT_EXPANSION.md) §8.4 and §9.4: answer-first
paragraphs, visible FAQs matching `FAQPage`, concise `HowTo` steps, data tables and definitions,
unique content per page.

All 273 tool definitions now include at least two authored FAQ entries (17 legacy definitions were
backfilled), and every active category hub renders an FAQ section with matching `FAQPage` JSON-LD.
Tool JSON-LD adds `speakable` (`h1` and `.quick-answer`) and `about` entities, and each tool page
shows a visible "Key Terms & Related Searches" list. `npm run check:seo` enforces these minimums.
