'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, Fuel, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { calculateFuelTank, type LengthUnit, type TankShape } from '@/lib/calculators/fuel-tank';

const number = (value: string) => Number.parseFloat(value);

export default function FuelTankCalculator() {
  const [shape, setShape] = useState<TankShape>('rectangular');
  const [unit, setUnit] = useState<LengthUnit>('cm');
  const [length, setLength] = useState('100');
  const [width, setWidth] = useState('50');
  const [height, setHeight] = useState('40');
  const [diameter, setDiameter] = useState('100');
  const [fillPercent, setFillPercent] = useState('100');
  const [price, setPrice] = useState('');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const fill = number(fillPercent);
    const fuelPrice = price.trim() === '' ? undefined : number(price);
    return calculateFuelTank({
      shape,
      length: number(length),
      width: number(width),
      height: number(height),
      diameter: number(diameter),
      unit,
      fillPercent: Number.isFinite(fill) ? fill : undefined,
      pricePerLitre: fuelPrice !== undefined && Number.isFinite(fuelPrice) ? fuelPrice : undefined,
    });
  }, [shape, unit, length, width, height, diameter, fillPercent, price]);

  const copy = async () => {
    if (!result) return;
    const text = [
      `Fuel tank: ${result.volumeLitres.toFixed(2)} L (${result.volumeCubicMetres.toFixed(4)} m³)`,
      `US gallons: ${result.gallonsUs.toFixed(2)}`,
      `UK gallons: ${result.gallonsUk.toFixed(2)}`,
      result.cost !== undefined ? `Cost at entered price: ${result.cost.toFixed(2)}` : '',
      result.formula,
    ]
      .filter(Boolean)
      .join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const shapeButton = (next: TankShape, label: string) => (
    <button
      key={next}
      type="button"
      onClick={() => setShape(next)}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        shape === next
          ? 'bg-teal-600 text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-950/30 dark:text-teal-200">
        <Fuel className="h-4 w-4" />
        Processed locally in your browser. No data leaves your device.
      </div>

      <div className="flex flex-wrap gap-2">
        {shapeButton('rectangular', 'Rectangular')}
        {shapeButton('cylinder-vertical', 'Cylinder (vertical)')}
        {shapeButton('cylinder-horizontal', 'Cylinder (horizontal)')}
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Unit
          <select
            value={unit}
            onChange={(event) => setUnit(event.target.value as LengthUnit)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="cm">Centimetres (cm)</option>
            <option value="m">Metres (m)</option>
            <option value="in">Inches (in)</option>
            <option value="ft">Feet (ft)</option>
          </select>
        </label>

        {shape === 'rectangular' && (
          <>
            <NumberField label="Length" value={length} onChange={setLength} unit={unit} />
            <NumberField label="Width" value={width} onChange={setWidth} unit={unit} />
            <NumberField label="Height" value={height} onChange={setHeight} unit={unit} />
          </>
        )}

        {shape === 'cylinder-vertical' && (
          <>
            <NumberField label="Diameter" value={diameter} onChange={setDiameter} unit={unit} />
            <NumberField label="Height" value={height} onChange={setHeight} unit={unit} />
          </>
        )}

        {shape === 'cylinder-horizontal' && (
          <>
            <NumberField label="Diameter" value={diameter} onChange={setDiameter} unit={unit} />
            <NumberField label="Length" value={length} onChange={setLength} unit={unit} />
          </>
        )}

        {shape !== 'cylinder-horizontal' && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Fill level (%)
            <input
              type="number"
              min={0}
              max={100}
              value={fillPercent}
              onChange={(event) => setFillPercent(event.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </label>
        )}

        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Fuel price per litre (optional)
          <input
            inputMode="decimal"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="e.g. 1.5"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        {result ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Capacity</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {result.volumeLitres.toFixed(2)} <span className="text-base font-medium">L</span>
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
              <Result label="Cubic metres" value={result.volumeCubicMetres.toFixed(4)} />
              <Result label="Millilitres" value={result.volumeMillilitres.toFixed(0)} />
              <Result label="US gallons" value={result.gallonsUs.toFixed(2)} />
              <Result label="UK gallons" value={result.gallonsUk.toFixed(2)} />
            </div>

            {result.cost !== undefined && (
              <p className="mt-4 rounded-lg bg-teal-50 p-3 text-sm text-teal-900 dark:bg-teal-950/30 dark:text-teal-100">
                Estimated cost at the entered price: <strong>{result.cost.toFixed(2)}</strong>
              </p>
            )}

            <div className="mt-4 space-y-1 border-t border-gray-200 pt-3 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
              <p>
                <strong>Formula:</strong> {result.formula}
              </p>
              {result.note && <p>{result.note}</p>}
            </div>
          </>
        ) : (
          <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Enter positive dimensions to calculate the tank capacity.
          </p>
        )}
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          1 m³ = 1000 L. US gallon = 3.785411784 L; UK gallon = 4.54609 L. For a horizontal
          cylinder, the result is the full tank volume unless you only need the shell capacity.
        </p>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  unit,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: LengthUnit;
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
      <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">in {unit}</span>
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
