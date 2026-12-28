import { ToolDefinition } from '@/lib/tools/types';

export const bmrCalculatorDefinition: ToolDefinition = {
  id: 'bmr-calculator',
  slug: 'bmr-calculator',
  name: 'BMR Calculator',
  shortDescription: 'Estimate basal metabolic rate and daily calorie needs with the Mifflin-St Jeor equation.',
  longDescription: 'Calculate BMR and estimated total daily energy expenditure from sex, age, height, weight and activity level. Educational estimate, not medical advice.',
  category: 'physical_fitness',
  icon: '/icons/physical_fitness/bmr-calculator.svg',
  keywords: [
    'bmr calculator',
    'basal metabolic rate',
    'calorie calculator',
    'metabolism',
    'tdee',
  ],
  searchableText: 'bmr calculator basal metabolic rate calorie needs tdee metabolism',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'BMR Calculator | LEADTOOLS',
    description: 'Estimate BMR and daily calorie needs with Mifflin-St Jeor. Free browser-based educational calculator.',
  },
  faq: [
    {
      question: 'Is BMR the same as BMI?',
      answer: 'No. BMR estimates resting energy use; BMI estimates body weight relative to height. They answer different questions.',
    },
    {
      question: 'How accurate is this calculator?',
      answer: 'It is a standard equation-based estimate. Actual needs vary with health, medication, body composition and activity; consult a professional for medical decisions.',
    },
    {
      question: 'Is my data uploaded?',
      answer: 'No. Calculations run locally in your browser.',
    },
  ],
  relatedTools: ['heart-rate-zones-calculator', 'one-rep-max-calculator', 'running-pace-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 75,
  component: 'bmr-calculator',
};
