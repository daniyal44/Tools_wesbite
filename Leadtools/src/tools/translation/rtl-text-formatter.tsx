'use client';

import React, { useMemo, useState } from 'react';
import { TextCursorInput, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { DEFAULT_RTL_OPTIONS, formatRtl, getDirectionStats, type RtlOptions } from '@/lib/language/rtl';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = 'مرحبا بكم في LEADTOOLS. اتصل بنا على +1 (555) 234-5678 أو راسلنا عبر support@example.com.';

export default function RtlTextFormatter() {
  const [text, setText] = useState(SAMPLE);
  const [options, setOptions] = useState<RtlOptions>(DEFAULT_RTL_OPTIONS);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => formatRtl(text, options), [text, options]);
  const stats = useMemo(() => getDirectionStats(text), [text]);

  const toggle = (key: keyof RtlOptions) => {
    setOptions((current) => ({ ...current, [key]: !current[key] }));
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <TextCursorInput className="h-4 w-4 text-blue-500" />
            Right-to-left text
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
          rows={7}
          dir="rtl"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-base leading-loose dark:border-gray-800 dark:bg-gray-950"
          placeholder="اكتب النص هنا… / یہاں متن لکھیں…"
        />
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            {stats.rtlCharacters} right-to-left characters
          </span>
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            {stats.ltrCharacters} Latin/digit characters
          </span>
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            dominant direction: {stats.dominant}
          </span>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Bidirectional options</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ['addRlm', 'Prefix RLM', 'U+200F marks the paragraph as right-to-left'],
              ['isolateLtrRuns', 'Isolate LTR runs', 'Wraps Latin and numbers with U+2066 … U+2069'],
              ['embed', 'Wrap in RLE … PDF', 'U+202B … U+202C embedding for plain-text targets'],
            ] as [keyof RtlOptions, string, string][]
          ).map(([key, label, help]) => (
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

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Formatted output</h3>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy output'}
          </button>
        </div>
        <pre
          dir="rtl"
          className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-50 p-4 text-base leading-loose text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
        >
          {output || '—'}
        </pre>
        <details className="text-xs text-gray-500 dark:text-gray-400">
          <summary className="cursor-pointer font-semibold">Show output with invisible marks revealed</summary>
          <pre className="mt-2 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-gray-950 p-3 font-mono text-[11px] text-gray-200">
            {output
              .replace(/‏/g, '⟪RLM⟫')
              .replace(/⁦/g, '⟪LRI⟫')
              .replace(/⁩/g, '⟪PDI⟫')
              .replace(/‫/g, '⟪RLE⟫')
              .replace(/‬/g, '⟪PDF⟫')}
          </pre>
        </details>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Use the output where you cannot control the paragraph direction (plain-text email, a
          chat field, a subtitle file). In HTML, prefer setting <code>dir=&quot;rtl&quot;</code> and{' '}
          <code>lang=&quot;ar&quot;</code> on the container instead of inserting marks.
        </p>
      </div>
    </div>
  );
}
