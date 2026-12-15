'use client';

import React, { useMemo, useState } from 'react';
import { ListTree, RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const SAMPLE = `<h1>How to compress a PDF</h1>
<h2>Why file size matters</h2>
<h3>Images dominate size</h3>
<h4>Downsampling</h4>
<h2>Step-by-step</h2>
<h4>Common mistakes</h4>
<h2>Step-by-step</h2>
<h2> </h2>`;

interface Heading {
  level: number;
  text: string;
}

interface Issue {
  severity: 'error' | 'warning' | 'ok';
  message: string;
}

function parseMarkdownHeadings(source: string): Heading[] {
  return source
    .split(/\r?\n/)
    .map((line) => /^(#{1,6})\s+(.*)$/.exec(line))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({ level: match[1].length, text: match[2].trim() }));
}

function parseHeadings(source: string): Heading[] {
  const trimmed = source.trim();
  if (!trimmed) return [];

  const looksLikeMarkdown = /^#{1,6}\s+/m.test(trimmed) && !/<h[1-6][\s>]/i.test(trimmed);
  if (looksLikeMarkdown) return parseMarkdownHeadings(trimmed);

  const document = new DOMParser().parseFromString(trimmed, 'text/html');
  return Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((element) => ({
    level: Number(element.tagName.slice(1)),
    text: (element.textContent ?? '').trim(),
  }));
}

function analyse(headings: Heading[]): Issue[] {
  const issues: Issue[] = [];
  const counts = new Map<number, number>();
  for (const heading of headings) counts.set(heading.level, (counts.get(heading.level) ?? 0) + 1);

  const h1Count = counts.get(1) ?? 0;
  if (h1Count === 0) issues.push({ severity: 'error', message: 'No H1 found. Each page should have exactly one main heading.' });
  else if (h1Count > 1) issues.push({ severity: 'error', message: `${h1Count} H1 headings found. Use a single H1 and nest the rest below it.` });
  else issues.push({ severity: 'ok', message: 'One H1 found.' });

  let previousLevel = 1;
  let skipped = 0;
  for (const heading of headings) {
    if (heading.level > previousLevel + 1) skipped += 1;
    previousLevel = heading.level;
  }
  if (skipped > 0) {
    issues.push({
      severity: 'warning',
      message: `${skipped} heading${skipped === 1 ? '' : 's'} skip a level (for example H2 followed by H4). Screen readers and crawlers use the order to build an outline.`,
    });
  }

  const empty = headings.filter((heading) => heading.text.length === 0);
  if (empty.length > 0) issues.push({ severity: 'warning', message: `${empty.length} heading${empty.length === 1 ? '' : 's'} have no text.` });

  const duplicateTexts = new Map<string, number>();
  for (const heading of headings) {
    if (!heading.text) continue;
    const key = heading.text.toLowerCase();
    duplicateTexts.set(key, (duplicateTexts.get(key) ?? 0) + 1);
  }
  const duplicates = Array.from(duplicateTexts.entries()).filter(([, count]) => count > 1);
  if (duplicates.length > 0) {
    issues.push({
      severity: 'warning',
      message: `Repeated heading text: ${duplicates.map(([text]) => `"${text}"`).join(', ')}.`,
    });
  }

  const longHeadings = headings.filter((heading) => heading.text.length > 70);
  if (longHeadings.length > 0) {
    issues.push({ severity: 'warning', message: `${longHeadings.length} heading${longHeadings.length === 1 ? '' : 's'} longer than 70 characters.` });
  }

  return issues;
}

export default function HeadingStructureAnalyzer() {
  const [source, setSource] = useState(SAMPLE);

  const headings = useMemo(() => parseHeadings(source), [source]);
  const issues = useMemo(() => analyse(headings), [headings]);
  const counts = useMemo(() => {
    const map = new Map<number, number>();
    for (const heading of headings) map.set(heading.level, (map.get(heading.level) ?? 0) + 1);
    return map;
  }, [headings]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <ListTree className="h-4 w-4 text-orange-500" />
            HTML or Markdown
          </h3>
          <button
            type="button"
            onClick={() => setSource('')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
        <textarea
          value={source}
          onChange={(event) => setSource(event.target.value)}
          rows={9}
          spellCheck={false}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-xs leading-relaxed dark:border-gray-800 dark:bg-gray-950"
          placeholder="Paste the page HTML, or Markdown headings like ## Section…"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Parsed with the browser&apos;s own HTML parser. Scripts and styles are not executed.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-7">
        {[1, 2, 3, 4, 5, 6].map((level) => (
          <div
            key={level}
            className="rounded-xl border border-gray-200 bg-white p-3 text-center dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              H{level}
            </div>
            <div className="font-mono text-xl font-bold text-gray-900 dark:text-gray-100">
              {counts.get(level) ?? 0}
            </div>
          </div>
        ))}
        <div className="rounded-xl border border-gray-200 bg-white p-3 text-center dark:border-gray-800 dark:bg-gray-900">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Total
          </div>
          <div className="font-mono text-xl font-bold text-gray-900 dark:text-gray-100">{headings.length}</div>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Findings</h3>
        {headings.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
            No headings found in the pasted content.
          </p>
        ) : (
          <ul className="space-y-2">
            {issues.map((issue, index) => (
              <li
                key={index}
                className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                  issue.severity === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200'
                    : issue.severity === 'warning'
                      ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                }`}
              >
                {issue.severity === 'ok' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{issue.message}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {headings.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Outline</h3>
          <ol className="space-y-1 text-sm">
            {headings.map((heading, index) => (
              <li
                key={index}
                style={{ paddingInlineStart: `${(heading.level - 1) * 1.25}rem` }}
                className="flex items-baseline gap-2 border-s border-gray-200 py-0.5 ps-3 dark:border-gray-800"
              >
                <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                  H{heading.level}
                </span>
                <span className={heading.text ? 'text-gray-800 dark:text-gray-200' : 'italic text-gray-400'}>
                  {heading.text || '(empty heading)'}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Heading order is a structural signal, not a ranking score. Use one H1 that describes the
          page, nest sub-sections in order, and avoid using headings only for visual size.
        </p>
      </div>
    </div>
  );
}
