'use client';

import React, { useMemo, useState } from 'react';
import { FileCode2, Copy, Check, Download, Plus, Trash2, Info } from 'lucide-react';
import { copyToClipboard, downloadFile } from '@/lib/utils';

interface PageRow {
  id: number;
  label: string;
  url: string;
  note: string;
}

const INITIAL_ROWS: PageRow[] = [
  { id: 1, label: 'Home', url: 'https://example.com/', note: 'Overview of the product' },
  { id: 2, label: 'Documentation', url: 'https://example.com/docs', note: 'Guides and reference' },
  { id: 3, label: 'Pricing', url: 'https://example.com/pricing', note: '' },
];

/**
 * Builds an llms.txt file following the published convention: an H1 name, a
 * blockquote summary, then markdown link lists grouped under H2 headings.
 * https://llmstxt.org/
 */
function buildLlmsTxt(input: {
  name: string;
  url: string;
  summary: string;
  details: string;
  pages: PageRow[];
  optional: PageRow[];
}): string {
  const lines: string[] = [];
  const name = input.name.trim() || 'Website';
  const summary = input.summary.trim();

  lines.push(`# ${name}`, '');
  if (summary) lines.push(`> ${summary}`, '');

  const details = input.details.trim();
  if (details) {
    lines.push('## About', '', details, '');
  }

  const site = input.url.trim().replace(/\/+$/, '');
  if (site) {
    lines.push(`- Website: ${site}`);
    lines.push(`- Sitemap: ${site}/sitemap.xml`);
    lines.push(`- Robots: ${site}/robots.txt`);
    lines.push('');
  }

  const renderRows = (rows: PageRow[], heading: string) => {
    const valid = rows.filter((row) => row.url.trim());
    if (valid.length === 0) return;
    lines.push(`## ${heading}`, '');
    for (const row of valid) {
      const label = row.label.trim() || row.url.trim();
      const note = row.note.trim();
      lines.push(`- [${label}](${row.url.trim()})${note ? `: ${note}` : ''}`);
    }
    lines.push('');
  };

  renderRows(input.pages, 'Pages');
  renderRows(input.optional, 'Optional');

  lines.push('## Notes', '');
  lines.push(
    '- This file was generated from the details you entered. Review every line before publishing it.',
    '- llms.txt is a proposed convention, not a search-engine standard, and there is no guarantee any model or crawler reads it.'
  );

  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
}

function RowEditor({
  rows,
  onChange,
  emptyLabel,
}: {
  rows: PageRow[];
  onChange: (rows: PageRow[]) => void;
  emptyLabel: string;
}) {
  const update = (id: number, patch: Partial<PageRow>) => {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  return (
    <div className="space-y-2">
      {rows.length === 0 && <p className="text-xs text-gray-500 dark:text-gray-400">{emptyLabel}</p>}
      {rows.map((row) => (
        <div key={row.id} className="grid gap-2 sm:grid-cols-[1fr_1.4fr_1fr_auto]">
          <input
            type="text"
            value={row.label}
            onChange={(event) => update(row.id, { label: event.target.value })}
            placeholder="Label"
            aria-label="Link label"
            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs dark:border-gray-800 dark:bg-gray-950"
          />
          <input
            type="url"
            value={row.url}
            onChange={(event) => update(row.id, { url: event.target.value })}
            placeholder="https://"
            aria-label="Link URL"
            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs dark:border-gray-800 dark:bg-gray-950"
          />
          <input
            type="text"
            value={row.note}
            onChange={(event) => update(row.id, { note: event.target.value })}
            placeholder="Optional note"
            aria-label="Link note"
            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs dark:border-gray-800 dark:bg-gray-950"
          />
          <button
            type="button"
            onClick={() => onChange(rows.filter((item) => item.id !== row.id))}
            aria-label={`Remove ${row.label || 'link'}`}
            className="rounded-lg border border-gray-200 p-1.5 text-gray-400 hover:border-red-300 hover:text-red-500 dark:border-gray-800"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          onChange([
            ...rows,
            { id: Date.now(), label: '', url: '', note: '' },
          ])
        }
        className="flex items-center gap-1.5 rounded-lg border border-dashed border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:border-blue-400 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
      >
        <Plus className="h-3.5 w-3.5" />
        Add link
      </button>
    </div>
  );
}

export default function LlmsTxtGenerator() {
  const [name, setName] = useState('LEADTOOLS');
  const [url, setUrl] = useState('https://leadtools.netlify.app');
  const [summary, setSummary] = useState(
    'Free browser-based utilities for converting, calculating, generating and analysing data. Most tools process input in the browser without an account.'
  );
  const [details, setDetails] = useState('');
  const [pages, setPages] = useState<PageRow[]>(INITIAL_ROWS);
  const [optional, setOptional] = useState<PageRow[]>([]);
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () => buildLlmsTxt({ name, url, summary, details, pages, optional }),
    [name, url, summary, details, pages, optional]
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        <div className="space-y-1.5">
          <label htmlFor="llms-name" className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            Site or product name
          </label>
          <input
            id="llms-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="llms-url" className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            Site URL
          </label>
          <input
            id="llms-url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="llms-summary" className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            One-paragraph summary (shown as a blockquote)
          </label>
          <textarea
            id="llms-summary"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            rows={3}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="llms-details" className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            Extra details (optional, added under an About heading)
          </label>
          <textarea
            id="llms-details"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            rows={2}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950"
          />
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Main links</h3>
        <RowEditor rows={pages} onChange={setPages} emptyLabel="No links yet." />
        <h3 className="pt-2 text-sm font-bold text-gray-700 dark:text-gray-300">Optional links</h3>
        <RowEditor rows={optional} onChange={setOptional} emptyLabel="No optional links." />
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <FileCode2 className="h-4 w-4 text-orange-500" />
            llms.txt
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => downloadFile(output, 'llms.txt', 'text/plain;charset=utf-8')}
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>
        <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-950 p-4 font-mono text-xs leading-relaxed text-gray-100 dark:border-gray-800">
          {output}
        </pre>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          llms.txt is a community proposal for describing a site to language models. It is not a
          ranking factor and no AI provider guarantees that it reads the file. Only claim what the
          site actually provides.
        </p>
      </div>
    </div>
  );
}
