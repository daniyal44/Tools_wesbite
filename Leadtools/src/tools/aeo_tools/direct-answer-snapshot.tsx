'use client';

import React, { useMemo, useState } from 'react';
import { FileText, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

function firstSentence(text: string): string {
  const s = text.split(/[.!?]+/).find(Boolean);
  return s ? s.trim() : '';
}

function summarize(text: string): string {
  const s = firstSentence(text);
  if (!s) return '';
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= 26) return s;
  return words.slice(0, 24).join(' ') + ' …';
}

function definitionLine(text: string): string {
  const lower = text.toLowerCase();
  const match = /^(the|this is|that|it|answer|summary|definition|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.exec(lower);
  if (match) {
    const head = text.slice(0, match[0].length).trim();
    const rest = text.slice(match[0].length).trim();
    const main = rest.split(/[.!?]+/).find(Boolean);
    return `${head} ${main ?? rest}`;
  }
  const s = firstSentence(text);
  if (!s) return '';
  return `This is ${s}.`;
}

function blurb(text: string): string {
  const s = firstSentence(text);
  if (!s) return '';
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= 28) return words.join(' ');
  return words.slice(0, 26).join(' ') + ' …';
}

export default function DirectAnswerSnapshot() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (!input.trim()) return null;
    const blurbText = blurb(input);
    const summaryText = summarize(input);
    const defText = definitionLine(input);
    const raw = [
      `Direct answer blurb:`,
      blurbText,
      ``,
      `One-line summary:`,
      summaryText,
      ``,
      `Definition line:`,
      defText,
    ].join('\n');
    return { blurb: blurbText, summary: summaryText, definition: defText, raw };
  }, [input]);

  const copyOutput = async () => {
    if (!output) return;
    await copyToClipboard(output.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-500" />
            Source text
          </h3>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste the main explanation you want to turn into a concise answer snapshot."
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">

            Snapshot
          </h3>
          {output ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-purple-200 bg-purple-50/40 dark:border-purple-900 dark:bg-purple-950/20 p-4">
                <div className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">Direct answer blurb</div>
                <div className="text-sm text-gray-900 dark:text-gray-100">{output.blurb}</div>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50/40 dark:border-blue-900 dark:bg-blue-950/20 p-4">
                <div className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">One-line summary</div>
                <div className="text-sm text-gray-900 dark:text-gray-100">{output.summary}</div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/40 p-4">
                <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Definition line</div>
                <div className="text-sm text-gray-900 dark:text-gray-100">{output.definition}</div>
              </div>
              <button
                type="button"
                onClick={copyOutput}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {copied ? (
                  <>
                    <Copy className="h-3.5 w-3.5 text-green-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy snapshot
                  </>
                )}
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter source text to build a direct answer blurb, a one-line summary, and a definition line.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
