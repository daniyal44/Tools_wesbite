'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Droplets } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { calculateWaterTank, type TankShape } from '@/lib/calculators/water-tank';

export default function WaterTankCalculator() {
  const [shape, setShape] = useState<TankShape>('rectangular');
  const [length, setLength] = useState('2');
  const [width, setWidth] = useState('1');
  const [height, setHeight] = useState('0.5');
  const [radius, setRadius] = useState('1');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (shape === 'rectangular') {
      return calculateWaterTank({
        shape: 'rectangular',
        lengthM: Number.parseFloat(length),
        widthM: Number.parseFloat(width),
        heightM: Number.parseFloat(height),
      });
    }
    return calculateWaterTank({ shape: 'cylindrical', radiusM: Number.parseFloat(radius), heightM: Number.parseFloat(height) });
  }, [shape, length, width, height, radius]);

  const copy = async () => {
    if (!result) return;
    const text = `Volume: ${result.volumeM3} m3 (${result.liters} L, ${result.usGallons} US gal, ${result.imperialGallons} imp gal)`;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-950/30 dark:text-teal-200">
        <Droplets className="h-4 w-4" />
        Geometric capacity from internal dimensions. No wall thickness or displacement.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tank shape
          <select value={shape} onChange={(event) => setShape(event.target.value as TankShape)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
            <option value="rectangular">Rectangular</option>
            <option value="cylindrical">Cylindrical</option>
          </select>
        </label>
        {shape === 'rectangular' ? (
          <>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Length (m)
              <input type="number" min={0} step="any" value={length} onChange={(event) => setLength(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </label>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Width (m)
              <input type="number" min={0} step="any" value={width} onChange={(event) => setWidth(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </label>
          </>
        ) : (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Radius (m)
            <input type="number" min={0} step="any" value={radius} onChange={(event) => setRadius(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </label>
        )}
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Height (m)
          <input type="number" min={0} step="any" value={height} onChange={(event) => setHeight(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Capacity</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{result ? `${result.liters.toLocaleString()} L` : '—'}</p>
          </div>
          {result && (
            <div className="flex flex-wrap gap-4 text-sm text-gray-700 dark:text-gray-300">
              <span>{result.volumeM3} m3</span>
              <span>{result.usGallons.toLocaleString()} US gal</span>
              <span>{result.imperialGallons.toLocaleString()} imp gal</span>
            </div>
          )}
          <button
            type="button"
            onClick={copy}
            disabled={!result}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Copy className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy result'}
          </button>
        </div>
        {!result && (
          <p className="mt-3 text-sm text-gray-500">Enter positive dimensions to see capacity.</p>
        )}
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Droplets className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          Rectangular: length × width × height. Cylindrical: π × radius² × height. US and imperial
          gallons are different units; check which one your context needs.
        </p>
      </div>
    </div>
  );
}
