'use client';

import React, { useState, useCallback } from 'react';
import { Link as LinkIcon, CheckCircle, AlertTriangle, XCircle, Loader2, Copy, Download } from 'lucide-react';
import { copyToClipboard, downloadFile } from '@/lib/utils';

type Result = {
  url: string;
  status: number | null;
  text: 'ok' | 'warn' | 'fail' | 'pending' | 'checking';
  detail: string;
};

function probe(url: string): Result {
  const normalized = url.trim();
  if (!normalized) {
    return { url: normalized, status: null, text: 'fail', detail: 'Empty URL' } as Result;
  }

  if (!/^https?:\/\//i.test(normalized)) {
    return {
      url: normalized,
      status: null,
      text: 'fail',
      detail: 'URL must start with http:// or https://',
    } as Result;
  }

  try {
    const response = Promise.resolve(fetch(normalized, {
      method: 'HEAD',
      mode: 'cors',
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    }));

    return response.then((res) => {
      const status = res.status;
      if (status >= 200 && status < 400) {
        return {
          url: normalized,
          status,
          text: status >= 300 && status < 400 ? 'warn' : 'ok',
          detail: status >= 300 && status < 400 ? `Redirect (${status})` : `OK (${status})`,
        } as Result;
      }

      return {
        url: normalized,
        status,
        text: 'fail',
        detail: `HTTP ${status}`,
      } as Result;
    }).catch((error) => {
      if (error instanceof Error && (error.name === 'AbortError' || error instanceof DOMException)) {
        return {
          url: normalized,
          status: null,
          text: 'warn',
          detail: 'Timeout or blocked request',
        } as Result;
      }

      return {
        url: normalized,
        status: null,
        text: 'fail',
        detail: error instanceof Error ? error.message : 'Request failed',
      } as Result;
    }) as unknown as Result;
  } catch {
    return {
      url: normalized,
      status: null,
      text: 'fail',
      detail: 'Unexpected error',
    } as Result;
  }
}

export default function BrokenLinkChecker() {
  const [lines, setLines] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const run = useCallback(async () => {
    const raw = lines.split('\n').map((line) => line.trim()).filter(Boolean);
    if (raw.length === 0) return;

    setResults(
      raw.map((url) => ({
        url,
        status: null,
        text: 'pending',
        detail: 'Waiting…',
      }))
    );
    setRunning(true);

    const fetched = await Promise.allSettled(raw.map((url) => probe(url)));
    const next: Result[] = fetched.map((item, index) => {
      if (item.status === 'fulfilled') return item.value;
      return {
        url: raw[index],
        status: null,
        text: 'fail',
        detail: 'Unexpected error',
      };
    });

    setResults(next);
    setRunning(false);
  }, [lines]);

  const okCount = results.filter((r) => r.text === 'ok').length;
  const warnCount = results.filter((r) => r.text === 'warn').length;
  const failCount = results.filter((r) => r.text === 'fail').length;

  const copySummary = async () => {
    const summary = results
      .map((r) => `${r.url} — ${r.detail}`)
      .join('\n');
    await copyToClipboard(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCsv = () => {
    const header = 'url,status,detail\n';
    const rows = results
      .map((r) => `${r.url},${r.status ?? ''},${r.detail}`)
      .join('\n');
    downloadFile(header + rows, 'broken-link-check.csv', 'text/csv');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <LinkIcon className="h-4 w-4 text-blue-500" />
            URLs to check
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">One URL per line</span>
        </div>
        <textarea
          value={lines}
          onChange={(e) => setLines(e.target.value)}
          rows={10}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm font-mono dark:text-gray-100 focus:border-blue-500 focus:outline-none"
          placeholder="https://example.com/page&#10;https://example.com/missing-page&#10;https://example.com/redirect"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={run}
            disabled={running || lines.trim().length === 0}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-blue-500 flex items-center gap-2"
          >
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking…
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4" />
                Check links
              </>
            )}
          </button>
          {results.length > 0 && (
            <button
              type="button"
              onClick={() => setResults([])}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Clear results
            </button>
          )}
        </div>
      </div>

      {results.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Results</h3>
                <div className="flex items-center gap-2">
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
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={downloadCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    CSV
                  </button>
                </div>
              </div>
              <ul className="space-y-2">
                {results.map((result, index) => {
                  const Icon = result.text === 'ok' ? CheckCircle : result.text === 'warn' ? AlertTriangle : result.text === 'fail' ? XCircle : Loader2;
                  return (
                    <li
                      key={index}
                      className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                        result.text === 'ok'
                          ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                          : result.text === 'warn'
                          ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20'
                          : result.text === 'fail'
                          ? 'border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20'
                          : 'border-gray-200 bg-gray-50/40 dark:border-gray-800 dark:bg-gray-950/40'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          result.text === 'ok'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : result.text === 'warn'
                            ? 'text-amber-600 dark:text-amber-400'
                            : result.text === 'fail'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-gray-400'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="break-all text-sm font-semibold text-gray-900 dark:text-gray-100">{result.url}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">{result.detail}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/40 px-4 py-3 text-sm">
                  <span className="text-emerald-700 dark:text-emerald-300 font-semibold">OK</span>
                  <span className="font-mono font-bold text-emerald-800 dark:text-emerald-200">{okCount}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/40 px-4 py-3 text-sm">
                  <span className="text-amber-700 dark:text-amber-300 font-semibold">Redirect / timed out</span>
                  <span className="font-mono font-bold text-amber-800 dark:text-amber-200">{warnCount}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/40 px-4 py-3 text-sm">
                  <span className="text-red-700 dark:text-red-300 font-semibold">Fail</span>
                  <span className="font-mono font-bold text-red-800 dark:text-red-200">{failCount}</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Checks go to the live URLs you enter. Some servers block automated requests or limit CORS, so a few results may show as timed out even when the link works in a browser.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
