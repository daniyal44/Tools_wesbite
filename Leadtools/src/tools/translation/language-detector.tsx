'use client';

import React, { useMemo, useState } from 'react';
import { Languages, RotateCcw, Info, ClipboardCopy, Check } from 'lucide-react';
import { detectLanguage, getScriptSummary, languageName } from '@/lib/language/detect';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = `یہ ایک مثال ہے جو اردو زبان میں لکھی گئی ہے۔ ہم امید کرتے ہیں کہ آپ کو یہ ٹول مفید لگے گا۔

هذه فقرة باللغة العربية توضح كيف يحدد الأداة اللغة من الحروف الشائعة.`;

export default function LanguageDetector() {
  const [text, setText] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const candidates = useMemo(() => detectLanguage(text), [text]);
  const scripts = useMemo(() => getScriptSummary(text), [text]);
  const top = candidates[0];

  const resultSummary = useMemo(
    () =>
      candidates
        .map((candidate) => `${languageName(candidate.code)} (${candidate.code}): ${candidate.confidence}% — ${candidate.reasons.join('; ')}`)
        .join('\n'),
    [candidates]
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(resultSummary);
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
              <Languages className="h-4 w-4 text-blue-500" />
              Text to analyse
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
            rows={10}
            dir="auto"
            spellCheck={false}
            placeholder="Paste or type text in any language…"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm font-medium leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          />
          <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="rounded-full bg-gray-100 px-2.5 py-1 dark:bg-gray-800">
              {text.length.toLocaleString()} characters
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 dark:bg-gray-800">
              {text.trim() ? text.trim().split(/\s+/).length.toLocaleString() : 0} words
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 dark:bg-gray-800">
              {scripts.length} script{scripts.length === 1 ? '' : 's'}
            </span>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Detected language</h3>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!top}
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {!top ? (
            <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
              Enter some text to see an estimate.
            </p>
          ) : (
            <>
              <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-extrabold text-blue-700 dark:text-blue-300">
                    {top.name}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase text-blue-600 dark:text-blue-400">
                    {top.code}
                  </span>
                </div>
                <p className="mt-1 text-xs text-blue-800/80 dark:text-blue-200/80">
                  Estimate confidence {top.confidence}%
                </p>
              </div>

              <ul className="space-y-2">
                {candidates.map((candidate) => (
                  <li key={candidate.code} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-gray-700 dark:text-gray-300">
                        {candidate.name}
                        {candidate.code === top.code && (
                          <span className="ml-1.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            likely
                          </span>
                        )}
                      </span>
                      <span className="font-mono text-gray-500">{candidate.confidence}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                      <div
                        className={`h-full rounded-full ${candidate.code === top.code ? 'bg-blue-500' : 'bg-gray-400 dark:bg-gray-600'}`}
                        style={{ width: `${candidate.confidence}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">{candidate.reasons.join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      {scripts.length > 0 && (
        <section className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="mb-3 text-sm font-bold text-gray-700 dark:text-gray-300">Scripts present</h3>
          <div className="flex flex-wrap gap-2">
            {scripts.map((entry) => (
              <span
                key={entry.script}
                className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300"
              >
                {entry.script}: {entry.count}
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This is an offline heuristic based on writing system and common function words — not a
          trained language model, and not a translation. Short or mixed-language text can be
          ambiguous. Confidence values are relative to the signals found in this text only.
        </p>
      </div>
    </div>
  );
}
