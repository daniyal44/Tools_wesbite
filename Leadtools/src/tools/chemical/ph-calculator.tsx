'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function PhCalculator() {
  const [concentration, setConcentration] = useState('1e-7');

  const h = parseFloat(concentration);
  const valid = Number.isFinite(h) && h > 0;
  const ph = valid ? -Math.log10(h) : null;
  const poh = ph !== null ? 14 - ph : null;
  const oh = poh !== null ? Math.pow(10, -poh) : null;
  const nature =
    ph === null ? '' : ph < 6.95 ? 'Acidic' : ph > 7.05 ? 'Basic (alkaline)' : 'Neutral (approximately)';

  return (
    <MiniToolShell note="Assumes an aqueous solution at 25 °C where pH + pOH = 14. Enter values like 1e-7 or 0.001 in mol/L.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField
            label="Hydrogen ion concentration [H⁺]"
            unit="mol/L"
            value={concentration}
            onChange={setConcentration}
            min={0}
            placeholder="e.g. 1e-7"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Pure water at 25 °C has [H⁺] = 1 × 10⁻⁷ mol/L, giving pH 7.
          </p>
        </div>
        <div className="space-y-4">
          {ph !== null && poh !== null && oh !== null ? (
            <>
              <ResultBox
                label="pH"
                value={fmt(ph, 3)}
                detail={nature}
                formula={`pH = −log₁₀(${concentration})`}
              />
              <ResultBox
                label="pOH"
                value={fmt(poh, 3)}
                detail={`[OH⁻] = ${oh.toExponential(3)} mol/L`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a hydrogen ion concentration greater than 0 (scientific notation like 1e-7 is accepted)." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
