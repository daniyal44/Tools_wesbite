'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function DensityCalculator() {
  const [mass, setMass] = useState('1');
  const [volume, setVolume] = useState('0.001');

  const m = parseFloat(mass);
  const v = parseFloat(volume);
  const valid = Number.isFinite(m) && m >= 0 && Number.isFinite(v) && v > 0;
  const density = valid ? m / v : null;

  return (
    <MiniToolShell note="Enter volume in cubic metres (1 m³ = 1,000 L). Water at 4 °C is about 1,000 kg/m³ = 1 g/cm³.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Mass" unit="kg" value={mass} onChange={setMass} min={0} />
          <NumberField label="Volume" unit="m³" value={volume} onChange={setVolume} min={0} />
        </div>
        <div className="space-y-4">
          {density !== null ? (
            <ResultBox
              label="Density"
              value={fmt(density, 3)}
              unit="kg/m³"
              detail={`Equivalent to ${fmt(density / 1000, 5)} g/cm³`}
              formula={`ρ = ${m} ÷ ${v}`}
            />
          ) : (
            <EmptyResult message="Enter a non-negative mass and a volume greater than zero." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
