/** Keep meta descriptions within the ~158 character SERP limit without cutting mid-word. */
export function clampDescription(input: string, max = 150): string {
  const clean = input.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > 60 ? cut.slice(0, lastSpace) : cut;
  return `${body.replace(/[.,;:!?—-]+$/, '')}…`;
}

/**
 * Keep page titles within the ~60 character SERP limit (~580px), which is where
 * Google starts truncating instead of rewriting.
 *
 * Clauses are dropped from the end, so the leading phrase — which names the tool
 * and carries the query — survives intact:
 *
 *   "Free Video to PNG Converter — Extract Lossless PNG Frames | LEADTOOLS"
 *     -> "Free Video to PNG Converter — Extract Lossless PNG Frames"
 *
 * The brand suffix goes first, then qualifiers, then a trailing parenthetical.
 * Only if a single clause is still too long is it cut, and then on a word
 * boundary with no ellipsis, so it reads as a phrase rather than a truncation.
 *
 * Kept in sync with the copy in `scripts/audit-tool-titles.mjs`, which measures
 * the same rule over every tool definition.
 */
const TITLE_SEPARATOR = /(\s+[|—–-]\s+)/;

export function clampTitle(input: string, max = 60): string {
  const clean = input.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const tokens = clean.split(TITLE_SEPARATOR);
  for (let count = tokens.length - 2; count >= 1; count -= 2) {
    const candidate = tokens.slice(0, count).join('').trim();
    if (candidate.length <= max) return candidate;
  }

  let withoutParens = tokens[0];
  while (/\([^()]*\)\s*$/.test(withoutParens)) {
    withoutParens = withoutParens.replace(/\s*\([^()]*\)\s*$/, '').trim();
    if (withoutParens.length <= max) return withoutParens;
  }

  const cut = withoutParens.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > 30 ? cut.slice(0, lastSpace) : cut;
  return body.replace(/[.,;:!?—–-]+$/, '').trim();
}
