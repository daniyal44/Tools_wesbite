'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function CapRateCalculator() {
  const [noi, setNoi] = useState('24000');
  const [value, setValue] = useState('300000');

  const income = parseFloat(noi);
  const v = parseFloat(value);
  const valid = Number.isFinite(income) && Number.isFinite(v) && v > 0;
  const capRate = valid ? (income / v) * 100 : null;

  return (
    <MiniToolShell note="Cap rate assumes an all-cash purchase. Net operating income (NOI) is annual rental income minus operating expenses, before financing and income tax.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Annual net operating income (NOI)" unit="$" value={noi} onChange={setNoi} />
          <NumberField label="Property value / purchase price" unit="$" value={value} onChange={setValue} min={0} />
        </div>
        <div className="space-y-4">
          {capRate !== null ? (
            <ResultBox
              label="Capitalization rate"
              value={fmt(capRate, 2)}
              unit="%"
              formula={`(${fmt(income, 2)} ÷ ${fmt(v, 2)}) × 100`}
            />
          ) : (
            <EmptyResult message="Enter net operating income and a property value above 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
