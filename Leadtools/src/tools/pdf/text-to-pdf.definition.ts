import { ToolDefinition } from '@/lib/tools/types';

export const textToPdfDefinition: ToolDefinition = {
  id: 'text-to-pdf',
  slug: 'text-to-pdf',
  name: 'Text to PDF Converter',
  shortDescription: 'Turn plain text or notes into a clean, downloadable PDF with page size and font options.',
  longDescription:
    'Create a PDF from plain text. Paste notes, an article, a letter, or a list, choose the page size (A4 or Letter), font, font size, and margins, and download a properly wrapped multi-page PDF. Everything is built inside your browser with no upload. The tool supports basic Latin characters; other characters are replaced with a question mark.',
  category: 'pdf',
  icon: '@/icons/pdf/text-to-pdf.svg',
  keywords: ['text to pdf', 'txt to pdf', 'convert text to pdf', 'notes to pdf', 'plain text to pdf', 'create pdf from text'],
  searchableText: 'text to pdf converter txt to pdf convert notes document create pdf from text page size font',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: false,
  seo: {
    title: 'Text to PDF Converter — TXT to PDF Free | LEADTOOLS',
    description:
      'Convert plain text to a PDF in your browser. Pick A4 or Letter, font, and margins, then download a wrapped multi-page PDF. No upload.',
    keywords: ['text to pdf', 'txt to pdf converter', 'convert text to pdf', 'notes to pdf'],
  },
  faq: [
    {
      question: 'Can I convert a TXT file to PDF?',
      answer:
        'Yes. Open the TXT file, copy its text, paste it here, and download the PDF. The tool keeps your line breaks and wraps long lines to fit the page.',
    },
    {
      question: 'Which characters are supported?',
      answer:
        'Basic Latin letters, numbers, and common punctuation are supported. Accented letters or non-Latin scripts are replaced with a question mark because the built-in PDF fonts use the Latin character set.',
    },
    {
      question: 'Is my text sent to a server?',
      answer: 'No. The PDF is generated in your browser and the text never leaves your device.',
    },
  ],
  relatedTools: ['pdf-to-text', 'text-extractor', 'word-counter', 'image-to-pdf'],
  status: 'active',
  visibility: 'public',
  sortOrder: 21,
  component: 'pdf/text-to-pdf',
};
