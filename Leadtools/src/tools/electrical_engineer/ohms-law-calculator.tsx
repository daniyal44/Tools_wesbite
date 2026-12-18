'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function OhmsLawCalculator() {
  const [voltage, setVoltage] = useState('9');
  const [resistance, setResistance] = useState('1000');

  const v = parseFloat(voltage);
  const r = parseFloat(resistance);
  const valid = Number.isFinite(v) && Number.isFinite(r) && r > 0;
  const current = valid ? v / r : null;
  const power = valid && current !== null ? v * current : null;

  return (
    <MiniToolShell note="Assumes a purely resistive DC circuit with no temperature effects or reactance.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Voltage (V)" unit="V" value={voltage} onChange={setVoltage} />
          <NumberField label="Resistance (R)" unit="Ω" value={resistance} onChange={setResistance} min={0} />
        </div>
        <div className="space-y-4">
          {current !== null && power !== null ? (
            <>
              <ResultBox
                label="Current (I = V ÷ R)"
                value={fmt(current, 5)}
                unit="A"
                detail={`${fmt(current * 1000, 3)} mA`}
                formula={`I = ${v} ÷ ${r}`}
              />
              <ResultBox
                label="Power (P = V × I)"
                value={fmt(power, 4)}
                unit="W"
                detail={`${fmt(power * 1000, 2)} mW  •  P = V² ÷ R`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a voltage and a resistance greater than 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
