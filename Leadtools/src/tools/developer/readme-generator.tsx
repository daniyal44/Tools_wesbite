'use client';

import React, { useMemo, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { generateReadme } from '@/lib/developers/readme';

export default function ReadmeGenerator() {
  const [name, setName] = useState('My Tool');
  const [description, setDescription] = useState('Does a useful thing locally.');
  const [features, setFeatures] = useState('Fast\nPrivate');
  const [install, setInstall] = useState('npm install my-tool');
  const [usage, setUsage] = useState('my-tool --help');
  const [license, setLicense] = useState('MIT');
  const [copied, setCopied] = useState(false);

  const readme = useMemo(
    () =>
      generateReadme({
        name,
        description,
        features: features.split('\n'),
        install,
        usage,
        license,
      }),
    [name, description, features, install, usage, license]
  );

  const copy = async () => {
    if (!readme) return;
    if (await copyToClipboard(readme)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-950/30 dark:text-blue-200">
        <FileText className="h-4 w-4" />
        Generate a README.md draft locally. Review before publishing.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Project name
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description
          <input value={description} onChange={(event) => setDescription(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:col-span-2">
          Features (one per line)
          <textarea rows={4} value={features} onChange={(event) => setFeatures(event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Install command
          <input value={install} onChange={(event) => setInstall(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Usage
          <input value={usage} onChange={(event) => setUsage(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:col-span-2">
          License
          <input value={license} onChange={(event) => setLicense(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Preview</h2>
          <button
            type="button"
            onClick={copy}
            disabled={!readme}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy README'}
          </button>
        </div>
        {readme ? (
          <pre className="mt-3 max-h-[420px] overflow-auto whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
            {readme}
          </pre>
        ) : (
          <p className="mt-3 text-sm text-gray-500">Add a name and description to generate the README.</p>
        )}
      </div>
    </div>
  );
}
