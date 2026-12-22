'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function FootballGoalDifferenceCalculator() {
  const [goalsFor, setGoalsFor] = useState('24');
  const [goalsAgainst, setGoalsAgainst] = useState('10');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const gf = parseFloat(goalsFor);
    const ga = parseFloat(goalsAgainst);
    if (!Number.isFinite(gf) || !Number.isFinite(ga)) return null;
    return { gd: gf - ga, gf, ga };
  }, [goalsFor, goalsAgainst]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `Goals For: ${result.gf}\nGoals Against: ${result.ga}\nGoal Difference: ${result.gd}`;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Goals For</label>
            <input type="number" value={goalsFor} onChange={(e) => setGoalsFor(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Goals Against</label>
            <input type="number" value={goalsAgainst} onChange={(e) => setGoalsAgainst(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
        </div>
      </div>

      {result ? (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Result</h3>
            <button onClick={handleCopy} className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="text-center py-4">
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Goal Difference</div>
            <div className="text-4xl font-bold text-gray-900 dark:text-white">{result.gd}</div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter valid goals for and goals against.
        </div>
      )}
    </div>
  );
}