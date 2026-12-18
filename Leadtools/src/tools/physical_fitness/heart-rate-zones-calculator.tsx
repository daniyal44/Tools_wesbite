'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

const ZONES = [
  { name: 'Zone 1 — Very light', low: 50, high: 60 },
  { name: 'Zone 2 — Light', low: 60, high: 70 },
  { name: 'Zone 3 — Moderate', low: 70, high: 80 },
  { name: 'Zone 4 — Hard', low: 80, high: 90 },
  { name: 'Zone 5 — Maximum', low: 90, high: 100 },
];

export default function HeartRateZonesCalculator() {
  const [age, setAge] = useState('30');
  const [resting, setResting] = useState('60');

  const a = parseFloat(age);
  const rest = parseFloat(resting);
  const validAge = Number.isFinite(a) && a > 0 && a < 120;
  const maxHr = validAge ? 220 - a : null;
  const useKarvonen = validAge && Number.isFinite(rest) && rest > 0 && rest < (maxHr ?? 0);

  const zoneRange = (low: number, high: number): [number, number] | null => {
    if (maxHr === null) return null;
    if (useKarvonen) {
      return [rest + (maxHr - rest) * (low / 100), rest + (maxHr - rest) * (high / 100)];
    }
    return [maxHr * (low / 100), maxHr * (high / 100)];
  };

  return (
    <MiniToolShell note="Maximum heart rate is estimated as 220 − age; this is a population average, not an individual measurement. Consult a clinician before starting a new exercise programme.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Age" unit="years" value={age} onChange={setAge} min={1} max={119} step={1} />
          <NumberField label="Resting heart rate (optional)" unit="bpm" value={resting} onChange={setResting} min={0} />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {useKarvonen
              ? 'Using the Karvonen method (resting HR included).'
              : 'Using the simple percentage-of-max method.'}
          </p>
        </div>
        <div className="space-y-4">
          {maxHr !== null ? (
            <>
              <ResultBox
                label="Estimated maximum heart rate"
                value={fmt(maxHr, 0)}
                unit="bpm"
                formula={`220 − ${a} = ${fmt(maxHr, 0)}`}
              />
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 space-y-2">
                {ZONES.map((zone) => {
                  const range = zoneRange(zone.low, zone.high);
                  if (!range) return null;
                  return (
                    <div key={zone.name} className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-gray-600 dark:text-gray-300">{zone.name}</span>
                      <span className="font-bold text-gray-900 dark:text-gray-100">
                        {fmt(range[0], 0)}–{fmt(range[1], 0)} bpm
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <EmptyResult message="Enter an age between 1 and 119." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
