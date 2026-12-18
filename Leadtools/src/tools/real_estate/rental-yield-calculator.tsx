'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function RentalYieldCalculator() {
  const [price, setPrice] = useState('250000');
  const [rent, setRent] = useState('1800');
  const [expenses, setExpenses] = useState('3600');

  const p = parseFloat(price);
  const r = parseFloat(rent);
  const e = parseFloat(expenses) || 0;
  const valid = Number.isFinite(p) && p > 0 && Number.isFinite(r) && r >= 0 && Number.isFinite(e) && e >= 0;

  const annualRent = valid ? r * 12 : null;
  const grossYield = valid && annualRent !== null ? (annualRent / p) * 100 : null;
  const netYield = valid && annualRent !== null ? ((annualRent - e) / p) * 100 : null;

  return (
    <MiniToolShell note="Gross yield ignores running costs. Net yield subtracts the annual expenses you enter (maintenance, taxes, insurance, management). Excludes mortgage payments and tax on profit.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Property price" unit="$" value={price} onChange={setPrice} min={0} />
          <NumberField label="Monthly rent" unit="$" value={rent} onChange={setRent} min={0} />
          <NumberField label="Annual expenses" unit="$" value={expenses} onChange={setExpenses} min={0} />
        </div>
        <div className="space-y-4">
          {grossYield !== null && netYield !== null && annualRent !== null ? (
            <>
              <ResultBox
                label="Gross rental yield"
                value={fmt(grossYield, 2)}
                unit="%"
                detail={`Annual rent ${fmt(annualRent, 2)}`}
                formula={`(${fmt(annualRent, 2)} ÷ ${fmt(p, 2)}) × 100`}
              />
              <ResultBox
                label="Net rental yield"
                value={fmt(netYield, 2)}
                unit="%"
                detail={`Annual net income ${fmt(annualRent - e, 2)}`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a property price above 0, monthly rent and annual expenses." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
