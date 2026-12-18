'use client';

import React, { useState } from 'react';
import { MiniToolShell, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function StandardDeviationCalculator() {
  const [input, setInput] = useState('12, 15, 18, 22, 25, 30');

  const nums = (input.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const count = nums.length;
  const valid = count > 0;

  const mean = valid ? nums.reduce((s, x) => s + x, 0) / count : 0;
  const sorted = [...nums].sort((a, b) => a - b);
  const median = valid
    ? count % 2 === 1
      ? sorted[(count - 1) / 2]
      : (sorted[count / 2 - 1] + sorted[count / 2]) / 2
    : 0;
  const squaredDiffs = valid ? nums.reduce((s, x) => s + (x - mean) ** 2, 0) : 0;
  const popVariance = valid ? squaredDiffs / count : 0;
  const sampleVariance = count > 1 ? squaredDiffs / (count - 1) : NaN;
  const popSd = Math.sqrt(popVariance);
  const sampleSd = Number.isFinite(sampleVariance) ? Math.sqrt(sampleVariance) : NaN;

  return (
    <MiniToolShell note="Numbers can be separated by commas, spaces or new lines. Population standard deviation divides by N; sample standard deviation divides by N − 1.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-3">
          <label htmlFor="sd-input" className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
            Data set
          </label>
          <textarea
            id="sd-input"
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. 12, 15, 18, 22"
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-3.5 py-2.5 text-sm text-gray-900 dark:text-gray-100 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {valid ? `${count} value${count === 1 ? '' : 's'} detected.` : 'Enter at least one number.'}
          </p>
        </div>
        <div className="space-y-4">
          {valid ? (
            <>
              <ResultBox
                label="Sample standard deviation (s)"
                value={Number.isFinite(sampleSd) ? fmt(sampleSd, 4) : '—'}
                detail={`Mean ${fmt(mean, 4)}  •  Median ${fmt(median, 4)}  •  n = ${count}`}
                formula={Number.isFinite(sampleSd) ? `s = √(Σ(x − x̄)² ÷ (n − 1))` : 'Need at least 2 values for sample SD'}
              />
              <ResultBox
                label="Population standard deviation (σ)"
                value={fmt(popSd, 4)}
                detail={`Population variance ${fmt(popVariance, 4)}${Number.isFinite(sampleVariance) ? `  •  Sample variance ${fmt(sampleVariance, 4)}` : ''}`}
                formula="σ = √(Σ(x − x̄)² ÷ n)"
              />
            </>
          ) : (
            <EmptyResult message="Enter a list of numbers separated by commas, spaces or new lines." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
