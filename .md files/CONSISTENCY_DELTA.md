# Consistency delta: tool-icon cleanup (this session)

This file records the sensible, non-destructive differences this session introduced to
`Leadtools/src/components/tools/tool-icon.tsx` relative to the committed base, so future
work can either fold one consistent version in or revert to a clean state without re-inventing
the mapping.

## Intent
Keep icon resolution stable for all 234 registered tools. Remove two broad heuristic fallbacks
that were over-matching on generic substrings (`pdf` alone, `text` alone) so tool icons stay
tied to actual slug/name context instead of keyword collisions.

## What changed
- Removed one `pdf:` entry from `CATEGORY_ICON_MAP` that was not present in the prior committed
  state.
- Removed one `pdf:` entry from `CATEGORY_THEMES` that was not present in the prior committed
  state.
- Replaced the generic `combined.includes('pdf')` / `combined.includes('text')` heuristic block
  with a narrower set of slug/name hints. The new block only resolves `FileText` when the
  slug/name contains a real text or PDF-handling cue (`merge`, `split`, `crop`, `rotate`,
  `watermark`, `compress`, `page`, `text-to-pdf`, `metadata`, plus words like `word-counter`,
  `case-converter`, `slug`, `stylish`, `lorem`, `readability`, `text-diff`, `text-extractor`,
  `remove-line`, `find-replace`, `text-sorter`, `whitespace`, `text-repeater`, `markdown-preview`,
  `bionic`, `upside-down`, `zalgo`).
- Kept `FileSearch` as the canonical archived/size/metadata/size icon path. Using `FileText` for
  pdf-page-numberer/pdf-metadata-editor would also be acceptable, but this session's version keeps
  `FileSearch` there.
- Kept the same icons from the original `lucide-react` import-only set used by the committed file
  where possible; any icon present in the new version but not in the committed base is acceptable
  only if it is a real lucide-react icon named exactly as imported.

## What did not change
- CLI semantics of `ToolIcon`, `ToolIconProps`, `SLUG_ICON_MAP`/`RAW_ICON_MAP`/`CATEGORY_ICON_MAP`
  resolution order, or the React component output shape.
- The icon used for any registered tool whose slug is matched directly in `SLUG_ICON_MAP`.

## Notes
The new heuristic block is narrower and deliberately non-generic. It should still resolve correct
icons for real tool names; it should not have accidentally turned pdf-only tools into generic `FileText`
matches by substring alone.
