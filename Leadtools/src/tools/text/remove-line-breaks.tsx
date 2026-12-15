'use client';

import React, { useMemo, useState } from 'react';
import { CornerDownLeft, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = `This paragraph was copied from a PDF
and every visual line break became
a real newline, which breaks the flow
of the text when it is pasted elsewhere.

This second paragraph has the same
problem and should also be joined.`;

type Mode = 'paragraphs' | 'single' | 'spaces';

export default function RemoveLineBreaks() {
  const [text, setText] = useState(SAMPLE);
  const [mode, setMode] = useState<Mode>('paragraphs');
  const [keepLists, setKeepLists] = useState(true);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const normalized = text.replace(/\r\n?/g, '\n');

    if (mode === 'spaces' || mode === 'single') {
      return normalized.replace(/\n+/g, ' ').replace(/[ \t]{2,}/g, ' ').trim();
    }

    // Paragraph mode: join lines inside a paragraph, keep blank-line breaks and,
    // when requested, give every bullet/numbered item its own line.
    const isListLine = (line: string) => /^\s*(?:[-*+]|\d+[.)])\s+/.test(line);
    const blocks: string[] = [];
    let buffer: string[] = [];

    const flush = () => {
      if (buffer.length > 0) {
        blocks.push(buffer.join(' ').replace(/[ \t]{2,}/g, ' ').trim());
        buffer = [];
      }
    };

    for (const line of normalized.split('\n')) {
      if (!line.trim()) {
        flush();
        blocks.push('');
        continue;
      }
      if (keepLists && isListLine(line)) {
        flush();
        blocks.push(line.trim());
        continue;
      }
      buffer.push(line.trim());
    }
    flush();

    return blocks
      .join('\n\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }, [text, mode, keepLists]);

  const stats = useMemo(() => {
    const inputLines = text ? text.split(/\r\n|\r|\n/).length : 0;
    const outputLines = output ? output.split('\n').length : 0;
    return {
      inputLines,
      outputLines,
      removed: Math.max(0, inputLines - outputLines),
      characters: output.length,
      words: output.trim() ? output.trim().split(/\s+/).length : 0,
    };
  }, [text, output]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              <CornerDownLeft className="h-4 w-4 text-blue-500" />
              Text with line breaks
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
            rows={11}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed dark:border-gray-800 dark:bg-gray-950"
            placeholder="Paste text copied from a PDF, email or spreadsheet…"
          />
        </section>

        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Joined text</h3>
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
          <pre className="min-h-52 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100">
            {output || '—'}
          </pre>
        </section>
      </div>

      <section className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        <div className="space-y-2">
          <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Join mode</span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['paragraphs', 'Keep paragraphs'],
                ['single', 'One line'],
                ['spaces', 'Single line, collapse spaces'],
              ] as [Mode, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                aria-pressed={mode === value}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === value
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                    : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={keepLists}
            onChange={(event) => setKeepLists(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-blue-600"
          />
          <span>
            <span className="block font-semibold">Preserve bullet and numbered list lines</span>
            <span className="text-gray-500 dark:text-gray-400">
              Applies to paragraph mode. Keeps each list item on its own line.
            </span>
          </span>
        </label>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          ['Input lines', stats.inputLines],
          ['Output lines', stats.outputLines],
          ['Lines removed', stats.removed],
          ['Words', stats.words],
          ['Characters', stats.characters],
        ].map(([label, value]) => (
          <div
            key={String(label)}
            className="rounded-xl border border-gray-200 bg-white p-3 text-center dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{label}</div>
            <div className="font-mono text-lg font-bold text-gray-900 dark:text-gray-100">{value}</div>
          </div>
        ))}
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Hyphenated words split at a line end are left as they are, because joining them
          automatically can change the word. Check names and compounds in the output.
        </p>
      </div>
    </div>
  );
}
