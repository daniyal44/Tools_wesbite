'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, Info, Paintbrush } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { calculatePaint } from '@/lib/calculators/paint';

const number = (value: string) => Number.parseFloat(value);

export default function PaintCalculator() {
  const [wallLength, setWallLength] = useState('5');
  const [wallHeight, setWallHeight] = useState('3');
  const [wallCount, setWallCount] = useState('1');
  const [openingsArea, setOpeningsArea] = useState('0');
  const [coats, setCoats] = useState('2');
  const [coverage, setCoverage] = useState('10');
  const [wastage, setWastage] = useState('0');
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calculatePaint({
        wallLength: number(wallLength),
        wallHeight: number(wallHeight),
        wallCount: number(wallCount),
        openingsArea: number(openingsArea),
        coats: number(coats),
        coveragePerLitre: number(coverage),
        wastagePercent: number(wastage),
      }),
    [wallLength, wallHeight, wallCount, openingsArea, coats, coverage, wastage]
  );

  const copy = async () => {
    if (!result) return;
    const text = [
      `Gross area: ${result.grossAreaSquareMetres.toFixed(2)} m²`,
      `Openings: ${result.openingsAreaSquareMetres.toFixed(2)} m²`,
      `Net area: ${result.netAreaSquareMetres.toFixed(2)} m²`,
      `Paint per coat: ${result.paintPerCoatLitres.toFixed(2)} L`,
      `Total paint: ${result.totalLitres.toFixed(2)} L`,
      result.formula,
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-purple-50 p-3 text-sm text-purple-800 dark:bg-purple-950/30 dark:text-purple-200">
        <Paintbrush className="h-4 w-4" />
        Processed locally in your browser. No data leaves your device.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <NumberField label="Wall length (m)" value={wallLength} onChange={setWallLength} />
        <NumberField label="Wall height (m)" value={wallHeight} onChange={setWallHeight} />
        <NumberField label="Number of walls" value={wallCount} onChange={setWallCount} />
        <NumberField label="Openings area (m²)" value={openingsArea} onChange={setOpeningsArea} />
        <NumberField label="Number of coats" value={coats} onChange={setCoats} />
        <NumberField label="Coverage per litre (m²/L)" value={coverage} onChange={setCoverage} />
        <NumberField label="Wastage (%)" value={wastage} onChange={setWastage} />
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        {result ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total paint</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {result.totalLitres.toFixed(2)} <span className="text-base font-medium">L</span>
                </p>
              </div>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
              >
                {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy result'}
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Result label="Gross area" value={`${result.grossAreaSquareMetres.toFixed(2)} m²`} />
              <Result label="Openings" value={`${result.openingsAreaSquareMetres.toFixed(2)} m²`} />
              <Result label="Net area" value={`${result.netAreaSquareMetres.toFixed(2)} m²`} />
              <Result label="Paint per coat" value={`${result.paintPerCoatLitres.toFixed(2)} L`} />
            </div>

            <div className="mt-4 space-y-1 border-t border-gray-200 pt-3 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
              <p>
                <strong>Formula:</strong> {result.formula}
              </p>
            </div>
          </>
        ) : (
          <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Enter positive dimensions and a valid coverage value to calculate paint.
          </p>
        )}
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          Coverage depends on the paint, surface and application method. Use the coverage printed
          on your paint can. This estimate does not include primer, texture or multiple products.
        </p>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
      <input
        type="number"
        min={0}
        step="any"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
      />
    </label>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-900">
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{value}</p>
    </div>
  );
}
