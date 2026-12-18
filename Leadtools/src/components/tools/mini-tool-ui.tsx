'use client';

import React, { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export function MiniToolShell({
  children,
  note,
}: {
  children: React.ReactNode;
  note?: string;
}) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3 rounded-lg">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>Processed locally in your browser — nothing is uploaded.</span>
      </div>
      {children}
      {note && (
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{note}</p>
      )}
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step = 'any',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number | 'any';
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-3.5 py-2.5 pr-14 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {unit && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-3.5 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ResultBox({
  label,
  value,
  unit,
  detail,
  formula,
  copyText,
}: {
  label: string;
  value: string;
  unit?: string;
  detail?: string;
  formula?: string;
  copyText?: string;
}) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await copyToClipboard(copyText ?? `${label}: ${value}${unit ? ` ${unit}` : ''}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/20 p-5 space-y-2">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy result"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:underline"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 break-words">
        {value}
        {unit && <span className="ml-1.5 text-base font-semibold text-gray-500">{unit}</span>}
      </div>
      {detail && (
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{detail}</p>
      )}
      {formula && (
        <p className="text-xs font-mono text-gray-500 dark:text-gray-400 break-words">
          {formula}
        </p>
      )}
    </div>
  );
}

export function EmptyResult({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center text-sm text-gray-500 dark:text-gray-400">
      {message}
    </div>
  );
}

export function ToolNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-3.5 text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
      {children}
    </div>
  );
}

export const fmt = (n: number, digits = 2): string => {
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(digits)).toLocaleString('en-US', { maximumFractionDigits: digits });
};
