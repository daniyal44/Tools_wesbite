/**
 * Lightweight, offline language identification.
 *
 * This is a heuristic: it scores Unicode scripts and a small set of high-value
 * function words per language. It is good enough to tell Arabic from Urdu,
 * Chinese from Japanese, and English from Spanish, but it is not a trained
 * classifier and the UI presents results as an estimate, never as a fact.
 */

export interface LanguageCandidate {
  code: string;
  name: string;
  /** 0–100, share of detected signals. */
  confidence: number;
  /** Signals that contributed, for display. */
  reasons: string[];
}

interface ScriptRange {
  script: string;
  pattern: RegExp;
}

const SCRIPT_RANGES: ScriptRange[] = [
  { script: 'Arabic', pattern: /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/g },
  { script: 'Hebrew', pattern: /[֐-׿]/g },
  { script: 'Devanagari', pattern: /[ऀ-ॿ]/g },
  { script: 'Bengali', pattern: /[ঀ-৿]/g },
  { script: 'Gurmukhi', pattern: /[਀-੿]/g },
  { script: 'Gujarati', pattern: /[઀-૿]/g },
  { script: 'Tamil', pattern: /[஀-௿]/g },
  { script: 'Telugu', pattern: /[ఀ-౿]/g },
  { script: 'Kannada', pattern: /[ಀ-೿]/g },
  { script: 'Malayalam', pattern: /[ഀ-ൿ]/g },
  { script: 'Thai', pattern: /[฀-๿]/g },
  { script: 'Georgian', pattern: /[Ⴀ-ჿ]/g },
  { script: 'Armenian', pattern: /[԰-֏]/g },
  { script: 'Cyrillic', pattern: /[Ѐ-ӿ]/g },
  { script: 'Greek', pattern: /[Ͱ-Ͽ]/g },
  { script: 'Hiragana', pattern: /[぀-ゟ]/g },
  { script: 'Katakana', pattern: /[゠-ヿㇰ-ㇿ]/g },
  { script: 'Hangul', pattern: /[가-힯ᄀ-ᇿ]/g },
  { script: 'Han', pattern: /[㐀-䶿一-鿿豈-﫿]/g },
  { script: 'Latin', pattern: /[A-Za-zÀ-ɏḀ-ỿ]/g },
];

/** Letters that are characteristic of Urdu rather than standard Arabic. */
const URDU_MARKERS = /[ٹڈڑںےھۓ]/g;

/** Letters that are characteristic of Persian. */
const PERSIAN_MARKERS = /[پچژگ]/g;

const STOPWORDS: Record<string, string[]> = {
  en: ['the', 'and', 'is', 'are', 'to', 'of', 'in', 'that', 'for', 'with', 'you', 'this', 'it', 'on', 'be'],
  es: ['el', 'la', 'los', 'las', 'de', 'que', 'y', 'en', 'un', 'una', 'por', 'con', 'para', 'es', 'del'],
  fr: ['le', 'la', 'les', 'de', 'des', 'et', 'est', 'une', 'un', 'du', 'que', 'qui', 'dans', 'pour', 'pas'],
  de: ['der', 'die', 'das', 'und', 'ist', 'nicht', 'ein', 'eine', 'mit', 'für', 'auf', 'den', 'dem', 'zu', 'sich'],
  pt: ['o', 'a', 'os', 'as', 'de', 'que', 'e', 'em', 'um', 'uma', 'para', 'com', 'não', 'do', 'da'],
  it: ['il', 'la', 'gli', 'le', 'di', 'che', 'e', 'in', 'un', 'una', 'per', 'con', 'non', 'del', 'della'],
  nl: ['de', 'het', 'een', 'en', 'van', 'is', 'niet', 'op', 'met', 'voor', 'dat', 'zijn', 'aan', 'er'],
  ur: ['ہے', 'اور', 'میں', 'کا', 'کی', 'کو', 'نہیں', 'یہ', 'سے', 'پر', 'ہیں', 'ایک', 'کہ', 'بھی', 'لیے'],
  ar: ['في', 'من', 'على', 'هذا', 'هذه', 'التي', 'الذي', 'أن', 'لا', 'إلى', 'عن', 'مع', 'كان', 'هو', 'هي'],
  hi: ['है', 'और', 'में', 'का', 'की', 'को', 'नहीं', 'यह', 'से', 'पर', 'हैं', 'एक', 'कि', 'भी', 'लिए'],
};

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  pt: 'Portuguese',
  it: 'Italian',
  nl: 'Dutch',
  ur: 'Urdu',
  ar: 'Arabic',
  fa: 'Persian',
  hi: 'Hindi',
  zh: 'Chinese',
  ja: 'Japanese',
  ko: 'Korean',
  ru: 'Russian',
  uk: 'Ukrainian',
  el: 'Greek',
  he: 'Hebrew',
  th: 'Thai',
  tr: 'Turkish',
  vi: 'Vietnamese',
  id: 'Indonesian',
  unknown: 'Unknown',
};

function countMatches(text: string, pattern: RegExp): number {
  const matches = text.match(pattern);
  return matches ? matches.length : 0;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{M}\p{N}']+/u)
    .filter((token) => token.length > 0);
}

