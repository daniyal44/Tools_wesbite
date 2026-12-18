'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

const R = 8.314462618;

export default function IdealGasLawCalculator() {
  const [moles, setMoles] = useState('1');
  const [temperature, setTemperature] = useState('298.15');
  const [volume, setVolume] = useState('24.465');

  const n = parseFloat(moles);
  const t = parseFloat(temperature);
  const v = parseFloat(volume);
  const valid = Number.isFinite(n) && n >= 0 && Number.isFinite(t) && t > 0 && Number.isFinite(v) && v > 0;
  const pascals = valid ? (n * R * t) / (v / 1000) : null;
  const kpa = pascals !== null ? pascals / 1000 : null;
  const atm = pascals !== null ? pascals / 101325 : null;

  return (
    <MiniToolShell note="Uses the ideal gas approximation with R = 8.314 J/(mol·K). Real gases deviate at high pressure or low temperature.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Amount of gas" unit="mol" value={moles} onChange={setMoles} min={0} />
          <NumberField label="Temperature" unit="K" value={temperature} onChange={setTemperature} min={0} />
          <NumberField label="Volume" unit="L" value={volume} onChange={setVolume} min={0} />
        </div>
        <div className="space-y-4">
          {kpa !== null && atm !== null ? (
            <>
              <ResultBox
                label="Pressure"
                value={fmt(kpa, 3)}
                unit="kPa"
                detail={`${fmt(atm, 4)} atm`}
                formula={`P = (${n} × 8.314 × ${t}) ÷ ${(v / 1000).toFixed(4)} m³`}
              />
              <ResultBox label="Pressure (atmospheres)" value={fmt(atm, 4)} unit="atm" />
            </>
          ) : (
            <EmptyResult message="Enter a non-negative amount, a temperature above 0 K and a volume above 0 L." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
