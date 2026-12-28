import { ToolDefinition } from '@/lib/tools/types';

export const readmeGeneratorDefinition: ToolDefinition = {
  id: 'readme-generator',
  slug: 'readme-generator',
  name: 'README Generator',
  shortDescription: 'Generate a clean README markdown draft from a name, description, features, install/usage and license.',
  longDescription: 'Create a structured README.md draft with sections for features, installation, usage and license. Export or copy the result.',
  category: 'developer',
  icon: '/icons/developer/readme-generator.svg',
  keywords: [
    'readme generator',
    'readme.md',
    'markdown generator',
    'project readme',
    'documentation generator',
  ],
  searchableText: 'readme generator generate readme markdown project documentation install usage license',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'README Generator | LEADTOOLS',
    description: 'Generate a README.md draft with features, installation, usage and license sections. Free browser-based.',
  },
  faq: [
    {
      question: 'Does the generated README work in GitHub?',
      answer: 'It produces standard Markdown headings and code fences. Review it before publishing; add project-specific badges and links as needed.',
    },
    {
      question: 'Is my text uploaded?',
      answer: 'No. Generation happens locally in your browser.',
    },
  ],
  relatedTools: ['code-quality-checker', 'skills-md-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 310,
  component: 'readme-generator',
};
