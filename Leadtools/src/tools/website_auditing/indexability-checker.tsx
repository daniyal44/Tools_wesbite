'use client';

import React, { useMemo, useState } from 'react';
import { Search, CheckCircle, AlertTriangle, XCircle, Copy, FileText } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Finding = {
  label: string;
  status: 'ok' | 'warn' | 'fail' | 'info';
  detail: string;
};

function analyze(markup: string): Finding[] {
  const lower = markup.toLowerCase();
  const findings: Finding[] = [];

  if (!markup.trim()) {
    return [{ label: 'Input', status: 'fail', detail: 'Paste some HTML or directives first.' }];
  }

  const metaNoindex = /<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["']robots["']/i.test(lower)
    || /<meta\s+[^>]*name=["'][^"']* robots["'][^>]*content=["'][^"']*noindex/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["'][^"']*robots["']/i.test(lower);

  const metaIndex = /<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*index/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*index[^"']*["'][^>]*name=["']robots["']/i.test(lower);

  const xRobotsNoindex = /x-robots-tag:\s*[^;\n]*noindex/i.test(lower);
  const xRobotsNoarchive = /x-robots-tag:\s*[^;\n]*noarchive/i.test(lower);

  const canonical = /<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i.exec(lower);
  const canonicalHref = canonical ? canonical[1] : null;

  const selfRefCanonical = (canonicalHref && canonicalHref.match(/^#/)) || canonicalHref === '' || canonicalHref === '#';

  findings.push({
    label: 'Robots meta noindex',
    status: metaNoindex ? 'warn' : 'ok',
    detail: metaNoindex ? 'Found. Search engines are asked not to index this page.' : 'Not found in the markup you pasted.',
  });

  findings.push({
    label: 'Robots meta index',
    status: metaIndex ? 'info' : 'info',
    detail: metaIndex ? 'Found an explicit index directive.' : 'No explicit index directive detected.',
  });

  findings.push({
    label: 'X-Robots-Tag noindex',
    status: xRobotsNoindex ? 'warn' : 'ok',
    detail: xRobotsNoindex ? 'Found noindex in an X-Robots-Tag style directive.' : 'No X-Robots-Tag noindex detected.',
  });

  findings.push({
    label: 'Canonical link',
    status: canonical ? 'ok' : 'info',
    detail: canonical
      ? `Found rel="canonical" pointing to ${canonicalHref}.`
      : 'No rel="canonical" link found in the pasted markup.',
  });

  if (canonicalHref && (canonicalHref === '' || canonicalHref === '#')) {
    findings.push({
      label: 'Canonical target',
      status: 'warn',
      detail: `Canonical points to an empty or placeholder target (${canonicalHref}).`,
    });
  }

  const nofollowLinks = /<a\s+[^>]*rel=["'][^"']*nofollow[^"']*["']/i.test(lower);
  findings.push({
    label: 'NoFollow links',
    status: nofollowLinks ? 'info' : 'info',
    detail: nofollowLinks ? 'Some links carry rel="nofollow".' : 'No rel="nofollow" links detected.',
  });

  return findings;
}

export default function IndexabilityChecker() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const findings = useMemo(() => analyze(input), [input]);

  const okCount = findings.filter((f) => f.status === 'ok').length;
  const warnCount = findings.filter((f) => f.status === 'warn').length;
  const failCount = findings.filter((f) => f.status === 'fail').length;

  const copySummary = async () => {
    const lines = findings.map((f) => `${f.label}: ${f.detail}`);
    await copyToClipboard(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-500" />
              Markup or directives
            </h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">HTML, meta tags, headers</span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={14}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm font-mono dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste HTML or directives such as:&#10;&#10;<meta name=&quot;robots&quot; content=&quot;noindex&quot;>&#10;&#10;or&#10;&#10;X-Robots-Tag: noindex&#10;&#10;or a full page source."
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Summary</h3>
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
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
              <div className="text-lg font-bold text-emerald-800 dark:text-emerald-200 font-mono">{okCount}</div>
              <div className="text-xs text-emerald-700 dark:text-emerald-300">OK</div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3">
              <div className="text-lg font-bold text-amber-800 dark:text-amber-200 font-mono">{warnCount}</div>
              <div className="text-xs text-amber-700 dark:text-amber-300">Warnings</div>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50/40 p-3">
              <div className="text-lg font-bold text-red-800 dark:text-red-200 font-mono">{failCount}</div>
              <div className="text-xs text-red-700 dark:text-red-300">Issues</div>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            This checks the text you paste. It does not replace a full crawl or server configuration review.
          </p>
        </div>
      </div>

      {findings.length > 0 && (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
            <Search className="h-4 w-4 text-purple-500" />
            Findings
          </h3>
          <ul className="space-y-2">
            {findings.map((f, index) => {
              const Icon = f.status === 'ok' ? CheckCircle : f.status === 'warn' ? AlertTriangle : f.status === 'fail' ? XCircle : AlertTriangle;
              return (
                <li
                  key={index}
                  className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                    f.status === 'ok'
                      ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                      : f.status === 'warn'
                      ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20'
                      : f.status === 'fail'
                      ? 'border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20'
                      : 'border-gray-200 bg-gray-50/40 dark:border-gray-800 dark:bg-gray-950/40'
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      f.status === 'ok'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : f.status === 'warn'
                        ? 'text-amber-600 dark:text-amber-400'
                        : f.status === 'fail'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-gray-400'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{f.label}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">{f.detail}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
