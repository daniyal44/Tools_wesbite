/**
 * Arabic and Urdu text cleanup.
 *
 * Harakat (tashkeel) are optional vowel marks. Removing them is a common
 * normalisation step for search, subtitles and word counting, but it changes
 * the text, so each transformation is opt-in and the tool reports exactly how
 * many marks it removed.
 */

/** Arabic + Urdu diacritics: harakat, Quranic marks, superscript alef, Urdu marks. */
const DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭ]/g;
const TATWEEL = /ـ/g;

export interface ArabicNormalizeOptions {
  removeDiacritics: boolean;
  removeTatweel: boolean;
  unifyAlef: boolean;
  unifyYeh: boolean;
  removeTaMarbuta: boolean;
}

export const DEFAULT_ARABIC_OPTIONS: ArabicNormalizeOptions = {
  removeDiacritics: true,
  removeTatweel: false,
  unifyAlef: false,
  unifyYeh: false,
  removeTaMarbuta: false,
};

export interface NormalizeResult {
  text: string;
  removed: {
    diacritics: number;
    tatweel: number;
    alef: number;
    yeh: number;
    taMarbuta: number;
  };
  remainingDiacritics: number;
}

function count(text: string, pattern: RegExp): number {
  return text.match(pattern)?.length ?? 0;
}

export function normalizeArabic(text: string, options: ArabicNormalizeOptions): NormalizeResult {
  let output = text;

  const removed = {
    diacritics: 0,
    tatweel: 0,
    alef: 0,
    yeh: 0,
    taMarbuta: 0,
  };

  if (options.removeDiacritics) {
    removed.diacritics = count(output, DIACRITICS);
    output = output.replace(DIACRITICS, '');
  }

  if (options.removeTatweel) {
    removed.tatweel = count(output, TATWEEL);
    output = output.replace(TATWEEL, '');
  }

  if (options.unifyAlef) {
    const pattern = /[أإآٱ]/g;
    removed.alef = count(output, pattern);
    output = output.replace(pattern, 'ا');
  }

  if (options.unifyYeh) {
    // Arabic yeh (ي) and alef maqsura (ى) both map to alef maqsura in Arabic
    // orthography, but Urdu uses yeh barree (ے). Mapping to ي is the common
    // search-normalisation choice.
    const pattern = /[ىئ]/g;
    removed.yeh = count(output, pattern);
    output = output.replace(pattern, 'ي');
  }

  if (options.removeTaMarbuta) {
    const pattern = /ة/g;
    removed.taMarbuta = count(output, pattern);
    output = output.replace(pattern, 'ه');
  }

  return {
    text: output,
    removed,
    remainingDiacritics: count(output, DIACRITICS),
  };
}

/** Counts the diacritic marks present without changing the text. */
export function countDiacritics(text: string): number {
  return count(text, DIACRITICS) + count(text, TATWEEL);
}
