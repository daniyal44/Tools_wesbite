'use client';

import React, { useState } from 'react';
import { MiniToolShell, SelectField, ResultBox, fmt } from '@/components/tools/mini-tool-ui';

const DIGIT_COLORS = [
  { value: 'black', label: 'Black (0)' },
  { value: 'brown', label: 'Brown (1)' },
  { value: 'red', label: 'Red (2)' },
  { value: 'orange', label: 'Orange (3)' },
  { value: 'yellow', label: 'Yellow (4)' },
  { value: 'green', label: 'Green (5)' },
  { value: 'blue', label: 'Blue (6)' },
  { value: 'violet', label: 'Violet (7)' },
  { value: 'grey', label: 'Grey (8)' },
  { value: 'white', label: 'White (9)' },
];

const DIGITS: Record<string, number> = {
  black: 0, brown: 1, red: 2, orange: 3, yellow: 4,
  green: 5, blue: 6, violet: 7, grey: 8, white: 9,
};

const MULTIPLIER: { value: string; label: string; mult: number }[] = [
  { value: 'silver', label: 'Silver (×0.01)', mult: 0.01 },
  { value: 'gold', label: 'Gold (×0.1)', mult: 0.1 },
  { value: 'black', label: 'Black (×1)', mult: 1 },
  { value: 'brown', label: 'Brown (×10)', mult: 10 },
  { value: 'red', label: 'Red (×100)', mult: 100 },
  { value: 'orange', label: 'Orange (×1k)', mult: 1e3 },
  { value: 'yellow', label: 'Yellow (×10k)', mult: 1e4 },
  { value: 'green', label: 'Green (×100k)', mult: 1e5 },
  { value: 'blue', label: 'Blue (×1M)', mult: 1e6 },
  { value: 'violet', label: 'Violet (×10M)', mult: 1e7 },
  { value: 'grey', label: 'Grey (×100M)', mult: 1e8 },
  { value: 'white', label: 'White (×1G)', mult: 1e9 },
];

const TOLERANCE: { value: string; label: string; tol: number }[] = [
  { value: 'brown', label: 'Brown (±1%)', tol: 1 },
  { value: 'red', label: 'Red (±2%)', tol: 2 },
  { value: 'green', label: 'Green (±0.5%)', tol: 0.5 },
  { value: 'blue', label: 'Blue (±0.25%)', tol: 0.25 },
  { value: 'violet', label: 'Violet (±0.1%)', tol: 0.1 },
  { value: 'grey', label: 'Grey (±0.05%)', tol: 0.05 },
  { value: 'gold', label: 'Gold (±5%)', tol: 5 },
  { value: 'silver', label: 'Silver (±10%)', tol: 10 },
];

function formatResistance(ohms: number): string {
  if (ohms >= 1e9) return `${fmt(ohms / 1e9, 3)} GΩ`;
  if (ohms >= 1e6) return `${fmt(ohms / 1e6, 3)} MΩ`;
  if (ohms >= 1e3) return `${fmt(ohms / 1e3, 3)} kΩ`;
  return `${fmt(ohms, 3)} Ω`;
}

export default function ResistorColorCodeCalculator() {
  const [band1, setBand1] = useState('brown');
  const [band2, setBand2] = useState('black');
  const [band3, setBand3] = useState('red');
  const [band4, setBand4] = useState('gold');

  const d1 = DIGITS[band1];
  const d2 = DIGITS[band2];
  const mult = MULTIPLIER.find((m) => m.value === band3)?.mult ?? 1;
  const tol = TOLERANCE.find((t) => t.value === band4)?.tol ?? 5;
  const resistance = (d1 * 10 + d2) * mult;
  const min = resistance * (1 - tol / 100);
  const max = resistance * (1 + tol / 100);

  return (
    <MiniToolShell note="Reads standard 4-band resistors: digit, digit, multiplier, tolerance. For 5-band precision parts use the manufacturer's datasheet.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <SelectField label="Band 1 (first digit)" value={band1} onChange={setBand1} options={DIGIT_COLORS} />
          <SelectField label="Band 2 (second digit)" value={band2} onChange={setBand2} options={DIGIT_COLORS} />
          <SelectField
            label="Band 3 (multiplier)"
            value={band3}
            onChange={setBand3}
            options={MULTIPLIER.map(({ value, label }) => ({ value, label }))}
          />
          <SelectField
            label="Band 4 (tolerance)"
            value={band4}
            onChange={setBand4}
            options={TOLERANCE.map(({ value, label }) => ({ value, label }))}
          />
        </div>
        <div className="space-y-4">
          <ResultBox
            label="Resistance"
            value={formatResistance(resistance)}
            detail={`Tolerance ±${tol}%  •  Range ${formatResistance(min)} – ${formatResistance(max)}`}
            formula={`(${d1}${d2}) × ${mult} = ${fmt(resistance, 4)} Ω`}
          />
        </div>
      </div>
    </MiniToolShell>
  );
}
