'use client';

import React, { useState } from 'react';
import { copyToClipboard } from '@/lib/utils';
import { convertValue, getCategory, getUnitIds } from '@/lib/conversion/engine';
import { Check, Copy, ArrowRightLeft, Info } from 'lucide-react';

const CATEGORY_IDS = [
  'temperature',
  'length',
  'weight',
  'area',
  'volume',
  'speed',
  'time',
  'pressure',
  'energy',
  'data-size',
] as const;

type CategoryId = (typeof CATEGORY_IDS)[number];

export default function UnitConverter() {
  const [category, setCategory] = useState<CategoryId>('length');
  const units = getUnitIds(category);
  const [fromUnit, setFromUnit] = useState(units[0] ?? 'm');
  const [toUnit, setToUnit] = useState(units[1] ?? units[0] ?? 'm');
  const [value, setValue] = useState('1');
  const [copied, setCopied] = useState(false);

  const handleCategoryChange = (next: CategoryId) => {
    setCategory(next);
    const nextUnits = getUnitIds(next);
    setFromUnit(nextUnits[0] ?? 'm');
    setToUnit(nextUnits[1] ?? nextUnits[0] ?? 'm');
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const convert = () => {
    const num = parseFloat(value);
    if (!Number.isFinite(num)) return null;
    return convertValue(num, category, fromUnit, toUnit);
  };

  const result = convert();

  const handleCopy = async () => {
    if (result !== null) {
      await copyToClipboard(String(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
        <Info className="w-4 h-4" />
        Processed locally in your browser
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORY_IDS.map((id) => (
          <button
            key={id}
            onClick={() => handleCategoryChange(id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              category === id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {getCategory(id)?.name ?? id}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-center bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
              placeholder="0"
            />
          </div>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
          >
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSwap}
          className="p-3 rounded-full bg-white dark:bg-gray-700 shadow-sm border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors mt-6"
          title="Swap units"
        >
          <ArrowRightLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <div className="w-full px-4 py-2 bg-white dark:bg-gray-900 border rounded-lg dark:border-gray-700 font-medium text-gray-900 dark:text-white flex justify-between items-center overflow-hidden">
              <span className="truncate">
                {result !== null ? (Number.isInteger(result) ? result : result.toPrecision(7).replace(/\.?0+e/, 'e').replace(/\.?0+$/, '')) : '-'}
              </span>
              <button onClick={handleCopy} className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 flex-shrink-0">
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
          >
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
