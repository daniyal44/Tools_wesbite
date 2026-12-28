'use client';

import React, { useMemo, useState } from 'react';
import { Check, ClipboardCheck, Info, Lightbulb } from 'lucide-react';
import { assessPromptQuality } from '@/lib/prompts/quality';

const sample =
  'You are a senior editor. Write a 120-word product description for a water bottle for gym users. Use a friendly tone, include the capacity and material, and output three bullet points.';

export default function PromptQualityChecker() {
  const [prompt, setPrompt] = useState(sample);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => assessPromptQuality(prompt), [prompt]);

  const copy = async () => {
    const text = [
      `Score: ${result.score}/100`,
      `Words: ${result.wordCount}`,
      ...result.strengths.map((strength) => `+ ${strength}`),
      ...result.issues.map((issue) => `- [${issue.severity}] ${issue.message} ${issue.suggestion}`),
    ].join('\n');
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-950/30 dark:text-blue-200">
        <ClipboardCheck className="h-4 w-4" />
        Deterministic local check. It does not call an AI model.
      </div>

      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Your prompt
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={8}
          className="mt-1 w-full resize-y rounded-xl border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          placeholder="Write the prompt you want to improve..."
        />
      </label>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Heuristic score</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{result.score}/100</p>
          </div>
          <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-300">
            <span>{result.wordCount} words</span>
            <span>{result.characterCount} characters</span>
          </div>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Check className="h-4 w-4 text-green-600" /> : <ClipboardCheck className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy report'}
          </button>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div
            className={`h-full rounded-full ${
              result.score >= 75 ? 'bg-green-600' : result.score >= 45 ? 'bg-amber-500' : 'bg-red-600'
            }`}
            style={{ width: `${result.score}%` }}
          />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="mb-2 flex items-center gap-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              <Check className="h-4 w-4 text-green-600" /> Strengths
            </h3>
            {result.strengths.length ? (
              <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                {result.strengths.map((strength) => (
                  <li key={strength}>+ {strength}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No strengths detected yet.</p>
            )}
          </div>

          <div>
            <h3 className="mb-2 flex items-center gap-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              <Info className="h-4 w-4 text-amber-600" /> Improvements
            </h3>
            {result.issues.length ? (
              <ul className="space-y-2 text-sm">
                {result.issues.map((issue) => (
                  <li key={issue.code} className="rounded-lg bg-gray-50 p-2 dark:bg-gray-900">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {issue.severity}: {issue.message}
                    </span>
                    <p className="text-gray-600 dark:text-gray-400">{issue.suggestion}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No issues detected.</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          This checks common prompt ingredients. A high score is not a guarantee of a good model
          output; test the result and refine as needed.
        </p>
      </div>
    </div>
  );
}
