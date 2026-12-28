import { ToolDefinition } from '@/lib/tools/types';

export const skillsMdGeneratorDefinition: ToolDefinition = {
  id: 'skills-md-generator',
  slug: 'skills-md-generator',
  name: 'Skills.md Generator',
  shortDescription: 'Generate a Skills.md draft with frontmatter, instructions, constraints and examples.',
  longDescription: 'Create a Skills.md file draft from name, description, instructions, optional license, constraints and examples.',
  category: 'developer',
  icon: '/icons/developer/skills-md-generator.svg',
  keywords: [
    'skills.md',
    'skills generator',
    'agent instructions',
    'markdown generator',
    'prompt file',
  ],
  searchableText: 'skills md generator generate skills file instructions constraints examples agent',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Skills.md Generator | LEADTOOLS',
    description: 'Generate a Skills.md draft with frontmatter, instructions, constraints and examples. Free browser-based.',
  },
  faq: [
    {
      question: 'What is Skills.md?',
      answer: 'It is a Markdown instruction file with frontmatter and guidance for an AI agent or tool. Adapt the schema to your consumer.',
    },
    {
      question: 'Is my text uploaded?',
      answer: 'No. Generation happens locally in your browser.',
    },
  ],
  relatedTools: ['readme-generator', 'code-quality-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 320,
  component: 'skills-md-generator',
};
