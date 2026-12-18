'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export default function GcdLcmCalculator() {
  const [first, setFirst] = useState('48');
  const [second, setSecond] = useState('180');

  const a = Number(first);
  const b = Number(second);
  const valid = Number.isInteger(a) && a > 0 && Number.isInteger(b) && b > 0 && a <= Number.MAX_SAFE_INTEGER && b <= Number.MAX_SAFE_INTEGER;

  const g = valid ? gcd(a, b) : null;
  const l = valid && g !== null ? (a / g) * b : null;

  return (
    <MiniToolShell note="Enter positive whole numbers only. The Euclidean algorithm finds the GCD; LCM = (a ÷ GCD) × b.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="First integer" value={first} onChange={setFirst} step={1} />
          <NumberField label="Second integer" value={second} onChange={setSecond} step={1} />
        </div>
        <div className="space-y-4">
          {g !== null && l !== null ? (
            <>
              <ResultBox
                label="Greatest common divisor (GCD)"
                value={fmt(g, 0)}
                detail={`Also called HCF  •  GCD × LCM = ${fmt(a * b, 0)}`}
                formula={`gcd(${a}, ${b}) = ${g}`}
              />
              <ResultBox label="Least common multiple (LCM)" value={fmt(l, 0)} />
            </>
          ) : (
            <EmptyResult message="Enter two positive whole numbers." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
