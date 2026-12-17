import { ToolDefinition } from '@/lib/tools/types';

export const userAgentParserDefinition: ToolDefinition = {
  id: 'user-agent-parser',
  slug: 'user-agent-parser',
  name: 'User-Agent Parser',
  shortDescription: 'Identify browser, version, rendering engine, operating system and device from a UA string.',
  longDescription:
    'Paste a user-agent string to identify the browser, its version, the rendering engine, the operating system and whether the client is mobile, tablet, desktop or an automated bot. The parser reports unknown values instead of guessing and explains user-agent reduction and other reasons a string can be misleading.',
  category: 'developer',
  icon: '@/icons/developer/user-agent-parser.svg',
  keywords: ['user agent parser', 'ua string parser', 'browser detection', 'device detection', 'useragent lookup'],
  searchableText: 'user agent parser ua string browser version engine operating system device mobile bot detection',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: false,
  supportsShare: false,
  supportsCopy: true,
  seo: {
    title: 'User-Agent Parser — Browser, OS & Device Lookup | LEADTOOLS',
    description:
      'Parse a user-agent string to see the browser, version, engine, operating system and device type. Reports unknown values honestly.',
  },
  faq: [
    {
      question: 'How reliable is user-agent detection?',
      answer:
        'The string is self-reported, so it can be spoofed, trimmed by privacy features, or frozen by Chromium user-agent reduction. Use it for analytics context, never for security decisions.',
    },
    {
      question: 'Why can Windows 10 and Windows 11 not be separated?',
      answer:
        'Both report Windows NT 10.0. Chrome and Edge expose the real platform through User-Agent Client Hints, which this text-based parser does not receive.',
    },
    {
      question: 'Is my user-agent stored?',
      answer: 'No. Parsing happens in the page and nothing is uploaded.',
    },
  ],
  relatedTools: ['keycode-inspector', 'curl-to-fetch-converter', 'http-header-analyzer', 'json-formatter'],
  status: 'active',
  visibility: 'public',
  sortOrder: 31,
  component: 'developer/user-agent-parser',
};
