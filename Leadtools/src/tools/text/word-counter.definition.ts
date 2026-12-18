import { ToolDefinition } from '@/lib/tools/types';

export const wordCounterDefinition: ToolDefinition = {
  id: 'text-word-counter',
  slug: 'word-counter',
  name: 'Word Counter',
  shortDescription: 'Count words, characters, sentences, and more.',
  longDescription: 'Real-time word, character, sentence, and paragraph counting with reading and speaking time estimates.',
  category: 'text',
  icon: '@/icons/text/word-counter.svg',
  keywords: ['word count', 'character count', 'reading time'],
  searchableText: 'word counter character counter reading time',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Word Counter Tool | LEADTOOLS',
    description: 'Count words, characters, sentences, and paragraphs in real-time.',
  },
  faq: [
    { question: 'What does the word counter measure?', answer: 'It counts words, characters, sentences and paragraphs, and estimates reading and speaking time in real time.' },
    { question: 'Does my text leave my browser?', answer: 'No. Counting runs locally as you type.' },
  ],
  relatedTools: ['case-converter', 'text-diff'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'text/word-counter'
};
