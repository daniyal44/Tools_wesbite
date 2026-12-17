import { ToolDefinition } from '@/lib/tools/types';

export const randomNamePickerDefinition: ToolDefinition = {
  id: 'random-name-picker',
  slug: 'random-name-picker',
  name: 'Random Name Picker Wheel',
  shortDescription: 'Spin a wheel to pick a random winner from a list of names or options.',
  longDescription:
    'Add any list of names or options and spin the wheel to pick a fair random winner. The wheel uses the browser cryptographic random number generator, shows a history of past winners, and can remove the winner automatically for giveaways, classroom picks, team selections, or games. Everything runs in your browser.',
  category: 'generators',
  icon: '@/icons/generators/random-name-picker.svg',
  keywords: ['random name picker', 'wheel of names', 'name picker', 'wheel spinner', 'random picker', 'pick a random name', 'giveaway picker'],
  searchableText:
    'random name picker wheel of names spinner pick a name giveaway winner classroom selector choose random from list',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Random Name Picker Wheel — Spin to Choose | LEADTOOLS',
    description:
      'Free random name picker wheel. Add names or options, spin the wheel, and get a fair random winner. Remove winners automatically for giveaways.',
    keywords: ['random name picker', 'wheel of names', 'wheel spinner', 'random picker'],
  },
  faq: [
    {
      question: 'Is the winner truly random?',
      answer:
        'Yes. The winner index comes from crypto.getRandomValues, the browser cryptographic random source. Each entry has an equal chance on every spin.',
    },
    {
      question: 'Can I remove the winner after each spin?',
      answer:
        'Yes. Turn on “Remove winner after spin” to take the chosen name off the wheel, which is useful for giveaways and team picks where each person can win only once.',
    },
    {
      question: 'How many names can I add?',
      answer:
        'You can add many names, but the wheel stays readable up to about 30 entries. Long names are shortened on the wheel; the full name shows in the winner banner.',
    },
  ],
  relatedTools: ['random-number-generator', 'dice-roller', 'coin-flip', 'uuid-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'generators/random-name-picker',
};
