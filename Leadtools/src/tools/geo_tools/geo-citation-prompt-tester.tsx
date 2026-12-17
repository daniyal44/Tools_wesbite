'use client';

import React, { useMemo, useState } from 'react';
import { Quote, CheckCircle, AlertTriangle, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Check = {
  label: string;
  status: 'ok' | 'warn' | 'fail' | 'info';
  note: string;
};

function analyze(answer: string, source: string): { checks: Check[]; raw: string } {
  const lower = answer.toLowerCase();
  const checks: Check[] = [];

  if (!answer.trim()) {
    checks.push({ label: 'Answer text', status: 'fail', note: 'Paste an answer to review.' });
  } else {
    const sentences = answer.split(/[.!?]+/).filter(Boolean);
    const firstSentence = sentences[0] ?? '';
    const hasNumbers = /\d/.test(answer);
    const blunt = /^(yes|no|it depends|not really|that depends|it depends on|it varies|it varies by|in most cases|generally|on average|as a rule|typically|usually|for most|in many cases|more often than not|in general|as a general rule)/i.test(firstSentence.trim());

    checks.push({
      label: 'Directness',
      status: blunt ? 'ok' : 'info',
      note: blunt
        ? 'The answer opens with a direct stance or summary.'
        : 'Consider starting with the main point rather than a long setup.',
    });

    checks.push({
      label: 'Specific detail',
      status: hasNumbers ? 'ok' : 'warn',
      note: hasNumbers
        ? 'The answer includes at least one concrete detail.'
        : 'If accurate, add a specific value, example, or timeframe to make the claim easier to quote.',
    });

    if (sentences.length > 0) {
      const wordCount = answer.match(/\b\w+\b/g)?.length ?? 0;
      const avgSentenceLength = sentences.length > 0 ? wordCount / sentences.length : 0;
      if (avgSentenceLength > 26) {
        checks.push({
          label: 'Quote length',
          status: 'warn',
          note: `Average sentence length is about ${Math.round(avgSentenceLength)} words. Short, self-contained sentences are easier to cite.`,
        });
      } else {
        checks.push({
          label: 'Quote length',
          status: 'ok',
          note: `Average sentence length is about ${Math.round(avgSentenceLength)} words, which is usually easy to quote.`,
        });
      }
    }

    const attributionTerms = [
      { term: 'source', short: true },
      { term: 'according to', short: true },
      { term: 'based on', short: true },
      { term: 'study', short: true },
      { term: 'report', short: true },
      { term: 'official', short: true },
      { term: 'data', short: true },
      { term: 'research', short: true },
      { term: 'findings', short: true },
      { term: 'reviewed', short: true },
      { term: 'verified', short: true },
      { term: 'estimated', short: true },
      { term: 'calculated', short: true },
      { term: 'published', short: true },
      { term: 'documented', short: true },
      { term: 'reference' },
      { term: 'citation' },
      { term: 'quoted' },
      { term: 'attributed' },
      { term: 'press', short: true },
      { term: 'release', short: true },
      { term: 'statement', short: true },
      { term: 'announcement', short: true },
      { term: 'written by' },
      { term: 'reviewed by' },
      { term: 'updated by' },
      { term: 'published by' },
      { term: 'source line' },
      { term: 'source note' },
      { term: 'source attribution' },
      { term: 'source url' },
      { term: 'source link' },
      { term: 'source reference' },
      { term: 'source citation' },
      { term: 'source document' },
      { term: 'source page' },
      { term: 'source article' },
      { term: 'source blog' },
      { term: 'source guide' },
      { term: 'source book' },
      { term: 'source report' },
      { term: 'source data' },
      { term: 'source study' },
      { term: 'source research' },
      { term: 'source findings' },
      { term: 'source numbers' },
      { term: 'source figures' },
      { term: 'source values' },
      { term: 'source estimates' },
    ];

    const hasAttributionPhrase = attributionTerms.some(({ term, short }) => {
      const words = term.split(/\s+/);
      if (short) return words.some((w) => lower.includes(w));
      return words.every((w) => lower.includes(w));
    });

    checks.push({
      label: 'Source cue',
      status: hasAttributionPhrase ? 'ok' : 'info',
      note: hasAttributionPhrase
        ? 'The draft includes language that could point to a source.'
        : 'If you plan to cite a source, make the source cue explicit.',
    });
  }

  if (!source.trim()) {
    checks.push({ label: 'Source note', status: 'warn', note: 'Add a source line if you want to test a citation-friendly draft.' });
  } else {
    checks.push({
      label: 'Source note',
      status: 'ok',
      note: 'A source note is present. Keep it concise and accurate so a reader can follow it.',
    });
  }

  const raw = [
    'Citation prompt review',
    '',
    ...checks.map((c) => `${c.label}: ${c.note}`),
    '',
    ...(source.trim() ? [`Proposed source: ${source.trim()}`] : []),
  ].join('\n');

  return { checks, raw };
}

export default function GeoCitationPromptTester() {
  const [answer, setAnswer] = useState('');
  const [source, setSource] = useState('');
  const [copied, setCopied] = useState(false);

  const { checks, raw } = useMemo(() => analyze(answer, source), [answer, source]);

  const copyOutput = async () => {
    await copyToClipboard(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Quote className="h-4 w-4 text-blue-500" />
            Draft answer
          </h3>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={10}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste the draft answer you want to test as a citation-friendly statement."
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Quote className="h-4 w-4 text-orange-500" />
            Source note
          </h3>
          <textarea
            value={source}
            onChange={(e) => setSource(e.target.value)}
            rows={4}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="e.g. Source: company documentation, dated 2024; or link to the page you would cite."
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            This is a drafting review, not a fact or citation verifier.
          </p>
        </div>
      </div>

      {checks.length > 0 && (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Citation readiness review</h3>
            <button
              type="button"
              onClick={copyOutput}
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
                  Copy review
                </>
              )}
            </button>
          </div>
          <ul className="space-y-2">
            {checks.map((check, index) => (
              <li
                key={index}
                className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                  check.status === 'ok'
                    ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : check.status === 'warn'
                    ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20'
                    : 'border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20'
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 ${
                    check.status === 'ok'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : check.status === 'warn'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {check.status === 'ok' ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <AlertTriangle className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{check.label}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{check.note}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
