'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function RentToIncomeRatioCalculator() {
  const [rent, setRent] = useState('1500');
  const [income, setIncome] = useState('5000');

  const r = parseFloat(rent);
  const i = parseFloat(income);
  const valid = Number.isFinite(r) && r >= 0 && Number.isFinite(i) && i > 0;
  const ratio = valid ? (r / i) * 100 : null;
  const thirtyPercent = valid ? i * 0.3 : null;

  return (
    <MiniToolShell note="Uses gross (pre-tax) monthly income. The 30% figure is a common budgeting guideline, not a universal rule or lending standard.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Monthly rent" unit="$" value={rent} onChange={setRent} min={0} />
          <NumberField label="Gross monthly income" unit="$" value={income} onChange={setIncome} min={0} />
        </div>
        <div className="space-y-4">
          {ratio !== null && thirtyPercent !== null ? (
            <>
              <ResultBox
                label="Rent-to-income ratio"
                value={fmt(ratio, 1)}
                unit="%"
                detail={
                  ratio <= 30
                    ? `Within the 30% guideline (30% of income = ${fmt(thirtyPercent, 2)})`
                    : `Above the 30% guideline — 30% of your income is ${fmt(thirtyPercent, 2)}`
                }
                formula={`(${fmt(r, 2)} ÷ ${fmt(i, 2)}) × 100`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a monthly rent and a gross monthly income above 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
