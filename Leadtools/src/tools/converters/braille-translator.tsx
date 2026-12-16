'use client';

import React, { useMemo, useState } from 'react';
import { Languages, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const LETTERS: Record<string, string> = {
  a: '⠁',
  b: '⠃',
  c: '⠉',
  d: '⠙',
  e: '⠑',
  f: '⠋',
  g: '⠛',
  h: '⠓',
  i: '⠊',
  j: '⠚',
  k: '⠅',
  l: '⠇',
  m: '⠍',
  n: '⠝',
  o: '⠕',
  p: '⠏',
  q: '⠟',
  r: '⠗',
  s: '⠎',
  t: '⠞',
  u: '⠥',
  v: '⠧',
  w: '⠺',
  x: '⠭',
  y: '⠽',
  z: '⠵',
};

const DIGITS: Record<string, string> = {
  '1': '⠁',
  '2': '⠃',
  '3': '⠉',
  '4': '⠙',
  '5': '⠑',
  '6': '⠋',
  '7': '⠛',
  '8': '⠓',
  '9': '⠊',
  '0': '⠚',
};

const PUNCTUATION: Record<string, string> = {
  '.': '⠲',
  ',': '⠂',
  ';': '⠆',
  ':': '⠒',
  '?': '⠦',
  '!': '⠖',
  "'": '⠄',
  '"': '⠶',
  '-': '⠤',
  '(': '⠐⠣',
  ')': '⠐⠜',
  '/': '⠸⠌',
  '&': '⠯',
  '+': '⠬',
  '=': '⠨⠅',
  '$': '⠫',
  '@': '⠈⠁',
  '_': '⠨⠤',
};

const CAPITAL = '⠠';
const NUMBER_SIGN = '⠼';
const LETTER_SIGN = '⠰';

function toBraille(text: string): string {
  let output = '';
  let numberMode = false;

  for (const raw of text) {
    if (raw === '\n') {
      output += '\n';
      numberMode = false;
      continue;
    }
    if (raw === ' ' || raw === '\t') {
      output += ' ';
      numberMode = false;
      continue;
    }

    const lower = raw.toLowerCase();
    if (lower >= 'a' && lower <= 'z') {
      if (numberMode) {
        output += LETTER_SIGN;
        numberMode = false;
      }
      if (raw !== lower) output += CAPITAL;
      output += LETTERS[lower];
      continue;
    }

    if (raw >= '0' && raw <= '9') {
      if (!numberMode) {
        output += NUMBER_SIGN;
        numberMode = true;
      }
      output += DIGITS[raw];
      continue;
    }

    const punct = PUNCTUATION[raw];
    if (punct) {
      if (numberMode) {
        output += LETTER_SIGN;
        numberMode = false;
      }
      output += punct;
      continue;
    }

    numberMode = false;
    output += raw;
  }

  return output;
}

export default function BrailleTranslator() {
  const [text, setText] = useState('Hello, World! 2026');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => toBraille(text), [text]);

  const handleCopy = async () => {
    if (!output) return;
    if (await copyToClipboard(output)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              <Languages className="h-4 w-4 text-blue-500" />
              English text
            </h3>
            <button
              type="button"
              onClick={() => setText('')}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={9}
            spellCheck={false}
            placeholder="Type English text to convert to Braille…"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          />
        </section>

        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Braille output</h3>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="min-h-52 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-50 p-4 text-2xl leading-loose tracking-widest text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100">
            {output || '—'}
          </pre>
        </section>
      </div>

      <section className="grid gap-3 rounded-2xl border border-gray-200 bg-white p-5 text-xs text-gray-600 sm:grid-cols-3 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
        <div>
          <span className="font-mono text-base">{CAPITAL} ⠠</span>
          <p className="mt-1">Capital sign before an uppercase letter.</p>
        </div>
        <div>
          <span className="font-mono text-base">⠼ ⠼</span>
          <p className="mt-1">Number sign before a number.</p>
        </div>
        <div>
          <span className="font-mono text-base">⠰ ⠰</span>
          <p className="mt-1">Letter sign after a number when a letter follows directly.</p>
        </div>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This is Grade 1 (uncontracted) Braille using Unicode Braille Patterns. For printing on a Braille
          embosser, check which standard (Grade 2, UEB, or a local language) your device expects.
        </p>
      </div>
    </div>
  );
}
