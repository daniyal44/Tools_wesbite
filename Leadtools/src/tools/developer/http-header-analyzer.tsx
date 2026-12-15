'use client';

import React, { useMemo, useState } from 'react';
import { ServerCog, Copy, Check, RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE = `HTTP/2 200
content-type: text/html; charset=utf-8
cache-control: public, max-age=3600
strict-transport-security: max-age=63072000; includeSubDomains; preload
x-content-type-options: nosniff
referrer-policy: strict-origin-when-cross-origin
x-frame-options: SAMEORIGIN
content-security-policy: default-src 'self'; img-src 'self' data:
access-control-allow-origin: *
set-cookie: session=abc123; Path=/; HttpOnly; Secure; SameSite=Lax`;

interface ParsedHeaders {
  statusLine: string;
  headers: { name: string; value: string }[];
  malformed: string[];
}

function parseHeaders(raw: string): ParsedHeaders {
  const lines = raw.split(/\r?\n/).map((line) => line.trimEnd());
  const headers: { name: string; value: string }[] = [];
  const malformed: string[] = [];
  let statusLine = '';

  for (const line of lines) {
    if (!line.trim()) continue;
    if (!statusLine && /^HTTP\/\d(\.\d)?\s+\d{3}/i.test(line)) {
      statusLine = line;
      continue;
    }
    const index = line.indexOf(':');
    if (index <= 0) {
      malformed.push(line);
      continue;
    }
    headers.push({ name: line.slice(0, index).trim(), value: line.slice(index + 1).trim() });
  }

  return { statusLine, headers, malformed };
}

interface Finding {
  status: 'pass' | 'warn' | 'fail' | 'info';
  title: string;
  detail: string;
}

function find(headers: { name: string; value: string }[], name: string): string[] {
  return headers.filter((header) => header.name.toLowerCase() === name).map((header) => header.value);
}

function analyse(headers: { name: string; value: string }[]): Finding[] {
  const findings: Finding[] = [];
  const has = (name: string) => find(headers, name).length > 0;

  const csp = find(headers, 'content-security-policy').join(' ');
  if (!csp) {
    findings.push({
      status: 'fail',
      title: 'Content-Security-Policy',
      detail: 'Missing. A CSP is the main defence against injected scripts. Start in report-only mode before enforcing.',
    });
  } else if (/unsafe-inline|unsafe-eval/i.test(csp)) {
    findings.push({
      status: 'warn',
      title: 'Content-Security-Policy',
      detail: "Present but allows 'unsafe-inline' or 'unsafe-eval', which greatly reduces its protection.",
    });
  } else {
    findings.push({ status: 'pass', title: 'Content-Security-Policy', detail: 'Present without unsafe-inline or unsafe-eval.' });
  }

  const hsts = find(headers, 'strict-transport-security').join(' ');
  if (!hsts) {
    findings.push({ status: 'warn', title: 'Strict-Transport-Security', detail: 'Missing. HSTS makes the browser refuse plain HTTP after the first HTTPS visit.' });
  } else {
    const maxAge = Number(/max-age=(\d+)/i.exec(hsts)?.[1] ?? 0);
    findings.push({
      status: maxAge >= 15552000 ? 'pass' : 'warn',
      title: 'Strict-Transport-Security',
      detail:
        maxAge >= 15552000
          ? `max-age is ${maxAge} seconds (at least 180 days).`
          : `max-age is ${maxAge} seconds; 15552000 (180 days) or more is the usual recommendation.`,
    });
  }

  findings.push(
    has('x-content-type-options') && /nosniff/i.test(find(headers, 'x-content-type-options').join(' '))
      ? { status: 'pass', title: 'X-Content-Type-Options', detail: 'Set to nosniff.' }
      : { status: 'warn', title: 'X-Content-Type-Options', detail: 'Missing or not set to nosniff; browsers may MIME-sniff responses.' }
  );

  const xfo = find(headers, 'x-frame-options').join(' ');
  const frameAncestors = /frame-ancestors/i.test(csp);
  findings.push(
    xfo || frameAncestors
      ? { status: 'pass', title: 'Framing protection', detail: xfo ? `X-Frame-Options: ${xfo}.` : 'CSP frame-ancestors is set.' }
      : { status: 'warn', title: 'Framing protection', detail: 'No X-Frame-Options and no CSP frame-ancestors directive.' }
  );

  findings.push(
    has('referrer-policy')
      ? { status: 'pass', title: 'Referrer-Policy', detail: find(headers, 'referrer-policy').join(', ') }
      : { status: 'warn', title: 'Referrer-Policy', detail: 'Missing; the browser default may leak full URLs to other sites.' }
  );

  const cors = find(headers, 'access-control-allow-origin').join(' ');
  findings.push(
    cors === '*'
      ? { status: 'warn', title: 'CORS', detail: 'Access-Control-Allow-Origin is *, so any origin can read the response. Intended for public data only.' }
      : cors
        ? { status: 'pass', title: 'CORS', detail: `Restricted to ${cors}.` }
        : { status: 'info', title: 'CORS', detail: 'No CORS header; same-origin requests are unaffected.' }
  );

  const cookies = find(headers, 'set-cookie');
  if (cookies.length === 0) {
    findings.push({ status: 'info', title: 'Cookies', detail: 'No Set-Cookie header in the pasted response.' });
  } else {
    const weak = cookies.filter((cookie) => !/secure/i.test(cookie) || !/httponly/i.test(cookie) || !/samesite/i.test(cookie));
    findings.push({
      status: weak.length === 0 ? 'pass' : 'warn',
      title: 'Cookies',
      detail:
        weak.length === 0
          ? `${cookies.length} cookie header(s), each with Secure, HttpOnly and SameSite.`
          : `${weak.length} of ${cookies.length} cookie header(s) lack Secure, HttpOnly or SameSite.`,
    });
  }

  const cache = find(headers, 'cache-control').join(' ');
  findings.push(
    cache
      ? { status: 'info', title: 'Cache-Control', detail: cache }
      : { status: 'info', title: 'Cache-Control', detail: 'Not set; caching behaviour is left to the browser and intermediaries.' }
  );

  return findings;
}

const STYLE: Record<Finding['status'], string> = {
  pass: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200',
  warn: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200',
  fail: 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200',
  info: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200',
};

const ICON: Record<Finding['status'], typeof CheckCircle2> = {
  pass: CheckCircle2,
  warn: AlertTriangle,
  fail: AlertTriangle,
  info: Info,
};

export default function HttpHeaderAnalyzer() {
  const [raw, setRaw] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => parseHeaders(raw), [raw]);
  const findings = useMemo(() => analyse(parsed.headers), [parsed.headers]);

  const handleCopy = async () => {
    const json = JSON.stringify(
      { statusLine: parsed.statusLine, headers: parsed.headers, findings },
      null,
      2
    );
    const ok = await copyToClipboard(json);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <ServerCog className="h-4 w-4 text-sky-500" />
            Raw response headers
          </h3>
          <button
            type="button"
            onClick={() => setRaw('')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
        <textarea
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-xs leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          placeholder="Paste headers from your browser devtools (Network → Response Headers) or curl -I…"
        />
        {parsed.statusLine && (
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            Status line: <span className="font-mono">{parsed.statusLine}</span>
          </p>
        )}
        {parsed.malformed.length > 0 && (
          <p className="text-xs text-amber-700 dark:text-amber-300">
            {parsed.malformed.length} line{parsed.malformed.length === 1 ? '' : 's'} could not be parsed
            (no colon): <span className="font-mono">{parsed.malformed.join(' | ')}</span>
          </p>
        )}
      </section>

      <section className="space-y-2">
        {findings.map((finding) => {
          const Icon = ICON[finding.status];
          return (
            <div key={finding.title} className={`rounded-xl border p-4 text-xs leading-relaxed ${STYLE[finding.status]}`}>
              <div className="flex items-start gap-2">
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <span className="font-bold">{finding.title}</span>
                  <p className="opacity-80">{finding.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Parsed headers ({parsed.headers.length})
          </h3>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied JSON' : 'Copy as JSON'}
          </button>
        </div>
        {parsed.headers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
            No headers parsed yet.
          </p>
        ) : (
          <div className="max-h-72 overflow-auto rounded-xl border border-gray-200 dark:border-gray-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th className="px-3 py-2 font-semibold">Name</th>
                  <th className="px-3 py-2 font-semibold">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {parsed.headers.map((header, index) => (
                  <tr key={`${header.name}-${index}`} className="text-gray-700 dark:text-gray-300">
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono font-semibold">{header.name}</td>
                    <td className="break-all px-3 py-1.5 font-mono">{header.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This analyses the header text you paste; it does not send a request, so it cannot confirm
          what a server returns right now. Use a header checker that makes a live request when you
          need current values.
        </p>
      </div>
    </div>
  );
}
