'use client';

import React, { useState } from 'react';
import { RefreshCw, CheckCircle, AlertTriangle, XCircle, Copy, Link2, ArrowRight } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Hop = {
  step: number;
  url: string;
  status: number | null;
  final: boolean;
};

type Result = {
  url: string;
  hops: Hop[];
  finalStatus: number | null;
  finalUrl: string;
  error: string | null;
};

async function trace(url: string): Promise<Result> {
  if (!url.trim()) {
    return { url: '', hops: [], finalStatus: null, finalUrl: '', error: 'Enter a URL' };
  }

  if (!/^https?:\/\//i.test(url.trim())) {
    return { url, hops: [], finalStatus: null, finalUrl: '', error: 'URL must start with http:// or https://' };
  }

  const hops: Hop[] = [];
  let current = url.trim();
  let step = 0;

  while (step < 12) {
    step += 1;
    try {
      const response = await fetch(current, {
        method: 'HEAD',
        mode: 'cors',
        cache: 'no-store',
        redirect: 'manual',
        signal: AbortSignal.timeout(12000),
      });

      const status = response.status;
      const location = response.headers.get('location');

      hops.push({
        step,
        url: current,
        status,
        final: false,
      });

      if (status >= 200 && status < 400 && !location) {
        hops[hops.length - 1].final = true;
        return {
          url: url.trim(),
          hops,
          finalStatus: status,
          finalUrl: current,
          error: null,
        };
      }

      if (status >= 300 && status < 400 && location) {
        const next = new URL(location, current).href;
        if (next === current) {
          hops[hops.length - 1].final = true;
          return {
            url: url.trim(),
            hops,
            finalStatus: status,
            finalUrl: current,
            error: null,
          };
        }
        current = next;
        continue;
      }

      hops[hops.length - 1].final = true;
      return {
        url: url.trim(),
        hops,
        finalStatus: status,
        finalUrl: current,
        error: status >= 400 ? `Stopped at HTTP ${status}` : 'Stopped with an unexpected response',
      };
    } catch (error) {
      hops.push({
        step,
        url: current,
        status: null,
        final: true,
      });
      return {
        url: url.trim(),
        hops,
        finalStatus: null,
        finalUrl: current,
        error: error instanceof Error ? error.message : 'Request failed',
      };
    }
  }

  hops[hops.length - 1].final = true;
  return {
    url: url.trim(),
    hops,
    finalStatus: null,
    finalUrl: current,
    error: 'Redirect chain is longer than 12 steps',
  };
}

export default function RedirectChecker() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const run = async () => {
    if (!url.trim()) return;
    setResult(await trace(url.trim()));
  };

  const summary = result
    ? [
        `Original: ${result.url}`,
        `Final URL: ${result.finalUrl}`,
        `Final status: ${result.finalStatus ?? 'none'}`,
        `Redirect steps: ${result.hops.length}`,
        ...(result.error ? [`Note: ${result.error}`] : []),
      ].join('\n')
    : '';

  const copySummary = async () => {
    await copyToClipboard(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Link2 className="h-4 w-4 text-blue-500" />
          URL to trace
        </h3>
        <div className="flex gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/page"
            className="flex-1 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={run}
            disabled={!url.trim()}
            className="shrink-0 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-50 hover:bg-blue-500 flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Trace
          </button>
        </div>
      </div>

      {result && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Redirect path</h3>
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  {copied ? (
                    <>
                      <Copy className="h-3.5 w-3.5 text-green-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy trace
                    </>
                  )}
                </button>
              </div>
              <ul className="space-y-2">
                {result.hops.map((hop, index) => {
                  const isFinal = hop.final || index === result.hops.length - 1;
                  const Icon = hop.status && hop.status >= 200 && hop.status < 400 ? CheckCircle : hop.status && hop.status >= 400 ? XCircle : AlertTriangle;
                  return (
                    <li
                      key={index}
                      className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                        hop.status && hop.status >= 200 && hop.status < 400
                          ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                          : hop.status && hop.status >= 400
                          ? 'border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20'
                          : 'border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1 text-xs text-gray-500 dark:text-gray-400 font-mono">
                        <span>Hop {hop.step}</span>
                        {isFinal && <ArrowRight className="h-3.5 w-3.5 text-blue-500" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="break-all text-sm font-semibold text-gray-900 dark:text-gray-100">{hop.url}</div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              hop.status && hop.status >= 200 && hop.status < 400
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : hop.status && hop.status >= 400
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          />
                          <span className="font-mono">{hop.status ?? 'unknown'}</span>
                          {isFinal && <span className="font-semibold">Final</span>}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {result.error && (
                <p className="mt-3 text-sm text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 rounded-xl px-4 py-3 border border-amber-200 dark:border-amber-900">
                  {result.error}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Result</h3>
              <div className="space-y-3 text-sm">
                <dl className="flex justify-between gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                  <dt>Original URL</dt>
                  <dd className="text-gray-900 dark:text-gray-100 break-all font-mono text-xs">{result.url}</dd>
                </dl>
                <dl className="flex justify-between gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                  <dt>Final URL</dt>
                  <dd className="text-gray-900 dark:text-gray-100 break-all font-mono text-xs">{result.finalUrl}</dd>
                </dl>
                <dl className="flex justify-between gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                  <dt>Final status</dt>
                  <dd className="font-mono text-xs text-gray-900 dark:text-gray-100">{result.finalStatus ?? '—'}</dd>
                </dl>
                <dl className="flex justify-between gap-2">
                  <dt>Redirect steps</dt>
                  <dd className="font-mono text-xs text-gray-900 dark:text-gray-100">{result.hops.length}</dd>
                </dl>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">What to look for</h3>
              <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>Chains with more than one redirect add delay and can dilute link signals.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>A final URL that differs from the one you entered may indicate a canonical mismatch.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>A clean 200 response at the final URL is usually what you want for the canonical version.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
