import { ToolDefinition } from '@/lib/tools/types';

export const brailleTranslatorDefinition: ToolDefinition = {
  id: 'braille-translator',
  slug: 'braille-translator',
  name: 'Braille Translator (English Grade 1)',
  shortDescription: 'Convert English text into Unicode Braille patterns with numbers, capitals, and punctuation.',
  longDescription:
    'Translate English text into Grade 1 (uncontracted) Braille using standard Unicode Braille Patterns. Letters, numbers, capital letters, and common punctuation are converted as you type. Copy the Braille output for use in documents, learning material, or accessible designs. The converter runs entirely in your browser.',
  category: 'converters',
  icon: '@/icons/converters/braille-translator.svg',
  keywords: ['braille translator', 'text to braille', 'english to braille', 'braille converter', 'unicode braille generator'],
  searchableText: 'braille translator text to braille english grade 1 unicode braille converter accessibility',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Braille Translator — English to Unicode Braille | LEADTOOLS',
    description:
      'Convert English text to Grade 1 Unicode Braille. Handles letters, capitals, numbers, and punctuation. Free, private, and runs in your browser.',
    keywords: ['braille translator', 'text to braille', 'english to braille converter', 'unicode braille'],
  },
  faq: [
    {
      question: 'What is Grade 1 Braille?',
      answer:
        'Grade 1 is uncontracted Braille: each letter is written with its own six-dot cell. It is simpler than Grade 2, which uses short forms and contractions.',
    },
    {
      question: 'How are numbers written in Braille?',
      answer:
        'A number sign (dots 3-4-5-6) comes before a number, then the digits 1–0 use the cells for letters a–j. The number sign stays active until a space or a non-digit character.',
    },
    {
      question: 'Is the output proper Braille embossing output?',
      answer:
        'No. This tool gives Unicode Braille characters for display and copy. A Braille embosser needs its own driver and may expect a different translation standard, such as Grade 2 or UEB.',
    },
  ],
  relatedTools: ['morse-code-translator', 'binary-text-converter', 'rot13-encoder', 'unicode-text-inspector'],
  status: 'active',
  visibility: 'public',
  sortOrder: 75,
  component: 'converters/braille-translator',
};
