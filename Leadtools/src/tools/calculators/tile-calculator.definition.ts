import { ToolDefinition } from '@/lib/tools/types';

export const tileCalculatorDefinition: ToolDefinition = {
  id: 'tile-calculator',
  slug: 'tile-calculator',
  name: 'Tile Quantity Calculator',
  shortDescription: 'Calculate how many tiles you need for a floor or wall, including wastage and rounding up.',
  longDescription: 'Estimate tile quantity from room dimensions, tile size and wastage. Shows exact tiles and the number to buy after rounding up.',
  category: 'calculators',
  icon: '/icons/calculators/tile-calculator.svg',
  keywords: [
    'tile calculator',
    'tile quantity',
    'floor tiles',
    'wall tiles',
    'tiles required',
  ],
  searchableText: 'tile quantity calculator floor wall tiles required wastage rounding up',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Tile Quantity Calculator | LEADTOOLS',
    description: 'Calculate tiles needed for a floor or wall with tile size, room dimensions and wastage. Free, browser-based.',
  },
  faq: [
    {
      question: 'How do I calculate the number of tiles?',
      answer: 'Divide the room area by the tile area, then multiply by (1 + wastage) and round up to the nearest whole tile.',
    },
    {
      question: 'Why does the result round up?',
      answer: 'You cannot buy a fraction of a tile. Rounding up ensures the calculated quantity is available.',
    },
    {
      question: 'Does this include cutting wastage?',
      answer: 'Use the wastage field for cuts and breakages (often 5–15%). Patterned or large-format tiles may need a higher allowance.',
    },
  ],
  relatedTools: ['paint-calculator', 'fuel-tank-calculator', 'unit-converter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 220,
  component: 'tile-calculator',
};
