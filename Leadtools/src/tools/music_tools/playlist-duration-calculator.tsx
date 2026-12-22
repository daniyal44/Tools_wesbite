'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function PlaylistDurationCalculator() {
  const [input, setInput] = useState('3:45\n4:12\n2:58\n5:01');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const lines = input.split(/\n/).map((l) => l.trim()).filter(Boolean);
    let totalSec = 0;
    let count = 0;
    for (const line of lines) {
      const parts = line.split(':').map((p) => parseFloat(p));
      if (parts.length === 2 && parts.every(Number.isFinite)) {
        totalSec += parts[0] * 60 + parts[1];
        count++;
      } else if (parts.length === 3 && parts.every(Number.isFinite)) {
        totalSec += parts[0] * 3600 + parts[1] * 60 + parts[2];
        count++;
      }
    }
    if (count === 0) return null;
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return { totalSec, count, h, m, s };
  }, [input]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `Tracks: ${result.count}\nTotal: ${result.h}:${String(result.m).padStart(2, '0')}:${String(result.s).padStart(2, '0')}`;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Track Durations (one per line, mm:ss or hh:mm:ss)
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          placeholder="3:45&#10;4:12"
          className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 font-mono text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
        />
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
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Total Duration</div>
            <div className="text-4xl font-bold text-gray-900 dark:text-white">
              {result.h > 0 ? `${result.h}:` : ''}{String(result.m).padStart(2, '0')}:{String(result.s).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{result.count} tracks · {result.totalSec} seconds</div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter track durations (mm:ss) one per line.
        </div>
      )}
    </div>
  );
}