import { ToolDefinition } from '@/lib/tools/types';

export const languageDetectorDefinition: ToolDefinition = {
  id: 'language-detector',
  slug: 'language-detector',
  name: 'Language Detector',
  shortDescription: 'Estimate the language of a text from its script and common words, offline in your browser.',
  longDescription:
    'Paste text in Arabic, Urdu, Hindi, Chinese, Japanese, English, Spanish, French, German, Portuguese and more to get an estimated language with the writing systems and word signals behind it. Detection runs entirely in this browser tab using Unicode scripts and language-specific function words.',
  category: 'translation',
  icon: '@/icons/translation/language-detector.svg',
  keywords: ['language detector', 'detect language', 'what language is this', 'script detector', 'urdu arabic detector'],
  searchableText: 'language detector identify language script unicode arabic urdu hindi chinese japanese spanish french german portuguese offline',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Language Detector — Identify the Language of Any Text | LEADTOOLS',
    description:
      'Detect the language of pasted text from its Unicode script and common words. Works offline in your browser and shows the signals behind each estimate.',
  },
  faq: [
    {
      question: 'How accurate is the language detection?',
      answer:
        'It is a heuristic, not a trained model. It is reliable for longer passages in a single script (for example Urdu versus Arabic, or Chinese versus Japanese) and less reliable for very short strings, names, or heavily mixed text. Every result shows the signals it used so you can judge it.',
    },
    {
      question: 'Does this tool translate the text?',
      answer:
        'No. It only estimates which language the text is in. No translation engine is connected to this site, so it does not produce translated output.',
    },
    {
      question: 'Is my text uploaded to a server?',
      answer:
        'No. Detection runs in the page with the browser built-in Unicode data. Your text is not sent to a LEADTOOLS server.',
    },
  ],
  relatedTools: ['rtl-text-formatter', 'unicode-text-inspector', 'arabic-diacritics-remover', 'word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'translation/language-detector',
};
