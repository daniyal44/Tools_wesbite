import { ToolDefinition } from '@/lib/tools/types';

export const caseConverterDefinition: ToolDefinition = {
  id: 'text-case-converter',
  slug: 'case-converter',
  name: 'Case Converter',
  shortDescription: 'Convert text between different letter cases.',
  longDescription: 'Easily convert text to uppercase, lowercase, title case, camelCase, snake_case, and more.',
  category: 'text',
  icon: '@/icons/text/case-converter.svg',
  keywords: ['case converter', 'uppercase', 'lowercase', 'camelcase'],
  searchableText: 'case converter uppercase lowercase titlecase camelcase snakecase',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Case Converter Tool | LEADTOOLS',
    description: 'Convert your text to UPPERCASE, lowercase, camelCase, snake_case, and more.',
  },
  faq: [
    { question: 'Which letter cases are supported?', answer: 'UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and related formats are supported.' },
    { question: 'Is my text saved?', answer: 'No. Conversion happens locally in your browser tab.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'text/case-converter'
};
