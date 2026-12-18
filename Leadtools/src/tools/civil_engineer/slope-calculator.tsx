'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function SlopeCalculator() {
  const [rise, setRise] = useState('1');
  const [run, setRun] = useState('12');

  const r = parseFloat(rise);
  const d = parseFloat(run);
  const valid = Number.isFinite(r) && r >= 0 && Number.isFinite(d) && d > 0;

  const percent = valid ? (r / d) * 100 : null;
  const angle = valid ? (Math.atan(r / d) * 180) / Math.PI : null;
  const ratio = valid && r > 0 ? d / r : null;

  return (
    <MiniToolShell note="Rise and run must use the same unit (for example both in metres or both in millimetres).">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Vertical rise" unit="m" value={rise} onChange={setRise} min={0} />
          <NumberField label="Horizontal run" unit="m" value={run} onChange={setRun} min={0} />
        </div>
        <div className="space-y-4">
          {percent !== null && angle !== null ? (
            <>
              <ResultBox
                label="Slope"
                value={fmt(percent, 2)}
                unit="%"
                detail={`Angle = ${fmt(angle, 2)}°`}
                formula={`(${r} ÷ ${d}) × 100`}
              />
              <ResultBox
                label="Ratio"
                value={ratio !== null ? `1 : ${fmt(ratio, 2)}` : 'Flat (0°)'}
                detail={ratio !== null ? `1 unit rise for every ${fmt(ratio, 2)} units run` : 'No rise over the run'}
              />
            </>
          ) : (
            <EmptyResult message="Enter a non-negative rise and a run greater than 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
