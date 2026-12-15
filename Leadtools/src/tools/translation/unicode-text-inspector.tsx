'use client';

import React, { useMemo, useState } from 'react';
import { Binary, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { inspectText, summarizeText } from '@/lib/language/unicode';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = 'Café naïve — مرحبا — 你好 — 🙂';

const ROW_LIMIT = 200;

export default function UnicodeTextInspector() {
  const [text, setText] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => summarizeText(text), [text]);
  const characters = useMemo(() => inspectText(text, ROW_LIMIT), [text]);
  const totalCharacters = useMemo(() => Array.from(text).length, [text]);

  const copyTable = async () => {
    const rows = [
      ['index', 'char', 'code point', 'decimal', 'utf-8 bytes', 'script', 'category'].join('\t'),
      ...characters.map((info) =>
        [info.index, info.char, info.hex, info.decimal, info.utf8Bytes, info.script, info.category].join('\t')
      ),
    ].join('\n');
    const ok = await copyToClipboard(rows);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const cards: [string, string | number][] = [
    ['Characters (graphemes)', summary.graphemes],
    ['Code points', summary.codePoints],
    ['UTF-16 units', summary.utf16Units],
    ['UTF-8 bytes', summary.utf8Bytes],
    ['Words', summary.words],
    ['Lines', summary.lines],
    ['Scripts', summary.scripts.length],
    ['Non-printable controls', summary.nonPrintable],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <Binary className="h-4 w-4 text-blue-500" />
            Text to inspect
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
          rows={5}
          dir="auto"
          spellCheck={false}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm dark:border-gray-800 dark:bg-gray-950"
          placeholder="Paste text with mixed scripts, emoji or combining marks…"
        />
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {label}
            </dt>
            <dd className="mt-1 font-mono text-xl font-bold text-gray-900 dark:text-gray-100">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </dd>
          </div>
        ))}
      </section>

      <section className="flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 bg-white p-4 text-xs dark:border-gray-800 dark:bg-gray-900">
        <span className="font-semibold text-gray-700 dark:text-gray-300">Scripts:</span>
        {summary.scripts.length === 0 ? (
          <span className="text-gray-500">none</span>
        ) : (
          summary.scripts.map((entry) => (
            <span
              key={entry.script}
              className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {entry.script} · {entry.count}
            </span>
          ))
        )}
        <span
          className={`ml-auto rounded-full px-2.5 py-1 font-semibold ${
            summary.isNfc
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
          }`}
        >
          {summary.isNfc ? 'NFC normalised' : 'Not NFC normalised'}
        </span>
        {summary.hasCombiningMarks && (
          <span className="rounded-full bg-blue-100 px-2.5 py-1 font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
            contains combining marks
          </span>
        )}
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Character breakdown
            <span className="ml-2 text-xs font-normal text-gray-500">
              showing {characters.length.toLocaleString()} of {totalCharacters.toLocaleString()}
            </span>
          </h3>
          <button
            type="button"
            onClick={copyTable}
            disabled={characters.length === 0}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied table' : 'Copy as TSV'}
          </button>
        </div>

        {characters.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
            Nothing to inspect yet.
          </p>
        ) : (
          <div className="max-h-96 overflow-auto rounded-xl border border-gray-200 dark:border-gray-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th className="px-3 py-2 font-semibold">Char</th>
                  <th className="px-3 py-2 font-semibold">Code point</th>
                  <th className="px-3 py-2 font-semibold">Decimal</th>
                  <th className="px-3 py-2 font-semibold">UTF-8</th>
                  <th className="px-3 py-2 font-semibold">Script</th>
                  <th className="px-3 py-2 font-semibold">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {characters.map((info) => (
                  <tr key={info.index} className="text-gray-700 dark:text-gray-300">
                    <td className="px-3 py-1.5 font-mono text-base">{info.char === ' ' ? '␠' : info.char}</td>
                    <td className="px-3 py-1.5 font-mono">{info.hex}</td>
                    <td className="px-3 py-1.5 font-mono">{info.decimal}</td>
                    <td className="px-3 py-1.5 font-mono">{info.utf8Bytes}</td>
                    <td className="px-3 py-1.5">{info.script}</td>
                    <td className="px-3 py-1.5">{info.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {totalCharacters > ROW_LIMIT && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Only the first {ROW_LIMIT} characters are listed. The summary above covers the whole text.
          </p>
        )}
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          &quot;Characters&quot; counts user-perceived characters (graphemes), so an emoji with a
          skin-tone modifier counts as one. Code points and UTF-16 units explain why{' '}
          <code>text.length</code> in JavaScript is usually larger than the visible character
          count. Character categories follow the Unicode general category reported by your browser.
        </p>
      </div>
    </div>
  );
}
