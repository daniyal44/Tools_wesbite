/**
 * Right-to-left text helpers.
 *
 * The Unicode bidirectional algorithm already renders mixed Arabic/Urdu and
 * Latin text correctly in most cases. What it cannot do is stop a leading or
 * trailing neutral character (punctuation, parentheses, a phone number) from
 * "jumping" to the wrong side. The functions here add the explicit marks that
 * fix that, which is what designers and CMS editors need when copy is pasted
 * into a form that only wraps text in a `dir` attribute.
 */

export interface RtlOptions {
  /** Prefix the text with U+200F RIGHT-TO-LEFT MARK. */
  addRlm: boolean;
  /** Wrap Latin/number runs with U+2066 LEFT-TO-RIGHT ISOLATE … U+2069 POP DIRECTIONAL ISOLATE. */
  isolateLtrRuns: boolean;
  /** Wrap the whole string in U+202B RLE … U+202C PDF. */
  embed: boolean;
}

export const DEFAULT_RTL_OPTIONS: RtlOptions = {
  addRlm: true,
  isolateLtrRuns: false,
  embed: false,
};

const RLM = '‏';
const LRI = '⁦';
const PDI = '⁩';
const RLE = '‫';
const PDF = '‬';

/** Latin letters, digits and the punctuation that commonly travels with them. */
const LTR_RUN = /([A-Za-z0-9][A-Za-z0-9\s.,:/@#%+()-]*[A-Za-z0-9]|[A-Za-z0-9])/g;

export function formatRtl(text: string, options: RtlOptions = DEFAULT_RTL_OPTIONS): string {
  let output = text;

  if (options.isolateLtrRuns) {
    output = output.replace(LTR_RUN, (run) => {
      // Do not isolate a run that is only whitespace.
      if (!/[A-Za-z0-9]/.test(run)) return run;
      return `${LRI}${run}${PDI}`;
    });
  }

  if (options.embed) {
    output = `${RLE}${output}${PDF}`;
  }

  if (options.addRlm) {
    output = `${RLM}${output}`;
  }

  return output;
}

export interface DirectionStats {
  rtlCharacters: number;
  ltrCharacters: number;
  neutralCharacters: number;
  dominant: 'rtl' | 'ltr' | 'neutral';
}

/** Counts strong RTL (Arabic/Hebrew) and strong LTR (Latin/digits) characters. */
export function getDirectionStats(text: string): DirectionStats {
  let rtlCharacters = 0;
  let ltrCharacters = 0;
  let neutralCharacters = 0;

  for (const char of text) {
    if (/[֐-׿؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/.test(char)) {
      rtlCharacters += 1;
    } else if (/[A-Za-z0-9]/.test(char)) {
      ltrCharacters += 1;
    } else {
      neutralCharacters += 1;
    }
  }

  const dominant =
    rtlCharacters === 0 && ltrCharacters === 0
      ? 'neutral'
      : rtlCharacters >= ltrCharacters
        ? 'rtl'
        : 'ltr';

  return { rtlCharacters, ltrCharacters, neutralCharacters, dominant };
}

/** Adds a bidi paragraph wrapper suitable for pasting into HTML attributes. */
export function buildDirAttribute(text: string): { dir: 'rtl' | 'ltr'; lang: string } {
  const stats = getDirectionStats(text);
  const arabic = /[؀-ۿ]/.test(text);
  return { dir: stats.dominant === 'rtl' ? 'rtl' : 'ltr', lang: arabic ? 'ar' : 'en' };
}
