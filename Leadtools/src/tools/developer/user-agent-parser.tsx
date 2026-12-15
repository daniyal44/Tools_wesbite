'use client';

import React, { useMemo, useState } from 'react';
import { Bot, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const SAMPLE =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0';

interface ParsedAgent {
  browser: string;
  browserVersion: string;
  engine: string;
  os: string;
  device: string;
  bot: boolean;
  notes: string[];
}

function firstMatch(ua: string, pattern: RegExp): string {
  return pattern.exec(ua)?.[1]?.replace(/_/g, '.') ?? '';
}

export function parseUserAgent(ua: string): ParsedAgent {
  const trimmed = ua.trim();
  const notes: string[] = [];
  const bot = /bot|crawler|spider|slurp|bingpreview|headlesschrome|facebookexternalhit|curl\/|wget\//i.test(trimmed);

  let browser = 'Unknown';
  let browserVersion = '';

  if (/Edg(?:iOS|A)?\//.test(trimmed)) {
    browser = 'Microsoft Edge';
    browserVersion = firstMatch(trimmed, /Edg(?:iOS|A)?\/([\d.]+)/);
  } else if (/OPR\/|Opera\//.test(trimmed)) {
    browser = 'Opera';
    browserVersion = firstMatch(trimmed, /(?:OPR|Opera)\/([\d.]+)/);
  } else if (/SamsungBrowser\//.test(trimmed)) {
    browser = 'Samsung Internet';
    browserVersion = firstMatch(trimmed, /SamsungBrowser\/([\d.]+)/);
  } else if (/Firefox\/|FxiOS\//.test(trimmed)) {
    browser = /FxiOS\//.test(trimmed) ? 'Firefox (iOS)' : 'Firefox';
    browserVersion = firstMatch(trimmed, /(?:Firefox|FxiOS)\/([\d.]+)/);
  } else if (/CriOS\//.test(trimmed)) {
    browser = 'Chrome (iOS)';
    browserVersion = firstMatch(trimmed, /CriOS\/([\d.]+)/);
  } else if (/Chrome\//.test(trimmed)) {
    browser = 'Chrome';
    browserVersion = firstMatch(trimmed, /Chrome\/([\d.]+)/);
  } else if (/Version\/[\d.]+.*Safari\//.test(trimmed)) {
    browser = 'Safari';
    browserVersion = firstMatch(trimmed, /Version\/([\d.]+)/);
  } else if (/MSIE |Trident\//.test(trimmed)) {
    browser = 'Internet Explorer';
    browserVersion = firstMatch(trimmed, /(?:MSIE |rv:)([\d.]+)/);
  } else if (/curl\//.test(trimmed)) {
    browser = 'curl';
    browserVersion = firstMatch(trimmed, /curl\/([\d.]+)/);
  } else if (/wget\//.test(trimmed)) {
    browser = 'Wget';
    browserVersion = firstMatch(trimmed, /wget\/([\d.]+)/);
  }

  let engine = 'Unknown';
  if (/AppleWebKit\//.test(trimmed)) {
    engine = /Chrome\/|CriOS\/|Edg\/|OPR\//.test(trimmed) ? 'Blink (WebKit-compatible UA)' : 'WebKit';
  } else if (/Gecko\/|Firefox\//.test(trimmed)) {
    engine = 'Gecko';
  } else if (/Trident\//.test(trimmed)) {
    engine = 'Trident';
  }

  let os = 'Unknown';
  const windows = /Windows NT ([\d.]+)/.exec(trimmed);
  if (windows) {
    const versions: Record<string, string> = {
      '10.0': 'Windows 10 or 11',
      '6.3': 'Windows 8.1',
      '6.2': 'Windows 8',
      '6.1': 'Windows 7',
      '6.0': 'Windows Vista',
      '5.1': 'Windows XP',
    };
    os = versions[windows[1]] ?? `Windows NT ${windows[1]}`;
    if (windows[1] === '10.0') notes.push('Windows 10 and Windows 11 share the NT 10.0 token; user-agent alone cannot tell them apart.');
  } else if (/Android ([\d.]+)/.test(trimmed)) {
    os = `Android ${firstMatch(trimmed, /Android ([\d.]+)/)}`;
  } else if (/iPhone OS ([\d_]+)/.test(trimmed)) {
    os = `iOS ${firstMatch(trimmed, /iPhone OS ([\d_]+)/)}`;
  } else if (/iPad;.*OS ([\d_]+)/.test(trimmed)) {
    os = `iPadOS ${firstMatch(trimmed, /OS ([\d_]+)/)}`;
  } else if (/Mac OS X ([\d_]+)/.test(trimmed)) {
    os = `macOS ${firstMatch(trimmed, /Mac OS X ([\d_]+)/)}`;
  } else if (/CrOS/.test(trimmed)) {
    os = 'ChromeOS';
  } else if (/Linux/.test(trimmed)) {
    os = 'Linux';
  }

  let device = 'Desktop';
  if (bot) device = 'Bot / crawler';
  else if (/iPad|Tablet|PlayBook|Silk/.test(trimmed) || (/Android/.test(trimmed) && !/Mobile/.test(trimmed))) device = 'Tablet';
  else if (/Mobi|iPhone|iPod|Android.*Mobile|Windows Phone/.test(trimmed)) device = 'Mobile';

  if (/Chrome\/1[0-9][0-9]/.test(trimmed) || /Chrome\/11[0-9]/.test(trimmed)) {
    notes.push('Chromium browsers are moving to reduced user-agent strings; versions are frozen and real values come from User-Agent Client Hints (sec-ch-ua).');
  }
  if (/Firefox/.test(trimmed) && /Linux/.test(trimmed)) {
    notes.push('Firefox on Linux often reports the generic "Linux x86_64" platform token.');
  }

  return { browser, browserVersion, engine, os, device, bot, notes };
}

export default function UserAgentParser() {
  const [ua, setUa] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);
  const parsed = useMemo(() => parseUserAgent(ua), [ua]);

  const rows: [string, string][] = [
    ['Browser', parsed.browserVersion ? `${parsed.browser} ${parsed.browserVersion}` : parsed.browser],
    ['Engine', parsed.engine],
    ['Operating system', parsed.os],
    ['Device type', parsed.device],
    ['Automated client', parsed.bot ? 'Yes' : 'No'],
  ];

  const handleCopy = async () => {
    const ok = await copyToClipboard(JSON.stringify(parsed, null, 2));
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
            <Bot className="h-4 w-4 text-sky-500" />
            User-agent string
          </h3>
          <button
            type="button"
            onClick={() => setUa('')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
        <textarea
          value={ua}
          onChange={(event) => setUa(event.target.value)}
          rows={4}
          spellCheck={false}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-xs leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          placeholder="Paste a user-agent string…"
        />
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {label}
            </div>
            <div className="mt-1 break-words font-semibold text-gray-900 dark:text-gray-100">{value}</div>
          </div>
        ))}
      </section>

      <section className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {ua.trim().length} characters parsed
        </span>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!ua.trim()}
          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied JSON' : 'Copy as JSON'}
        </button>
      </section>

      {parsed.notes.length > 0 && (
        <section className="space-y-2">
          {parsed.notes.map((note) => (
            <p
              key={note}
              className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {note}
            </p>
          ))}
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          A user-agent string is self-reported and can be spoofed or trimmed. Use it for analytics
          context, never for access control. This parser recognises common patterns and reports
          &quot;Unknown&quot; rather than guessing.
        </p>
      </div>
    </div>
  );
}
