import { ToolDefinition } from '@/lib/tools/types';

export const removeLineBreaksDefinition: ToolDefinition = {
  id: 'remove-line-breaks',
  slug: 'remove-line-breaks',
  name: 'Remove Line Breaks',
  shortDescription: 'Join text copied from a PDF or spreadsheet into paragraphs or a single line.',
  longDescription:
    'Clean up text whose visual line endings became real newlines. Join lines into paragraphs while keeping blank-line breaks, join everything into one line, or collapse repeated spaces, with an option to keep bullet and numbered list items on their own lines. The output and line counts update as you type.',
  category: 'text',
  icon: '@/icons/text/remove-line-breaks.svg',
  keywords: ['remove line breaks', 'remove newlines', 'join lines', 'fix copied text', 'remove carriage returns'],
  searchableText: 'remove line breaks newlines join lines paragraphs fix pdf copied text single line whitespace',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Remove Line Breaks — Join PDF & Email Text Into Lines | LEADTOOLS',
    description:
      'Remove unwanted line breaks and newlines from pasted text. Keep paragraphs or join everything into one line, then copy the result.',
  },
  faq: [
    {
      question: 'Why does text copied from a PDF have line breaks?',
      answer:
        'A PDF stores text positioned on the page, and viewers often export a newline at every visual line end. Those newlines become real characters when the text is pasted into an editor.',
    },
    {
      question: 'Will it fix hyphenated words split across lines?',
      answer:
        'No. Joining "exam-" and "ple" automatically can corrupt names and compounds, so the tool leaves hyphens alone. Check the output for split words.',
    },
    {
      question: 'Does my text leave the browser?',
      answer: 'No. The transformation runs in the page and nothing is uploaded.',
    },
  ],
  relatedTools: ['whitespace-cleaner', 'word-counter', 'text-extractor', 'case-converter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 23,
  component: 'text/remove-line-breaks',
};
