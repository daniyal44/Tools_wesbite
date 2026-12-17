import { ToolDefinition } from '@/lib/tools/types';

export const unicodeTextInspectorDefinition: ToolDefinition = {
  id: 'unicode-text-inspector',
  slug: 'unicode-text-inspector',
  name: 'Unicode Text Inspector',
  shortDescription: 'Inspect every character: code points, UTF-8 and UTF-16 size, script and Unicode category.',
  longDescription:
    'Break any text into characters and see the exact code point, decimal value, UTF-8 byte length, script and Unicode general category for each one. Summaries cover grapheme count, code points, UTF-16 units, UTF-8 bytes, scripts present and NFC normalisation, which makes it useful for debugging emoji, combining marks, zero-width characters and multilingual strings.',
  category: 'translation',
  icon: '@/icons/translation/unicode-text-inspector.svg',
  keywords: ['unicode inspector', 'character code points', 'utf-8 bytes', 'grapheme counter', 'unicode lookup'],
  searchableText: 'unicode inspector character codepoint utf-8 utf-16 grapheme script category combining mark zero width',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Unicode Text Inspector — Code Points, UTF-8 & Scripts | LEADTOOLS',
    description:
      'See the code point, UTF-8 byte length, script and category of every character in a string, plus grapheme and UTF-16 counts. Runs in your browser.',
  },
  faq: [
    {
      question: 'What is the difference between characters, code points and UTF-16 units?',
      answer:
        'A grapheme is what a reader sees as one character, such as an emoji with a skin-tone modifier. A code point is a single Unicode value. UTF-16 units are how JavaScript stores those values, so one visible character can be two or more units. The summary shows all three so they can be compared.',
    },
    {
      question: 'Why does a pasted string contain unexpected characters?',
      answer:
        'Copying from rich documents often brings zero-width spaces, non-breaking spaces, directional marks or right single quotes. This tool lists them by code point so they can be found and removed.',
    },
    {
      question: 'Is my text sent anywhere?',
      answer:
        'No. Inspection uses the browser built-in Unicode support and runs in the page.',
    },
  ],
  relatedTools: ['language-detector', 'rtl-text-formatter', 'arabic-diacritics-remover', 'word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 3,
  component: 'translation/unicode-text-inspector',
};
