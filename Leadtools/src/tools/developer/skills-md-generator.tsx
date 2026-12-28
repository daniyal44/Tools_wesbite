'use client';

import React, { useMemo, useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import { generateSkillsMd } from '@/lib/developers/skills-md';

export default function SkillsMdGenerator() {
  const [name, setName] = useState('code-review');
  const [description, setDescription] = useState('Reviews code for correctness and clarity.');
  const [license, setLicense] = useState('MIT');
  const [instructions, setInstructions] = useState('Inspect the diff and report concrete issues with file and line references.');
  const [constraints, setConstraints] = useState('No speculation\nDo not modify files');
  const [examples, setExamples] = useState('Example: flag a null dereference before the check.');
  const [copied, setCopied] = useState(false);

  const skills = useMemo(
    () =>
      generateSkillsMd({
        name,
        description,
        license,
        instructions,
        constraints: constraints.split('\n'),
        examples: examples.split('\n'),
      }),
    [name, description, license, instructions, constraints, examples]
  );

  const copy = async () => {
    if (!skills) return;
    if (await copyToClipboard(skills)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-purple-50 p-3 text-sm text-purple-800 dark:bg-purple-950/30 dark:text-purple-200">
        <Sparkles className="h-4 w-4" />
        Generate a Skills.md draft locally. Adapt the schema to your consumer.
      </div>

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description
          <input value={description} onChange={(event) => setDescription(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          License
          <input value={license} onChange={(event) => setLicense(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Instructions
          <textarea rows={4} value={instructions} onChange={(event) => setInstructions(event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Constraints (one per line)
          <textarea rows={3} value={constraints} onChange={(event) => setConstraints(event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Examples (one per line)
          <textarea rows={3} value={examples} onChange={(event) => setExamples(event.target.value)} className="mt-1 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </label>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Preview</h2>
          <button
            type="button"
            onClick={copy}
            disabled={!skills}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy Skills.md'}
          </button>
        </div>
        {skills ? (
          <pre className="mt-3 max-h-[420px] overflow-auto whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
            {skills}
          </pre>
        ) : (
          <p className="mt-3 text-sm text-gray-500">Add name, description and instructions to generate Skills.md.</p>
        )}
      </div>
    </div>
  );
}
