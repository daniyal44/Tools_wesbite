import { ToolDefinition } from '@/lib/tools/types';

export const promptQualityCheckerDefinition: ToolDefinition = {
  id: 'prompt-quality-checker',
  slug: 'prompt-quality-checker',
  name: 'Prompt Quality Checker',
  shortDescription: 'Heuristically check a prompt for action, context, constraints, format and specifics before you send it.',
  longDescription: 'Scan a prompt for missing task context, constraints and output format, then get a heuristic score, strengths and suggested improvements.',
  category: 'ai',
  icon: '/icons/ai/prompt-quality-checker.svg',
  keywords: [
    'prompt checker',
    'prompt quality',
    'prompt improvement',
    'prompt engineer',
    'prompt helper',
  ],
  searchableText: 'prompt quality checker check prompt improve context constraints format specificity',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Prompt Quality Checker | LEADTOOLS',
    description: 'Check a prompt for action, context, constraints, format and specifics. Free browser-based heuristic feedback.',
  },
  faq: [
    {
      question: 'Is this an AI judge of prompt quality?',
      answer: 'No. It is a deterministic heuristic checker that looks for common prompt ingredients. It does not call a language model.',
    },
    {
      question: 'What should a good prompt include?',
      answer: 'Usually an action, context or role, constraints, an output format, and an example when helpful.',
    },
    {
      question: 'Can a high score guarantee a good result?',
      answer: 'No. A higher score means more common elements are present; the actual result still depends on the model and task.',
    },
  ],
  relatedTools: ['ai-prompt-generator', 'prompt-injection-tester'],
  status: 'active',
  visibility: 'public',
  sortOrder: 30,
  component: 'prompt-quality-checker',
};
