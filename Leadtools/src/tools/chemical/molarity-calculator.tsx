'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function MolarityCalculator() {
  const [mass, setMass] = useState('5.844');
  const [molarMass, setMolarMass] = useState('58.44');
  const [volume, setVolume] = useState('1');

  const m = parseFloat(mass);
  const mm = parseFloat(molarMass);
  const v = parseFloat(volume);
  const valid = Number.isFinite(m) && m >= 0 && Number.isFinite(mm) && mm > 0 && Number.isFinite(v) && v > 0;
  const moles = valid ? m / mm : null;
  const molarity = moles !== null ? moles / v : null;

  return (
    <MiniToolShell note="Example: 5.844 g of NaCl (molar mass 58.44 g/mol) in 1 L gives 0.1 mol/L. Results assume complete dissolution and solution volume as entered.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Mass of solute" unit="g" value={mass} onChange={setMass} min={0} />
          <NumberField label="Molar mass" unit="g/mol" value={molarMass} onChange={setMolarMass} min={0} />
          <NumberField label="Solution volume" unit="L" value={volume} onChange={setVolume} min={0} />
        </div>
        <div className="space-y-4">
          {molarity !== null && moles !== null ? (
            <>
              <ResultBox
                label="Molarity"
                value={fmt(molarity, 4)}
                unit="mol/L"
                detail={`Moles of solute = ${fmt(moles, 5)} mol`}
                formula={`M = (${m} ÷ ${mm}) ÷ ${v}`}
              />
              <ResultBox label="Millimolarity" value={fmt(molarity * 1000, 2)} unit="mmol/L" />
            </>
          ) : (
            <EmptyResult message="Enter a non-negative mass, a molar mass greater than 0 and a volume greater than 0." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
