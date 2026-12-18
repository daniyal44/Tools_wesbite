'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function ForceCalculator() {
  const [mass, setMass] = useState('10');
  const [acceleration, setAcceleration] = useState('9.81');

  const m = parseFloat(mass);
  const a = parseFloat(acceleration);
  const valid = Number.isFinite(m) && m >= 0 && Number.isFinite(a);
  const force = valid ? m * a : null;

  return (
    <MiniToolShell note="Force and acceleration are vectors; a negative acceleration gives a negative force in the same coordinate system.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Mass" unit="kg" value={mass} onChange={setMass} min={0} />
          <NumberField label="Acceleration" unit="m/s²" value={acceleration} onChange={setAcceleration} />
        </div>
        <div className="space-y-4">
          {force !== null ? (
            <ResultBox
              label="Net force"
              value={fmt(force, 3)}
              unit="N"
              detail={`1 newton = 1 kg·m/s²`}
              formula={`F = ${m} × ${a}`}
            />
          ) : (
            <EmptyResult message="Enter a mass (0 or greater) and an acceleration." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
