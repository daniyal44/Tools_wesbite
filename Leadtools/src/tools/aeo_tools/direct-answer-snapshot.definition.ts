import { ToolDefinition } from '@/lib/tools/types';

export const directAnswerSnapshotDefinition: ToolDefinition = {
  id: 'direct-answer-snapshot',
  slug: 'direct-answer-snapshot',
  name: 'Direct Answer Snapshot',
  shortDescription: 'Build a concise answer blurb you can use as a reference snippet for how you would phrase the core answer.',
  longDescription: 'Paste the main explanation you want to be quotable and the tool produces a shortened direct-answer blurb, a one-line summary, and a plain-language definition line. The output is generated from your text, so it is a drafting tool for answer-style formatting rather than a live citation tool.',
  category: 'aeo_tools',
  icon: '@/icons/aeo_tools/direct-answer-snapshot.svg',
  keywords: ['direct answer snapshot', 'answer blurb generator', 'short answer draft', 'citation-ready snippet'],
  searchableText: 'direct answer snapshot answer blurb generator short answer draft citation-ready snippet answer summary',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Direct Answer Snapshot — Concise Answer Blurb Tool | LEADTOOLS',
    description: 'Turn a longer explanation into a concise direct-answer blurb, summary, and definition line. Free browser drafting tool.',
  },
  faq: [
    {
      question: 'Can I use the output as a final claim?',
      answer: 'Review it first. The tool shortens and rephrases your input, but any claims, numbers, or advice should still match your own page and be accurate.',
    },
    {
      question: 'What is the definition line for?',
      answer: 'It is a one-line, plain-language statement of what the topic is, which can be useful when you want a clear answer-opening sentence.',
    },
  ],
  relatedTools: ['aeo-answer-readiness', 'aeo-faq-builder', 'geo-entity-prompt-tester'],
  status: 'active',
  visibility: 'public',
  sortOrder: 3,
  component: 'direct-answer-snapshot',
};
