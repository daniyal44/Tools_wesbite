/**
 * Character-level Unicode inspection used by the Unicode inspector tool.
 * Everything runs locally with the platform's own string and Intl support, so
 * the results describe the text exactly as the browser received it.
 */

export interface CharacterInfo {
  index: number;
  char: string;
  codePoint: number;
  hex: string;
  decimal: number;
  utf8Bytes: number;
  script: string;
  category: string;
  name: string;
}

const SCRIPT_PATTERNS: [string, RegExp][] = [
  ['Latin', /[A-Za-zÀ-ɏḀ-ỿ]/],
  ['Arabic', /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/],
  ['Hebrew', /[֐-׿]/],
  ['Devanagari', /[ऀ-ॿ]/],
  ['Bengali', /[ঀ-৿]/],
  ['Gurmukhi', /[਀-੿]/],
  ['Gujarati', /[઀-૿]/],
  ['Tamil', /[஀-௿]/],
  ['Telugu', /[ఀ-౿]/],
  ['Kannada', /[ಀ-೿]/],
  ['Malayalam', /[ഀ-ൿ]/],
  ['Thai', /[฀-๿]/],
  ['Cyrillic', /[Ѐ-ӿ]/],
  ['Greek', /[Ͱ-Ͽ]/],
  ['Hiragana', /[぀-ゟ]/],
  ['Katakana', /[゠-ヿㇰ-ㇿ]/],
  ['Hangul', /[가-힯ᄀ-ᇿ]/],
  ['Han', /[㐀-䶿一-鿿豈-﫿]/],
  ['Emoji', /\p{Extended_Pictographic}/u],
];

function scriptFor(char: string): string {
  for (const [script, pattern] of SCRIPT_PATTERNS) {
    if (pattern.test(char)) return script;
  }
  if (/\p{M}/u.test(char)) return 'Combining mark';
  if (/\p{N}/u.test(char)) return 'Number';
  if (/\p{P}/u.test(char)) return 'Punctuation';
  if (/\p{Z}/u.test(char)) return 'Separator';
  if (/\p{Cc}/u.test(char)) return 'Control';
  if (/\p{S}/u.test(char)) return 'Symbol';
  return 'Other';
}

function category(cls: string, char: string): string {
  if (/\p{Lu}/u.test(char)) return 'Uppercase letter';
  if (/\p{Ll}/u.test(char)) return 'Lowercase letter';
  if (/\p{Lt}/u.test(char)) return 'Titlecase letter';
  if (/\p{Lm}/u.test(char)) return 'Modifier letter';
  if (/\p{Lo}/u.test(char)) return 'Other letter';
  if (/\p{Mn}/u.test(char)) return 'Non-spacing mark';
  if (/\p{Mc}/u.test(char)) return 'Spacing mark';
  if (/\p{Nd}/u.test(char)) return 'Decimal digit';
  if (/\p{Nl}/u.test(char)) return 'Letter number';
  if (/\p{No}/u.test(char)) return 'Other number';
  if (/\p{Pc}/u.test(char)) return 'Connector punctuation';
  if (/\p{Pd}/u.test(char)) return 'Dash punctuation';
  if (/\p{Ps}/u.test(char)) return 'Opening punctuation';
  if (/\p{Pe}/u.test(char)) return 'Closing punctuation';
  if (/\p{Pi}/u.test(char)) return 'Initial punctuation';
  if (/\p{Pf}/u.test(char)) return 'Final punctuation';
  if (/\p{Po}/u.test(char)) return 'Other punctuation';
  if (/\p{Zs}/u.test(char)) return 'Space separator';
  if (/\p{Zl}/u.test(char)) return 'Line separator';
  if (/\p{Zp}/u.test(char)) return 'Paragraph separator';
  if (/\p{Cc}/u.test(char)) return 'Control';
  if (/\p{Cf}/u.test(char)) return 'Format character';
  if (/\p{Co}/u.test(char)) return 'Private use';
  if (/\p{So}/u.test(char)) return 'Other symbol';
  if (/\p{Sm}/u.test(char)) return 'Math symbol';
  if (/\p{Sc}/u.test(char)) return 'Currency symbol';
  if (/\p{Sk}/u.test(char)) return 'Modifier symbol';
  return cls;
}

export function inspectCharacter(char: string, index: number): CharacterInfo {
  const codePoint = char.codePointAt(0) ?? 0;
  const utf8 = new TextEncoder().encode(char).length;
  const script = scriptFor(char);
  return {
    index,
    char,
    codePoint,
    hex: `U+${codePoint.toString(16).toUpperCase().padStart(4, '0')}`,
    decimal: codePoint,
    utf8Bytes: utf8,
    script,
    category: category('Other', char),
    name: script,
  };
}

export interface TextSummary {
  utf16Units: number;
  codePoints: number;
  graphemes: number;
  utf8Bytes: number;
  lines: number;
  words: number;
  scripts: { script: string; count: number }[];
  isNfc: boolean;
  nonPrintable: number;
  /** True when any two sequences of code points render as one visible glyph. */
  hasCombiningMarks: boolean;
}

export function summarizeText(text: string): TextSummary {
  const characters = Array.from(text);
  const scripts = new Map<string, number>();
  let nonPrintable = 0;
  let hasCombiningMarks = false;

  for (const char of characters) {
    const script = scriptFor(char);
    scripts.set(script, (scripts.get(script) ?? 0) + 1);
    if (/\p{Cc}/u.test(char) && char !== '\n' && char !== '\r' && char !== '\t') nonPrintable += 1;
    if (/\p{M}/u.test(char)) hasCombiningMarks = true;
  }

  const segmenter =
    typeof Intl !== 'undefined' && 'Segmenter' in Intl
      ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
      : null;

  return {
    utf16Units: text.length,
    codePoints: characters.length,
    graphemes: segmenter ? Array.from(segmenter.segment(text)).length : characters.length,
    utf8Bytes: new TextEncoder().encode(text).length,
    lines: text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    scripts: Array.from(scripts.entries())
      .map(([script, count]) => ({ script, count }))
      .sort((a, b) => b.count - a.count),
    isNfc: text.normalize('NFC') === text,
    nonPrintable,
    hasCombiningMarks,
  };
}

export function inspectText(text: string, limit = 500): CharacterInfo[] {
  const characters = Array.from(text);
  const slice = characters.slice(0, limit);
  let index = 0;
  return slice.map((char) => {
    const info = inspectCharacter(char, index);
    index += char.length;
    return info;
  });
}
