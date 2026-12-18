'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

function nextE12(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return NaN;
  const decade = Math.pow(10, Math.floor(Math.log10(value)));
  const mantissa = value / decade;
  for (const m of E12) {
    if (m >= mantissa - 1e-9) return m * decade;
  }
  return E12[0] * decade * 10;
}

export default function LedResistorCalculator() {
  const [supply, setSupply] = useState('5');
  const [forward, setForward] = useState('2');
  const [current, setCurrent] = useState('20');

  const vs = parseFloat(supply);
  const vf = parseFloat(forward);
  const i = parseFloat(current);
  const valid = Number.isFinite(vs) && Number.isFinite(vf) && Number.isFinite(i) && i > 0 && vs > vf;
  const resistor = valid ? (vs - vf) / (i / 1000) : null;
  const power = resistor !== null ? Math.pow(i / 1000, 2) * resistor : null;
  const e12 = resistor !== null ? nextE12(resistor) : null;
  const actualCurrent = e12 !== null ? ((vs - vf) / e12) * 1000 : null;

  return (
    <MiniToolShell note="Uses the standard formula R = (Vsupply − Vforward) ÷ I. Values are theoretical; verify with the LED datasheet and resistor power rating.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Supply voltage" unit="V" value={supply} onChange={setSupply} />
          <NumberField label="LED forward voltage" unit="V" value={forward} onChange={setForward} min={0} />
          <NumberField label="Target LED current" unit="mA" value={current} onChange={setCurrent} min={0} />
        </div>
        <div className="space-y-4">
          {resistor !== null && power !== null && e12 !== null && actualCurrent !== null ? (
            <>
              <ResultBox
                label="Required series resistor"
                value={fmt(resistor, 2)}
                unit="Ω"
                detail={`Resistor power dissipation ≈ ${fmt(power * 1000, 2)} mW`}
                formula={`R = (${vs} − ${vf}) ÷ ${(i / 1000).toFixed(4)} A`}
              />
              <ResultBox
                label="Next E12 resistor"
                value={fmt(e12, 2)}
                unit="Ω"
                detail={`Actual LED current with this resistor: ${fmt(actualCurrent, 2)} mA`}
              />
            </>
          ) : (
            <EmptyResult message="Enter supply voltage greater than the LED forward voltage and a positive current in mA." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
