import { ToolDefinition } from '@/lib/tools/types';

export const waterTankCalculatorDefinition: ToolDefinition = {
  id: 'water-tank-calculator',
  slug: 'water-tank-calculator',
  name: 'Water Tank Calculator',
  shortDescription: 'Calculate rectangular and cylindrical water tank volume in cubic metres, litres and gallons.',
  longDescription: 'Estimate the capacity of rectangular or cylindrical water tanks from dimensions, with unit conversions for litres, US gallons and imperial gallons.',
  category: 'calculators',
  icon: '/icons/calculators/water-tank-calculator.svg',
  keywords: [
    'water tank calculator',
    'tank capacity',
    'litres calculator',
    'gallons calculator',
    'rectangular tank',
  ],
  searchableText: 'water tank calculator tank capacity litres gallons rectangular cylindrical volume',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Water Tank Calculator | LEADTOOLS',
    description: 'Calculate rectangular or cylindrical water tank capacity in m3, litres and gallons. Free browser-based.',
  },
  faq: [
    {
      question: 'Does this include tank wall thickness or displacement?',
      answer: 'No. It calculates the internal geometric volume from the dimensions you enter. Subtract displacement or use internal dimensions for accuracy.',
    },
    {
      question: 'Which gallon units are used?',
      answer: 'Results include US gallons and imperial (UK) gallons. They are different units.',
    },
    {
      question: 'Is my data uploaded?',
      answer: 'No. The calculation runs locally in your browser.',
    },
  ],
  relatedTools: ['fuel-tank-calculator', 'paint-calculator', 'tile-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 260,
  component: 'water-tank-calculator',
};
