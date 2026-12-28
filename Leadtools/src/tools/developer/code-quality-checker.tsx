'use client';

import React, { useMemo, useState } from 'react';
import { Check, ClipboardCheck, Copy, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { checkCodeQuality } from '@/lib/developers/code-quality';

const sample = 'const answer = 42;\nconsole.log(answer);\nconst long = "' + 'x'.repeat(120) + '"   \n// TODO: clean up\n';

const severityStyles: Record<string, string> = {
  info: 'bg-blue-50 text-blue-800 dark:bg-blue-950/30 dark:text-blue-200',
  warning: 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-100',
  critical: 'bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-100',
};

export default function CodeQualityChecker() {
  const [code, setCode] = useState(sample);
  const [maxLineLength, setMaxLineLength] = useState('100');
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => checkCodeQuality(code, Number.parseInt(maxLineLength, 10) || 100),
    [code, maxLineLength]
  );

  const copy = async () => {
    const text = [
      `Score: ${result.score}/100`,
      `Lines: ${result.lineCount}`,
      ...result.issues.map(
        (issue) => `${issue.line ? `Line ${issue.line}: ` : ''}[${issue.severity}] ${issue.message} ${issue.suggestion}`
      ),
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-950/30 dark:text-teal-200">
        <ClipboardCheck className="h-4 w-4" />
        Local heuristic check. Not a full linter and not a security scan.
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Code
          <textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={12}
            spellCheck={false}
            className="mt-1 w-full resize-y rounded-xl border border-gray-300 bg-white p-3 font-mono text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:w-40">
          Max line length
          <input
            type="number"
            min={20}
            value={maxLineLength}
            onChange={(event) => setMaxLineLength(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Heuristic score</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{result.score}/100</p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Lines: {result.lineCount}</p>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy report'}
          </button>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div
            className={`h-full rounded-full ${
              result.score >= 85 ? 'bg-green-600' : result.score >= 60 ? 'bg-amber-500' : 'bg-red-600'
            }`}
            style={{ width: `${result.score}%` }}
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300">
                <th className="px-2 py-2">Line</th>
                <th className="px-2 py-2">Severity</th>
                <th className="px-2 py-2">Code</th>
                <th className="px-2 py-2">Message / suggestion</th>
              </tr>
            </thead>
            <tbody>
              {result.issues.map((issue, index) => (
                <tr key={`${issue.code}-${issue.line}-${index}`} className="border-b border-gray-100 dark:border-gray-900">
                  <td className="px-2 py-2 text-gray-700 dark:text-gray-300">{issue.line || '—'}</td>
                  <td className="px-2 py-2">
                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${severityStyles[issue.severity]}`}>
                      {issue.severity}
                    </span>
                  </td>
                  <td className="px-2 py-2 font-mono text-xs text-gray-600 dark:text-gray-400">{issue.code}</td>
                  <td className="px-2 py-2 text-gray-800 dark:text-gray-200">
                    {issue.message}
                    <span className="block text-gray-500 dark:text-gray-400">{issue.suggestion}</span>
                  </td>
                </tr>
              ))}
              {result.issues.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-2 py-6 text-center text-gray-500">
                    No issues found by this heuristic.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          This is not a substitute for a language-specific linter, type checker or security scan.
          Rules and thresholds can produce false positives.
        </p>
      </div>
    </div>
  );
}
