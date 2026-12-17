'use client';

import React, { useMemo, useState } from 'react';
import { MessageSquare, CheckCircle, AlertTriangle, XCircle, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Criterion = {
  label: string;
  status: 'ok' | 'warn' | 'fail' | 'info';
  note: string;
};

function analyze(text: string): { score: number; criteria: Criterion[] } {
  if (!text.trim()) {
    return { score: 0, criteria: [{ label: 'Input', status: 'fail', note: 'Paste a draft answer first.' }] };
  }

  const lower = text.toLowerCase();
  const sentences = text.split(/[.!?]+/).filter(Boolean);
  const firstSentence = sentences[0] ?? '';
  const wordCount = text.match(/\b\w+\b/g)?.length ?? 0;
  const uniqueWords = new Set(text.toLowerCase().split(/\s+/).filter(Boolean));
  const density = wordCount > 0 ? (uniqueWords.size / wordCount) * 100 : 0;

  const criteria: Criterion[] = [];

  const startsWithDirectAnswer = /^(the|this is|yes|no|it is|it’s|answer|summary|definition|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.test(firstSentence.trim());
  criteria.push({
    label: 'Direct opening',
    status: startsWithDirectAnswer ? 'ok' : 'warn',
    note: startsWithDirectAnswer
      ? 'The first sentence reads like an answer opener.'
      : 'Consider leading with the answer or key point rather than a long setup.',
  });

  const averageSentenceLength = sentences.length > 0 ? wordCount / sentences.length : wordCount;
  if (averageSentenceLength > 26) {
    criteria.push({
      label: 'Sentence length',
      status: 'warn',
      note: `Average sentence length is about ${Math.round(averageSentenceLength)} words. Long sentences can make a direct answer harder to quote.`,
    });
  } else {
    criteria.push({
      label: 'Sentence length',
      status: 'ok',
      note: `Average sentence length is about ${Math.round(averageSentenceLength)} words.`,
    });
  }

  const definitionWords = ['is', 'means', 'refers to', 'known as', 'defined as', 'also called', 'short for'];
  const hasDefinitionPhrase = definitionWords.some((phrase) => lower.includes(phrase));
  criteria.push({
    label: 'Plain-language definition',
    status: hasDefinitionPhrase ? 'ok' : 'info',
    note: hasDefinitionPhrase
      ? 'The draft includes a phrase that reads like a definition or explanation.'
      : 'Consider adding a short “what it is” sentence for the main term.',
  });

  const matches = text.match(/\b\w+\b/g) ?? [];
  const stopWords = new Set([
    'the', 'a', 'an', 'is', 'it', 'of', 'in', 'to', 'for', 'and', 'or', 'that',
    'this', 'are', 'be', 'on', 'with', 'as', 'at', 'by', 'from', 'we', 'you',
    'your', 'they', 'was', 'were', 'has', 'have', 'do', 'does', 'did',
  ]);
  const contentTokens = matches.filter((t) => !stopWords.has(t.toLowerCase()));
  const contentDensity = matches.length > 0 ? (contentTokens.length / matches.length) * 100 : 0;

  if (contentDensity >= 35) {
    criteria.push({
      label: 'Content-word density',
      status: 'ok',
      note: `${Math.round(contentDensity)}% of the tokens are content words, which suggests a focused answer.`,
    });
  } else {
    criteria.push({
      label: 'Content-word density',
      status: 'info',
      note: `${Math.round(contentDensity)}% of the tokens are content words. Add more specific terms if the answer feels too vague.`,
    });
  }

  const questions = /how|what|why|when|which|who|where|does|do|is|are|can|should/i.test(lower);
  criteria.push({
    label: 'Question relevance',
    status: questions ? 'ok' : 'info',
    note: questions
      ? 'The draft contains phrasing that relates to common question forms.'
      : 'If the answer should match a specific question, make that link clearer.',
  });

  const hasNumbers = /\d/.test(text);
  criteria.push({
    label: 'Concrete detail',
    status: hasNumbers ? 'ok' : 'info',
    note: hasNumbers
      ? 'The draft includes at least one concrete detail.'
      : 'Where accurate, consider adding a specific value or example.',
  });

  const maxScore = criteria.length;
  const weightedScore = criteria.reduce((sum, c) => {
    if (c.status === 'ok') return sum + 1;
    if (c.status === 'info') return sum + 0.4;
    if (c.status === 'warn') return sum + 0.2;
    return sum;
  }, 0);
  const score = maxScore > 0 ? Math.round((weightedScore / maxScore) * 100) : 0;

  return { score, criteria };
}

export default function AeoAnswerReadiness() {
  const [answer, setAnswer] = useState('');
  const [copied, setCopied] = useState(false);

  const { score, criteria } = useMemo(() => analyze(answer), [answer]);

  const okCount = criteria.filter((c) => c.status === 'ok').length;
  const warnCount = criteria.filter((c) => c.status === 'warn').length;

  const copySummary = async () => {
    const lines = [
      `Answer readiness score: ${score}/100`,
      '',
      ...criteria.map((c) => `${c.label}: ${c.note}`),
    ];
    await copyToClipboard(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-blue-500" />
            Draft answer
          </h3>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={12}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste the answer you want to use as a direct, quotable response."
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            This is a drafting aid. It reviews structure and clarity, not search visibility or citation outcomes.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Readiness score</h3>
            <button
              type="button"
              onClick={() => copyToClipboard(`Answer readiness score: ${score}/100`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {copied ? (
                <>
                  <Copy className="h-3.5 w-3.5 text-green-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 font-mono">{score}/100</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {okCount} strong points · {warnCount} weaknesses
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className={`h-full rounded-full transition-all ${
                score >= 80
                  ? 'bg-emerald-500'
                  : score >= 60
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Score reflects clarity, directness, definition, compactness, and relevance markers in the draft.
          </p>
        </div>
      </div>

      {criteria.length > 0 && (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Review points</h3>
          <ul className="space-y-2">
            {criteria.map((c, index) => (
              <li
                key={index}
                className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                  c.status === 'ok'
                    ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : c.status === 'warn'
                    ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20'
                    : c.status === 'fail'
                    ? 'border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20'
                    : 'border-gray-200 bg-gray-50/40 dark:border-gray-800 dark:bg-gray-950/40'
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 ${
                    c.status === 'ok'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : c.status === 'warn'
                      ? 'text-amber-600 dark:text-amber-400'
                      : c.status === 'fail'
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-gray-400'
                  }`}
                >
                  {c.status === 'ok' ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : c.status === 'warn' || c.status === 'fail' ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <CheckCircle className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{c.label}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{c.note}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
