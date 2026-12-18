'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function BrickCalculator() {
  const [wallLength, setWallLength] = useState('10');
  const [wallHeight, setWallHeight] = useState('3');
  const [brickLength, setBrickLength] = useState('190');
  const [brickHeight, setBrickHeight] = useState('90');
  const [joint, setJoint] = useState('10');
  const [wastage, setWastage] = useState('5');

  const L = parseFloat(wallLength);
  const H = parseFloat(wallHeight);
  const bl = parseFloat(brickLength);
  const bh = parseFloat(brickHeight);
  const j = parseFloat(joint) || 0;
  const waste = parseFloat(wastage) || 0;

  const valid =
    Number.isFinite(L) && L > 0 && Number.isFinite(H) && H > 0 &&
    Number.isFinite(bl) && bl > 0 && Number.isFinite(bh) && bh > 0;

  const wallArea = valid ? L * H : null;
  const moduleArea = valid ? ((bl + j) / 1000) * ((bh + j) / 1000) : null;
  const bricks = wallArea !== null && moduleArea !== null ? wallArea / moduleArea : null;
  const withWaste = bricks !== null ? Math.ceil(bricks * (1 + waste / 100)) : null;

  return (
    <MiniToolShell note="Assumes a single-skin wall with the entered brick dimensions and mortar joint. Deduct door and window areas manually before calculating if needed.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Wall length" unit="m" value={wallLength} onChange={setWallLength} min={0} />
          <NumberField label="Wall height" unit="m" value={wallHeight} onChange={setWallHeight} min={0} />
          <NumberField label="Brick length" unit="mm" value={brickLength} onChange={setBrickLength} min={0} />
          <NumberField label="Brick height" unit="mm" value={brickHeight} onChange={setBrickHeight} min={0} />
          <NumberField label="Mortar joint" unit="mm" value={joint} onChange={setJoint} min={0} />
          <NumberField label="Wastage" unit="%" value={wastage} onChange={setWastage} min={0} />
        </div>
        <div className="space-y-4">
          {withWaste !== null && bricks !== null && wallArea !== null ? (
            <>
              <ResultBox
                label="Bricks required"
                value={fmt(withWaste, 0)}
                unit="bricks"
                detail={`Wall area ${fmt(wallArea, 2)} m²  •  base count ${fmt(Math.ceil(bricks), 0)} + ${waste}% wastage`}
                formula="Bricks = wall area ÷ ((brick L + joint) × (brick H + joint))"
              />
            </>
          ) : (
            <EmptyResult message="Enter positive wall dimensions and brick dimensions in millimetres." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
