'use client';

import React, { useMemo, useState } from 'react';
import { CircleHelp, CheckCircle, AlertTriangle, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

type Entity = {
  phrase: string;
  likelyKind: string;
  context: string;
};

const KIND_HINTS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(api|library|framework|tool|platform|service|app|application|plugin|package|module|extension|sdk|cli)\b/i, label: 'Tech product or service' },
  { pattern: /\b(company|business|startup|firm|corp|agency|organization|institute|university|school|team)\b/i, label: 'Organization' },
  { pattern: /\b(city|town|city|state|country|region|district|neighborhood|metro|area|location|place)\b/i, label: 'Place or region' },
  { pattern: /\b(product|item|device|software|feature|model|brand|version|release)\b/i, label: 'Product or item' },
  { pattern: /\b(concept|term|method|process|system|standard|format|protocol|schema|index|criteria|metric|factor|rule)\b/i, label: 'Concept or method' },
  { pattern: /\b(person|author|founder|team|leader|writer|expert|researcher|developer)\b/i, label: 'Person or role' },
  { pattern: /\b(article|page|post|guide|book|document|report|blog|forum|community|group)\b/i, label: 'Content or community' },
];

function likelyKind(phrase: string): string {
  const lower = phrase.toLowerCase();
  for (const hint of KIND_HINTS) {
    if (hint.pattern.test(lower)) return hint.label;
  }
  if (/^https?:\/\//i.test(phrase)) return 'URL or source reference';
  if (/^[a-z0-9.]{2,64}$/.test(phrase) || /\b(tld|domain|website|page|site)\b/i.test(lower)) return 'Domain or website reference';
  return 'General topic or noun';
}

const CONTEXT_HINTS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(for|by|from|in|on|with|about|around|near|under|after|before|during|since|until|between|among|across|throughout|across|versus|compared|popular|common|trending|recommended|used|built|designed|created|developed|maintained|owned|operated|based|certified|approved|verified|used by|used for|known for|best for|ideal for|aimed at|targeted at|optimized for|available for|available in|available on|available at|launched|released|updated|maintained|supported|integrated|connected|linked|related|similar|part of|type of|category|consisting|including|such as|for example|like|e.g|i.e|as|when|where|why|how)\b/i, label: 'Mentioned with context cues' },
  { pattern: /\b(https?|http|url|link|source|reference|citation|quote|mention|page|site|domain|website|blog|article|post|guide|book|report|document|profile|home|about|contact|search|directory|list|catalog|directory|index|database|repository|wiki|forum|community|group|channel|account|profile|landing|page|url|href|src|link|resource|reference|citation)\b/i, label: 'May reference a source, page, or account' },
  { pattern: /\b(price|cost|paid|free|charge|fee|rate|value|worth|estimate|approximate|roughly|about|around|approximately|average|typical|usual|standard|normal|common|popular|trending|best|top|recommended|review|pros|cons|advantage|disadvantage|comparison|vs|versus|alternative|similar|different|unlike|like|same|equal|greater|less|higher|lower|more|fewer|small|large|big|long|short|fast|slow|easy|hard|simple|complex|basic|advanced|professional|commercial|enterprise|business|power|strength|weakness|limitation|risk|problem|issue|bug|error|warning|caution|note|tip|advice|suggestion|recommendation|preference|usage|use|used|using|used for|used by|by|for|in|on|with|about|around|near|under|after|before|during|since|until|between|among|across|throughout|across|versus|compared)\b/i, label: 'Mentioned with descriptive detail' },
];

function context(phrase: string): string {
  const lower = phrase.toLowerCase();
  for (const hint of CONTEXT_HINTS) {
    if (hint.pattern.test(lower)) return hint.label;
  }
  return 'Limited context detected';
}

function extractEntities(text: string): Entity[] {
  const sentences = text.split(/[.!?]+/).filter(Boolean);
  const seen = new Set<string>();
  const entities: Entity[] = [];

  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const cleaned = word.replace(/[^a-zA-Z0-9'-]/g, '');
      if (!cleaned || cleaned.length < 2) continue;
      if (cleaned.toLowerCase() === 'href' || cleaned.toLowerCase() === 'src') continue;

      const candidate = cleaned;
      if (seen.has(candidate)) continue;

      const inUrl = /^https?:\/\//i.test(word) || /^www\./i.test(word);
      if (inUrl) {
        seen.add(candidate);
        entities.push({ phrase: candidate, likelyKind: likelyKind(candidate), context: context(candidate) });
        continue;
      }

      const isCamelCase = /^[A-Z][a-z0-9]+([A-Z][a-z0-9]+)+$/.test(word);
      const isAcronym = /^[A-Z]{2,5}$/.test(word);
      const isProperish = /^[A-Z][a-z]/.test(word);
      if (isCamelCase || isAcronym || isProperish) {
        seen.add(candidate);
        entities.push({ phrase: candidate, likelyKind: likelyKind(candidate), context: context(candidate) });
      }
    }
  }

  return entities.slice(0, 30);
}

export default function GeoEntityPromptTester() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!input.trim()) return null;
    const entities = extractEntities(input);
    return entities;
  }, [input]);

  const summary = useMemo(() => {
    if (!result) return '';
    const lines = [
      `Entities found: ${result.length}`,
      '',
      ...result.map((e) => `${e.phrase.padEnd(30)} — ${e.likelyKind} · ${e.context}`),
    ];
    return lines.join('\n');
  }, [result]);

  const mainEntityCandidate = useMemo(() => result?.[0] ?? null, [result]);

  const copySummary = async () => {
    await copyToClipboard(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <CircleHelp className="h-4 w-4 text-blue-500" />
            Page excerpt or draft
          </h3>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm dark:text-gray-100 focus:border-blue-500 focus:outline-none"
            placeholder="Paste a paragraph or page excerpt that you want to inspect for entity clarity."
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Entities found</h3>
            <button
              type="button"
              onClick={copySummary}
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
                  Copy list
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {result ? `${result.length} likely entity phrases detected` : 'Enter text to detect likely entity phrases.'}
          </p>
          {mainEntityCandidate ? (
            <div className="rounded-xl border border-purple-200 bg-purple-50/40 dark:border-purple-900 dark:bg-purple-950/20 p-4">
              <div className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">Top candidate</div>
              <div className="text-lg font-bold text-gray-900 dark:text-gray-100">{mainEntityCandidate.phrase}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Likely kind: <span className="font-semibold text-gray-900 dark:text-gray-100">{mainEntityCandidate.likelyKind}</span>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Context: <span className="font-semibold text-gray-900 dark:text-gray-100">{mainEntityCandidate.context}</span>
              </div>
              {(result?.length ?? 0) > 1 && (
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Plus {(result?.length ?? 0) - 1} more related phrase(s).
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No likely entity phrases detected yet.
            </p>
          )}
        </div>
      </div>

      {result && result.length > 0 && (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Entity review</h3>
          <ul className="space-y-2">
            {result.map((entity, index) => (
              <li
                key={index}
                className="flex items-start gap-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/40 px-4 py-3"
              >
                <span className="mt-0.5 text-xs font-mono text-gray-400 dark:text-gray-500">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{entity.phrase}</div>
                  <div className="flex gap-3 text-xs text-gray-600 dark:text-gray-400">
                    <span>Likely kind: {entity.likelyKind}</span>
                    <span>·</span>
                    <span>{entity.context}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            This read is taken from the text you paste. It does not verify whether a search system or AI model treats these phrases as entities, or whether the page will be cited.
          </p>
        </div>
      )}
    </div>
  );
}
