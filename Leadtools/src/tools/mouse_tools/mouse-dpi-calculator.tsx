'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function MouseDpiCalculator() {
  const [dpi, setDpi] = useState('800');
  const [sensitivity, setSensitivity] = useState('1.5');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const d = parseFloat(dpi);
    const s = parseFloat(sensitivity);
    if (!Number.isFinite(d) || !Number.isFinite(s) || d <= 0) return null;
    const eDpi = d * s;
    const cm360 = 360 / (s * (d / 2.54) * (Math.PI / 180) * 0.022);
    return { eDpi, cm360 };
  }, [dpi, sensitivity]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `DPI: ${dpi}\nSensitivity: ${sensitivity}\neDPI: ${result.eDpi.toFixed(1)}\ncm/360: ${result.cm360.toFixed(2)}`;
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Mouse DPI</label>
            <input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">In-game Sensitivity</label>
            <input type="number" value={sensitivity} onChange={(e) => setSensitivity(e.target.value)} step="0.01"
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
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">eDPI</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.eDpi.toFixed(1)}</div>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">cm / 360°</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.cm360.toFixed(2)}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter valid DPI and sensitivity.
        </div>
      )}
    </div>
  );
}