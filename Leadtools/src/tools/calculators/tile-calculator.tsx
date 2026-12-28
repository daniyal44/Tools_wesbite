'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, Info, Grid3X3 } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { calculateTiles } from '@/lib/calculators/tile';

const number = (value: string) => Number.parseFloat(value);

export default function TileCalculator() {
  const [roomLength, setRoomLength] = useState('4');
  const [roomWidth, setRoomWidth] = useState('3');
  const [tileLength, setTileLength] = useState('0.5');
  const [tileWidth, setTileWidth] = useState('0.5');
  const [wastage, setWastage] = useState('10');
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calculateTiles({
        roomLength: number(roomLength),
        roomWidth: number(roomWidth),
        tileLength: number(tileLength),
        tileWidth: number(tileWidth),
        wastagePercent: number(wastage),
      }),
    [roomLength, roomWidth, tileLength, tileWidth, wastage]
  );

  const copy = async () => {
    if (!result) return;
    const text = [
      `Room area: ${result.roomAreaSquareMetres.toFixed(2)} m²`,
      `Tile area: ${result.tileAreaSquareMetres.toFixed(4)} m²`,
      `Exact tiles: ${result.exactTiles.toFixed(2)}`,
      `Tiles to buy: ${result.tilesRequired}`,
      result.formula,
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-orange-50 p-3 text-sm text-orange-800 dark:bg-orange-950/30 dark:text-orange-200">
        <Grid3X3 className="h-4 w-4" />
        Processed locally in your browser. No data leaves your device.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <NumberField label="Room length (m)" value={roomLength} onChange={setRoomLength} />
        <NumberField label="Room width (m)" value={roomWidth} onChange={setRoomWidth} />
        <NumberField label="Tile length (m)" value={tileLength} onChange={setTileLength} />
        <NumberField label="Tile width (m)" value={tileWidth} onChange={setTileWidth} />
        <NumberField label="Wastage (%)" value={wastage} onChange={setWastage} />
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        {result ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Tiles to buy</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {result.tilesRequired}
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
              <Result label="Room area" value={`${result.roomAreaSquareMetres.toFixed(2)} m²`} />
              <Result label="Tile area" value={`${result.tileAreaSquareMetres.toFixed(4)} m²`} />
              <Result label="Exact tiles" value={result.exactTiles.toFixed(2)} />
              <Result label="With wastage" value={`${result.tilesRequired} tiles`} />
            </div>

            <div className="mt-4 space-y-1 border-t border-gray-200 pt-3 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
              <p>
                <strong>Formula:</strong> {result.formula}
              </p>
            </div>
          </>
        ) : (
          <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Enter positive room and tile dimensions to calculate the quantity.
          </p>
        )}
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <p>
          This assumes rectangular tiles and a simple rectangular area. Patterned tiles, borders,
          skirting and complex room shapes may need a higher allowance or a separate layout plan.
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
