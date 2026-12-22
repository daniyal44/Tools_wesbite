'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function WallPaintCalculator() {
  const [length, setLength] = useState('4');
  const [height, setHeight] = useState('3');
  const [doors, setDoors] = useState('1');
  const [windows, setWindows] = useState('2');
  const [coverage, setCoverage] = useState('10');
  const [coats, setCoats] = useState('2');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const l = parseFloat(length);
    const h = parseFloat(height);
    const d = parseFloat(doors) || 0;
    const w = parseFloat(windows) || 0;
    const cov = parseFloat(coverage);
    const c = parseFloat(coats) || 1;
    if (!Number.isFinite(l) || !Number.isFinite(h) || !Number.isFinite(cov) || l <= 0 || h <= 0 || cov <= 0) return null;
    const wallArea = l * h;
    const doorArea = d * 2; // ~2 m² per door
    const windowArea = w * 1.5; // ~1.5 m² per window
    const paintable = Math.max(0, wallArea - doorArea - windowArea);
    const totalArea = paintable * c;
    const liters = totalArea / cov;
    return { wallArea, paintable, totalArea, liters };
  }, [length, height, doors, windows, coverage, coats]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `Wall area: ${result.wallArea.toFixed(2)} m²\nPaintable area: ${result.paintable.toFixed(2)} m²\nTotal with coats: ${result.totalArea.toFixed(2)} m²\nPaint needed: ${result.liters.toFixed(2)} L`;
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Wall Length (m)</label>
            <input type="number" value={length} onChange={(e) => setLength(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Wall Height (m)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Doors</label>
            <input type="number" value={doors} onChange={(e) => setDoors(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Windows</label>
            <input type="number" value={windows} onChange={(e) => setWindows(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Coverage (m²/L)</label>
            <input type="number" value={coverage} onChange={(e) => setCoverage(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Coats</label>
            <input type="number" value={coats} onChange={(e) => setCoats(e.target.value)}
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
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Paint Needed</div>
            <div className="text-4xl font-bold text-gray-900 dark:text-white">{result.liters.toFixed(2)} L</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Paintable area: {result.paintable.toFixed(2)} m² · Total with coats: {result.totalArea.toFixed(2)} m²</div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter valid wall dimensions and coverage.
        </div>
      )}
    </div>
  );
}