import { ToolDefinition } from '@/lib/tools/types';

export const encryptionKeyLengthCalculatorDefinition: ToolDefinition = {
  id: 'encryption-key-length-calculator',
  slug: 'encryption-key-length-calculator',
  name: 'Encryption Key Length Calculator',
  shortDescription: 'Convert encryption key length between bits, bytes and hex characters.',
  longDescription:
    'Select a key length to see its size in bytes and hex characters. Educational reference only — never enter real private keys.',
  category: 'keys_tools',
  icon: '/icons/keys_tools/encryption-key-length-calculator.svg',
  keywords: ['encryption key length', 'key size', 'bits bytes hex'],
  searchableText: 'encryption key length calculator bits bytes hex aes rsa',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Encryption Key Length Calculator — Free Tool | LEADTOOLS',
    description: 'Convert encryption key length between bits, bytes and hex. Free, browser-based.',
  },
  faq: [
    { question: 'What is key length?', answer: 'The number of bits in an encryption key. Longer keys are harder to brute-force.' },
    { question: 'Is 256-bit enough?', answer: 'For AES, 256-bit is considered secure for the foreseeable future.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'keys_tools/encryption-key-length-calculator',
};