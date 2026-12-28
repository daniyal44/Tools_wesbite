'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Flame, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { calculateBmr, type ActivityLevel, type Sex } from '@/lib/fitness/bmr';

const activities: { value: ActivityLevel; label: string }[] = [
  { value: 'sedentary', label: 'Sedentary (little/no exercise)' },
  { value: 'light', label: 'Light (1-3 days/week)' },
  { value: 'moderate', label: 'Moderate (3-5 days/week)' },
  { value: 'active', label: 'Active (6-7 days/week)' },
  { value: 'very_active', label: 'Very active (physical job/training)' },
];

export default function BmrCalculator() {
  const [sex, setSex] = useState<Sex>('male');
  const [age, setAge] = useState('30');
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('70');
  const [activity, setActivity] = useState<ActivityLevel>('sedentary');
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calculateBmr({
        sex,
        age: Number.parseFloat(age),
        heightCm: Number.parseFloat(height),
        weightKg: Number.parseFloat(weight),
        activityLevel: activity,
      }),
    [sex, age, height, weight, activity]
  );

  const copy = async () => {
    if (!result) return;
    const text = `BMR: ${result.bmr} kcal/day\nEstimated daily needs (TDEE): ${result.tdee} kcal/day`;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-950/30 dark:text-blue-200">
        <Flame className="h-4 w-4" />
        Mifflin-St Jeor estimate. This is not medical advice.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Sex
          <select value={sex} onChange={(event) => setSex(event.target.value as Sex)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Age (years)
          <input type="number" min={1} value={age} onChange={(event) => setAge(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Height (cm)
          <input type="number" min={1} value={height} onChange={(event) => setHeight(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Weight (kg)
          <input type="number" min={1} value={weight} onChange={(event) => setWeight(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:col-span-2">
          Activity level
          <select value={activity} onChange={(event) => setActivity(event.target.value as ActivityLevel)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
            {activities.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">BMR</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{result ? `${result.bmr} kcal/day` : '—'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Estimated daily needs (TDEE)</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{result ? `${result.tdee} kcal/day` : '—'}</p>
          </div>
          <button
            type="button"
            onClick={copy}
            disabled={!result}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Copy className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy result'}
          </button>
        </div>
        {!result && (
          <p className="mt-3 text-sm text-gray-500">Enter valid age, height and weight to see results.</p>
        )}
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          BMR is the energy used at rest. TDEE adds activity. Actual needs vary; use these estimates as a
          starting point and consult a qualified professional for medical or nutrition advice.
        </p>
      </div>
    </div>
  );
}
