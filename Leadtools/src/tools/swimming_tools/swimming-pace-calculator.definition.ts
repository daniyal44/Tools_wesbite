import { ToolDefinition } from '@/lib/tools/types';

export const swimmingPaceCalculatorDefinition: ToolDefinition = {
  id: 'swimming-pace-calculator',
  slug: 'swimming-pace-calculator',
  name: 'Swimming Pace Calculator',
  shortDescription: 'Calculate swimming pace per 100 meters/yards from total distance and time.',
  longDescription:
    'Enter the distance swum and total time to get your pace per 100 meters/seconds. Adjust distance units if needed. Track training progress with consistent pace calculations.',
  category: 'swimming_tools',
  icon: '/icons/swimming_tools/swimming-pace-calculator.svg',
  keywords: ['swimming pace', 'pool training', 'pace per 100m', 'swim time'],
  searchableText: 'swimming pace calculator distance time 100m training',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Swimming Pace Calculator — Free Tool | LEADTOOLS',
    description: 'Calculate swimming pace per 100 meters from distance and time. Free, browser-based.',
  },
  faq: [
    { question: 'What is swimming pace?', answer: 'Pace is the time it takes to swim 100 meters (or 100 yards). It helps track fitness and training progress.' },
    { question: 'Can I use yards instead of meters?', answer: 'Yes, the calculator works the same; just note the unit difference.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'swimming_tools/swimming-pace-calculator',
};