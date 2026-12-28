import { ToolDefinition } from '@/lib/tools/types';

export const paintCalculatorDefinition: ToolDefinition = {
  id: 'paint-calculator',
  slug: 'paint-calculator',
  name: 'Paint Quantity Calculator',
  shortDescription: 'Calculate paint litres for walls and ceilings, including openings, coats, coverage and wastage.',
  longDescription: 'Estimate how much paint a project needs from wall dimensions, number of walls, openings, number of coats, coverage per litre and wastage.',
  category: 'calculators',
  icon: '/icons/calculators/paint-calculator.svg',
  keywords: [
    'paint calculator',
    'paint quantity',
    'wall paint',
    'litres of paint',
    'painting estimate',
  ],
  searchableText: 'paint quantity calculator wall area coats coverage per litre wastage estimate',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Paint Quantity Calculator | LEADTOOLS',
    description: 'Calculate paint litres for walls and ceilings with openings, coats, coverage and wastage. Free, browser-based.',
  },
  faq: [
    {
      question: 'How is the paint quantity calculated?',
      answer: 'Net area = (length × height × number of walls − openings) × (1 + wastage). Paint = net area ÷ coverage per litre × number of coats.',
    },
    {
      question: 'What is a typical coverage per litre?',
      answer: 'Coverage varies by paint and surface. Many paints cover around 10–12 m² per litre per coat; use the value printed on your paint can.',
    },
    {
      question: 'Should I include wastage?',
      answer: 'Yes, a small wastage allowance (often 5–10%) covers uneven surfaces, touch-ups and loss. It is optional in this calculator.',
    },
  ],
  relatedTools: ['fuel-tank-calculator', 'unit-converter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 210,
  component: 'paint-calculator',
};
