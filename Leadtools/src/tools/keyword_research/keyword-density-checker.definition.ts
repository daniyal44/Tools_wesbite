import { ToolDefinition } from '@/lib/tools/types';

export const keywordDensityCheckerDefinition: ToolDefinition = {
  id: 'keyword-density-checker',
  slug: 'keyword-density-checker',
  name: 'Keyword Density Checker',
  shortDescription: 'Check how often target keywords appear in pasted content and spot over-optimized pages.',
  longDescription: 'Paste a page or draft and compare the actual usage of your target keywords against the surrounding text. The tool reports raw counts, density percentages, and the top phrases so you can see whether a page reads naturally or looks stuffed. Results are computed in the browser from the text you provide.',
  category: 'keyword_research',
  icon: '@/icons/keyword_research/keyword-density-checker.svg',
  keywords: ['keyword density checker', 'keyword usage analyzer', 'on page keyword check', 'seo text analyzer'],
  searchableText: 'keyword density checker keyword usage on page seo text analyzer over optimization check phrase frequency',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Keyword Density Checker — On-Page SEO Text Analysis | LEADTOOLS',
    description: 'Paste content and check how often target keywords appear. Free browser tool for spotting keyword stuffing and balanced on-page usage.',
  },
  faq: [
    {
      question: 'What density is ideal?',
      answer: 'There is no fixed target. Modern pages are usually written for readers first, with the main phrase appearing naturally a few times. If a keyword appears far more often than the surrounding language would suggest, the page may read as over-optimized.',
    },
    {
      question: 'Does this check the live page?',
      answer: 'No. It analyzes the text you paste. Copy the visible page text or a draft if you want to test a specific version.',
    },
  ],
  relatedTools: ['keyword-idea-generator', 'readability-calculator', 'meta-tag-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'keyword-density-checker',
};
