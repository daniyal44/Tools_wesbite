import { ToolDefinition } from '@/lib/tools/types';

export const canonicalTagCheckerDefinition: ToolDefinition = {
  id: 'canonical-tag-checker',
  slug: 'canonical-tag-checker',
  name: 'Canonical & Meta Tag Checker',
  shortDescription: 'Audit canonical, robots, viewport, Open Graph, hreflang and structured data in pasted page HTML.',
  longDescription:
    'Paste a page\'s HTML source to check the tags that decide how it is indexed and shared: title and description length, a single absolute canonical URL, robots directives, viewport, HTML lang, Open Graph and Twitter cards, hreflang entries, image alt text and JSON-LD validity. Each result is marked pass, warning or failure with a short explanation.',
  category: 'seo',
  icon: '@/icons/seo/canonical-tag-checker.svg',
  keywords: ['canonical checker', 'meta tag checker', 'og tags checker', 'hreflang checker', 'seo head audit'],
  searchableText: 'canonical tag checker meta tags audit og open graph twitter card robots viewport hreflang json-ld seo html',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Canonical & Meta Tag Checker — Audit Page Head Tags | LEADTOOLS',
    description:
      'Paste page HTML to check canonical URL, robots, viewport, Open Graph, hreflang, image alt text and JSON-LD. Results explain every warning.',
  },
  faq: [
    {
      question: 'Does this check the live page?',
      answer:
        'No. It analyses the HTML you paste, which is the markup a crawler receives before JavaScript runs if your content is server-rendered. Tags added only at runtime will still appear in a browser view-source but may not be in your first HTML response.',
    },
    {
      question: 'What makes a canonical URL valid?',
      answer:
        'It should be absolute, use HTTPS, match the preferred version of the page (with or without trailing slash, www or non-www) and appear exactly once. Pointing a canonical at a different page tells search engines to consolidate signals there.',
    },
    {
      question: 'Is my HTML uploaded?',
      answer: 'No. The checks run in the browser using the built-in HTML parser.',
    },
  ],
  relatedTools: ['heading-structure-analyzer', 'meta-tag-generator', 'og-generator', 'hreflang-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 21,
  component: 'seo/canonical-tag-checker',
};
