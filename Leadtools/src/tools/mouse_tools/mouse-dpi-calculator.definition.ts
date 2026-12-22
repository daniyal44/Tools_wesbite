import { ToolDefinition } from '@/lib/tools/types';

export const mouseDpiCalculatorDefinition: ToolDefinition = {
  id: 'mouse-dpi-calculator',
  slug: 'mouse-dpi-calculator',
  name: 'Mouse DPI Calculator',
  shortDescription: 'Calculate effective DPI (eDPI) and cm/360 from mouse DPI and in-game sensitivity.',
  longDescription:
    'Enter your mouse DPI and in-game sensitivity to calculate eDPI (effective DPI) and the cm/360° turn distance. Useful for comparing sensitivity across games.',
  category: 'mouse_tools',
  icon: '/icons/mouse_tools/mouse-dpi-calculator.svg',
  keywords: ['mouse dpi', 'edpi calculator', 'sensitivity converter', 'cm 360'],
  searchableText: 'mouse dpi calculator edpi sensitivity cm 360 gaming',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Mouse DPI Calculator — eDPI & cm/360 | LEADTOOLS',
    description: 'Calculate eDPI and cm/360 from mouse DPI and in-game sensitivity. Free, browser-based.',
  },
  faq: [
    { question: 'What is eDPI?', answer: 'Effective DPI is mouse DPI multiplied by in-game sensitivity. It normalizes sensitivity across games.' },
    { question: 'What is cm/360?', answer: 'The physical distance (in cm) you move the mouse to complete a 360° turn in-game.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'mouse_tools/mouse-dpi-calculator',
};