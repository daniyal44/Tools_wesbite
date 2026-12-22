import { ToolDefinition } from '@/lib/tools/types';

export const footballGoalDifferenceCalculatorDefinition: ToolDefinition = {
  id: 'football-goal-difference-calculator',
  slug: 'football-goal-difference-calculator',
  name: 'Football Goal Difference Calculator',
  shortDescription: 'Calculate the goal difference for a football team from goals for and goals against.',
  longDescription:
    'Enter goals scored (for) and goals conceded (against) to get the goal difference. Useful for league tables and standings.',
  category: 'football_tools',
  icon: '/icons/football_tools/football-goal-difference-calculator.svg',
  keywords: ['football goal difference', 'goal difference calculator', 'league table', 'soccer'],
  searchableText: 'football goal difference calculator goals for against standings sports',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Football Goal Difference Calculator — Free Tool | LEADTOOLS',
    description: 'Calculate football goal difference from goals for and against. Free, browser-based.',
  },
  faq: [
    { question: 'What is goal difference?', answer: 'Goal difference is goals scored minus goals conceded.' },
    { question: 'Can it be negative?', answer: 'Yes, if a team concedes more than it scores.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'football_tools/football-goal-difference-calculator',
};