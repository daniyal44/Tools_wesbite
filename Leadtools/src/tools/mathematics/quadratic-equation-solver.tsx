'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

export default function QuadraticEquationSolver() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-3');
  const [c, setC] = useState('2');

  const av = parseFloat(a);
  const bv = parseFloat(b);
  const cv = parseFloat(c);
  const valid = Number.isFinite(av) && Number.isFinite(bv) && Number.isFinite(cv);
  const isQuadratic = valid && av !== 0;

  const disc = isQuadratic ? bv * bv - 4 * av * cv : null;
  const xv = isQuadratic ? -bv / (2 * av) : null;
  const yv = xv !== null ? av * xv * xv + bv * xv + cv : null;

  let rootText = '';
  if (isQuadratic && disc !== null) {
    if (disc > 0) {
      const r1 = (-bv + Math.sqrt(disc)) / (2 * av);
      const r2 = (-bv - Math.sqrt(disc)) / (2 * av);
      rootText = `x₁ = ${fmt(r1, 6)},  x₂ = ${fmt(r2, 6)}`;
    } else if (disc === 0) {
      rootText = `x = ${fmt(-bv / (2 * av), 6)} (repeated root)`;
    } else {
      const real = -bv / (2 * av);
      const imag = Math.sqrt(-disc) / (2 * av);
      rootText = `x = ${fmt(real, 6)} ± ${fmt(Math.abs(imag), 6)}i`;
    }
  }

  return (
    <MiniToolShell note="For ax² + bx + c = 0 with a ≠ 0. When the discriminant b² − 4ac is negative, roots are complex conjugates.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="a (x² coefficient)" value={a} onChange={setA} />
          <NumberField label="b (x coefficient)" value={b} onChange={setB} />
          <NumberField label="c (constant)" value={c} onChange={setC} />
        </div>
        <div className="space-y-4">
          {isQuadratic && disc !== null && xv !== null && yv !== null ? (
            <>
              <ResultBox
                label="Roots"
                value={rootText}
                detail={`Discriminant Δ = ${fmt(disc, 4)}  •  Vertex (${fmt(xv, 4)}, ${fmt(yv, 4)})`}
                formula={`x = (${bv} ± √(${bv}² − 4×${av}×${cv})) ÷ (2×${av})`}
              />
            </>
          ) : (
            <EmptyResult
              message={
                valid && av === 0
                  ? 'a cannot be 0 — that is a linear equation, not quadratic.'
                  : 'Enter numeric values for a, b and c.'
              }
            />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
