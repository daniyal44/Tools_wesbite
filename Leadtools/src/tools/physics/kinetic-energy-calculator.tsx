'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function KineticEnergyCalculator() {
  const [mass, setMass] = useState('10');
  const [velocity, setVelocity] = useState('5');

  const m = parseFloat(mass);
  const v = parseFloat(velocity);
  const valid = Number.isFinite(m) && m >= 0 && Number.isFinite(v);
  const ke = valid ? 0.5 * m * v * v : null;

  return (
    <MiniToolShell note="Kinetic energy is a scalar quantity. For non-negative mass it is always zero or positive.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Mass" unit="kg" value={mass} onChange={setMass} min={0} />
          <NumberField label="Velocity (speed)" unit="m/s" value={velocity} onChange={setVelocity} />
        </div>
        <div className="space-y-4">
          {ke !== null ? (
            <ResultBox
              label="Kinetic energy"
              value={fmt(ke, 2)}
              unit="J"
              detail={`${fmt(ke / 1000, 4)} kJ`}
              formula={`KE = ½ × ${m} × ${v}²`}
            />
          ) : (
            <EmptyResult message="Enter a mass (0 or greater) and a velocity to calculate kinetic energy." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
