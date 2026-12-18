'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

const PERCENTAGES = [95, 90, 85, 80, 75, 70, 65, 60];

export default function OneRepMaxCalculator() {
  const [weight, setWeight] = useState('100');
  const [reps, setReps] = useState('5');

  const w = parseFloat(weight);
  const r = parseFloat(reps);
  const valid = Number.isFinite(w) && w > 0 && Number.isFinite(r) && r >= 1 && r <= 15;

  const epley = valid ? w * (1 + r / 30) : null;
  const brzycki = valid ? (r < 37 ? (w * 36) / (37 - r) : NaN) : null;
  const oneRm = epley !== null ? epley : null;

  return (
    <MiniToolShell note="Estimates are most accurate for 1–10 repetitions. Never test a true 1RM without proper warm-up and a spotter. These are estimates, not medical advice.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Weight lifted" unit="kg" value={weight} onChange={setWeight} min={0} />
          <NumberField label="Repetitions performed" value={reps} onChange={setReps} min={1} max={15} step={1} />
        </div>
        <div className="space-y-4">
          {oneRm !== null && brzycki !== null ? (
            <>
              <ResultBox
                label="Estimated 1RM (Epley)"
                value={fmt(oneRm, 1)}
                unit="kg"
                detail={`Brzycki estimate: ${Number.isFinite(brzycki) ? `${fmt(brzycki, 1)} kg` : '—'}`}
                formula={`${w} × (1 + ${r} ÷ 30)`}
              />
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                  Training loads from estimated 1RM
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {PERCENTAGES.map((p) => (
                    <div key={p} className="rounded-lg bg-gray-50 dark:bg-gray-950 p-2">
                      <span className="text-gray-500 dark:text-gray-400">{p}%</span>
                      <span className="block font-bold text-gray-900 dark:text-gray-100">
                        {fmt((oneRm * p) / 100, 1)} kg
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <EmptyResult message="Enter a weight above 0 and repetitions from 1 to 15." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
