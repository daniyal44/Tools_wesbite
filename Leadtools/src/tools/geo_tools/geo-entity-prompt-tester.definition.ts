import { ToolDefinition } from '@/lib/tools/types';

export const geoEntityPromptTesterDefinition: ToolDefinition = {
  id: 'geo-entity-prompt-tester',
  slug: 'geo-entity-prompt-tester',
  name: 'GEO Entity Prompt Tester',
  shortDescription: 'Check how clearly a page or draft defines its main entity and related entities for AI-visible content.',
  longDescription: 'Paste a page excerpt or draft and the tool extracts the main entity candidates it finds in the text and checks whether the page states what the entity is, what kind of thing it is, and what context it belongs to. The read is taken from the text you provide, so it is a content-planning aid rather than a live indexing or citation report.',
  category: 'geo_tools',
  icon: '@/icons/geo_tools/geo-entity-prompt-tester.svg',
  keywords: ['geo entity prompt tester', 'generative engine optimization entity check', 'entity clarity audit', 'ai search entity review'],
  searchableText: 'geo entity prompt tester generative engine optimization entity clarity audit ai search entity review entity definition check',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'GEO Entity Prompt Tester — Entity Clarity Review Tool | LEADTOOLS',
    description: 'Paste a page or draft and check how clearly the main entity and related entities are defined for AI-visible content.',
  },
  faq: [
    {
      question: 'What counts as an entity here?',
      answer: 'It is any noun phrase the tool treats as a likely subject or related subject, such as a product, place, company, concept, or topic. The tool does not verify whether a search system recognizes it as an entity.',
    },
    {
      question: 'Does this tell me if I will appear in AI answers?',
      answer: 'No. It reviews the clarity of entity statements in the text you provide. Visibility depends on many factors outside the scope of this browser-side check.',
    },
  ],
  relatedTools: ['aeo-answer-readiness', 'direct-answer-snapshot', 'meta-tag-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'geo-entity-prompt-tester',
};
