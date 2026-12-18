'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function RebarWeightCalculator() {
  const [diameter, setDiameter] = useState('12');
  const [length, setLength] = useState('12');
  const [count, setCount] = useState('20');

  const d = parseFloat(diameter);
  const l = parseFloat(length);
  const n = parseFloat(count);
  const valid = Number.isFinite(d) && d > 0 && Number.isFinite(l) && l > 0 && Number.isFinite(n) && n > 0;

  const perMetre = valid ? (d * d) / 162 : null;
  const perBar = perMetre !== null ? perMetre * l : null;
  const totalLength = valid ? l * n : null;
  const totalWeight = perBar !== null && totalLength !== null ? perMetre !== null ? perMetre * totalLength : null : null;

  return (
    <MiniToolShell note="Uses the common approximate formula weight per metre = d² ÷ 162 kg/m for steel rebar (diameter in mm). Verify with mill certificates for structural use.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Bar diameter" unit="mm" value={diameter} onChange={setDiameter} min={0} />
          <NumberField label="Length per bar" unit="m" value={length} onChange={setLength} min={0} />
          <NumberField label="Number of bars" value={count} onChange={setCount} min={0} />
        </div>
        <div className="space-y-4">
          {totalWeight !== null && perBar !== null && totalLength !== null ? (
            <>
              <ResultBox
                label="Total rebar weight"
                value={fmt(totalWeight, 2)}
                unit="kg"
                detail={`Total length ${fmt(totalLength, 2)} m  •  ${fmt(perBar, 3)} kg per bar`}
                formula={`${d}² ÷ 162 = ${fmt(perMetre ?? 0, 4)} kg/m`}
              />
              <ResultBox label="Weight in tonnes" value={fmt(totalWeight / 1000, 4)} unit="t" />
            </>
          ) : (
            <EmptyResult message="Enter a positive diameter, length per bar and number of bars." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
