import { ToolDefinition } from '@/lib/tools/types';

export const temperatureConverterDefinition: ToolDefinition = {
  id: 'temperature-converter',
  slug: 'temperature-converter',
  name: 'Temperature Converter',
  shortDescription: 'Convert between Celsius, Fahrenheit and Kelvin instantly.',
  longDescription:
    'Enter a temperature value and select the unit to convert to all three units (Celsius, Fahrenheit, Kelvin). Results update in real time.',
  category: 'weather_tools',
  icon: '/icons/weather_tools/temperature-converter.svg',
  keywords: ['temperature converter', 'celsius fahrenheit kelvin', 'temp conversion'],
  searchableText: 'temperature converter celsius fahrenheit kelvin conversion',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Temperature Converter — Free Tool | LEADTOOLS',
    description: 'Convert between Celsius, Fahrenheit and Kelvin instantly. Free, browser-based.',
  },
  faq: [
    { question: 'How do I convert Celsius to Fahrenheit?', answer: 'Multiply by 9/5 and add 32.' },
    { question: 'Is Kelvin the same size as Celsius?', answer: 'Yes, a change of 1° is the same in both scales.' },
  ],
  relatedTools: ['word-counter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 10,
  component: 'weather_tools/temperature-converter',
};