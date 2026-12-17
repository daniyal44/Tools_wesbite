import { ToolDefinition } from '@/lib/tools/types';

export const aeoAnswerReadinessDefinition: ToolDefinition = {
  id: 'aeo-answer-readiness',
  slug: 'aeo-answer-readiness',
  name: 'AEO Answer Readiness Checker',
  shortDescription: 'Score how well a drafted answer is set up to be used as a direct, citation-ready response.',
  longDescription: 'Paste a draft answer and the tool evaluates how clearly it states the answer, how compact it is, whether it defines the main terms, and whether it stays on topic. The read is based on the text you provide, so it is a drafting aid for answer-style content rather than a prediction of any search engine or AI system.',
  category: 'aeo_tools',
  icon: '@/icons/aeo_tools/aeo-answer-readiness.svg',
  keywords: ['aeo answer readiness', 'answer engine optimization checker', 'direct answer scorer', 'voice search answer draft'],
  searchableText: 'aeo answer readiness checker answer engine optimization direct answer scorer voice search answer draft answer optimization',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'AEO Answer Readiness Checker — Direct Answer Draft Score | LEADTOOLS',
    description: 'Score a drafted answer for clarity, directness, definition, and compactness. Free browser-based AEO drafting aid.',
  },
  faq: [
    {
      question: 'Does this predict whether I will be cited?',
      answer: 'No. It reviews the draft you provide and highlights traits common in clear, direct answers. It does not estimate whether any system will choose your page.',
    },
    {
      question: 'What makes a good answer draft?',
      answer: 'A strong draft usually starts with the direct answer, uses plain language, defines the key term, and stays concise. Readability and relevance both matter.',
    },
  ],
  relatedTools: ['geo-entity-prompt-tester', 'direct-answer-snapshot', 'meta-tag-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'aeo-answer-readiness',
};
