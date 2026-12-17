import { ToolDefinition } from '@/lib/tools/types';

export const gitignoreGeneratorDefinition: ToolDefinition = {
  id: 'gitignore-generator',
  slug: 'gitignore-generator',
  name: '.gitignore Generator',
  shortDescription: 'Combine ignore rules for Node, Next.js, Python, Java, Go, Rust, editors, OS files and secrets.',
  longDescription:
    'Select the stacks and tools your project uses to produce a commented .gitignore file covering dependencies, build output, caches, editor folders, operating-system files and environment secrets. Every rule is printed in the output so you can delete anything your repository needs to track, then copy or download the file.',
  category: 'developer',
  icon: '@/icons/developer/gitignore-generator.svg',
  keywords: ['gitignore generator', 'create gitignore', 'node gitignore', 'python gitignore', 'git ignore file'],
  searchableText: 'gitignore generator create ignore file node nextjs python java go rust dotnet editors secrets os',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: '.gitignore Generator — Build an Ignore File for Any Stack | LEADTOOLS',
    description:
      'Pick your languages, frameworks and editors to generate a commented .gitignore with dependency, build, cache, OS and secret rules.',
  },
  faq: [
    {
      question: 'Will this stop sensitive files being committed?',
      answer:
        'It helps only for files that are not already tracked. Adding a path to .gitignore does not untrack a file that is already in the repository; use git rm --cached for that, and rotate any secret that was committed.',
    },
    {
      question: 'Why does the output include negation rules such as !.env.example?',
      answer:
        'A broad rule like .env.* would also ignore .env.example, which is usually meant to be committed. Negation rules re-include the documentation file.',
    },
    {
      question: 'Is anything uploaded?',
      answer: 'No. Templates are built in the page from data in the site bundle.',
    },
  ],
  relatedTools: ['curl-to-fetch-converter', 'chmod-calculator', 'json-formatter', 'code-minifier'],
  status: 'active',
  visibility: 'public',
  sortOrder: 29,
  component: 'developer/gitignore-generator',
};
