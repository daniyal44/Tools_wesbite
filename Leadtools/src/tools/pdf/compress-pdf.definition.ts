import { ToolDefinition } from '@/lib/tools/types';

export const compressPdfDefinition: ToolDefinition = {
  id: 'compress-pdf',
  slug: 'compress-pdf',
  name: 'Compress PDF (Reduce File Size)',
  shortDescription: 'Shrink a PDF file size by re-rendering pages as compressed images, fully in your browser.',
  longDescription:
    'Reduce the size of a PDF before you email, upload, or submit it. This tool renders each page in your browser and rebuilds the PDF with compressed JPEG pages at the quality level you choose. Because pages become images, text inside the output is no longer selectable or searchable — pick the High quality option if you need readable text. Choose from three size presets and see the original size, new size, and reduction before you download.',
  category: 'pdf',
  icon: '@/icons/pdf/compress-pdf.svg',
  keywords: ['compress pdf', 'reduce pdf size', 'pdf compressor', 'shrink pdf', 'compress pdf online', 'make pdf smaller'],
  searchableText: 'compress pdf reduce pdf file size shrink pdf compressor online smaller email upload',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: false,
  seo: {
    title: 'Compress PDF — Reduce PDF File Size Free | LEADTOOLS',
    description:
      'Compress a PDF in your browser. Choose the size and quality preset, see the reduction, and download the smaller file. No upload, no sign-up.',
    keywords: ['compress pdf', 'reduce pdf size', 'pdf compressor online', 'shrink pdf'],
  },
  faq: [
    {
      question: 'How does this PDF compressor reduce the file size?',
      answer:
        'It draws each page in your browser, saves the page as a compressed JPEG image, and builds a new PDF from those images. This removes embedded fonts, duplicate images, and unused objects, which usually makes the file much smaller.',
    },
    {
      question: 'Will the text stay selectable after compression?',
      answer:
        'No. The output pages are images, so text cannot be selected or searched. The High quality preset keeps text sharp enough to read, but if you need editable text, keep the original PDF.',
    },
    {
      question: 'Are my PDF files uploaded?',
      answer: 'No. The PDF is read and rebuilt only inside your browser tab. Nothing is sent to a server.',
    },
  ],
  relatedTools: ['pdf-to-image', 'pdf-merge-split', 'pdf-to-text', 'crop-pdf'],
  status: 'active',
  visibility: 'public',
  sortOrder: 20,
  component: 'pdf/compress-pdf',
};
