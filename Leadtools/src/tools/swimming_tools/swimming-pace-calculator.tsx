'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function SwimmingPaceCalculator() {
  const [distance, setDistance] = useState('100');
  const [minutes, setMinutes] = useState('1');
  const [seconds, setSeconds] = useState('30');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const d = parseFloat(distance);
    const m = parseFloat(minutes) || 0;
    const s = parseFloat(seconds) || 0;
    const totalSec = m * 60 + s;
    if (!Number.isFinite(d) || d <= 0 || totalSec <= 0) return null;
    const pacePer100 = (totalSec / d) * 100;
    const speed = (d / totalSec) * 60; // meters per minute
    return { pacePer100, speed, totalSec };
  }, [distance, minutes, seconds]);

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = `Distance: ${distance}m\nTime: ${minutes}:${seconds}\nPace per 100m: ${fmtTime(result.pacePer100)}\nSpeed: ${result.speed.toFixed(1)} m/min`;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Distance (m)</label>
            <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Minutes</label>
            <input type="number" value={minutes} onChange={(e) => setMinutes(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Seconds</label>
            <input type="number" value={seconds} onChange={(e) => setSeconds(e.target.value)}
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
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Pace per 100m</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{fmtTime(result.pacePer100)}</div>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Speed</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.speed.toFixed(1)} m/min</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter distance and time to calculate pace.
        </div>
      )}
    </div>
  );
}