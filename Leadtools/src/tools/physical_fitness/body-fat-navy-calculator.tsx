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

function categoryFor(gender: 'male' | 'female', bf: number): string {
  if (gender === 'male') {
    if (bf < 6) return 'Essential fat range';
    if (bf < 14) return 'Athletic range';
    if (bf < 18) return 'Fitness range';
    if (bf < 25) return 'Average range';
    return 'Above average (high) range';
  }
  if (bf < 14) return 'Essential fat range';
  if (bf < 21) return 'Athletic range';
  if (bf < 25) return 'Fitness range';
  if (bf < 32) return 'Average range';
  return 'Above average (high) range';
}

export default function BodyFatNavyCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [height, setHeight] = useState('175');
  const [neck, setNeck] = useState('38');
  const [waist, setWaist] = useState('82');
  const [hip, setHip] = useState('95');
  const [weight, setWeight] = useState('75');

  const h = parseFloat(height);
  const n = parseFloat(neck);
  const w = parseFloat(waist);
  const hp = parseFloat(hip);
  const wt = parseFloat(weight);

  let bodyFat: number | null = null;
  if (Number.isFinite(h) && h > 0 && Number.isFinite(n) && n > 0 && Number.isFinite(w) && w > n) {
    if (gender === 'male') {
      bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else if (Number.isFinite(hp) && hp > 0 && w + hp - n > 0) {
      bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.221 * Math.log10(h)) - 450;
    }
  }
  const valid = bodyFat !== null && Number.isFinite(bodyFat) && bodyFat > 0 && bodyFat < 75;
  const fatMass = valid && bodyFat !== null && Number.isFinite(wt) && wt > 0 ? (wt * bodyFat) / 100 : null;

  return (
    <MiniToolShell>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <SelectField
            label="Sex"
            value={gender}
            onChange={(v) => setGender(v as 'male' | 'female')}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
            ]}
          />
          <NumberField label="Height" unit="cm" value={height} onChange={setHeight} min={0} />
          <NumberField label="Neck circumference" unit="cm" value={neck} onChange={setNeck} min={0} />
          <NumberField label="Waist circumference" unit="cm" value={waist} onChange={setWaist} min={0} />
          {gender === 'female' && (
            <NumberField label="Hip circumference" unit="cm" value={hip} onChange={setHip} min={0} />
          )}
          <NumberField label="Body weight (optional)" unit="kg" value={weight} onChange={setWeight} min={0} />
        </div>
        <div className="space-y-4">
          {valid && bodyFat !== null ? (
            <>
              <ResultBox
                label="Estimated body fat"
                value={fmt(bodyFat, 1)}
                unit="%"
                detail={`${categoryFor(gender, bodyFat)}  •  US Navy circumference formula`}
                formula={
                  gender === 'male'
                    ? '495 ÷ (1.0324 − 0.19077·log₁₀(waist − neck) + 0.15456·log₁₀(height)) − 450'
                    : '495 ÷ (1.29579 − 0.35004·log₁₀(waist + hip − neck) + 0.22100·log₁₀(height)) − 450'
                }
              />
              {fatMass !== null && (
                <ResultBox
                  label="Fat mass / lean mass"
                  value={`${fmt(fatMass, 1)} kg / ${fmt(wt - fatMass, 1)} kg`}
                  detail={`Based on body weight ${fmt(wt, 1)} kg`}
                />
              )}
            </>
          ) : (
            <EmptyResult
              message={
                gender === 'male'
                  ? 'Enter height, neck and waist in cm with waist greater than neck.'
                  : 'Enter height, neck, waist greater than neck, and hip in cm.'
              }
            />
          )}
        </div>
      </div>
      <ToolNote>
        This estimate uses the US Navy circumference method and is for general information only.
        It is not a diagnosis or medical measurement — consult a qualified health professional
        for clinical body-composition assessment.
      </ToolNote>
    </MiniToolShell>
  );
}
