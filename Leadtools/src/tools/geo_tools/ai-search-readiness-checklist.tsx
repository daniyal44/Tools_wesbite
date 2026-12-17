'use client';

import React, { useState } from 'react';
import { CheckSquare, CheckCircle, Clipboard, Copy, RefreshCw } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

const CHECKLIST = [
  {
    group: 'Direct answer and clarity',
    items: [
      { label: 'The page states the main answer or point clearly near the top.' },
      { label: 'The opening sentence reads like a direct, quotable answer.' },
      { label: 'The page defines the main subject in plain language.' },
      { label: 'The answer is concise without losing accuracy.' },
    ],
  },
  {
    group: 'Entity and context signals',
    items: [
      { label: 'The page names the main entity or subject explicitly.' },
      { label: 'The page says what kind of thing the main subject is.' },
      { label: 'Related entities or sub-topics are mentioned where useful.' },
      { label: 'Context cues such as audience, use case, or location are clear.' },
    ],
  },
  {
    group: 'FAQ and question coverage',
    items: [
      { label: 'The page answers likely user questions directly.' },
      { label: 'Common question words are covered where relevant.' },
      { label: 'FAQ sections use short, self-contained answers.' },
    ],
  },
  {
    group: 'Source and attribution',
    items: [
      { label: 'Claims that need support have a visible source or reference.' },
      { label: 'Author, organization, or responsible party is identifiable.' },
      { label: 'Dates, versions, or update notes are included where relevant.' },
      { label: 'Any numbers, stats, or estimates are plausible and labeled.' },
    ],
  },
  {
    group: 'Technical and markup readiness',
    items: [
      { label: 'The canonical URL matches the intended page.' },
      { label: 'Meta robots and indexing directives are intentional.' },
      { label: 'Structured data is present where it genuinely matches the content.' },
      { label: 'Internal links connect related tools or articles.' },
    ],
  },
];

type ItemState = Record<number, boolean>;

export default function AiSearchReadinessChecklist() {
  const [state, setState] = useState<ItemState>({});

  const toggle = (groupIndex: number, itemIndex: number) => {
    setState((prev) => ({
      ...prev,
      [itemIndex]: !prev[itemIndex],
    }));
  };

  const allItems = CHECKLIST.flatMap((group) => group.items);
  const total = allItems.length;
  const doneCount = Object.values(state).filter(Boolean).length;

  const completedFlatItems = CHECKLIST.flatMap((group, groupIndex) =>
    group.items.map((item, itemIndex) => ({
      group: group.group,
      item: item.label,
      key: groupIndex * 999 + itemIndex,
      done: !!state[groupIndex * 999 + itemIndex],
    }))
  );

  const copySummary = async () => {
    const lines = [
      'AI search readiness checklist',
      '',
      `Completed: ${doneCount}/${total}`,
      '',
      ...completedFlatItems.map((item) =>
        item.done ? `[x] ${item.group} · ${item.item}` : `[ ] ${item.group} · ${item.item}`
      ),
    ];
    await copyToClipboard(lines.join('\n'));
  };

  const reset = () => {
    setState({});
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-blue-500" />
              AI search readiness checklist
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              A planning checklist for content that aims to be clear, well-attributed, and answer-friendly. This is a review aid, not a ranking or citation guarantee.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {doneCount}/{total} reviewed
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={copySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy review
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {CHECKLIST.map((group, groupIndex) => (
            <fieldset key={groupIndex} className="rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-950/40 p-4">
              <legend className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 px-1">
                {group.group}
              </legend>
              <ul className="space-y-2">
                {group.items.map((item, itemIndex) => {
                  const key = groupIndex * 999 + itemIndex;
                  const checked = !!state[key];
                  return (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggle(groupIndex, itemIndex)}
                        className={`mt-0.5 shrink-0 border-2 rounded-md flex items-center justify-center w-5 h-5 transition-colors ${
                          checked
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 hover:border-gray-400'
                        }`}
                        aria-label={checked ? `Unmark: ${item.label}` : `Mark: ${item.label}`}
                      >
                        {checked && <CheckCircle className="h-3.5 w-3.5" />}
                      </button>
                      <label className={`text-sm cursor-pointer select-none ${checked ? 'text-gray-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'}`}>
                        {item.label}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between flex-wrap gap-3 border-t border-gray-100 dark:border-gray-800 pt-4">
          {doneCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset checklist
            </button>
          )}
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Mark items as you review a page or topic. This checklist is a planning prompt, not a score.
          </p>
        </div>
      </div>
    </div>
  );
}
