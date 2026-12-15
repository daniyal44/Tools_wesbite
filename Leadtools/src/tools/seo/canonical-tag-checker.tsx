'use client';

import React, { useMemo, useState } from 'react';
import { ScanSearch, RotateCcw, CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

const SAMPLE = `<!doctype html>
<html lang="en">
  <head>
    <title>Compress PDF Online — Free Browser Tool</title>
    <meta name="description" content="Compress PDF files in your browser without uploading them. Adjust quality and download the result." />
    <link rel="canonical" href="https://example.com/tools/pdf/compress-pdf" />
    <meta name="robots" content="index, follow" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta property="og:title" content="Compress PDF Online" />
    <meta property="og:description" content="Reduce PDF size in your browser." />
    <meta property="og:image" content="https://example.com/og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="alternate" hreflang="en" href="https://example.com/tools/pdf/compress-pdf" />
  </head>
  <body><h1>Compress PDF</h1><img src="a.png" /></body>
</html>`;

type Status = 'pass' | 'warn' | 'fail' | 'info';

interface Check {
  label: string;
  value: string;
  status: Status;
  detail?: string;
}

function attr(element: Element | null, name: string): string {
  return element?.getAttribute(name)?.trim() ?? '';
}

function metaContent(document: Document, selector: string): string {
  return attr(document.querySelector(selector), 'content');
}

function analyse(html: string, pageUrl: string): Check[] {
  const checks: Check[] = [];
  const document = new DOMParser().parseFromString(html, 'text/html');

  const title = document.querySelector('title')?.textContent?.trim() ?? '';
  checks.push({
    label: 'Title',
    value: title || '(missing)',
    status: !title ? 'fail' : title.length < 15 || title.length > 60 ? 'warn' : 'pass',
    detail: title ? `${title.length} characters (aim for 15–60)` : 'Add a unique <title>.',
  });

  const description = metaContent(document, 'meta[name="description" i]');
  checks.push({
    label: 'Meta description',
    value: description || '(missing)',
    status: !description ? 'fail' : description.length < 50 || description.length > 160 ? 'warn' : 'pass',
    detail: description ? `${description.length} characters (aim for 50–160)` : 'Add a meta description.',
  });

  const canonicals = Array.from(document.querySelectorAll('link[rel="canonical" i]')).map((element) =>
    attr(element, 'href')
  );
  const canonical = canonicals[0] ?? '';
  let canonicalStatus: Status = 'pass';
  let canonicalDetail = '';
  if (canonicals.length === 0) {
    canonicalStatus = 'fail';
    canonicalDetail = 'No canonical link. Add one to state the preferred URL.';
  } else if (canonicals.length > 1) {
    canonicalStatus = 'fail';
    canonicalDetail = `${canonicals.length} canonical links found. Keep exactly one.`;
  } else if (!/^https?:\/\//i.test(canonical)) {
    canonicalStatus = 'warn';
    canonicalDetail = 'Canonical should be an absolute HTTPS URL.';
  } else if (pageUrl && canonical.replace(/\/$/, '') !== pageUrl.trim().replace(/\/$/, '')) {
    canonicalStatus = 'warn';
    canonicalDetail = `Canonical points to a different URL than the page address entered (${pageUrl}).`;
  } else {
    canonicalDetail = 'Single absolute canonical found.';
  }
  checks.push({ label: 'Canonical URL', value: canonical || '(missing)', status: canonicalStatus, detail: canonicalDetail });

  const robots = metaContent(document, 'meta[name="robots" i]') || metaContent(document, 'meta[name="googlebot" i]');
  const noindex = /noindex/i.test(robots);
  checks.push({
    label: 'Robots meta',
    value: robots || '(not set — defaults to index, follow)',
    status: noindex ? 'warn' : 'pass',
    detail: noindex ? 'This page tells crawlers not to index it.' : 'Indexable.',
  });

  const viewport = metaContent(document, 'meta[name="viewport" i]');
  checks.push({
    label: 'Viewport',
    value: viewport || '(missing)',
    status: viewport ? 'pass' : 'warn',
    detail: viewport ? '' : 'Missing viewport meta can hurt mobile rendering.',
  });

  const lang = attr(document.documentElement, 'lang');
  checks.push({
    label: 'HTML lang',
    value: lang || '(missing)',
    status: lang ? 'pass' : 'warn',
    detail: lang ? '' : 'Set a language on <html> for assistive technology and search engines.',
  });

  const ogTitle = metaContent(document, 'meta[property="og:title" i]');
  const ogDescription = metaContent(document, 'meta[property="og:description" i]');
  const ogImage = metaContent(document, 'meta[property="og:image" i]');
  const ogMissing = [!ogTitle, !ogDescription, !ogImage].filter(Boolean).length;
  checks.push({
    label: 'Open Graph',
    value: ogMissing === 0 ? 'title, description and image present' : `${ogMissing} of 3 core tags missing`,
    status: ogMissing === 0 ? 'pass' : 'warn',
    detail: ogMissing === 0 ? '' : 'Missing Open Graph tags produce weak link previews.',
  });

  const twitterCard = metaContent(document, 'meta[name="twitter:card" i]');
  checks.push({
    label: 'Twitter/X card',
    value: twitterCard || '(missing)',
    status: twitterCard ? 'pass' : 'warn',
    detail: twitterCard ? '' : 'Add twitter:card for X link previews.',
  });

  const hreflangs = Array.from(document.querySelectorAll('link[rel="alternate" i][hreflang]'));
  const selfReference =
    !pageUrl ||
    hreflangs.some((element) => {
      const href = attr(element, 'href').replace(/\/$/, '');
      return href === pageUrl.trim().replace(/\/$/, '');
    });
  checks.push({
    label: 'hreflang',
    value: hreflangs.length === 0 ? '(none)' : `${hreflangs.length} alternate${hreflangs.length === 1 ? '' : 's'}`,
    status: hreflangs.length === 0 ? 'info' : selfReference ? 'pass' : 'warn',
    detail:
      hreflangs.length === 0
        ? 'Only needed for localized versions of the page.'
        : selfReference
          ? 'Includes a self-referencing tag.'
          : 'No tag points back to this page URL.',
  });

  const images = Array.from(document.querySelectorAll('img'));
  const missingAlt = images.filter((image) => !image.hasAttribute('alt')).length;
  checks.push({
    label: 'Image alt text',
    value: images.length === 0 ? 'no images' : `${missingAlt} of ${images.length} without alt`,
    status: missingAlt === 0 ? 'pass' : 'warn',
    detail: missingAlt === 0 ? '' : 'Decorative images should use alt="" explicitly.',
  });

  const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
  let invalidJsonLd = 0;
  for (const script of jsonLd) {
    try {
      JSON.parse(script.textContent ?? '');
    } catch {
      invalidJsonLd += 1;
    }
  }
  checks.push({
    label: 'Structured data',
    value: jsonLd.length === 0 ? '(none)' : `${jsonLd.length} block${jsonLd.length === 1 ? '' : 's'}`,
    status: invalidJsonLd > 0 ? 'fail' : jsonLd.length > 0 ? 'pass' : 'info',
    detail:
      invalidJsonLd > 0
        ? `${invalidJsonLd} block${invalidJsonLd === 1 ? '' : 's'} could not be parsed as JSON.`
        : jsonLd.length > 0
          ? 'JSON parses successfully. Validate the vocabulary separately.'
          : 'Optional unless the page needs rich results.',
  });

  return checks;
}

const STATUS_STYLE: Record<Status, string> = {
  pass: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200',
  warn: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200',
  fail: 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200',
  info: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200',
};

const STATUS_ICON = {
  pass: CheckCircle2,
  warn: AlertTriangle,
  fail: XCircle,
  info: Info,
};

export default function CanonicalTagChecker() {
  const [html, setHtml] = useState(SAMPLE);
  const [pageUrl, setPageUrl] = useState('');
  const checks = useMemo(() => analyse(html, pageUrl), [html, pageUrl]);
  const failed = checks.filter((check) => check.status === 'fail').length;
  const warnings = checks.filter((check) => check.status === 'warn').length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <ScanSearch className="h-4 w-4 text-orange-500" />
            Page source
          </h3>
          <button
            type="button"
            onClick={() => setHtml('')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
        <label htmlFor="page-url" className="block text-xs font-semibold text-gray-600 dark:text-gray-400">
          Page address (optional, used to compare the canonical)
        </label>
        <input
          id="page-url"
          type="url"
          value={pageUrl}
          onChange={(event) => setPageUrl(event.target.value)}
          placeholder="https://example.com/page"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950"
        />
        <textarea
          value={html}
          onChange={(event) => setHtml(event.target.value)}
          rows={9}
          spellCheck={false}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-xs leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          placeholder="Paste the full page HTML (View Source), including <head>…"
        />
      </section>

      <section className="grid grid-cols-3 gap-3">
        {[
          ['Passed', checks.filter((check) => check.status === 'pass').length, 'text-emerald-600 dark:text-emerald-400'],
          ['Warnings', warnings, 'text-amber-600 dark:text-amber-400'],
          ['Failures', failed, 'text-red-600 dark:text-red-400'],
        ].map(([label, value, color]) => (
          <div
            key={String(label)}
            className="rounded-xl border border-gray-200 bg-white p-4 text-center dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{label}</div>
            <div className={`font-mono text-2xl font-bold ${color}`}>{value}</div>
          </div>
        ))}
      </section>

      <section className="space-y-2">
        {checks.map((check) => {
          const Icon = STATUS_ICON[check.status];
          return (
            <div key={check.label} className={`rounded-xl border p-4 text-xs leading-relaxed ${STATUS_STYLE[check.status]}`}>
              <div className="flex items-start gap-2">
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-bold">{check.label}</span>
                    <span className="break-all font-mono opacity-80">{check.value}</span>
                  </div>
                  {check.detail && <p className="opacity-80">{check.detail}</p>}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This checks the markup you paste; it does not fetch the live page or report search
          rankings. Properties that require Google&apos;s index, such as indexing status and
          impressions, are only available in Google Search Console.
        </p>
      </div>
    </div>
  );
}
