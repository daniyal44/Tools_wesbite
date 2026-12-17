import { ToolDefinition } from '@/lib/tools/types';

export const httpHeaderAnalyzerDefinition: ToolDefinition = {
  id: 'http-header-analyzer',
  slug: 'http-header-analyzer',
  name: 'HTTP Header Analyzer',
  shortDescription: 'Parse response headers and check CSP, HSTS, framing, CORS, cookies and caching flags.',
  longDescription:
    'Paste response headers copied from browser devtools or curl to parse them into a table and review security-relevant settings: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, framing protection, Referrer-Policy, CORS and cookie flags. Each finding explains what the header controls and why the current value matters.',
  category: 'developer',
  icon: '@/icons/developer/http-header-analyzer.svg',
  keywords: ['http header analyzer', 'security headers checker', 'csp checker', 'hsts checker', 'response headers'],
  searchableText: 'http header analyzer security headers csp hsts cors cookies cache-control response devtools curl',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'HTTP Header Analyzer — Check Security & Cache Headers | LEADTOOLS',
    description:
      'Paste response headers to inspect CSP, HSTS, framing, CORS, cookie flags and caching. Findings explain each issue; no request is sent.',
  },
  faq: [
    {
      question: 'Does this send a request to my site?',
      answer:
        'No. It parses header text you paste, so the result reflects that exact response. To test a different URL, copy its headers from devtools or the command line first.',
    },
    {
      question: 'Which headers does it consider most important?',
      answer:
        'Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, framing protection (X-Frame-Options or CSP frame-ancestors), Referrer-Policy and cookie flags. CORS and Cache-Control are reported as context rather than pass/fail.',
    },
    {
      question: 'Is a missing security header a vulnerability?',
      answer:
        'Not by itself. It removes a defence-in-depth layer. Whether it becomes exploitable depends on how the application handles input and output, which this tool cannot see.',
    },
  ],
  relatedTools: ['jwt-decoder', 'hmac-generator', 'hash-generator', 'subnet-calculator'],
  status: 'active',
  visibility: 'public',
  sortOrder: 30,
  component: 'developer/http-header-analyzer',
};
