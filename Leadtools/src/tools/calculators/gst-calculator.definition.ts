import { ToolDefinition } from '@/lib/tools/types';

export const gstCalculatorDefinition: ToolDefinition = {
  id: 'gst-calculator',
  slug: 'gst-calculator',
  name: 'GST Calculator (Inclusive & Exclusive)',
  shortDescription: 'Calculate GST, CGST, SGST, and IGST for inclusive or exclusive prices with common tax slabs.',
  longDescription:
    'Calculate Goods and Services Tax (GST) for any amount. Add GST to a base price or extract GST from a total that already includes tax. Choose a slab from 0% to 28%, pick supply type to split the tax into CGST and SGST or show IGST, and see the taxable value, tax amount, and invoice total. Works fully in your browser.',
  category: 'calculators',
  icon: '@/icons/calculators/gst-calculator.svg',
  keywords: ['gst calculator', 'gst inclusive calculator', 'gst exclusive calculator', 'cgst sgst calculator', 'igst calculator', 'reverse gst calculator'],
  searchableText: 'gst calculator goods services tax inclusive exclusive cgst sgst igst reverse tax invoice slab india',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'GST Calculator — Inclusive, Exclusive, CGST & SGST | LEADTOOLS',
    description:
      'Free GST calculator. Add or remove GST at 3%, 5%, 12%, 18%, or 28%. See taxable value, CGST, SGST, IGST, and total instantly.',
    keywords: ['gst calculator', 'cgst sgst calculator', 'reverse gst calculator', 'igst calculator'],
  },
  faq: [
    {
      question: 'How do I remove GST from an inclusive price?',
      answer:
        'Divide the total by (1 + GST rate / 100) to get the taxable value. The GST amount is the total minus the taxable value.',
    },
    {
      question: 'What is the difference between CGST, SGST, and IGST?',
      answer:
        'For a sale within the same state, GST is split equally between CGST (central) and SGST (state). For a sale across states, the full GST amount is charged as IGST.',
    },
    {
      question: 'Which GST rates are common?',
      answer: 'Common GST slabs are 0%, 3%, 5%, 12%, 18%, and 28%. You can also type a custom rate.',
    },
  ],
  relatedTools: ['sales-tax-calculator', 'discount-calculator', 'percentage-calculator', 'invoice-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 24,
  component: 'calculators/gst-calculator',
};
