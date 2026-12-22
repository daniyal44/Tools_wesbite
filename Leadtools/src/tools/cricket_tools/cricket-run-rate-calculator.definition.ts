import { ToolDefinition } from '@/lib/tools/types';

export const cricketRunRateCalculatorDefinition: ToolDefinition = {
  id: 'cricket-run-rate-calculator',
  slug: 'cricket-run-rate-calculator',
  name: 'Cricket Run Rate Calculator',
  shortDescription: 'Calculate the current run rate in cricket from runs scored and overs completed.',
  longDescription:
    'Enter the total runs scored and the overs completed to instantly get the current run rate. Useful for tracking match progress and comparing with required run rates.',
  category: 'cricket_tools',
  icon: '/icons/cricket_tools/cricket-run-rate-calculator.svg',
  keywords: ['cricket run rate', 'run rate calculator', 'cricket scoring', 'runs per over'],
  searchableText: 'cricket run rate calculator runs overs scoring sports',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Cricket Run Rate Calculator — Free Tool | LEADTOOLS',
    description: 'Calculate cricket run rate from runs and overs. Free, browser-based, instant results.',
  },
  faq: [
    { question: 'What is run rate in cricket?', answer: 'Run rate is the average number of runs scored per over, calculated as total runs divided by overs completed.' },
    { question: 'How do I enter partial overs?', answer: 'Enter decimal overs, e.g. 19.3 for 19 overs and 3 balls.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'cricket_tools/cricket-run-rate-calculator',
};