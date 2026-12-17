import { ToolDefinition } from '@/lib/tools/types';

export const pregnancyDueDateCalculatorDefinition: ToolDefinition = {
  id: 'pregnancy-due-date-calculator',
  slug: 'pregnancy-due-date-calculator',
  name: 'Pregnancy Due Date Calculator',
  shortDescription: 'Estimate your due date from your last period or conception date, with current week and trimester.',
  longDescription:
    'Estimate a pregnancy due date using the last menstrual period (LMP) with your cycle length, or a known conception date. The tool also shows the current gestational age in weeks and days, the trimester, the number of days remaining, and progress through the 40-week timeline. It runs in your browser and is an estimate only, not medical advice.',
  category: 'calculators',
  icon: '@/icons/calculators/pregnancy-due-date-calculator.svg',
  keywords: ['pregnancy due date calculator', 'due date calculator', 'pregnancy calculator', 'EDD calculator', 'how many weeks pregnant', 'conception date calculator'],
  searchableText: 'pregnancy due date calculator edd estimated delivery date last period lmp conception weeks pregnant trimester',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Pregnancy Due Date Calculator — Estimate Your EDD | LEADTOOLS',
    description:
      'Estimate your pregnancy due date from your last period or conception date. See gestational age, trimester, and days remaining. Free and private.',
    keywords: ['pregnancy due date calculator', 'due date calculator', 'pregnancy calculator', 'edd calculator'],
  },
  faq: [
    {
      question: 'How is the due date calculated?',
      answer:
        'From the last menstrual period, the estimate adds 280 days (40 weeks) and adjusts for a cycle length that differs from 28 days. From a conception date, it adds 266 days (38 weeks).',
    },
    {
      question: 'How accurate is the estimated due date?',
      answer:
        'A due date is an estimate: only about 4% of babies arrive exactly on it. Most births happen within two weeks before or after. An ultrasound dating scan is more accurate than a date estimate.',
    },
    {
      question: 'Is my date data stored?',
      answer: 'No. All calculations happen in your browser and nothing is uploaded or saved.',
    },
  ],
  relatedTools: ['date-difference-calculator', 'age-calculator', 'birthday-calculator', 'bmi-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 26,
  component: 'calculators/pregnancy-due-date-calculator',
};
