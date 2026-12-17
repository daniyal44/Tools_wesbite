import { ToolDefinition } from '@/lib/tools/types';

export const sipCalculatorDefinition: ToolDefinition = {
  id: 'sip-calculator',
  slug: 'sip-calculator',
  name: 'SIP Calculator with Step-Up',
  shortDescription: 'Estimate the future value of a monthly SIP investment with optional annual step-up.',
  longDescription:
    'Calculate how much a Systematic Investment Plan (SIP) could grow over time. Enter a monthly investment, an expected annual return, and a period in years. Add an optional yearly step-up to increase your contribution each year. See total invested, estimated returns, and maturity value, with a simple visual split. This is an estimate, not investment advice; it runs fully in your browser.',
  category: 'calculators',
  icon: '@/icons/calculators/sip-calculator.svg',
  keywords: ['sip calculator', 'step up sip calculator', 'mutual fund sip calculator', 'investment calculator', 'sip return calculator', 'monthly investment calculator'],
  searchableText: 'sip calculator systematic investment plan mutual fund step up monthly investment returns maturity estimate',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'SIP Calculator with Step-Up — Estimate Returns | LEADTOOLS',
    description:
      'Free SIP calculator with optional annual step-up. Enter monthly amount, return rate, and years to see invested value, estimated returns, and maturity.',
    keywords: ['sip calculator', 'step up sip calculator', 'mutual fund calculator', 'sip maturity calculator'],
  },
  faq: [
    {
      question: 'How is SIP maturity value calculated?',
      answer:
        'Each monthly contribution is compounded at the expected monthly rate (annual rate ÷ 12). With a step-up, the monthly contribution increases by the chosen percentage at the end of every year.',
    },
    {
      question: 'Is the return rate guaranteed?',
      answer:
        'No. The expected annual return is only an input for estimation. Actual mutual fund returns vary and can be negative in some periods.',
    },
    {
      question: 'Does the calculator include tax or exit loads?',
      answer: 'No. It shows a pre-tax estimate. Tax and exit loads depend on the fund and your holding period.',
    },
  ],
  relatedTools: ['compound-interest-calculator', 'roi-calculator', 'inflation-calculator', 'crypto-profit-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 25,
  component: 'calculators/sip-calculator',
};
