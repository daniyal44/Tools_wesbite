import { ToolDefinition } from '@/lib/tools/types';

export const rtlTextFormatterDefinition: ToolDefinition = {
  id: 'rtl-text-formatter',
  slug: 'rtl-text-formatter',
  name: 'RTL Text Formatter',
  shortDescription: 'Fix the punctuation and numbering of Arabic, Urdu and Hebrew text with explicit bidi marks.',
  longDescription:
    'Add right-to-left marks, isolate Latin words and numbers, and wrap text in an RTL embedding so phone numbers, URLs and parentheses stay in the right place. Useful for plain-text email, chat fields, subtitles and CMS forms that cannot set a direction attribute. The output can show every invisible mark so you can verify it.',
  category: 'translation',
  icon: '@/icons/translation/rtl-text-formatter.svg',
  keywords: ['rtl text', 'right to left formatter', 'bidi marks', 'arabic text direction', 'urdu text formatter'],
  searchableText: 'rtl right to left formatter arabic urdu hebrew bidi unicode marks rlm lri embedding text direction',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'RTL Text Formatter — Fix Arabic & Urdu Bidi Ordering | LEADTOOLS',
    description:
      'Add Unicode right-to-left marks so mixed Arabic, Urdu and Latin text keeps punctuation and numbers in order. Copy the result anywhere.',
  },
  faq: [
    {
      question: 'When do I need explicit bidi marks?',
      answer:
        'When the destination cannot set a paragraph direction, such as a plain-text email, a chat input, a .srt subtitle, or a form that only stores text. In HTML you should normally use dir="rtl" and lang="ar" instead.',
    },
    {
      question: 'What do RLM and LRI/PDI do?',
      answer:
        'RLM (U+200F) marks the paragraph as right-to-left. LRI (U+2066) and PDI (U+2069) isolate a run of Latin text or digits so surrounding right-to-left text cannot reorder it. They are invisible in most editors.',
    },
    {
      question: 'Is the text processed on a server?',
      answer:
        'No. All marks are inserted in your browser tab and the text is not sent to a LEADTOOLS server.',
    },
  ],
  relatedTools: ['language-detector', 'unicode-text-inspector', 'arabic-diacritics-remover', 'word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'translation/rtl-text-formatter',
};
