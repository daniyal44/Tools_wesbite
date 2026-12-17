import { ToolDefinition } from '@/lib/tools/types';

export const headingStructureAnalyzerDefinition: ToolDefinition = {
  id: 'heading-structure-analyzer',
  slug: 'heading-structure-analyzer',
  name: 'Heading Structure Analyzer',
  shortDescription: 'Check H1–H6 order, skipped levels, empty headings and repeated text in pasted HTML or Markdown.',
  longDescription:
    'Paste page HTML or Markdown and get a heading outline with per-level counts. The analyzer flags a missing or duplicated H1, skipped heading levels, empty headings, repeated heading text and overly long headings — the structural issues that make a page harder for screen readers and crawlers to follow. Parsing happens in your browser.',
  category: 'seo',
  icon: '@/icons/seo/heading-structure-analyzer.svg',
  keywords: ['heading analyzer', 'h1 checker', 'heading structure', 'heading hierarchy checker', 'seo heading audit'],
  searchableText: 'heading structure analyzer h1 h2 h3 hierarchy outline skipped levels accessibility seo html markdown',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: false,
  seo: {
    title: 'Heading Structure Analyzer — Check H1–H6 Order & Gaps | LEADTOOLS',
    description:
      'Paste HTML or Markdown to audit heading order: missing or multiple H1, skipped levels, empty headings and repeated text. Runs in your browser.',
  },
  faq: [
    {
      question: 'Why does heading order matter?',
      answer:
        'Headings describe the structure of the document. Screen-reader users navigate by them, and search engines use them to understand which parts of the page are main sections. Skipped levels (H2 to H4) make that outline harder to follow; it is not a direct ranking penalty.',
    },
    {
      question: 'Should every page have exactly one H1?',
      answer:
        'One H1 per page is the simplest and most common pattern. Multiple H1s are not automatically invalid, but each one should make sense as a page-level heading rather than being used for visual size.',
    },
    {
      question: 'Does this fetch my page from the web?',
      answer:
        'No. It parses the HTML you paste. Nothing is requested from your site and nothing is sent to a LEADTOOLS server.',
    },
  ],
  relatedTools: ['canonical-tag-checker', 'meta-tag-generator', 'readability-calculator', 'keyword-density-analyzer'],
  status: 'active',
  visibility: 'public',
  sortOrder: 20,
  component: 'seo/heading-structure-analyzer',
};
