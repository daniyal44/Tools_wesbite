import { ToolDefinition } from '@/lib/tools/types';

export const arabicDiacriticsRemoverDefinition: ToolDefinition = {
  id: 'arabic-diacritics-remover',
  slug: 'arabic-diacritics-remover',
  name: 'Arabic & Urdu Diacritics Remover',
  shortDescription: 'Strip harakat and tatweel from Arabic or Urdu text, with optional letter normalisation.',
  longDescription:
    'Remove Arabic and Urdu diacritics (tashkeel/harakat) and the elongation character from text, and optionally unify alef, yeh and ta-marbuta forms. Every transformation is optional and the tool reports how many marks it removed, which suits search normalisation, word counting, subtitle cleanup and pasting into systems that render vowel marks inconsistently.',
  category: 'translation',
  icon: '@/icons/translation/arabic-diacritics-remover.svg',
  keywords: ['remove arabic diacritics', 'remove harakat', 'urdu tashkeel remover', 'arabic text cleaner', 'remove tatweel'],
  searchableText: 'arabic urdu diacritics remover harakat tashkeel tatweel normalize alef yeh ta marbuta text cleanup',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Arabic & Urdu Diacritics Remover — Remove Harakat Online | LEADTOOLS',
    description:
      'Remove tashkeel, harakat and tatweel from Arabic or Urdu text and optionally normalise alef, yeh and ta marbuta. Shows exactly what changed.',
  },
  faq: [
    {
      question: 'Which marks does this tool remove?',
      answer:
        'It removes the Arabic diacritic ranges U+0610–U+061A, U+064B–U+065F, U+0670 and U+06D6–U+06ED, which cover fatha, damma, kasra, shadda, sukun, tanween and the Urdu marks in common use. Tatweel (U+0640) is optional.',
    },
    {
      question: 'Will removing diacritics change the meaning?',
      answer:
        'In Arabic, vowel marks can disambiguate words, so remove them for search or indexing rather than for published text. Urdu is usually written without them, so removal is normally safe there. The tool never changes anything you did not enable.',
    },
    {
      question: 'Does the text leave my browser?',
      answer:
        'No. The transformation is applied in the page and nothing is uploaded.',
    },
  ],
  relatedTools: ['language-detector', 'rtl-text-formatter', 'unicode-text-inspector', 'word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 4,
  component: 'translation/arabic-diacritics-remover',
};
