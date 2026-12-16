'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Dices, Play, RotateCcw, Trophy, Info } from 'lucide-react';

const COLORS = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#06b6d4',
  '#ec4899',
  '#84cc16',
  '#f97316',
  '#6366f1',
];

const SPIN_MS = 4500;

function randomInt(max: number): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function pointAt(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, start: number, end: number): string {
  const a = pointAt(cx, cy, r, start);
  const b = pointAt(cx, cy, r, end);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`;
}

export default function RandomNamePicker() {
  const [namesInput, setNamesInput] = useState('Ali\nSara\nJohn\nPriya\nAhmed\nEmma');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [removeWinner, setRemoveWinner] = useState(false);
  const timerRef = useRef<number | null>(null);

  const names = useMemo(
    () =>
      namesInput
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    [namesInput]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSpin = () => {
    if (spinning || names.length === 0) return;

    const count = names.length;
    const segment = 360 / count;
    const winnerIndex = randomInt(count);
    const winnerName = names[winnerIndex];
    const mid = (winnerIndex + 0.5) * segment;
    const jitter = (randomInt(1000) / 1000 - 0.5) * segment * 0.6;
    const targetMod = (((-mid + jitter) % 360) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (((targetMod - currentMod) % 360) + 360) % 360;
    const nextRotation = rotation + 360 * 6 + delta;

    setSpinning(true);
    setWinner(null);
    setRotation(nextRotation);

    timerRef.current = window.setTimeout(() => {
      setSpinning(false);
      setWinner(winnerName);
      setHistory((prev) => [winnerName, ...prev].slice(0, 20));
      if (removeWinner) {
        let removed = false;
        setNamesInput((prev) =>
          prev
            .split('\n')
            .filter((line) => {
              if (!removed && line.trim() === winnerName) {
                removed = true;
                return false;
              }
              return true;
            })
            .join('\n')
        );
      }
    }, SPIN_MS);
  };

  const handleReset = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setSpinning(false);
    setRotation(0);
    setWinner(null);
    setHistory([]);
  };

  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 12;
  const count = names.length;
  const segment = count > 0 ? 360 / count : 360;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              <Dices className="h-4 w-4 text-blue-500" />
              Names or options
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset wheel
            </button>
          </div>
          <textarea
            value={namesInput}
            onChange={(event) => setNamesInput(event.target.value)}
            disabled={spinning}
            rows={9}
            placeholder="One name per line…"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
          />
          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
            <span>{count} entr{count === 1 ? 'y' : 'ies'}</span>
            <label className="flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={removeWinner}
                onChange={(event) => setRemoveWinner(event.target.checked)}
                className="h-3.5 w-3.5 accent-blue-600"
              />
              Remove winner after spin
            </label>
          </div>

          <button
            type="button"
            onClick={handleSpin}
            disabled={spinning || count === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play className="h-4 w-4" />
            {spinning ? 'Spinning…' : 'Spin the wheel'}
          </button>
        </section>

        <section className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="relative">
            <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1">
              <div className="h-0 w-0 border-x-[10px] border-t-[18px] border-x-transparent border-t-amber-500 drop-shadow" />
            </div>
            <div
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning
                  ? `transform ${SPIN_MS}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`
                  : 'none',
              }}
            >
              <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                role="img"
                aria-label="Spinning name wheel"
                className="max-w-full"
              >
                {count === 0 ? (
                  <circle cx={cx} cy={cy} r={radius} fill="#e5e7eb" />
                ) : count === 1 ? (
                  <>
                    <circle cx={cx} cy={cy} r={radius} fill={COLORS[0]} />
                    <text
                      x={cx}
                      y={cy - radius * 0.55}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {names[0].slice(0, 18)}
                    </text>
                  </>
                ) : (
                  names.map((name, index) => {
                    const start = index * segment;
                    const end = (index + 1) * segment;
                    const mid = (index + 0.5) * segment;
                    const labelPos = pointAt(cx, cy, radius * 0.62, mid);
                    return (
                      <g key={index}>
                        <path
                          d={arcPath(cx, cy, radius, start, end)}
                          fill={COLORS[index % COLORS.length]}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize={count > 16 ? 9 : count > 10 ? 10 : 12}
                          fontWeight="700"
                          fill="#ffffff"
                          transform={`rotate(${mid - 90} ${labelPos.x} ${labelPos.y})`}
                        >
                          {name.length > 16 ? `${name.slice(0, 15)}…` : name}
                        </text>
                      </g>
                    );
                  })
                )}
                <circle cx={cx} cy={cy} r={radius * 0.14} fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {winner && (
            <div className="w-full rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center dark:border-emerald-900/50 dark:bg-emerald-950/25">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <Trophy className="h-3.5 w-3.5" />
                Winner
              </div>
              <div className="mt-1 text-2xl font-black text-emerald-800 dark:text-emerald-200">{winner}</div>
            </div>
          )}
        </section>
      </div>

      {history.length > 0 && (
        <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="mb-3 text-sm font-bold text-gray-900 dark:text-gray-100">Recent winners</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  index === 0
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                    : 'border-gray-200 bg-gray-50 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                }`}
              >
                {name}
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Each spin uses the browser cryptographic random generator, so every entry has an equal chance. The list
          stays in your browser tab.
        </p>
      </div>
    </div>
  );
}
