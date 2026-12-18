'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function VoltageDividerCalculator() {
  const [vin, setVin] = useState('12');
  const [r1, setR1] = useState('10000');
  const [r2, setR2] = useState('10000');

  const v = parseFloat(vin);
  const a = parseFloat(r1);
  const b = parseFloat(r2);
  const valid = Number.isFinite(v) && Number.isFinite(a) && a >= 0 && Number.isFinite(b) && b >= 0 && a + b > 0;
  const vout = valid ? (v * b) / (a + b) : null;
  const current = valid ? v / (a + b) : null;

  return (
    <MiniToolShell note="R2 is the resistor connected to ground (the lower leg of the divider). Assumes no load is connected to Vout.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Input voltage (Vin)" unit="V" value={vin} onChange={setVin} />
          <NumberField label="Resistor R1 (top)" unit="Ω" value={r1} onChange={setR1} min={0} />
          <NumberField label="Resistor R2 (to ground)" unit="Ω" value={r2} onChange={setR2} min={0} />
        </div>
        <div className="space-y-4">
          {vout !== null && current !== null ? (
            <>
              <ResultBox
                label="Output voltage (Vout)"
                value={fmt(vout, 4)}
                unit="V"
                formula={`Vout = ${v} × ${b} ÷ (${a} + ${b})`}
              />
              <ResultBox
                label="Series current"
                value={fmt(current * 1000, 4)}
                unit="mA"
                detail={`${fmt(current, 6)} A through R1 and R2`}
              />
            </>
          ) : (
            <EmptyResult message="Enter an input voltage and resistor values where R1 + R2 is greater than 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
