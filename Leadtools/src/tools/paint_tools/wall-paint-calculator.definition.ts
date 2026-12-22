import { ToolDefinition } from '@/lib/tools/types';

export const wallPaintCalculatorDefinition: ToolDefinition = {
  id: 'wall-paint-calculator',
  slug: 'wall-paint-calculator',
  name: 'Wall Paint Calculator',
  shortDescription: 'Estimate how much paint is needed for a wall, accounting for doors, windows and coats.',
  longDescription:
    'Enter wall dimensions, number of doors and windows, paint coverage per liter and number of coats to estimate the liters of paint required. An educational estimate, not a certified specification.',
  category: 'paint_tools',
  icon: '/icons/paint_tools/wall-paint-calculator.svg',
  keywords: ['wall paint calculator', 'paint quantity', 'paint estimator', 'home painting'],
  searchableText: 'wall paint calculator area coverage liters doors windows coats',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Wall Paint Calculator — Free Tool | LEADTOOLS',
    description: 'Estimate paint needed for a wall including doors, windows and coats. Free, browser-based.',
  },
  faq: [
    { question: 'How is paintable area calculated?', answer: 'Wall area minus estimated door and window areas, multiplied by number of coats.' },
    { question: 'Is this exact?', answer: 'No, it is an estimate. Actual coverage varies by surface and paint type.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'paint_tools/wall-paint-calculator',
};