import { ToolDefinition } from '@/lib/tools/types';

export const playlistDurationCalculatorDefinition: ToolDefinition = {
  id: 'playlist-duration-calculator',
  slug: 'playlist-duration-calculator',
  name: 'Playlist Duration Calculator',
  shortDescription: 'Calculate the total duration of a playlist from a list of track times.',
  longDescription:
    'Enter track durations (mm:ss or hh:mm:ss), one per line, to get the total playlist length and track count.',
  category: 'music_tools',
  icon: '/icons/music_tools/playlist-duration-calculator.svg',
  keywords: ['playlist duration', 'total music time', 'track length sum'],
  searchableText: 'playlist duration calculator track times total length music',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Playlist Duration Calculator — Free Tool | LEADTOOLS',
    description: 'Calculate total playlist duration from track times. Free, browser-based.',
  },
  faq: [
    { question: 'What formats are supported?', answer: 'mm:ss and hh:mm:ss, one track per line.' },
    { question: 'Are invalid lines ignored?', answer: 'Yes, only valid time entries are counted.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'music_tools/playlist-duration-calculator',
};