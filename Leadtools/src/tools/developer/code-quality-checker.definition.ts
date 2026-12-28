import { ToolDefinition } from '@/lib/tools/types';

export const codeQualityCheckerDefinition: ToolDefinition = {
  id: 'code-quality-checker',
  slug: 'code-quality-checker',
  name: 'Code Quality Checker',
  shortDescription: 'Heuristically check pasted code for trailing whitespace, long lines, TODOs, empty blocks and debug logs.',
  longDescription: 'Scan code text for common quality and hygiene issues, then get a heuristic score and line-specific suggestions.',
  category: 'developer',
  icon: '/icons/developer/code-quality-checker.svg',
  keywords: [
    'code quality',
    'code checker',
    'lint heuristic',
    'code cleanup',
    'static checks',
  ],
  searchableText: 'code quality checker check code whitespace long lines todo empty blocks debug logs',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Code Quality Checker | LEADTOOLS',
    description: 'Heuristically check code for whitespace, line length, TODOs, empty blocks and debug logs. Free browser-based.',
  },
  faq: [
    {
      question: 'Is this a full linter?',
      answer: 'No. It is a small heuristic text checker for common hygiene issues. Use a real linter/tooling for language-specific rules.',
    },
    {
      question: 'What does the score mean?',
      answer: 'It starts at 100 and subtracts points for issues. It is a triage signal, not a measure of correctness or security.',
    },
    {
      question: 'Is my code uploaded?',
      answer: 'No. The check runs locally in your browser.',
    },
  ],
  relatedTools: ['readme-generator', 'skills-md-generator', 'code-minifier'],
  status: 'active',
  visibility: 'public',
  sortOrder: 300,
  component: 'code-quality-checker',
};
