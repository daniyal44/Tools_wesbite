'use client';

import React, { useMemo, useState } from 'react';
import { FileText, Download, Info } from 'lucide-react';
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import { downloadBlob } from '@/lib/utils';

const PAGE_SIZES = {
  a4: { label: 'A4 (210 × 297 mm)', size: [595.28, 841.89] as [number, number] },
  letter: { label: 'US Letter (8.5 × 11 in)', size: [612, 792] as [number, number] },
};

const FONTS = {
  helvetica: { label: 'Helvetica (sans-serif)', font: StandardFonts.Helvetica },
  times: { label: 'Times Roman (serif)', font: StandardFonts.TimesRoman },
  courier: { label: 'Courier (monospace)', font: StandardFonts.Courier },
};

type PageKey = keyof typeof PAGE_SIZES;
type FontKey = keyof typeof FONTS;

function sanitizeText(input: string): string {
  return input
    .replace(/\r\n?/g, '\n')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x09\x0A\x20-\x7E]/g, '?');
}

function wrapLines(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const lines: string[] = [];

  for (const paragraph of text.split('\n')) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }

    let current = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        current = candidate;
        continue;
      }
      if (current) {
        lines.push(current);
        current = '';
      }
      if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
        current = word;
        continue;
      }
      // Break a single word that is wider than the content area.
      let chunk = '';
      for (const ch of word) {
        if (chunk && font.widthOfTextAtSize(chunk + ch, fontSize) > maxWidth) {
          lines.push(chunk);
          chunk = ch;
        } else {
          chunk += ch;
        }
      }
      current = chunk;
    }
    if (current) lines.push(current);
  }

  return lines;
}

export default function TextToPdf() {
  const [text, setText] = useState('');
  const [pageKey, setPageKey] = useState<PageKey>('a4');
  const [fontKey, setFontKey] = useState<FontKey>('helvetica');
  const [fontSize, setFontSize] = useState(12);
  const [margin, setMargin] = useState(56);
  const [filename, setFilename] = useState('document');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<{ pages: number; size: number; name: string } | null>(null);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split(/\r\n?|\n/).length : 0;
    return { words, lines, chars: text.length };
  }, [text]);

  const handleGenerate = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError(null);
    setGenerated(null);

    try {
      const pdfDoc = await PDFDocument.create();
      const font = await pdfDoc.embedFont(FONTS[fontKey].font);
      const pageSize = PAGE_SIZES[pageKey].size;
      const lineHeight = fontSize * 1.45;
      const maxWidth = pageSize[0] - margin * 2;

      const clean = sanitizeText(text);
      pdfDoc.setTitle(filename.trim() || 'document');
      pdfDoc.setProducer('LEADTOOLS Text to PDF');
      pdfDoc.setCreator('LEADTOOLS');

      let page: PDFPage = pdfDoc.addPage(pageSize);
      let y = pageSize[1] - margin;
      let pageCount = 1;

      for (const line of wrapLines(clean, font, fontSize, maxWidth)) {
        if (y - lineHeight < margin) {
          page = pdfDoc.addPage(pageSize);
          pageCount += 1;
          y = pageSize[1] - margin;
        }
        if (line) {
          page.drawText(line, {
            x: margin,
            y: y - fontSize,
            size: fontSize,
            font,
            color: rgb(0.1, 0.1, 0.1),
          });
        }
        y -= lineHeight;
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      const safeName = (filename.trim() || 'document').replace(/[\\/:*?"<>|]+/g, '-').replace(/\.pdf$/i, '');
      const name = `${safeName}.pdf`;

      downloadBlob(blob, name);
      setGenerated({ pages: pageCount, size: blob.size, name });
    } catch {
      setError('Could not create the PDF. Please try again with a smaller amount of text.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <FileText className="h-4 w-4 text-blue-500" />
            Enter your text
          </h2>
          <span className="text-[11px] text-gray-500 dark:text-gray-400">
            {stats.words} words · {stats.lines} lines · {stats.chars} characters
          </span>
        </div>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={12}
          placeholder="Paste or type the text you want to turn into a PDF…"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
        />
      </section>

      <section className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <div>
          <label htmlFor="t2p-page" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Page size
          </label>
          <select
            id="t2p-page"
            value={pageKey}
            onChange={(event) => setPageKey(event.target.value as PageKey)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {(Object.keys(PAGE_SIZES) as PageKey[]).map((key) => (
              <option key={key} value={key}>
                {PAGE_SIZES[key].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="t2p-font" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Font
          </label>
          <select
            id="t2p-font"
            value={fontKey}
            onChange={(event) => setFontKey(event.target.value as FontKey)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {(Object.keys(FONTS) as FontKey[]).map((key) => (
              <option key={key} value={key}>
                {FONTS[key].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="t2p-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            File name
          </label>
          <input
            id="t2p-name"
            type="text"
            value={filename}
            onChange={(event) => setFilename(event.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        <div>
          <label htmlFor="t2p-size" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Font size: {fontSize} pt
          </label>
          <input
            id="t2p-size"
            type="range"
            min={8}
            max={20}
            step={1}
            value={fontSize}
            onChange={(event) => setFontSize(Number(event.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div>
          <label htmlFor="t2p-margin" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Margin: {margin} pt
          </label>
          <input
            id="t2p-margin"
            type="range"
            min={24}
            max={90}
            step={4}
            value={margin}
            onChange={(event) => setMargin(Number(event.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!text.trim() || busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-4 w-4" />
            {busy ? 'Creating PDF…' : 'Create & Download PDF'}
          </button>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      {generated && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-200">
          PDF created: <strong>{generated.name}</strong> — {generated.pages} page{generated.pages === 1 ? '' : 's'},{' '}
          {(generated.size / 1024).toFixed(1)} KB. The download has started.
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          The PDF is built in your browser — your text is not uploaded. Only basic Latin letters, numbers, and
          common punctuation are supported; other characters become “?”.
        </p>
      </div>
    </div>
  );
}
