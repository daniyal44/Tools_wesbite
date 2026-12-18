'use client';

import React, { useState } from 'react';
import {
  MiniToolShell,
  NumberField,
  SelectField,
  ResultBox,
  EmptyResult,
  ToolNote,
  fmt,
} from '@/components/tools/mini-tool-ui';

const MIXES: Record<string, { label: string; cement: number; sand: number; aggregate: number }> = {
  m20: { label: '1 : 1.5 : 3 (M20)', cement: 1, sand: 1.5, aggregate: 3 },
  m15: { label: '1 : 2 : 4 (M15)', cement: 1, sand: 2, aggregate: 4 },
  m10: { label: '1 : 3 : 6 (M10)', cement: 1, sand: 3, aggregate: 6 },
  m25: { label: '1 : 1 : 2 (M25)', cement: 1, sand: 1, aggregate: 2 },
};

export default function ConcreteVolumeCalculator() {
  const [length, setLength] = useState('4');
  const [width, setWidth] = useState('3');
  const [thickness, setThickness] = useState('0.15');
  const [wastage, setWastage] = useState('5');
  const [mix, setMix] = useState('m20');

  const l = parseFloat(length);
  const w = parseFloat(width);
  const t = parseFloat(thickness);
  const waste = parseFloat(wastage) || 0;
  const valid = Number.isFinite(l) && l > 0 && Number.isFinite(w) && w > 0 && Number.isFinite(t) && t > 0;

  const wetVolume = valid ? l * w * t : null;
  const dryVolume = wetVolume !== null ? wetVolume * 1.54 * (1 + waste / 100) : null;
  const parts = MIXES[mix];
  const totalParts = parts.cement + parts.sand + parts.aggregate;
  const cementVolume = dryVolume !== null ? (dryVolume * parts.cement) / totalParts : null;
  const cementBags = cementVolume !== null ? cementVolume / 0.0347 : null;
  const sandVolume = dryVolume !== null ? (dryVolume * parts.sand) / totalParts : null;
  const aggregateVolume = dryVolume !== null ? (dryVolume * parts.aggregate) / totalParts : null;

  return (
    <MiniToolShell>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Length" unit="m" value={length} onChange={setLength} min={0} />
          <NumberField label="Width" unit="m" value={width} onChange={setWidth} min={0} />
          <NumberField label="Thickness" unit="m" value={thickness} onChange={setThickness} min={0} />
          <NumberField label="Wastage" unit="%" value={wastage} onChange={setWastage} min={0} />
          <SelectField
            label="Nominal mix"
            value={mix}
            onChange={setMix}
            options={Object.entries(MIXES).map(([value, v]) => ({ value, label: v.label }))}
          />
        </div>
        <div className="space-y-4">
          {wetVolume !== null && cementBags !== null && sandVolume !== null && aggregateVolume !== null ? (
            <>
              <ResultBox
                label="Wet concrete volume"
                value={fmt(wetVolume, 3)}
                unit="m³"
                detail={`Including ${waste}% wastage: ${fmt(wetVolume * (1 + waste / 100), 3)} m³`}
                formula={`V = ${l} × ${w} × ${t}`}
              />
              <ResultBox
                label="Estimated cement"
                value={fmt(cementBags, 1)}
                unit="bags"
                detail={`${fmt(cementVolume ?? 0, 3)} m³  •  based on 50 kg bags (0.0347 m³ each)`}
              />
              <ResultBox
                label="Estimated sand"
                value={fmt(sandVolume, 3)}
                unit="m³"
                detail={`Aggregate: ${fmt(aggregateVolume, 3)} m³`}
              />
            </>
          ) : (
            <EmptyResult message="Enter positive length, width and thickness in metres." />
          )}
        </div>
      </div>
      <ToolNote>
        Estimates use the standard dry-volume factor 1.54 and nominal mixes. Actual quantities depend on
        mix design, compaction and site conditions — confirm with a qualified engineer before ordering.
      </ToolNote>
    </MiniToolShell>
  );
}
