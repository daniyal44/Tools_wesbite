'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Timer, Play, Pause, RotateCcw, Flag, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

function formatTime(ms: number): string {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60) % 60;
  const hrs = Math.floor(totalSec / 3600);
  const base = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  return hrs > 0 ? `${hrs}:${base}` : base;
}

export default function OnlineStopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const startRef = useRef(0);
  const baseRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = Date.now();
    const id = setInterval(() => {
      setElapsed(baseRef.current + (Date.now() - startRef.current));
    }, 16);
    return () => clearInterval(id);
  }, [running]);

  const handleToggle = () => {
    if (running) {
      const next = baseRef.current + (Date.now() - startRef.current);
      baseRef.current = next;
      setElapsed(next);
      setRunning(false);
    } else {
      startRef.current = Date.now();
      setRunning(true);
    }
  };

  const handleLap = () => {
    if (!running) return;
    const total = baseRef.current + (Date.now() - startRef.current);
    setLaps((prev) => [...prev, total]);
  };

  const handleReset = () => {
    baseRef.current = 0;
    setElapsed(0);
    setRunning(false);
    setLaps([]);
  };

  // Space bar starts and pauses the stopwatch.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space') return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) return;
      event.preventDefault();
      if (running) {
        const next = baseRef.current + (Date.now() - startRef.current);
        baseRef.current = next;
        setElapsed(next);
        setRunning(false);
      } else {
        startRef.current = Date.now();
        setRunning(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [running]);

  const handleCopy = async () => {
    if (laps.length === 0 && elapsed === 0) return;
    const lines = [`Stopwatch total: ${formatTime(elapsed)}`];
    laps.forEach((total, index) => {
      const prev = index === 0 ? 0 : laps[index - 1];
      lines.push(`Lap ${index + 1}: split ${formatTime(total - prev)} · total ${formatTime(total)}`);
    });
    if (await copyToClipboard(lines.join('\n'))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="flex flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          <Timer className="h-4 w-4 text-blue-500" />
          Stopwatch
        </div>
        <div
          className="font-mono text-5xl font-black tabular-nums text-gray-900 dark:text-gray-100 sm:text-7xl"
          aria-live="off"
        >
          {formatTime(elapsed)}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors ${
              running ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Pause' : elapsed > 0 ? 'Resume' : 'Start'}
          </button>
          <button
            type="button"
            onClick={handleLap}
            disabled={!running}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            <Flag className="h-4 w-4" />
            Lap
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={elapsed === 0 && laps.length === 0 && !running}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          Press <kbd className="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-gray-700">Space</kbd> to start or pause.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">
            Laps {laps.length > 0 && <span className="text-gray-400">({laps.length})</span>}
          </h2>
          <button
            type="button"
            onClick={handleCopy}
            disabled={laps.length === 0 && elapsed === 0}
            className="text-xs font-semibold text-gray-600 hover:text-blue-600 disabled:opacity-40 dark:text-gray-300 dark:hover:text-blue-400"
          >
            {copied ? 'Copied' : 'Copy laps'}
          </button>
        </div>

        {laps.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center text-xs text-gray-400 dark:border-gray-800">
            No laps yet. Start the stopwatch and press Lap to record a split.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-[11px] uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-400">
                  <th className="py-2 pr-4 font-semibold">Lap</th>
                  <th className="py-2 pr-4 font-semibold text-right">Split</th>
                  <th className="py-2 font-semibold text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {laps.map((total, index) => {
                  const prev = index === 0 ? 0 : laps[index - 1];
                  return (
                    <tr key={index} className="border-b border-gray-50 last:border-0 dark:border-gray-800/60">
                      <td className="py-2 pr-4 font-semibold text-gray-700 dark:text-gray-300">{index + 1}</td>
                      <td className="py-2 pr-4 text-right font-mono text-gray-900 dark:text-gray-100">
                        {formatTime(total - prev)}
                      </td>
                      <td className="py-2 text-right font-mono text-gray-500 dark:text-gray-400">
                        {formatTime(total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          The stopwatch reads the system clock on each tick. Screen refresh can add a few milliseconds of
          display lag, but recorded lap times stay accurate.
        </p>
      </div>
    </div>
  );
}
