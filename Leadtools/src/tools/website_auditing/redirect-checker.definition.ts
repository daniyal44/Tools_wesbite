import { ToolDefinition } from '@/lib/tools/types';

export const redirectCheckerDefinition: ToolDefinition = {
  id: 'redirect-checker',
  slug: 'redirect-checker',
  name: 'Redirect Checker',
  shortDescription: 'Follow a URL through its redirects and show the final destination, status codes, and chain length.',
  longDescription: 'Enter a URL and inspect the redirect path it takes, if any. The tool reports each step, the HTTP status, and the final URL so you can spot redirect chains, wrong canonical targets, and mismatched www or trailing-slash variants. Requests go to the live URLs you enter, so only check links you expect to inspect.',
  category: 'website_auditing',
  icon: '@/icons/website_auditing/redirect-checker.svg',
  keywords: ['redirect checker', 'http redirect trace', 'redirect chain inspector', 'url redirect test'],
  searchableText: 'redirect checker http redirect trace redirect chain inspector url redirect test final destination',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Redirect Checker — Trace URL Redirects Online | LEADTOOLS',
    description: 'Enter a URL and inspect its redirect path, status codes, and final destination. Free browser-based redirect trace tool.',
  },
  faq: [
    {
      question: 'What is a redirect chain?',
      answer: 'A redirect chain is when one URL sends visitors through more than one redirect before reaching the final page. Short chains are common; long chains usually add unnecessary delay and can confuse search crawlers.',
    },
    {
      question: 'Does this check the live URL?',
      answer: 'Yes. It requests the URL you enter. If the server blocks the request or the browser cannot follow the redirect, the tool reports that result instead of a fake chain.',
    },
  ],
  relatedTools: ['broken-link-checker', 'canonical-tag-checker', 'serp-preview', 'indexability-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 2,
  component: 'redirect-checker',
};
