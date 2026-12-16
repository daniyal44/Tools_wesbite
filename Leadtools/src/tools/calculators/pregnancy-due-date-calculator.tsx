'use client';

import React, { useMemo, useState } from 'react';
import { CalendarDays, Info, Baby, Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Method = 'lmp' | 'conception';

const DAY_MS = 86400000;

function parseDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function toInputValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatLong(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function PregnancyDueDateCalculator() {
  const [method, setMethod] = useState<Method>('lmp');
  const [dateValue, setDateValue] = useState(() => {
    const d = startOfToday();
    d.setDate(d.getDate() - 56);
    return toInputValue(d);
  });
  const [cycleLength, setCycleLength] = useState('28');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const inputDate = parseDate(dateValue);
    if (!inputDate) return null;

    const today = startOfToday();
    const cycle = parseFloat(cycleLength);
    if (method === 'lmp' && (!Number.isFinite(cycle) || cycle < 20 || cycle > 45)) return null;

    let lmpDate: Date;
    let dueDate: Date;

    if (method === 'lmp') {
      lmpDate = inputDate;
      dueDate = new Date(lmpDate.getTime() + (280 + (cycle - 28)) * DAY_MS);
    } else {
      // Conception is about 2 weeks after LMP for a 28-day cycle.
      lmpDate = new Date(inputDate.getTime() - 14 * DAY_MS);
      dueDate = new Date(inputDate.getTime() + 266 * DAY_MS);
    }

    const daysPregnant = Math.floor((today.getTime() - lmpDate.getTime()) / DAY_MS);
    const weeks = Math.floor(Math.max(0, daysPregnant) / 7);
    const days = Math.max(0, daysPregnant) % 7;
    const daysRemaining = Math.ceil((dueDate.getTime() - today.getTime()) / DAY_MS);
    const progress = Math.min(100, Math.max(0, (daysPregnant / 280) * 100));

    let trimester: string;
    if (weeks < 13) trimester = 'First trimester';
    else if (weeks < 27) trimester = 'Second trimester';
    else trimester = 'Third trimester';

    if (daysPregnant < 0) return null;

    return {
      dueDate,
      weeks,
      days,
      daysPregnant,
      daysRemaining,
      progress,
      trimester,
      isPastDue: daysRemaining < 0,
    };
  }, [method, dateValue, cycleLength]);

  const handleCopy = async () => {
    if (!result) return;
    const text = [
      `Estimated due date: ${formatLong(result.dueDate)}`,
      `Gestational age today: ${result.weeks} weeks ${result.days} days`,
      result.daysRemaining >= 0
        ? `Days remaining: ${result.daysRemaining}`
        : `Days past due date: ${Math.abs(result.daysRemaining)}`,
      `Trimester: ${result.trimester}`,
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
            <CalendarDays className="h-5 w-5 text-blue-600" />
            Pregnancy details
          </h2>

          <div>
            <span className="mb-1.5 block text-xs font-bold text-gray-700 dark:text-gray-300">
              Calculate from
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['lmp', 'Last period (LMP)'],
                  ['conception', 'Conception date'],
                ] as [Method, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMethod(value)}
                  aria-pressed={method === value}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    method === value
                      ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                      : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="preg-date" className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
              {method === 'lmp' ? 'First day of your last period' : 'Conception date'}
            </label>
            <input
              id="preg-date"
              type="date"
              value={dateValue}
              onChange={(event) => setDateValue(event.target.value)}
              className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
            />
          </div>

          {method === 'lmp' && (
            <div>
              <label htmlFor="preg-cycle" className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
                Average cycle length (days)
              </label>
              <input
                id="preg-cycle"
                type="number"
                min={20}
                max={45}
                value={cycleLength}
                onChange={(event) => setCycleLength(event.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              />
              <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                Use 28 if you are not sure. A longer cycle moves the due date later.
              </p>
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
              <Baby className="h-5 w-5 text-pink-500" />
              Estimate
            </h2>
            {result && (
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          {result ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-5 text-center dark:border-pink-900/40 dark:bg-pink-950/25">
                <div className="text-[11px] font-bold uppercase tracking-wider text-pink-700 dark:text-pink-400">
                  Estimated due date
                </div>
                <div className="mt-1 text-2xl font-black text-pink-800 dark:text-pink-200">
                  {formatLong(result.dueDate)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Weeks pregnant
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-gray-900 dark:text-gray-100">
                    {result.weeks}w {result.days}d
                  </div>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {result.isPastDue ? 'Days past due' : 'Days remaining'}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-gray-900 dark:text-gray-100">
                    {Math.abs(result.daysRemaining)}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>{result.trimester}</span>
                  <span>{result.progress.toFixed(0)}% of 40 weeks</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-pink-500" style={{ width: `${result.progress}%` }} />
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-gray-400">
              Enter a valid date to see the estimated due date.
            </div>
          )}
        </section>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This calculator gives an estimate only and is not medical advice. Confirmation by a doctor or midwife,
          often with an ultrasound dating scan, is more accurate. Contact your health provider with any concerns.
        </p>
      </div>
    </div>
  );
}
