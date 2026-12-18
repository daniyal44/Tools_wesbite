import { ToolDefinition } from '@/lib/tools/types';

export const base64Definition: ToolDefinition = {
  id: 'developer-base64',
  slug: 'base64',
  name: 'Base64 Encoder/Decoder',
  shortDescription: 'Encode and decode Base64 strings.',
  longDescription: 'Easily convert text to Base64 format and vice versa. Supports URL-safe Base64 encoding.',
  category: 'developer',
  icon: '@/icons/developer/base64.svg',
  keywords: ['base64', 'encoder', 'decoder', 'url safe'],
  searchableText: 'base64 encoder decoder encode decode text url safe',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Base64 Encoder & Decoder | LEADTOOLS',
    description: 'Encode text to Base64 or decode Base64 to text instantly.',
  },
  faq: [
    { question: 'What is Base64 encoding?', answer: 'Base64 represents binary or text data using 64 printable characters so it can be stored or transmitted in text-only contexts.' },
    { question: 'Is my input uploaded?', answer: 'No. Encoding and decoding run locally in your browser tab.' },
    { question: 'Does it support URL-safe Base64?', answer: 'Yes. URL-safe encoding replaces + and / with - and _ for use in URLs and filenames.' },
  ],
  relatedTools: ['hash-generator', 'jwt-decoder'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'developer/base64'
};
