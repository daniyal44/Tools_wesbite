'use client';

import React, { useState } from 'react';
import {
  MiniToolShell,
  NumberField,
  SelectField,
  ResultBox,
  EmptyResult,
  fmt,
} from '@/components/tools/mini-tool-ui';

type Mode = 'frequency' | 'wavelength';

export default function WavelengthFrequencyCalculator() {
  const [mode, setMode] = useState<Mode>('frequency');
  const [speed, setSpeed] = useState('343');
  const [value, setValue] = useState('1');

  const v = parseFloat(speed);
  const x = parseFloat(value);
  const valid = Number.isFinite(v) && v > 0 && Number.isFinite(x) && x > 0;

  const frequency = valid ? (mode === 'frequency' ? v / x : x) : null;
  const wavelength = valid ? (mode === 'frequency' ? x : v / x) : null;
  const period = frequency !== null && frequency > 0 ? 1 / frequency : null;

  return (
    <MiniToolShell note="Default wave speed is 343 m/s, the approximate speed of sound in dry air at 20 °C. Use 299,792,458 m/s for light in a vacuum.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <SelectField
            label="Solve for"
            value={mode}
            onChange={(val) => setMode(val as Mode)}
            options={[
              { value: 'frequency', label: 'Frequency (from speed and wavelength)' },
              { value: 'wavelength', label: 'Wavelength (from speed and frequency)' },
            ]}
          />
          <NumberField label="Wave speed" unit="m/s" value={speed} onChange={setSpeed} min={0} />
          {mode === 'frequency' ? (
            <NumberField label="Wavelength (λ)" unit="m" value={value} onChange={setValue} min={0} />
          ) : (
            <NumberField label="Frequency (f)" unit="Hz" value={value} onChange={setValue} min={0} />
          )}
        </div>
        <div className="space-y-4">
          {frequency !== null && wavelength !== null && period !== null ? (
            <>
              <ResultBox
                label="Frequency"
                value={fmt(frequency, 4)}
                unit="Hz"
                formula={mode === 'frequency' ? `f = ${v} ÷ ${x}` : `f = ${x} Hz`}
              />
              <ResultBox
                label="Wavelength"
                value={fmt(wavelength, 4)}
                unit="m"
                detail={`Period T = ${fmt(period, 6)} s`}
                formula={mode === 'frequency' ? `λ = ${x} m` : `λ = ${v} ÷ ${x}`}
              />
            </>
          ) : (
            <EmptyResult message="Enter a positive wave speed and a positive wavelength or frequency." />
          )}
        </div>
      </div>
    </MiniToolShell>
  );
}
