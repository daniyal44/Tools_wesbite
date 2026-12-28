import { ToolDefinition } from '@/lib/tools/types';

export const fuelTankCalculatorDefinition: ToolDefinition = {
  id: 'fuel-tank-calculator',
  slug: 'fuel-tank-calculator',
  name: 'Fuel Tank Capacity Calculator',
  shortDescription: 'Calculate fuel tank capacity in litres, cubic metres and gallons for rectangular and cylindrical tanks.',
  longDescription: 'Calculate the full or partial capacity of a fuel tank from its dimensions. Supports rectangular tanks and vertical or horizontal cylinders, metric and imperial units, and optional fuel cost per litre.',
  category: 'calculators',
  icon: '/icons/calculators/fuel-tank-calculator.svg',
  keywords: [
    'fuel tank calculator',
    'tank capacity',
    'fuel volume',
    'litres to gallons',
    'cylindrical tank',
  ],
  searchableText: 'fuel tank capacity calculator tank volume litres gallons rectangular cylinder dimensions',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Fuel Tank Capacity Calculator | LEADTOOLS',
    description: 'Calculate fuel tank capacity in litres, cubic metres and gallons from tank dimensions. Free, browser-based, with optional fuel cost.',
  },
  faq: [
    {
      question: 'How do you calculate a rectangular tank volume?',
      answer: 'Volume = length × width × height. The result is converted from cubic metres to litres (1 m³ = 1000 L).',
    },
    {
      question: 'How do you calculate a cylindrical tank?',
      answer: 'For a vertical or horizontal cylinder, full volume = π × radius² × height (or length for a horizontal cylinder). Radius is diameter divided by two.',
    },
    {
      question: 'Why is partial horizontal-tank fill not calculated?',
      answer: 'A partially filled horizontal cylinder needs a circular-segment area calculation. This tool shows the full tank volume and an optional fill percentage for rectangular and vertical tanks.',
    },
  ],
  relatedTools: ['fuel-cost-calculator', 'unit-converter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 200,
  component: 'fuel-tank-calculator',
};
