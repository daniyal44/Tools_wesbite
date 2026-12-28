import { ToolDefinition } from '@/lib/tools/types';

export const promptInjectionTesterDefinition: ToolDefinition = {
  id: 'prompt-injection-tester',
  slug: 'prompt-injection-tester',
  name: 'Prompt Injection Tester (Defensive)',
  shortDescription: 'Heuristically scan text for prompt-injection patterns and defensive recommendations.',
  longDescription: 'Check user-supplied text for common instruction-override, prompt-extraction, secrecy and jailbreak patterns. Defensive use only.',
  category: 'ai',
  icon: '/icons/ai/prompt-injection-tester.svg',
  keywords: [
    'prompt injection',
    'prompt injection detector',
    'AI security',
    'prompt defense',
    'injection test',
  ],
  searchableText: 'prompt injection tester detect injection defensive AI security scan text',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Prompt Injection Tester (Defensive) | LEADTOOLS',
    description: 'Heuristically scan text for prompt-injection patterns and get defensive recommendations. Free and browser-based.',
  },
  faq: [
    {
      question: 'Is this a complete security solution?',
      answer: 'No. It is a heuristic helper. Prompt injection is adversarial; combine it with input handling, permissions, monitoring and testing.',
    },
    {
      question: 'Does this help bypass a safety system?',
      answer: 'No. This tool is for defensive scanning and awareness only. It does not provide working jailbreaks or attack payloads.',
    },
    {
      question: 'Can it miss an attack?',
      answer: 'Yes. Heuristics can be evaded and can produce false positives. Human review and layered defenses are still required.',
    },
  ],
  relatedTools: ['prompt-quality-checker', 'ai-prompt-generator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 40,
  component: 'prompt-injection-tester',
};
