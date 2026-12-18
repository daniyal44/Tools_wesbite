'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

function formatPace(minutesPerUnit: number): string {
  if (!Number.isFinite(minutesPerUnit) || minutesPerUnit <= 0) return '—';
  const totalSeconds = Math.round(minutesPerUnit * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function RunningPaceCalculator() {
  const [distance, setDistance] = useState('5');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('25');
  const [seconds, setSeconds] = useState('0');

  const d = parseFloat(distance);
  const h = parseFloat(hours) || 0;
  const m = parseFloat(minutes) || 0;
  const s = parseFloat(seconds) || 0;
  const totalMinutes = h * 60 + m + s / 60;
  const valid = Number.isFinite(d) && d > 0 && totalMinutes > 0;

  const pacePerKm = valid ? totalMinutes / d : null;
  const pacePerMile = pacePerKm !== null ? pacePerKm * 1.609344 : null;
  const speedKmh = pacePerKm !== null ? 60 / pacePerKm : null;

  return (
    <MiniToolShell note="Pace is average pace across the full distance. Treadmill, elevation and terrain will change real-world pace.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Distance" unit="km" value={distance} onChange={setDistance} min={0} />
          <div className="grid grid-cols-3 gap-3">
            <NumberField label="Hours" value={hours} onChange={setHours} min={0} step={1} />
            <NumberField label="Minutes" value={minutes} onChange={setMinutes} min={0} step={1} />
            <NumberField label="Seconds" value={seconds} onChange={setSeconds} min={0} step={1} />
          </div>
        </div>
        <div className="space-y-4">
          {pacePerKm !== null && pacePerMile !== null && speedKmh !== null ? (
            <>
              <ResultBox
                label="Average pace per kilometre"
                value={formatPace(pacePerKm)}
                unit="/km"
                detail={`Pace per mile: ${formatPace(pacePerMile)} /mi`}
                formula={`${fmt(totalMinutes, 2)} min ÷ ${d} km`}
              />
              <ResultBox label="Average speed" value={fmt(speedKmh, 2)} unit="km/h" />
            </>
          ) : (
            <EmptyResult message="Enter a distance above 0 km and a total time greater than zero." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
