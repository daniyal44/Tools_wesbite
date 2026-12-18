import { ToolDefinition } from '@/lib/tools/types';

export const jsonFormatterDefinition: ToolDefinition = {
  id: 'developer-json-formatter',
  slug: 'json-formatter',
  name: 'JSON Formatter',
  shortDescription: 'Format, minify, and validate JSON data.',
  longDescription: 'A versatile JSON formatter and validator with syntax highlighting, minification, and line error detection.',
  category: 'developer',
  icon: '@/icons/developer/json-formatter.svg',
  keywords: ['json', 'json formatter', 'json validator', 'json minifier'],
  searchableText: 'json formatter validator minifier beautifier',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'JSON Formatter & Validator | LEADTOOLS',
    description: 'Format, beautify, minify, and validate your JSON data instantly.',
  },
  faq: [
    { question: 'Does this JSON formatter validate my data?', answer: 'Yes. Invalid JSON is reported with a line or syntax error, and valid JSON can be pretty-printed or minified.' },
    { question: 'Is my JSON sent anywhere?', answer: 'No. Formatting and validation happen locally in the browser tab.' },
  ],
  relatedTools: ['base64', 'jwt-decoder'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'developer/json-formatter'
};
