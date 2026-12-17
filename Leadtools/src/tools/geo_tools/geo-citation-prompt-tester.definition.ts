import { ToolDefinition } from '@/lib/tools/types';

export const geoCitationPromptTesterDefinition: ToolDefinition = {
  id: 'geo-citation-prompt-tester',
  slug: 'geo-citation-prompt-tester',
  name: 'GEO Citation Prompt Tester',
  shortDescription: 'Test how well a draft answer invites a citation by being specific, sourced, and easy to quote.',
  longDescription: 'Paste a draft answer and a proposed source note, then the tool reviews whether the text reads like something a reader or a system could cite: specific claims, a clear source line, and a concise attributed statement. The review is based on the text you enter, so it is a drafting aid for citation-friendly writing, not a citation predictor.',
  category: 'geo_tools',
  icon: '@/icons/geo_tools/geo-citation-prompt-tester.svg',
  keywords: ['geo citation prompt tester', 'citation-friendly draft', 'attribution prompt tester', 'generative engine citation review'],
  searchableText: 'geo citation prompt tester citation-friendly draft attribution prompt tester generative engine citation review quote-ready answer',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'GEO Citation Prompt Tester — Citation-Friendly Draft Review | LEADTOOLS',
    description: 'Paste a draft answer and source note to review how clearly it supports attribution and citation-friendly wording.',
  },
  faq: [
    {
      question: 'Does this verify citations for me?',
      answer: 'No. It reviews the draft as written. Any facts, figures, or sources must still be accurate and verifiable by you.',
    },
    {
      question: 'What makes an answer citation-friendly?',
      answer: 'A citation-friendly answer usually states a specific point, ties it to a source, and keeps the attributed claim concise enough to quote without rewriting.',
    },
  ],
  relatedTools: ['aeo-faq-builder', 'direct-answer-snapshot', 'keyword-density-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'geo-citation-prompt-tester',
};
