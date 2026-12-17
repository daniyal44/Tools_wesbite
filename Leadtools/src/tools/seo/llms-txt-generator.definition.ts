import { ToolDefinition } from '@/lib/tools/types';

export const llmsTxtGeneratorDefinition: ToolDefinition = {
  id: 'llms-txt-generator',
  slug: 'llms-txt-generator',
  name: 'llms.txt Generator',
  shortDescription: 'Build an llms.txt file describing your site, its main pages and optional links.',
  longDescription:
    'Generate an llms.txt file in the published convention: an H1 site name, a blockquote summary, site endpoints and grouped markdown links. Add, reorder and remove links, then copy or download the file. The generator writes only the details you enter and reminds you that llms.txt is a proposal, not a standard that search engines or AI providers guarantee to use.',
  category: 'seo',
  icon: '@/icons/seo/llms-txt-generator.svg',
  keywords: ['llms.txt generator', 'llms txt', 'ai crawler file', 'generative engine optimization', 'geo file'],
  searchableText: 'llms.txt generator create llms txt ai crawler generative engine optimization geo site description links',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'llms.txt Generator — Create an AI-Readable Site File | LEADTOOLS',
    description:
      'Generate a valid llms.txt with a summary, endpoints and grouped links. Copy or download the file; no account and nothing uploaded.',
  },
  faq: [
    {
      question: 'What is llms.txt?',
      answer:
        'It is a community proposal for a markdown file at /llms.txt that gives language models a short, curated description of a site and its key pages. It is not an official standard and no provider guarantees it is read.',
    },
    {
      question: 'Where should the file go?',
      answer:
        'Publish it at the root of your domain so it is reachable at https://your-site/llms.txt, and keep it accurate when pages change.',
    },
    {
      question: 'Does adding llms.txt improve rankings?',
      answer:
        'There is no evidence it affects search rankings. Treat it as documentation for automated readers, not as a ranking tactic.',
    },
  ],
  relatedTools: ['sitemap-generator', 'robots-txt-generator', 'meta-tag-generator', 'og-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 22,
  component: 'seo/llms-txt-generator',
};
