// Keyword Research Tools
import { registerTools } from '@/lib/tools/registry';
import { ToolDefinition } from '@/lib/tools/types';

const tools: ToolDefinition[] = [
  {
    id: 'keyword-idea-generator',
    slug: 'keyword-idea-generator',
    name: 'Keyword Idea Generator',
    shortDescription: 'Turn one seed phrase into a brainstormed list of long-tail keyword ideas and content angles.',
    longDescription: 'Start from a single seed keyword and generate a broad set of related long-tail keyword ideas, question-based queries, and content angles. The results are produced locally from common search patterns such as "how to", "what is", "best", "vs", "for", and numbered lists. This is a brainstorming aid, not live search-volume data.',
    category: 'keyword_research',
    icon: 'Tag',
    keywords: ['keyword idea generator', 'keyword brainstorming', 'long tail keywords', 'seo keyword ideas'],
    searchableText: 'keyword idea generator long tail keyword brainstorming seo content angles search query ideas',
    version: '1.0.0',
    executionMode: 'client',
    requiresAuth: false,
    requiresUpload: false,
    supportsBatch: false,
    supportsDownload: true,
    supportsShare: false,
    supportsCopy: true,
    seo: {
      title: 'Keyword Idea Generator — Long-Tail SEO Ideas | LEADTOOLS',
      description: 'Generate long-tail keyword ideas and content angles from one seed phrase. Free, browser-based SEO brainstorming tool.',
    },
    faq: [
      {
        question: 'Does this show search volume or keyword difficulty?',
        answer: 'No. It generates ideas from common query patterns, not from live search data. Use it to expand a topic before you check volume and difficulty in a dedicated keyword tool.',
      },
      {
        question: 'What makes a good seed keyword?',
        answer: 'A short phrase that describes the topic, such as "coffee grinder", "remote work", or "json formatter". One or two words usually produce the broadest set of ideas.',
      },
    ],
    relatedTools: ['keyword-density-checker', 'meta-tag-generator', 'serp-preview'],
    status: 'active',
    visibility: 'public',
    sortOrder: 1,
    component: 'keyword-idea-generator',
  },
  {
    id: 'keyword-density-checker',
    slug: 'keyword-density-checker',
    name: 'Keyword Density Checker',
    shortDescription: 'Check how often target keywords appear in pasted content and spot over-optimized pages.',
    longDescription: 'Paste a page or draft and compare the actual usage of your target keywords against the surrounding text. The tool reports raw counts, density percentages, and the top phrases so you can see whether a page reads naturally or looks stuffed. Results are computed in the browser from the text you provide.',
    category: 'keyword_research',
    icon: 'Type',
    keywords: ['keyword density checker', 'keyword usage analyzer', 'on page keyword check', 'seo text analyzer'],
    searchableText: 'keyword density checker keyword usage on page seo text analyzer over optimization check phrase frequency',
    version: '1.0.0',
    executionMode: 'client',
    requiresAuth: false,
    requiresUpload: false,
    supportsBatch: false,
    supportsDownload: false,
    supportsShare: false,
    supportsCopy: true,
    seo: {
      title: 'Keyword Density Checker — On-Page SEO Text Analysis | LEADTOOLS',
      description: 'Paste content and check how often target keywords appear. Free browser tool for spotting keyword stuffing and balanced on-page usage.',
    },
    faq: [
      {
        question: 'What density is ideal?',
        answer: 'There is no fixed target. Modern pages are usually written for readers first, with the main phrase appearing naturally a few times. If a keyword appears far more often than the surrounding language would suggest, the page may read as over-optimized.',
      },
      {
        question: 'Does this check the live page?',
        answer: 'No. It analyzes the text you paste. Copy the visible page text or a draft if you want to test a specific version.',
      },
    ],
    relatedTools: ['keyword-idea-generator', 'readability-calculator', 'meta-tag-generator'],
    status: 'active',
    visibility: 'public',
    sortOrder: 2,
    component: 'keyword-density-checker',
  },
];

registerTools(tools);
