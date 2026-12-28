'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { convertTemperature } from '@/lib/conversion/engine';

type Unit = 'Celsius' | 'Fahrenheit' | 'Kelvin';

export default function TemperatureConverter() {
  const [value, setValue] = useState('25');
  const [from, setFrom] = useState('C');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!Number.isFinite(v)) return null;
    const fromUnit: Unit = from === 'F' ? 'Fahrenheit' : from === 'K' ? 'Kelvin' : 'Celsius';
    return {
      c: convertTemperature(v, fromUnit, 'Celsius'),
      f: convertTemperature(v, fromUnit, 'Fahrenheit'),
      k: convertTemperature(v, fromUnit, 'Kelvin'),
    };
  }, [value, from]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `Celsius: ${result.c.toFixed(2)}\nFahrenheit: ${result.f.toFixed(2)}\nKelvin: ${result.k.toFixed(2)}`;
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">From</label>
            <select value={from} onChange={(e) => setFrom(e.target.value as Unit)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option value="Celsius">Celsius (°C)</option>
              <option value="Fahrenheit">Fahrenheit (°F)</option>
              <option value="Kelvin">Kelvin (K)</option>
            </select>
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
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Celsius</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.c.toFixed(2)}°C</div>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Fahrenheit</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.f.toFixed(2)}°F</div>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/50 p-4 text-center">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Kelvin</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.k.toFixed(2)} K</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Enter a value to convert.
        </div>
      )}
    </div>
  );
}