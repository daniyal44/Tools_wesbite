import { ToolDefinition } from '@/lib/tools/types';

export const onlineStopwatchDefinition: ToolDefinition = {
  id: 'online-stopwatch',
  slug: 'online-stopwatch',
  name: 'Online Stopwatch with Laps',
  shortDescription: 'Start, pause, and record lap splits with hundredth-of-a-second precision in your browser.',
  longDescription:
    'A precise online stopwatch for workouts, cooking, study sessions, or timing tasks. Record unlimited laps, see each split time and the total time, and control it from the keyboard with the space bar. The stopwatch uses real clock time, so it keeps counting when you switch tabs. It runs entirely in the browser and does not use a server.',
  category: 'productivity',
  icon: '@/icons/productivity/online-stopwatch.svg',
  keywords: ['online stopwatch', 'stopwatch', 'lap timer', 'stopwatch with laps', 'timer stopwatch'],
  searchableText: 'online stopwatch timer lap splits time start pause reset millisecond timer stopwatch',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Online Stopwatch with Laps — Free & Private | LEADTOOLS',
    description:
      'Free online stopwatch with lap splits and hundredth-of-a-second precision. Start, pause, and reset with the space bar. Runs fully in your browser.',
    keywords: ['online stopwatch', 'stopwatch with laps', 'lap timer', 'free stopwatch'],
  },
  faq: [
    {
      question: 'How do I record a lap?',
      answer: 'Press Lap while the stopwatch is running. Each lap shows its own split time and the total time from the start.',
    },
    {
      question: 'Does the stopwatch keep running if I switch tabs?',
      answer: 'Yes. It uses the real clock time, so the display catches up as soon as you return to the tab.',
    },
    {
      question: 'Is anything sent to a server?',
      answer: 'No. The stopwatch runs only in your browser and works offline.',
    },
  ],
  relatedTools: ['pomodoro-timer', 'countdown-timer', 'alarm-clock-timer', 'typing-speed-test'],
  status: 'active',
  visibility: 'public',
  sortOrder: 16,
  component: 'productivity/online-stopwatch',
};
