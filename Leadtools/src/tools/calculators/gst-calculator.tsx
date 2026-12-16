'use client';

import React, { useMemo, useState } from 'react';
import { Receipt, Copy, Check, ArrowRightLeft } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Mode = 'exclusive' | 'inclusive';
type Supply = 'intra' | 'inter';

const RATES = [0, 3, 5, 12, 18, 28];
const SYMBOLS = ['₹', '$', '€', '£'];

export default function GstCalculator() {
  const [amount, setAmount] = useState('1000');
  const [rate, setRate] = useState('18');
  const [mode, setMode] = useState<Mode>('exclusive');
  const [supply, setSupply] = useState<Supply>('intra');
  const [symbol, setSymbol] = useState('₹');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const value = parseFloat(amount);
    const r = parseFloat(rate);
    if (!Number.isFinite(value) || value < 0 || !Number.isFinite(r) || r < 0) return null;

    let taxable: number;
    let gst: number;
    let total: number;

    if (mode === 'exclusive') {
      taxable = value;
      gst = (value * r) / 100;
      total = taxable + gst;
    } else {
      total = value;
      taxable = total / (1 + r / 100);
      gst = total - taxable;
    }

    const cgst = supply === 'intra' ? gst / 2 : 0;
    const sgst = supply === 'intra' ? gst / 2 : 0;
    const igst = supply === 'inter' ? gst : 0;

    return { taxable, gst, total, cgst, sgst, igst, rate: r };
  }, [amount, rate, mode, supply]);

  const fmt = (value: number) =>
    `${symbol}${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const handleCopy = async () => {
    if (!result) return;
    const text = [
      `GST Calculation (${result.rate}% ${mode === 'exclusive' ? 'exclusive' : 'inclusive'})`,
      `Taxable value: ${fmt(result.taxable)}`,
      `GST amount: ${fmt(result.gst)}`,
      supply === 'intra'
        ? `CGST: ${fmt(result.cgst)}\nSGST: ${fmt(result.sgst)}`
        : `IGST: ${fmt(result.igst)}`,
      `Invoice total: ${fmt(result.total)}`,
    ].join('\n');
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="mx-auto flex max-w-md gap-1.5 rounded-2xl bg-gray-100 p-1.5 dark:bg-gray-800">
        <button
          type="button"
          onClick={() => setMode('exclusive')}
          className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition-all ${
            mode === 'exclusive'
              ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-900 dark:text-blue-400'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
          }`}
        >
          Add GST (Exclusive)
        </button>
        <button
          type="button"
          onClick={() => setMode('inclusive')}
          className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition-all ${
            mode === 'inclusive'
              ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-900 dark:text-blue-400'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
          }`}
        >
          Remove GST (Inclusive)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
            <Receipt className="h-5 w-5 text-blue-600" />
            GST Details
          </h2>

          <div>
            <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">
              {mode === 'exclusive' ? 'Amount before GST' : 'Amount including GST'}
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
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="h-11 flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
                placeholder="1000"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">GST Rate (%)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={rate}
              onChange={(event) => setRate(event.target.value)}
              className="h-11 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold dark:border-gray-700 dark:bg-gray-800"
              placeholder="18"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {RATES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRate(String(preset))}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                    parseFloat(rate) === preset
                      ? 'border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-300'
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1 block text-xs font-bold text-gray-700 dark:text-gray-300">Supply type</span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['intra', 'Intra-state (CGST + SGST)'],
                  ['inter', 'Inter-state (IGST)'],
                ] as [Supply, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSupply(value)}
                  aria-pressed={supply === value}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    supply === value
                      ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                      : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
              <ArrowRightLeft className="h-5 w-5 text-emerald-600" />
              Tax Breakdown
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
              <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Taxable value</span>
                <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{fmt(result.taxable)}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-900/30 dark:bg-blue-950/20">
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  Total GST ({result.rate}%)
                </span>
                <span className="text-lg font-extrabold text-blue-600 dark:text-blue-400">+{fmt(result.gst)}</span>
              </div>
              {supply === 'intra' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/40">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      CGST ({(result.rate / 2).toFixed(2)}%)
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-gray-900 dark:text-gray-100">
                      {fmt(result.cgst)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/40">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      SGST ({(result.rate / 2).toFixed(2)}%)
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-gray-900 dark:text-gray-100">
                      {fmt(result.sgst)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/40">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    IGST ({result.rate}%)
                  </div>
                  <div className="mt-1 font-mono text-base font-bold text-gray-900 dark:text-gray-100">
                    {fmt(result.igst)}
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 p-5 dark:border-emerald-900/40 dark:bg-emerald-950/30">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Invoice total
                </span>
                <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                  {fmt(result.total)}
                </span>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-gray-400">
              Enter a valid amount and GST rate to see the breakdown.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
