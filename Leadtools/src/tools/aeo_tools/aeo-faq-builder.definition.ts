import { ToolDefinition } from '@/lib/tools/types';

export const aeoFaqBuilderDefinition: ToolDefinition = {
  id: 'aeo-faq-builder',
  slug: 'aeo-faq-builder',
  name: 'AEO FAQ Builder',
  shortDescription: 'Turn a draft answer into a clean FAQ-style question and answer pair with a recommended focus phrase.',
  longDescription: 'Paste a short answer and the tool suggests a likely question form, a cleaner FAQ answer, and a target focus phrase based on the wording you used. It is intended to help shape FAQ-style content for answer surfaces, not to generate live search data or guarantee any result.',
  category: 'aeo_tools',
  icon: '@/icons/aeo_tools/aeo-faq-builder.svg',
  keywords: ['aeo faq builder', 'faq question generator', 'answer engine faq', 'faq pair builder'],
  searchableText: 'aeo faq builder faq question generator answer engine faq faq pair builder question answer drafting',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'AEO FAQ Builder — Question & Answer Pair Drafting Tool | LEADTOOLS',
    description: 'Draft a FAQ-style question and answer from a short explanation. Free browser tool for AEO-oriented content planning.',
  },
  faq: [
    {
      question: 'Does this create new questions from a topic?',
      answer: 'It works from the answer you paste and suggests a plausible question form for it. It is not a topic brainstorming tool.',
    },
    {
      question: 'Is the suggested answer final?',
      answer: 'No. It is a draft to refine. Review the wording against your own page and any claims you plan to make.',
    },
  ],
  relatedTools: ['aeo-answer-readiness', 'direct-answer-snapshot', 'keyword-idea-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'aeo-faq-builder',
};
