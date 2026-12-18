'use client';

import React, { useState } from 'react';
import { MiniToolShell, NumberField, ResultBox, EmptyResult, fmt } from '@/components/tools/mini-tool-ui';

function factorize(n: number): { prime: number; exponent: number }[] {
  const factors: { prime: number; exponent: number }[] = [];
  let remaining = n;
  for (let p = 2; p * p <= remaining; p = p === 2 ? 3 : p + 2) {
    if (remaining % p === 0) {
      let exp = 0;
      while (remaining % p === 0) {
        remaining /= p;
        exp += 1;
      }
      factors.push({ prime: p, exponent: exp });
    }
  }
  if (remaining > 1) factors.push({ prime: remaining, exponent: 1 });
  return factors;
}

export default function PrimeFactorizationCalculator() {
  const [input, setInput] = useState('360');

  const n = Number(input);
  const valid = Number.isInteger(n) && n >= 2 && n <= 1_000_000_000_000;
  const factors = valid ? factorize(n) : [];
  const isPrime = valid && factors.length === 1 && factors[0].exponent === 1;
  const expression = factors.map((f) => (f.exponent === 1 ? `${f.prime}` : `${f.prime}^${f.exponent}`)).join(' × ');

  return (
    <MiniToolShell note="Accepts whole numbers from 2 up to 1,000,000,000,000 (10¹²). Large prime inputs may take a moment to check.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <NumberField label="Integer to factor" value={input} onChange={setInput} step={1} min={2} />
        </div>
        <div className="space-y-4">
          {valid && factors.length > 0 ? (
            <ResultBox
              label="Prime factorization"
              value={expression}
              detail={isPrime ? `${fmt(n, 0)} is a prime number.` : `${fmt(n, 0)} has ${factors.length} distinct prime factor(s).`}
              formula={`${fmt(n, 0)} = ${expression}`}
            />
          ) : (
            <EmptyResult message="Enter a whole number from 2 to 1,000,000,000,000." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
