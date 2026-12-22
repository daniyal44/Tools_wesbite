'use client';

import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

export default function OnlineNotepad() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handleCopy = async () => {
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'notes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => setText('');

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Your Notes
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={14}
          placeholder="Start typing your notes here..."
          className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 font-mono text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
        />
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{wordCount} words · {charCount} characters</span>
          <div className="flex gap-2">
            <button onClick={handleCopy} className="inline-flex items-center gap-1 font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button onClick={handleDownload} className="inline-flex items-center gap-1 font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              <Download className="h-3.5 w-3.5" /> Download
            </button>
            <button onClick={handleClear} className="inline-flex items-center gap-1 font-semibold text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400">
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}