export function detectLanguage(text: string): LanguageCandidate[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const tokens = tokenize(trimmed);
  const tokenSet = new Set(tokens);
  const scores = new Map<string, { score: number; reasons: string[] }>();

  const add = (code: string, points: number, reason: string) => {
    const current = scores.get(code) ?? { score: 0, reasons: [] };
    current.score += points;
    if (!current.reasons.includes(reason)) current.reasons.push(reason);
    scores.set(code, current);
  };

  const scriptCounts = new Map<string, number>();
  for (const { script, pattern } of SCRIPT_RANGES) {
    const count = countMatches(trimmed, pattern);
    if (count > 0) scriptCounts.set(script, count);
  }

  const latinCount = scriptCounts.get('Latin') ?? 0;
  const arabicCount = scriptCounts.get('Arabic') ?? 0;
  const hanCount = scriptCounts.get('Han') ?? 0;
  const kanaCount = (scriptCounts.get('Hiragana') ?? 0) + (scriptCounts.get('Katakana') ?? 0);

  // Script-dominant languages.
  if (kanaCount > 0) {
    add('ja', 60, 'Hiragana/Katakana characters');
    if (hanCount > 0) add('ja', 10, 'Kanji mixed with kana');
  }
  if (hanCount > 0 && kanaCount === 0) {
    add('zh', Math.min(70, 40 + hanCount), 'CJK ideographs without kana');
  }
  if (scriptCounts.get('Hangul')) add('ko', 70, 'Hangul syllables');
  if (scriptCounts.get('Cyrillic')) {
    if (/[іїєґ]/i.test(trimmed)) add('uk', 55, 'Ukrainian letters (і, ї, є, ґ)');
    else add('ru', 50, 'Cyrillic script');
  }
  if (scriptCounts.get('Greek')) add('el', 60, 'Greek script');
  if (scriptCounts.get('Hebrew')) add('he', 60, 'Hebrew script');
  if (scriptCounts.get('Thai')) add('th', 60, 'Thai script');
  if (scriptCounts.get('Devanagari')) add('hi', 55, 'Devanagari script');

  if (arabicCount > 0) {
    const urduMarkers = countMatches(trimmed, URDU_MARKERS);
    const persianMarkers = countMatches(trimmed, PERSIAN_MARKERS);
    if (urduMarkers > 0) {
      add('ur', 40 + urduMarkers * 4, 'Urdu-specific letters (ٹ ڈ ڑ ں ے ھ)');
    }
    if (persianMarkers > 0 && urduMarkers === 0) {
      add('fa', 25 + persianMarkers * 2, 'Persian letters (پ چ ژ گ)');
    }
    add('ar', 25, 'Arabic script');
    add('ur', 15, 'Arabic script may also be Urdu');
  }

  if (latinCount > 0) {
    for (const [code, words] of Object.entries(STOPWORDS)) {
      if (code === 'ur' || code === 'ar' || code === 'hi') continue;
      let hits = 0;
      for (const word of words) {
        if (tokenSet.has(word)) hits += 1;
      }
      if (hits > 0) {
        add(code, hits * 12, `${hits} common ${LANGUAGE_NAMES[code]} word${hits === 1 ? '' : 's'}`);
      }
    }

    const diacritics = countMatches(trimmed, /[áéíóúñ¿¡]/gi);
    if (diacritics > 0) add('es', Math.min(10, diacritics * 3), 'Spanish-accented characters (á é í ó ú ñ ¿ ¡)');

    const germanChars = countMatches(trimmed, /[äöüß]/gi);
    if (germanChars > 0) add('de', Math.min(10, germanChars * 4), 'German characters (ä ö ü ß)');

    const frenchChars = countMatches(trimmed, /[àâçèêëîïôùûœ]/gi);
    if (frenchChars > 0) add('fr', Math.min(10, frenchChars * 3), 'French-accented characters (à â ç è ê î ô û œ)');

    const portugueseChars = countMatches(trimmed, /[ãõç]/gi);
    if (portugueseChars > 0) add('pt', Math.min(8, portugueseChars * 3), 'Portuguese characters (ã õ ç)');

    if (scores.size === 0 && latinCount >= 3) {
      add('en', 15, 'Latin script with no stronger signals');
    }
  }

  if (scores.size === 0) {
    return [{ code: 'unknown', name: LANGUAGE_NAMES.unknown, confidence: 100, reasons: ['No letters in a recognised script'] }];
  }

  const total = Array.from(scores.values()).reduce((sum, entry) => sum + entry.score, 0);

  return Array.from(scores.entries())
    .map(([code, entry]) => ({
      code,
      name: LANGUAGE_NAMES[code] ?? code,
      confidence: Math.round((entry.score / total) * 100),
      reasons: entry.reasons,
    }))
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 5);
}

export function getScriptSummary(text: string): { script: string; count: number }[] {
  return SCRIPT_RANGES.map(({ script, pattern }) => ({ script, count: countMatches(text, pattern) }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);
}

export function languageName(code: string): string {
  return LANGUAGE_NAMES[code] ?? code;
}
