import { ToolDefinition } from '@/lib/tools/types';

export const indexabilityCheckerDefinition: ToolDefinition = {
  id: 'indexability-checker',
  slug: 'indexability-checker',
  name: 'Indexability Checker',
  shortDescription: 'Check whether a page is likely to be indexable based on common robots and meta signals you paste.',
  longDescription: 'Paste the HTML or the meta/robots directives you want to inspect and the tool checks for common signals that affect indexing, such as robots meta tags, X-Robots-Tag style directives, rel="canonical", and noindex cues. The check works on the text you provide, so it is best used on the source you have access to rather than on live pages you do not control.',
  category: 'website_auditing',
  icon: '@/icons/website_auditing/indexability-checker.svg',
  keywords: ['indexability checker', 'noindex checker', 'canonical checker', 'robots meta checker'],
  searchableText: 'indexability checker noindex checker canonical checker robots meta checker indexability audit',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Indexability Checker — Noindex & Canonical Review Tool | LEADTOOLS',
    description: 'Paste page markup or directives and check common indexability signals such as noindex, canonical, and robots hints.',
  },
  faq: [
    {
      question: 'Does this fetch the live page?',
      answer: 'No. It checks the text you paste. If you want to review a live page, copy its HTML or its meta directives into the tool.',
    },
    {
      question: 'What does indexable mean here?',
      answer: 'It means the page does not show an obvious signal that would tell search engines not to index it, based on the text you provided. A page can still be excluded for other reasons outside the scope of this local check.',
    },
  ],
  relatedTools: ['canonical-tag-checker', 'robots-txt-generator', 'meta-tag-generator', 'redirect-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 3,
  component: 'indexability-checker',
};
