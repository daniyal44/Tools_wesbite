'use client';

import React, { useMemo, useState } from 'react';
import { Tag, Copy, Download, RefreshCw, List, Lightbulb } from 'lucide-react';
import { copyToClipboard, downloadFile } from '@/lib/utils';

const EXPANSION_PATTERNS: Array<(seed: string) => string[]> = [
  (seed: string) => [`how to ${seed}`, `how to use ${seed}`, `how to choose ${seed}`, `how to fix ${seed}`, `how to start ${seed}`],
  (seed: string) => [`what is ${seed}`, `what is ${seed} used for`, `what is the best ${seed}`, `what makes a good ${seed}`],
  (seed: string) => [`best ${seed}`, `best ${seed} for beginners`, `best ${seed} for ${['home','business','students','developers','creators','small business','travel'].join(', ')}`],
  (seed: string) => [`${seed} vs`, `${seed} alternative`, `${seed} compared to`, `${seed} or`],
  (seed: string) => [`${seed} benefits`, `${seed} pros and cons`, `${seed} advantages`, `${seed} disadvantages`, `${seed} review`],
  (seed: string) => [`${seed} for ${['kids','adults','beginners','professionals','freelancers','companies','schools'].join(', ')}`],
  (seed: string) => [`cheap ${seed}`, `affordable ${seed}`, `free ${seed}`, `open source ${seed}`, `online ${seed}`],
  (seed: string) => [`${seed} tutorial`, `${seed} guide`, `${seed} examples`, `${seed} checklist`, `${seed} template`],
  (seed: string) => [`why ${seed} matters`, `when to use ${seed}`, `where to buy ${seed}`, `how much ${seed} cost`],
  (seed: string) => [`${seed} mistakes`, `common ${seed} problems`, `avoid ${seed} errors`, `${seed} tips`],
];

function expandSeed(seed: string): string[] {
  const trimmed = seed.trim();
  if (!trimmed) return [];

  const results = new Set<string>();
  for (const pattern of EXPANSION_PATTERNS) {
    for (const phrase of pattern(trimmed)) {
      results.add(phrase);
    }
  }

  return Array.from(results).slice(0, 120);
}

function buildQuestions(seed: string): string[] {
  const base = [
    `how does ${seed} work`,
    `why use ${seed}`,
    `when should I use ${seed}`,
    `is ${seed} worth it`,
    `what are the alternatives to ${seed}`,
  ];
  return base.map((q) => q.trim()).filter(Boolean);
}

export default function KeywordIdeaGenerator() {
  const [seed, setSeed] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const enriched = useMemo(() => {
    if (!seed.trim()) return [];
    return expandSeed(seed);
  }, [seed]);

  const questions = useMemo(() => {
    if (!seed.trim()) return [];
    return buildQuestions(seed);
  }, [seed]);

  const handleReset = () => {
    setSeed('');
    setIdeas([]);
  };

  const copyList = async () => {
    await copyToClipboard(enriched.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadList = () => {
    downloadFile(enriched.join('\n'), 'keyword-ideas.txt', 'text/plain');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Seed keyword
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="Enter one seed keyword, e.g. coffee grinder"
            className="flex-1 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIdeas(enriched)}
            disabled={!seed.trim()}
            className="shrink-0 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-50 hover:bg-blue-500"
          >
            Generate ideas
          </button>
        </div>

        {ideas.length === 0 && seed.trim() && (
          <p className="text-sm text-gray-500 dark:text-gray-400">Enter a seed keyword and generate ideas.</p>
        )}
      </div>

      {ideas.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <List className="h-4 w-4 text-blue-500" />
                  Keyword ideas ({ideas.length})
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={copyList}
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
                        Copy list
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={downloadList}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>
              </div>
              <ul className="space-y-1.5 max-h-96 overflow-y-auto">
                {ideas.map((idea, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-800"
                  >
                    <span className="mt-0.5 text-xs text-blue-600 dark:text-blue-400 font-semibold">{i + 1}.</span>
                    <span className="break-words">{idea}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-orange-500" />
                Question queries
              </h3>
              <ul className="space-y-1.5">
                {questions.map((q, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-900 dark:text-gray-100 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-lg px-3 py-2"
                  >
                    {q}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Question-style queries often match voice and featured-snippet intent.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-purple-500" />
                Content angles
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-blue-600 dark:text-blue-400">•</span>
                  <span>Comparison posts: “{seed} vs alternatives”</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-blue-600 dark:text-blue-400">•</span>
                  <span>Best-for posts: “best {seed} for …”</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-blue-600 dark:text-blue-400">•</span>
                  <span>How-to and troubleshooting posts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-blue-600 dark:text-blue-400">•</span>
                  <span>Reviews, pros/cons, and cost guides</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
