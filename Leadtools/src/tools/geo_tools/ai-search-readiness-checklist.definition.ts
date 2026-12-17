import { ToolDefinition } from '@/lib/tools/types';

export const aiSearchReadinessChecklistDefinition: ToolDefinition = {
  id: 'ai-search-readiness-checklist',
  slug: 'ai-search-readiness-checklist',
  name: 'AI Search Readiness Checklist',
  shortDescription: 'Walk through a practical checklist of on-page and content signals that often matter for AI-visible answers and citations.',
  longDescription: 'Use this browser-side checklist to review a page or topic for common readiness signals such as clear entity statements, a direct answer, FAQ-style content, a visible source or author line, and structured markup cues. Each item is a review prompt you can use while planning or updating content, not a guarantee of any outcome.',
  category: 'geo_tools',
  icon: '@/icons/geo_tools/ai-search-readiness-checklist.svg',
  keywords: ['ai search readiness checklist', 'generative engine optimization checklist', 'ai visibility checklist', 'answer engine readiness'],
  searchableText: 'ai search readiness checklist generative engine optimization checklist ai visibility checklist answer engine readiness content readiness checklist',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'AI Search Readiness Checklist — GEO Content Review Tool | LEADTOOLS',
    description: 'Review a page or topic against a practical checklist of AI-visible content signals such as direct answers, entity clarity, and source cues.',
  },
  faq: [
    {
      question: 'Is this a score of my page?',
      answer: 'No. It is a checklist you can use as a planning prompt. You decide which items apply and what changes to make.',
    },
    {
      question: 'Does passing the checklist help me get cited?',
      answer: 'No single checklist can guarantee that. Treat the items as sensible preparation for clear, well-attributed content rather than a ranking or citation promise.',
    },
  ],
  relatedTools: ['aeo-answer-readiness', 'geo-entity-prompt-tester', 'robots-txt-generator', 'canonical-tag-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 3,
  component: 'ai-search-readiness-checklist',
};
