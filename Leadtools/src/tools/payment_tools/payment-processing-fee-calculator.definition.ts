import { ToolDefinition } from '@/lib/tools/types';

export const paymentProcessingFeeCalculatorDefinition: ToolDefinition = {
  id: 'payment-processing-fee-calculator',
  slug: 'payment-processing-fee-calculator',
  name: 'Payment Processing Fee Calculator',
  shortDescription: 'Calculate processing fees and net amount for a payment transaction.',
  longDescription:
    'Enter the transaction amount, percentage rate and fixed fee to calculate the processing fee and net amount received. Educational estimate only.',
  category: 'payment_tools',
  icon: '/icons/payment_tools/payment-processing-fee-calculator.svg',
  keywords: ['payment fee', 'processing fee', 'transaction fee', 'merchant fee'],
  searchableText: 'payment processing fee calculator transaction amount rate net',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Payment Processing Fee Calculator — Free Tool | LEADTOOLS',
    description: 'Calculate processing fees and net amount for payments. Free, browser-based.',
  },
  faq: [
    { question: 'What is a processing fee?', answer: 'A charge by payment processors, usually a percentage plus a fixed amount per transaction.' },
    { question: 'Is this exact?', answer: 'No, actual fees vary by provider and plan.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'payment_tools/payment-processing-fee-calculator',
};