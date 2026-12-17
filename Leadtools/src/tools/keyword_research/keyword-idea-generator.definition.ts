import { ToolDefinition } from '@/lib/tools/types';

export const keywordIdeaGeneratorDefinition: ToolDefinition = {
  id: 'keyword-idea-generator',
  slug: 'keyword-idea-generator',
  name: 'Keyword Idea Generator',
  shortDescription: 'Turn one seed phrase into a brainstormed list of long-tail keyword ideas and content angles.',
  longDescription: 'Start from a single seed keyword and generate a broad set of related long-tail keyword ideas, question-based queries, and content angles. The results are produced locally from common search patterns such as "how to", "what is", "best", "vs", "for", and numbered lists. This is a brainstorming aid, not live search-volume data.',
  category: 'keyword_research',
  icon: '@/icons/keyword_research/keyword-idea-generator.svg',
  keywords: ['keyword idea generator', 'keyword brainstorming', 'long tail keywords', 'seo keyword ideas'],
  searchableText: 'keyword idea generator long tail keyword brainstorming seo content angles search query ideas',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Keyword Idea Generator — Long-Tail SEO Ideas | LEADTOOLS',
    description: 'Generate long-tail keyword ideas and content angles from one seed phrase. Free, browser-based SEO brainstorming tool.',
  },
  faq: [
    {
      question: 'Does this show search volume or keyword difficulty?',
      answer: 'No. It generates ideas from common query patterns, not from live search data. Use it to expand a topic before you check volume and difficulty in a dedicated keyword tool.',
    },
    {
      question: 'What makes a good seed keyword?',
      answer: 'A short phrase that describes the topic, such as "coffee grinder", "remote work", or "json formatter". One or two words usually produce the broadest set of ideas.',
    },
  ],
  relatedTools: ['keyword-density-checker', 'meta-tag-generator', 'serp-preview'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'keyword-idea-generator',
};
