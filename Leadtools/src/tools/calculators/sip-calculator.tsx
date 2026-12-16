'use client';

import React, { useMemo, useState } from 'react';
import { TrendingUp, Copy, Check, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const SYMBOLS = ['₹', '$', '€', '£'];

export default function SipCalculator() {
  const [monthly, setMonthly] = useState('5000');
  const [rate, setRate] = useState('12');
  const [years, setYears] = useState('10');
  const [stepUp, setStepUp] = useState('0');
  const [symbol, setSymbol] = useState('₹');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const p = parseFloat(monthly);
    const annual = parseFloat(rate);
    const y = parseFloat(years);
    const step = parseFloat(stepUp) || 0;

    if (
      !Number.isFinite(p) ||
      p <= 0 ||
      !Number.isFinite(annual) ||
      annual < 0 ||
      !Number.isFinite(y) ||
      y <= 0 ||
      y > 60 ||
      step < 0 ||
      step > 100
    ) {
      return null;
    }

    const months = Math.round(y * 12);
    const monthlyRate = annual / 1200;
    let balance = 0;
    let invested = 0;
    let contribution = p;

    for (let month = 1; month <= months; month += 1) {
      balance = (balance + contribution) * (1 + monthlyRate);
      invested += contribution;
      if (month % 12 === 0) contribution *= 1 + step / 100;
    }

    const returns = balance - invested;
    return { invested, returns, maturity: balance };
  }, [monthly, rate, years, stepUp]);

  const fmt = (value: number) =>
    `${symbol}${Math.round(value).toLocaleString('en-IN')}`;

  const handleCopy = async () => {
    if (!result) return;
    const text = [
      'SIP Estimate',
      `Monthly investment: ${fmt(parseFloat(monthly))}`,
      `Expected annual return: ${rate}%`,
      `Period: ${years} years${parseFloat(stepUp) > 0 ? ` (step-up ${stepUp}% per year)` : ''}`,
      `Total invested: ${fmt(result.invested)}`,
      `Estimated returns: ${fmt(result.returns)}`,
      `Estimated maturity value: ${fmt(result.maturity)}`,
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const investedPercent = result && result.maturity > 0 ? (result.invested / result.maturity) * 100 : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            SIP Details
          </h2>

          <div>
            <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
              Monthly investment
            </label>
            <div className="flex gap-2">
              <select
                value={symbol}
                onChange={(event) => setSymbol(event.target.value)}
                aria-label="Currency symbol"
                className="h-11 w-16 rounded-xl border border-gray-300 bg-gray-50 text-center font-bold dark:border-gray-700 dark:bg-gray-800"
              >
                {SYMBOLS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="0"
                step="any"
                value={monthly}
                onChange={(event) => setMonthly(event.target.value)}
                className="h-11 flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
                Expected return (% / year)
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={rate}
                onChange={(event) => setRate(event.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
                Time period (years)
              </label>
              <input
                type="number"
                min="1"
                max="60"
                step="1"
                value={years}
                onChange={(event) => setYears(event.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
              Annual step-up (%) — optional
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={stepUp}
              onChange={(event) => setStepUp(event.target.value)}
              className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              placeholder="0"
            />
            <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
              Increase the monthly investment by this percent at the end of each year.
            </p>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Projection</h2>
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
              <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total invested</span>
                <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {fmt(result.invested)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-900/30 dark:bg-blue-950/20">
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Estimated returns</span>
                <span className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
                  +{fmt(result.returns)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 p-5 dark:border-emerald-900/40 dark:bg-emerald-950/30">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Maturity value
                </span>
                <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                  {fmt(result.maturity)}
                </span>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-gray-400 dark:bg-gray-500" style={{ width: `${investedPercent}%` }} />
                  <div className="flex-1 bg-emerald-500" />
                </div>
                <div className="flex justify-between text-[11px] text-gray-500 dark:text-gray-400">
                  <span>Invested {investedPercent.toFixed(0)}%</span>
                  <span>Returns {(100 - investedPercent).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-gray-400">
              Enter a valid monthly amount, return rate (0+%), and period (1–60 years).
            </div>
          )}
        </section>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This is an estimate only, not investment advice. Returns are assumed to be constant and are compounded
          monthly. Actual returns vary and may be negative.
        </p>
      </div>
    </div>
  );
}
