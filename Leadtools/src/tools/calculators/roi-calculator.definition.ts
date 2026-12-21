import { ToolDefinition } from '@/lib/tools/types';

export const roiCalculatorDefinition: ToolDefinition = {
  id: 'roi-calculator',
  slug: 'roi-calculator',
  name: 'ROI Calculator',
  shortDescription: 'Calculate Return on Investment, net profit, and annualized ROI.',
  longDescription: 'Easily calculate your Return on Investment (ROI). Input your initial investment and final value to see your net profit, ROI percentage, and annualized return. Essential tool for investors and business owners.',
  category: 'calculators',
  icon: '@/icons/calculators/roi-calculator.svg',
  keywords: ['roi', 'calculator', 'investment', 'return', 'profit', 'finance', 'annualized'],
  searchableText: 'roi calculator return on investment profit loss finance annualized',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'ROI Calculator | LEADTOOLS Tools',
    description: 'Calculate Return on Investment, net profit, and annualized ROI.',
  },
  faq: [
    { question: 'What is ROI?', answer: 'Return on Investment (ROI) is a performance measure used to evaluate the efficiency of an investment.' },
    { question: 'How is ROI calculated?', answer: 'ROI equals (gain minus cost) divided by cost, multiplied by 100. Use the same currency for both values.' }
  ],
  relatedTools: ['profit-margin-calculator', 'percentage-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'roi-calculator',
};
