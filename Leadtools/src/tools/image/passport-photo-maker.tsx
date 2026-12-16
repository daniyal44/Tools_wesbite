'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, Upload, Download, Info, RotateCcw } from 'lucide-react';

interface PhotoPreset {
  id: string;
  label: string;
  width: number;
  height: number;
}

const PRESETS: PhotoPreset[] = [
  { id: 'india', label: 'India passport / OCI — 35 × 45 mm', width: 413, height: 531 },
  { id: 'us', label: 'US passport / visa — 2 × 2 in', width: 600, height: 600 },
  { id: 'schengen', label: 'Schengen / UK / EU — 35 × 45 mm', width: 413, height: 531 },
  { id: 'uae', label: 'UAE — 43 × 55 mm', width: 508, height: 650 },
  { id: 'china', label: 'China visa — 33 × 48 mm', width: 390, height: 567 },
  { id: 'custom', label: 'Custom pixel size', width: 413, height: 531 },
];

export default function PassportPhotoMaker() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [presetId, setPresetId] = useState('india');
  const [customWidth, setCustomWidth] = useState('413');
  const [customHeight, setCustomHeight] = useState('531');
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const preset = PRESETS.find((item) => item.id === presetId) ?? PRESETS[0];
  const outWidth = presetId === 'custom' ? Math.min(3000, Math.max(50, parseInt(customWidth, 10) || 413)) : preset.width;
  const outHeight = presetId === 'custom' ? Math.min(3000, Math.max(50, parseInt(customHeight, 10) || 531)) : preset.height;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = outWidth;
    canvas.height = outHeight;

    if (!image) {
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(0, 0, outWidth, outHeight);
      ctx.fillStyle = '#9ca3af';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Upload a photo to preview', outWidth / 2, outHeight / 2);
      return;
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outWidth, outHeight);

    const cover = Math.max(outWidth / image.naturalWidth, outHeight / image.naturalHeight) * zoom;
    const drawWidth = image.naturalWidth * cover;
    const drawHeight = image.naturalHeight * cover;
    const dx = (outWidth - drawWidth) / 2 + (offsetX / 100) * outWidth;
    const dy = (outHeight - drawHeight) / 2 + (offsetY / 100) * outHeight;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, dx, dy, drawWidth, drawHeight);
  }, [image, outWidth, outHeight, zoom, offsetX, offsetY]);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setFileName(file.name);
        setError(null);
        setZoom(1);
        setOffsetX(0);
        setOffsetY(0);
      };
      img.onerror = () => setError('Could not load this image. Try a JPG or PNG file.');
      img.src = String(reader.result);
    };
    reader.onerror = () => setError('Could not read this file.');
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setImage(null);
    setFileName('');
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `passport-photo-${presetId}-${outWidth}x${outHeight}.jpg`;
        anchor.click();
        URL.revokeObjectURL(url);
      },
      'image/jpeg',
      0.92
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <Camera className="h-4 w-4 text-blue-500" />
            Photo &amp; size
          </h2>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700"
          >
            <Upload className="h-4 w-4" />
            Choose photo
          </button>
          {fileName && <p className="truncate font-mono text-xs text-gray-500 dark:text-gray-400">{fileName}</p>}

          <div>
            <label htmlFor="pp-preset" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Photo size preset
            </label>
            <select
              id="pp-preset"
              value={presetId}
              onChange={(event) => setPresetId(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              {PRESETS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          {presetId === 'custom' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pp-w" className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Width (px)
                </label>
                <input
                  id="pp-w"
                  type="number"
                  min={50}
                  max={3000}
                  value={customWidth}
                  onChange={(event) => setCustomWidth(event.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-800"
                />
              </div>
              <div>
                <label htmlFor="pp-h" className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Height (px)
                </label>
                <input
                  id="pp-h"
                  type="number"
                  min={50}
                  max={3000}
                  value={customHeight}
                  onChange={(event) => setCustomHeight(event.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-800"
                />
              </div>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label htmlFor="pp-zoom" className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Zoom: {zoom.toFixed(2)}×
              </label>
              <input
                id="pp-zoom"
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
                disabled={!image}
                className="w-full accent-blue-600"
              />
            </div>
            <div>
              <label htmlFor="pp-x" className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Move horizontally: {offsetX}%
              </label>
              <input
                id="pp-x"
                type="range"
                min={-50}
                max={50}
                step={1}
                value={offsetX}
                onChange={(event) => setOffsetX(Number(event.target.value))}
                disabled={!image}
                className="w-full accent-blue-600"
              />
            </div>
            <div>
              <label htmlFor="pp-y" className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Move vertically: {offsetY}%
              </label>
              <input
                id="pp-y"
                type="range"
                min={-50}
                max={50}
                step={1}
                value={offsetY}
                onChange={(event) => setOffsetY(Number(event.target.value))}
                disabled={!image}
                className="w-full accent-blue-600"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="self-start text-sm font-bold text-gray-700 dark:text-gray-300">Preview</h2>
          <div className="flex w-full flex-1 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-950">
            <canvas
              ref={canvasRef}
              className="max-h-80 w-auto max-w-full rounded-lg border border-gray-200 shadow-sm dark:border-gray-700"
              aria-label="Passport photo preview"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Output: {outWidth} × {outHeight} px (300 DPI print size)
          </p>
          <div className="flex w-full gap-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={!image}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download className="h-4 w-4" />
              Download JPG
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={!image}
              title="Clear photo"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-3 text-gray-600 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Pixel sizes follow common 300 DPI print dimensions. Rules for head size, background colour, and
          expression vary by country and office. Check the official requirements before you submit the photo.
          The photo is processed only in your browser.
        </p>
      </div>
    </div>
  );
}
