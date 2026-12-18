'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function PropertyAppreciationCalculator() {
  const [value, setValue] = useState('300000');
  const [rate, setRate] = useState('3');
  const [years, setYears] = useState('10');

  const v = parseFloat(value);
  const r = parseFloat(rate);
  const y = parseFloat(years);
  const valid = Number.isFinite(v) && v >= 0 && Number.isFinite(r) && Number.isFinite(y) && y >= 0;

  const future = valid ? v * Math.pow(1 + r / 100, y) : null;
  const gain = future !== null ? future - v : null;
  const gainPct = valid && v > 0 && gain !== null ? (gain / v) * 100 : null;

  return (
    <MiniToolShell note="Projection only: future value = current value × (1 + annual rate)^years. Real estate markets can fall as well as rise.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Current property value" unit="$" value={value} onChange={setValue} min={0} />
          <NumberField label="Annual appreciation rate" unit="%" value={rate} onChange={setRate} />
          <NumberField label="Holding period" unit="years" value={years} onChange={setYears} min={0} />
        </div>
        <div className="space-y-4">
          {future !== null && gain !== null ? (
            <>
              <ResultBox
                label="Estimated future value"
                value={fmt(future, 2)}
                unit="$"
                detail={gainPct !== null ? `Total gain ${fmt(gain, 2)} (${fmt(gainPct, 1)}%)` : undefined}
                formula={`${fmt(v, 2)} × (1 + ${r / 100})^${y}`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a property value, an annual rate and a holding period in years." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
