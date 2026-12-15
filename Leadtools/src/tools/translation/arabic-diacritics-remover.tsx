'use client';

import React, { useMemo, useState } from 'react';
import { Eraser, Copy, Check, RotateCcw, Info } from 'lucide-react';
import {
  DEFAULT_ARABIC_OPTIONS,
  countDiacritics,
  normalizeArabic,
  type ArabicNormalizeOptions,
} from '@/lib/language/arabic';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = 'اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ — یہ ایک مِثَال ہے۔';

export default function ArabicDiacriticsRemover() {
  const [text, setText] = useState(SAMPLE);
  const [options, setOptions] = useState<ArabicNormalizeOptions>(DEFAULT_ARABIC_OPTIONS);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => normalizeArabic(text, options), [text, options]);
  const marksPresent = useMemo(() => countDiacritics(text), [text]);

  const toggle = (key: keyof ArabicNormalizeOptions) => {
    setOptions((current) => ({ ...current, [key]: !current[key] }));
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(result.text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const optionRows: [keyof ArabicNormalizeOptions, string, string][] = [
    ['removeDiacritics', 'Remove harakat (tashkeel)', 'Removes U+0610–U+061A, U+064B–U+065F, U+0670 and U+06D6–U+06ED'],
    ['removeTatweel', 'Remove tatweel (ـ)', 'Deletes the elongation character U+0640'],
    ['unifyAlef', 'Unify alef forms', 'أ إ آ ٱ → ا'],
    ['unifyYeh', 'Unify yeh forms', 'ى ئ → ي'],
    ['removeTaMarbuta', 'Normalise ta marbuta', 'ة → ه'],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              <Eraser className="h-4 w-4 text-blue-500" />
              Arabic / Urdu text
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
            rows={8}
            dir="rtl"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-lg leading-loose dark:border-gray-800 dark:bg-gray-950"
            placeholder="الصق النص هنا… / یہاں متن چسپاں کریں…"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {marksPresent.toLocaleString()} diacritic / tatweel mark{marksPresent === 1 ? '' : 's'} in the input.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Cleaned output</h3>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!result.text}
              className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre
            dir="rtl"
            className="min-h-40 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-50 p-4 text-lg leading-loose text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
          >
            {result.text || '—'}
          </pre>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            {[
              ['Diacritics removed', result.removed.diacritics],
              ['Tatweel removed', result.removed.tatweel],
              ['Alef forms unified', result.removed.alef],
              ['Yeh forms unified', result.removed.yeh],
              ['Ta marbuta normalised', result.removed.taMarbuta],
              ['Marks remaining', result.remainingDiacritics],
            ].map(([label, value]) => (
              <div
                key={String(label)}
                className="rounded-lg border border-gray-100 px-3 py-2 dark:border-gray-800"
              >
                <dt className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400">{label}</dt>
                <dd className="font-mono font-bold text-gray-900 dark:text-gray-100">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Normalisation options</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {optionRows.map(([key, label, help]) => (
            <label
              key={key}
              className="flex cursor-pointer items-start gap-2 rounded-xl border border-gray-200 p-3 text-xs dark:border-gray-800"
            >
              <input
                type="checkbox"
                checked={options[key]}
                onChange={() => toggle(key)}
                className="mt-0.5 h-4 w-4 accent-blue-600"
              />
              <span>
                <span className="block font-semibold text-gray-800 dark:text-gray-200">{label}</span>
                <span className="text-gray-500 dark:text-gray-400">{help}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Alef, yeh and ta-marbuta normalisation changes spelling, which helps keyword search but
          is not suitable for published copy. The tool reports every change so you can decide.
        </p>
      </div>
    </div>
  );
}
