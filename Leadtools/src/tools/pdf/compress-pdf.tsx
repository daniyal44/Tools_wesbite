'use client';

import React, { useRef, useState } from 'react';
import { FileArchive, Upload, Download, ShieldCheck, Info } from 'lucide-react';
import { formatBytes, downloadBlob } from '@/lib/utils';
import * as pdfjsLib from 'pdfjs-dist';
import { PDFDocument } from 'pdf-lib';

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
}

const PRESETS = {
  small: { label: 'Smallest file — 72 DPI, JPEG 55%', dpi: 72, quality: 0.55 },
  balanced: { label: 'Balanced — 110 DPI, JPEG 72%', dpi: 110, quality: 0.72 },
  high: { label: 'High quality — 150 DPI, JPEG 85%', dpi: 150, quality: 0.85 },
} as const;

type PresetKey = keyof typeof PRESETS;

interface CompressResult {
  blob: Blob;
  bytes: Uint8Array;
  name: string;
  originalSize: number;
  newSize: number;
  pages: number;
}

export default function CompressPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [preset, setPreset] = useState<PresetKey>('balanced');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file.');
      return;
    }
    setFile(selected);
    setResult(null);
    setError(null);
  };

  const handleCompress = async () => {
    if (!file || processing) return;
    setProcessing(true);
    setError(null);
    setResult(null);
    setProgress('Opening PDF…');

    try {
      const data = new Uint8Array(await file.arrayBuffer());
      const loadingTask = pdfjsLib.getDocument({ data });
      const pdf = await loadingTask.promise;
      const out = await PDFDocument.create();
      const config = PRESETS[preset];
      const scale = config.dpi / 72;

      for (let i = 1; i <= pdf.numPages; i += 1) {
        setProgress(`Compressing page ${i} of ${pdf.numPages}…`);
        const page = await pdf.getPage(i);
        const baseViewport = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas is not available.');

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await page.render({ canvasContext: ctx, viewport, canvas } as any).promise;

        const pageBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/jpeg', config.quality)
        );
        if (!pageBlob) throw new Error('Could not render this page.');
        const imageBytes = new Uint8Array(await pageBlob.arrayBuffer());
        const image = await out.embedJpg(imageBytes);

        const pdfPage = out.addPage([baseViewport.width, baseViewport.height]);
        pdfPage.drawImage(image, {
          x: 0,
          y: 0,
          width: baseViewport.width,
          height: baseViewport.height,
        });

        page.cleanup();
      }

      setProgress('Saving compressed PDF…');
      out.setProducer('LEADTOOLS PDF Compressor');
      out.setCreator('LEADTOOLS');
      const pdfBytes = await out.save({ useObjectStreams: true });
      const bytes = new Uint8Array(pdfBytes);
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const name = `${file.name.replace(/\.pdf$/i, '')}-compressed.pdf`;

      setResult({
        blob,
        bytes,
        name,
        originalSize: file.size,
        newSize: blob.size,
        pages: pdf.numPages,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (/password/i.test(message)) {
        setError('This PDF is password-protected. Remove the password first, then try again.');
      } else {
        setError('Could not compress this PDF. The file may be damaged or use an unsupported feature.');
      }
    } finally {
      setProcessing(false);
      setProgress('');
    }
  };

  const handleDownload = () => {
    if (!result) return;
    downloadBlob(result.blob, result.name);
  };

  const reduction =
    result && result.originalSize > 0
      ? Math.round(((result.originalSize - result.newSize) / result.originalSize) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
          <FileArchive className="h-7 w-7" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Compress a PDF file</h2>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Select a PDF, choose a quality preset, and download the smaller file. Everything stays on your device.
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <Upload className="h-4 w-4" />
          Select PDF file
        </button>

        {file && (
          <p className="font-mono text-xs text-gray-600 dark:text-gray-300">
            {file.name} ({formatBytes(file.size)})
          </p>
        )}
      </section>

      <section className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        <div>
          <label htmlFor="pdf-preset" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Compression preset
          </label>
          <select
            id="pdf-preset"
            value={preset}
            onChange={(event) => setPreset(event.target.value as PresetKey)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
              <option key={key} value={key}>
                {PRESETS[key].label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleCompress}
            disabled={!file || processing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FileArchive className="h-4 w-4" />
            {processing ? 'Compressing…' : 'Compress PDF'}
          </button>
        </div>
      </section>

      {processing && (
        <div className="space-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <p className="text-sm text-gray-600 dark:text-gray-300">{progress || 'Working…'}</p>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      {result && (
        <section className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300">Compressed PDF is ready</h3>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Original', formatBytes(result.originalSize)],
              ['Compressed', formatBytes(result.newSize)],
              ['Saved', `${Math.max(0, reduction)}%`],
              ['Pages', String(result.pages)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white p-3 text-center dark:bg-gray-900">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {label}
                </div>
                <div className="font-mono text-lg font-bold text-gray-900 dark:text-gray-100">{value}</div>
              </div>
            ))}
          </div>
          {reduction <= 0 && (
            <p className="text-xs text-amber-700 dark:text-amber-300">
              The compressed file is not smaller than the original. Try the Smallest file preset or keep the
              original.
            </p>
          )}
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Pages are rebuilt as JPEG images, so text in the new PDF is not selectable or searchable. Use the High
          quality preset if the text must stay readable, and always check the result before you submit it.
        </p>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
        <p>Your PDF is processed in the browser tab. No file is uploaded to a server.</p>
      </div>
    </div>
  );
}
