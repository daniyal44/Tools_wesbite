'use client';

import React, { useMemo, useState } from 'react';
import { Type, Copy, BarChart2, AlertTriangle, CheckCircle } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

interface DensityRow {
  phrase: string;
  count: number;
  density: number;
  words: number;
}

function topN(text: string, n: number): DensityRow[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const totalWords = tokens.length;
  if (totalWords === 0) return [];

  const single: Record<string, number> = {};
  const bigram: Record<string, number> = {};
  const trigram: Record<string, number> = {};

  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const prev = tokens[i - 1];
    const prev2 = tokens[i - 2];

    single[word] = (single[word] || 0) + 1;

    if (prev) {
      bigram[`${prev} ${word}`] = (bigram[`${prev} ${word}`] || 0) + 1;
    }
    if (prev && prev2) {
      trigram[`${prev2} ${prev} ${word}`] = (trigram[`${prev2} ${prev} ${word}`] || 0) + 1;
    }
  }

  const rows: DensityRow[] = [
    ...Object.entries(single)
      .map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 1 }))
      .sort((a, b) => b.count - a.count),
    ...Object.entries(bigram)
      .map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 2 }))
      .sort((a, b) => b.count - a.count),
    ...Object.entries(trigram)
      .map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 3 }))
      .sort((a, b) => b.count - a.count),
  ];

  return rows.slice(0, n);
}

function targetRows(text: string, targets: string[]): DensityRow[] {
  const lower = text.toLowerCase();
  const totalWords = text.match(/\b\w+\b/g)?.length || 0;
  if (totalWords === 0) return [];

  return targets
    .map((raw) => raw.trim().toLowerCase())
    .filter(Boolean)
    .map((phrase) => {
      const needle = phrase;
      let count = 0;
      let index = 0;
      while (index < lower.length) {
        const pos = lower.indexOf(needle, index);
        if (pos === -1) break;
        const before = pos === 0 ? '^' : lower[pos - 1];
        const after = pos + needle.length >= lower.length ? '$' : lower[pos + needle.length];
        const wordBefore = /[a-z0-9]/.test(before);
        const wordAfter = /[a-z0-9]/.test(after);
        if (wordBefore || wordAfter) {
          index = pos + 1;
          continue;
        }
        count += 1;
        index = pos + needle.length;
      }
      return {
        phrase,
        count,
        density: totalWords > 0 ? (count / totalWords) * 100 : 0,
        words: phrase.split(/\s+/).length,
      };
    })
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count);
}

export default function KeywordDensityChecker() {
  const [content, setContent] = useState('');
  const [targets, setTargets] = useState('');
  const [copied, setCopied] = useState(false);

  const words = useMemo(() => (content.trim() ? content.match(/\b\w+\b/g)?.length || 0 : 0), [content]);

  const top = useMemo(() => topN(content, 12), [content]);

  const targetsList = useMemo(() =>
    targets
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    [targets]
  );

  const targetResults = useMemo(
    () => targetRows(content, targetsList),
    [content, targetsList]
  );

  const totalOccurrences = useMemo(
    () => targetResults.reduce((sum, r) => sum + r.count, 0),
    [targetResults]
  );

  const densityWarning = words > 0 && totalOccurrences / words > 0.04;

  const handleCopySummary = async () => {
    const lines = [
      `Word count: ${words}`,
      ``,
      targetsList.length > 0 ? `Target phrases:` : `Top phrases:`,
      ...targetResults.length > 0
        ? targetResults.map((r) => `${r.phrase} — ${r.count}x (${r.density.toFixed(2)}%)`)
        : top.map((r) => `${r.phrase} — ${r.count}x (${r.density.toFixed(2)}%)`),
    ];
    await copyToClipboard(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Type className="h-4 w-4 text-blue-500" />
            Content
          </h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm font-mono dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste the page copy, blog post, or draft you want to analyze."
          />
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{words} words</span>
            <span>Paragraphs: {content.split(/\n\s*\n/).filter(Boolean).length}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-orange-500" />
            Target keywords
          </h3>
          <textarea
            value={targets}
            onChange={(e) => setTargets(e.target.value)}
            rows={3}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="coffee grinder, best coffee grinder, how to use coffee grinder"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Separate phrases with commas. Leave empty to see the most frequent phrases in the text.
          </p>
        </div>
      </div>

      {words === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Paste content to see keyword density and the most frequent phrases.
        </div>
      )}

      {words > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Analysis</span>
              {densityWarning && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  High target usage
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {copied ? (
                <>
                  <Copy className="h-3.5 w-3.5 text-green-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy summary
                </>
              )}
            </button>
          </div>

          {targetResults.length > 0 && (
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Target keyword usage</h3>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                    <th className="pb-2 font-medium">Phrase</th>
                    <th className="pb-2 font-medium">Occurrences</th>
                    <th className="pb-2 font-medium">Density</th>
                    <th className="pb-2 font-medium">Words</th>
                  </tr>
                </thead>
                <tbody>
                  {targetResults.map((r) => (
                    <tr
                      key={r.phrase}
                      className="border-b border-gray-50 dark:border-gray-900/40"
                    >
                      <td className="py-2 text-gray-900 dark:text-gray-100">{r.phrase}</td>
                      <td className="py-2 text-gray-700 dark:text-gray-300 font-mono">{r.count}</td>
                      <td className="py-2 text-gray-700 dark:text-gray-300 font-mono">{r.density.toFixed(2)}%</td>
                      <td className="py-2 text-gray-700 dark:text-gray-300">{r.words}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Total target occurrences: {totalOccurrences} across {words} words.
              </p>
            </div>
          )}

          {targetResults.length === 0 && targets.trim() && (
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 p-5 text-center text-sm text-gray-500 dark:text-gray-400">
              No target phrases found in the text.
            </div>
          )}

          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-purple-500" />
              Most frequent phrases
            </h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                  <th className="pb-2 font-medium">Phrase</th>
                  <th className="pb-2 font-medium">Count</th>
                  <th className="pb-2 font-medium">Density</th>
                </tr>
              </thead>
              <tbody>
                {top.map((r) => (
                  <tr key={r.phrase} className="border-b border-gray-50 dark:border-gray-900/40">
                    <td className="py-2 text-gray-900 dark:text-gray-100">{r.phrase}</td>
                    <td className="py-2 text-gray-700 dark:text-gray-300 font-mono">{r.count}</td>
                    <td className="py-2 text-gray-700 dark:text-gray-300 font-mono">{r.density.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Density is the share of words or phrases relative to the total word count.
            </p>
          </div>

          {densityWarning && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <span className="font-semibold">Reading note:</span>
              {' '}Target phrases appear often relative to the total word count. Modern pages usually read better when the main phrase appears a few natural times rather than being repeated mechanically.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
