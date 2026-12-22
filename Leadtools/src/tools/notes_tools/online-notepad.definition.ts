import { ToolDefinition } from '@/lib/tools/types';

export const onlineNotepadDefinition: ToolDefinition = {
  id: 'online-notepad',
  slug: 'online-notepad',
  name: 'Online Notepad',
  shortDescription: 'A simple browser-based notepad for writing and saving notes locally.',
  longDescription:
    'Type, edit, copy, download or clear your notes. Everything stays in your browser — nothing is uploaded. Word and character counts update live.',
  category: 'notes_tools',
  icon: '/icons/notes_tools/online-notepad.svg',
  keywords: ['online notepad', 'text editor', 'notes', 'scratchpad'],
  searchableText: 'online notepad text editor notes scratchpad browser',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Online Notepad — Free Browser Tool | LEADTOOLS',
    description: 'A free online notepad. Type, copy, download your notes. Nothing uploaded. Browser-based.',
  },
  faq: [
    { question: 'Is my text saved?', answer: 'Notes stay in your browser session; use Download to save a .txt file.' },
    { question: 'Is it private?', answer: 'Yes, nothing is sent to any server.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'notes_tools/online-notepad',
};