import { ToolDefinition } from '@/lib/tools/types';

export const typingSpeedTestDefinition: ToolDefinition = {
  id: 'typing-speed-test',
  slug: 'typing-speed-test',
  name: 'Typing Speed Test (WPM)',
  shortDescription: 'Measure your typing speed in words per minute and accuracy with a 15, 30, or 60 second test.',
  longDescription:
    'Take a timed typing test and see your speed in words per minute (WPM), accuracy, errors, and characters typed. Choose 15, 30, or 60 seconds. Type the passage shown; the test starts on your first keystroke and ends when the timer runs out or you finish the passage. Everything runs in your browser — your typing is never sent to a server.',
  category: 'productivity',
  icon: '@/icons/productivity/typing-speed-test.svg',
  keywords: ['typing speed test', 'wpm test', 'typing test', 'words per minute', 'typing accuracy test', 'free typing test'],
  searchableText: 'typing speed test wpm words per minute accuracy keyboard practice timed typing test',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Typing Speed Test (WPM) — Free 15/30/60 Second Test | LEADTOOLS',
    description:
      'Free online typing speed test. Measure your WPM, accuracy, and errors in 15, 30, or 60 seconds. Runs in your browser with no sign-up.',
    keywords: ['typing speed test', 'wpm test', 'typing test online', 'words per minute'],
  },
  faq: [
    {
      question: 'How is words per minute (WPM) calculated?',
      answer:
        'WPM is the number of correctly typed characters divided by 5 (the standard average word length), divided by the elapsed time in minutes. Only correct characters count.',
    },
    {
      question: 'Does the test start when I open the page?',
      answer:
        'No. The timer starts on your first keystroke, so you can read the passage first and get ready.',
    },
    {
      question: 'Is my typing data stored anywhere?',
      answer: 'No. The test runs fully in your browser and nothing is uploaded or saved.',
    },
  ],
  relatedTools: ['word-counter', 'online-stopwatch', 'remove-line-breaks', 'pomodoro-timer'],
  status: 'active',
  visibility: 'public',
  sortOrder: 17,
  component: 'productivity/typing-speed-test',
};
