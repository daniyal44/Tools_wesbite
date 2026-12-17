import { ToolDefinition } from '@/lib/tools/types';

export const brokenLinkCheckerDefinition: ToolDefinition = {
  id: 'broken-link-checker',
  slug: 'broken-link-checker',
  name: 'Broken Link Checker',
  shortDescription: 'Paste a list of URLs and find which ones look unreachable before you publish a page or a sitemap.',
  longDescription: 'Check a list of links you provide by requesting each one in the browser and reporting the HTTP status where the request completes. The tool flags obvious failures, redirects, and timeouts so you can decide which links to fix. Requests go to the live URLs you enter, so only check links you control or expect to inspect.',
  category: 'website_auditing',
  icon: '@/icons/website_auditing/broken-link-checker.svg',
  keywords: ['broken link checker', 'link checker', 'dead link checker', 'website link audit'],
  searchableText: 'broken link checker dead link checker website link audit http status check url tester',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: true,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'Broken Link Checker — Find Dead Links on Your Site | LEADTOOLS',
    description: 'Paste a list of URLs and check which ones return errors, redirects, or timeouts. Free browser-based link audit tool.',
  },
  faq: [
    {
      question: 'Does this crawl my whole website?',
      answer: 'No. It only checks the URLs you paste. It does not discover links from a page or a sitemap automatically.',
    },
    {
      question: 'What does a failed check mean?',
      answer: 'It usually means the request did not get a normal response from the URL you entered. That can be a real broken link, but it can also be a redirect, a blocked request, a timeout, or a server that blocks automated checks.',
    },
  ],
  relatedTools: ['redirect-checker', 'indexability-checker', 'sitemap-generator', 'canonical-tag-checker'],
  status: 'active',
  visibility: 'public',
  sortOrder: 1,
  component: 'broken-link-checker',
};
