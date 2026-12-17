import { ToolDefinition } from '@/lib/tools/types';

export const passportPhotoMakerDefinition: ToolDefinition = {
  id: 'passport-photo-maker',
  slug: 'passport-photo-maker',
  name: 'Passport Photo Maker (Resize & Crop)',
  shortDescription: 'Crop and resize a photo to common passport and visa photo sizes in pixels.',
  longDescription:
    'Make a passport or visa size photo from any picture. Choose a preset for India, US, Schengen/UK, UAE, or China, adjust the zoom and position, and download a correctly sized JPEG at 300 DPI pixel dimensions. The crop runs only in your browser, so your photo is never uploaded. Always check the current photo rules of the office or embassy that will receive the photo.',
  category: 'image',
  icon: '@/icons/image/passport-photo-maker.svg',
  keywords: ['passport photo maker', 'passport size photo', 'visa photo maker', 'passport photo online', '35x45 photo', '2x2 photo'],
  searchableText: 'passport photo maker size photo visa crop resize india us schengen uk uae china 35x45 2x2 online',
  version: '1.0.0',
  executionMode: 'client',
  requiresAuth: false,
  requiresUpload: false,
  supportsBatch: false,
  supportsDownload: true,
  supportsShare: false,
  supportsCopy: false,
  seo: {
    title: 'Passport Photo Maker — Crop to Passport & Visa Size | LEADTOOLS',
    description:
      'Create a passport or visa size photo in your browser. Pick a preset, adjust zoom and position, and download a JPEG. No upload, no watermark.',
    keywords: ['passport photo maker', 'passport size photo online', 'visa photo maker', '35x45 photo online'],
  },
  faq: [
    {
      question: 'Which passport photo sizes are included?',
      answer:
        'The presets cover India and OCI (35 × 45 mm), the US (2 × 2 in), Schengen/UK/EU (35 × 45 mm), UAE (43 × 55 mm), and China visa (33 × 48 mm). You can also type custom pixel dimensions.',
    },
    {
      question: 'Does this tool remove the background or fix lighting?',
      answer:
        'No. It only crops and resizes the photo you choose. Use a plain light background and even lighting when you take the photo, and check the official rules for head size, glasses, and expression.',
    },
    {
      question: 'Is my photo uploaded?',
      answer: 'No. The crop and resize happen in your browser tab. The photo is not sent to any server.',
    },
  ],
  relatedTools: ['image-cropper', 'image-resizer', 'image-compressor', 'image-filters'],
  status: 'active',
  visibility: 'public',
  sortOrder: 60,
  component: 'image/passport-photo-maker',
};
