'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function DilutionCalculator() {
  const [c1, setC1] = useState('1');
  const [c2, setC2] = useState('0.1');
  const [v2, setV2] = useState('100');

  const stock = parseFloat(c1);
  const target = parseFloat(c2);
  const finalVol = parseFloat(v2);
  const valid = Number.isFinite(stock) && stock > 0 && Number.isFinite(target) && target >= 0 && Number.isFinite(finalVol) && finalVol > 0;
  const v1 = valid ? (target * finalVol) / stock : null;
  const diluent = v1 !== null ? finalVol - v1 : null;

  return (
    <MiniToolShell note="Use the same volume unit for V₁ and V₂ and the same concentration unit for C₁ and C₂ (for example mol/L and mL).">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Stock concentration (C₁)" value={c1} onChange={setC1} min={0} placeholder="e.g. 1 M" />
          <NumberField label="Target concentration (C₂)" value={c2} onChange={setC2} min={0} placeholder="e.g. 0.1 M" />
          <NumberField label="Final volume (V₂)" unit="mL" value={v2} onChange={setV2} min={0} />
        </div>
        <div className="space-y-4">
          {v1 !== null && diluent !== null ? (
            <>
              <ResultBox
                label="Stock volume (V₁)"
                value={fmt(v1, 3)}
                unit="mL"
                detail={`Add ${fmt(diluent, 3)} mL of diluent to reach ${fmt(finalVol, 3)} mL`}
                formula={`V₁ = (${target} × ${finalVol}) ÷ ${stock}`}
              />
              {target > stock && (
                <p className="text-xs text-amber-700 dark:text-amber-400">
                  Target concentration is higher than the stock concentration — you cannot dilute up. Check the inputs.
                </p>
              )}
            </>
          ) : (
            <EmptyResult message="Enter a stock concentration above 0, a target concentration ≥ 0 and a final volume above 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
