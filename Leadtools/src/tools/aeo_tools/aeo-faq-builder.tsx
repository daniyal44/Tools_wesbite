'use client';

import React, { useMemo, useState } from 'react';
import { HelpCircle, Copy, Sparkles } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

function suggestQuestion(text: string): string {
  const lower = text.toLowerCase();

  if (/how to/i.test(lower)) return 'How do I do that?';
  if (/what is/i.test(lower) || /are you/i.test(lower)) return 'What is this?';
  if (/why/i.test(lower)) return 'Why does that matter?';
  if (/when/i.test(lower)) return 'When should I use it?';
  if (/where/i.test(lower)) return 'Where do I find it?';
  if (/which/i.test(lower)) return 'Which one should I choose?';
  if (/who/i.test(lower)) return 'Who is this for?';
  if (/does|do|is|are|can|should/i.test(lower)) return 'How does this work?';
  if (/best/i.test(lower) || /top/i.test(lower)) return 'What is the best option?';
  if (/cost|price|paid|free|charge/i.test(lower)) return 'What does it cost?';
  if (/difference|vs|versus|compared|alternative/i.test(lower)) return 'What is the difference?';
  if (/review|pros|advantage|disadvantage/i.test(lower)) return 'What are the pros and cons?';
  return 'How would you explain this briefly?';
}

function buildFaqAnswer(text: string): string {
  const lower = text.toLowerCase();
  const sentences = text.split(/[.!?]+/).filter(Boolean);

  const direct = sentences.find((s) => /^(yes|no|it is|this is|that means|the answer|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.test(s.trim()));
  const main = direct ?? sentences[0] ?? '';

  const mainWords = main.trim().split(/\s+/).filter(Boolean);
  if (mainWords.length <= 24) return main.trim();

  const firstClause = mainWords.slice(0, 22).join(' ');
  return firstClause.slice(0, 200) + (firstClause.length >= 200 ? ' …' : '');
}

function suggestFocus(text: string): string {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 3 && !/^(the|this|that|with|from|what|when|where|which|would|should|could|might|about|into|over|under|after|before|between|through|during|without|within|including|according|because|although|whereas|whether|while|whereas|until|unless|since|once|unless|whereas|wherever|whereas)/i.test(w));
  const freq: Record<string, number> = {};
  for (const w of words) {
    freq[w] = (freq[w] ?? 0) + 1;
  }
  const sorted = Object.entries(freq)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1]);
  if (sorted.length > 0) return sorted[0][0];
  const longPhrase = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .slice(0, 4)
    .filter(Boolean)
    .join(' ');
  return longPhrase || 'topic';
}

export default function AeoFaqBuilder() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (!input.trim()) return null;
    const question = suggestQuestion(input);
    const answer = buildFaqAnswer(input);
    const focus = suggestFocus(input);
    const raw = `Question: ${question}\n\nAnswer: ${answer}\n\nSuggested focus: ${focus}`;
    return { question, answer, focus, raw };
  }, [input]);

  const copyOutput = async () => {
    if (!output) return;
    await copyToClipboard(output.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-500" />
            Draft answer
          </h3>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste a short explanation or answer you want to turn into a FAQ-style pair."
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-orange-500" />
            FAQ draft
          </h3>
          {output ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-orange-200 bg-orange-50/40 dark:border-orange-900 dark:bg-orange-950/20 p-4">
                <div className="text-xs font-semibold text-orange-700 dark:text-orange-300 mb-1">Question</div>
                <div className="text-sm text-gray-900 dark:text-gray-100">{output.question}</div>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50/40 dark:border-blue-900 dark:bg-blue-950/20 p-4">
                <div className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">Answer</div>
                <div className="text-sm text-gray-900 dark:text-gray-100">{output.answer}</div>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/40 p-4">
                <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Suggested focus</div>
                <div className="text-sm text-gray-900 dark:text-gray-100 font-mono">{output.focus}</div>
              </div>
              <button
                type="button"
                onClick={copyOutput}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {copied ? (
                  <>
                    <Copy className="h-3.5 w-3.5 text-green-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy FAQ
                  </>
                )}
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter a draft answer to see a suggested FAQ question, answer, and focus phrase.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
