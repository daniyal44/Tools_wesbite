#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Update all tool definition files to use SVG icon paths instead of Lucide icon names.
 * Maps category-based SVG paths: @/icons/{category}/{tool-slug}.svg
 */

const fs = require('fs');
const path = require('path');

// Category mapping from tool slug to category
const SLUG_TO_CATEGORY = {
  // developer/coding
  'code-editor': 'developer',
  'code-to-image': 'developer',
  'json-formatter': 'developer',
  'json-to-typescript': 'developer',
  'sql-formatter': 'developer',
  'html-entity-encoder': 'developer',
  'css-gradient-generator': 'developer',
  'regex-tester': 'developer',
  'base64': 'developer',
  'hash-generator': 'developer',
  'cron-generator': 'developer',
  'url-encoder': 'developer',
  'chmod-calculator': 'developer',
  'keycode-inspector': 'developer',
  'code-minifier': 'developer',
  'prompt-enhancer': 'developer',
  'css-neumorphism-generator': 'developer',
  'css-border-radius-generator': 'developer',
  'css-flexbox-playground': 'developer',
  'gitignore-generator': 'developer',
  'http-header-analyzer': 'developer',
  'user-agent-parser': 'developer',
  'subnet-calculator': 'developer',
  'curl-to-fetch-converter': 'developer',
  'number-base-converter': 'developer',
  'csv-json-converter': 'developer',
  'xml-formatter': 'developer',
  'jwt-decoder': 'developer',
  'css-clamp-generator': 'developer',
  'css-box-shadow-generator': 'developer',
  'css-glassmorphism-generator': 'developer',
  'yaml-json-converter': 'developer',

  // seo
  'meta-tag-generator': 'seo',
  'og-generator': 'seo',
  'robots-txt-generator': 'seo',
  'serp-preview': 'seo',
  'keyword-density-analyzer': 'seo',
  'sitemap-generator': 'seo',
  'serp-pixel-checker': 'seo',
  'twitter-card-preview': 'seo',
  'url-cleaner': 'seo',
  'hreflang-generator': 'seo',
  'hashtag-generator': 'seo',
  'heading-structure-analyzer': 'seo',
  'canonical-tag-checker': 'seo',
  'llms-txt-generator': 'seo',

  // aeo_tools
  'aeo-answer-readiness': 'aeo_tools',
  'aeo-faq-builder': 'aeo_tools',
  'direct-answer-snapshot': 'aeo_tools',

  // geo_tools
  'geo-entity-prompt-tester': 'geo_tools',
  'geo-citation-prompt-tester': 'geo_tools',
  'ai-search-readiness-checklist': 'geo_tools',

  // marketing
  'youtube-tag-generator': 'marketing',
  'social-video-downloader-helper': 'marketing',
  'bulk-email-generator': 'marketing',

  // business
  'resume-cv-builder': 'business',
  'price-estimator': 'business',

  // translation
  'language-detector': 'translation',
  'rtl-text-formatter': 'translation',
  'unicode-text-inspector': 'translation',
  'arabic-diacritics-remover': 'translation',

  // text
  'case-converter': 'text',
  'text-diff': 'text',
  'word-counter': 'text',
  'lorem-ipsum-generator': 'text',
  'slug-generator': 'text',
  'readability-calculator': 'text',
  'markdown-table-generator': 'text',
  'remove-duplicate-lines': 'text',
  'find-replace': 'text',
  'text-sorter': 'text',
  'whitespace-cleaner': 'text',
  'text-repeater': 'text',
  'markdown-previewer': 'text',
  'number-to-words': 'text',
  'stylish-text-generator': 'text',
  'text-extractor': 'text',
  'slug-to-title-converter': 'text',
  'bulk-find-replace': 'text',
  'bulk-text-case-converter': 'text',
  'remove-line-breaks': 'text',
  'bionic-reading-converter': 'text',
  'upside-down-text-generator': 'text',
  'zalgo-glitch-text-generator': 'text',

  // calculators
  'average-calculator': 'calculators',
  'percentage-calculator': 'calculators',
  'profit-margin-calculator': 'calculators',
  'roi-calculator': 'calculators',
  'loan-emi-calculator': 'calculators',
  'compound-interest-calculator': 'calculators',
  'sales-tax-calculator': 'calculators',
  'salary-calculator': 'calculators',
  'gpa-calculator': 'calculators',
  'fuel-cost-calculator': 'calculators',
  'date-difference-calculator': 'calculators',
  'scientific-calculator': 'calculators',
  'dice-roller': 'calculators',
  'age-calculator': 'calculators',
  'discount-calculator': 'calculators',
  'tip-calculator': 'calculators',
  'steps-to-distance': 'calculators',
  'profit-loss-calculator': 'calculators',
  'crypto-profit-calculator': 'calculators',
  'inflation-calculator': 'calculators',
  'gst-calculator': 'calculators',
  'sip-calculator': 'calculators',
  'pregnancy-due-date-calculator': 'calculators',
  'bmi-calculator': 'calculators',
  'tdee-calculator': 'calculators',

  // converters
  'data-size-converter': 'converters',
  'timestamp-converter': 'converters',
  'unit-converter': 'converters',
  'binary-text-converter': 'converters',
  'rot13-encoder': 'converters',
  'srt-to-vtt-converter': 'converters',
  'morse-code-translator': 'converters',
  'currency-converter': 'converters',
  'timezone-converter': 'converters',
  'html-to-markdown': 'converters',
  'braille-translator': 'converters',
  'roman-numeral-converter': 'converters',

  // image
  'image-compressor': 'image',
  'sketch-canvas': 'image',
  'aspect-ratio-calculator': 'image',
  'image-cropper': 'image',
  'svg-to-png': 'image',
  'favicon-generator': 'image',
  'meme-generator': 'image',
  'image-filters': 'image',
  'ascii-art-generator': 'image',
  'png-to-jpg': 'image',
  'png-to-webp': 'image',
  'jpg-to-png': 'image',
  'jpg-to-webp': 'image',
  'webp-to-png': 'image',
  'webp-to-jpg': 'image',
  'png-to-ico': 'image',
  'jpg-to-ico': 'image',
  'webp-to-ico': 'image',
  'image-to-pdf': 'image',
  'image-resizer': 'image',
  'image-size-checker': 'image',
  'image-combiner': 'image',
  'image-comparator': 'image',
  'image-background-remover': 'image',
  'gif-maker': 'image',
  'exif-remover': 'image',
  'image-to-datauri': 'image',
  'jpg-to-pdf': 'image',
  'avif-to-jpg': 'image',
  'heic-to-jpg': 'image',
  'bmp-to-png': 'image',
  'bulk-image-converter': 'image',
  'bulk-image-watermarker': 'image',
  'bulk-image-cropper': 'image',
  'bulk-image-resizer': 'image',
  'bulk-image-compressor': 'image',
  'passport-photo-maker': 'image',
  'view-metadata': 'image',
  'lottie-to-gif': 'image',

  // pdf
  'pdf-merge-split': 'pdf',
  'pdf-rotator': 'pdf',
  'pdf-to-text': 'pdf',
  'pdf-watermark': 'pdf',
  'pdf-to-image': 'pdf',
  'crop-pdf': 'pdf',
  'pdf-page-numberer': 'pdf',
  'protect-pdf': 'pdf',
  'pdf-metadata-editor': 'pdf',
  'compress-pdf': 'pdf',
  'text-to-pdf': 'pdf',

  // security
  'password-strength': 'security',
  'hmac-generator': 'security',

  // audio
  'tap-bpm': 'audio',
  'metronome': 'audio',
  'tone-generator': 'audio',
  'piano-chords': 'audio',
  'text-to-speech': 'audio',
  'voice-to-text': 'audio',
  'audio-trimmer': 'audio',
  'audio-speed-changer': 'audio',

  // ai
  'ai-prompt-generator': 'ai',
  'ai-humanizer': 'ai',
  'ai-content-detector': 'ai',
  'ai-code-assistant': 'ai',
  'ai-sql-regex-generator': 'ai',
  'ai-social-hook-generator': 'ai',
  'ai-story-generator': 'ai',
  'ai-business-name-generator': 'ai',
  'ai-article-writer': 'ai',
  'geo-aeo-optimizer': 'ai',
  'youtube-summarizer': 'ai',
  'ai-presentation-generator': 'ai',
  'ai-email-subject-line-generator': 'ai',
  'ai-bio-generator': 'ai',
  'ai-excel-formula-generator': 'ai',
  'ai-faq-schema-generator': 'ai',

  // video
  'video-to-frames': 'video',
  'video-to-jpg': 'video',
  'video-to-png': 'video',
  'video-compressor': 'video',
  'video-trimmer': 'video',
  'video-quality-checker': 'video',
  'video-to-gif': 'video',
  'gif-to-mp4': 'video',
  'rotate-video': 'video',
  'reverse-video': 'video',
  'video-speed-changer': 'video',
  'mute-video': 'video',
  'screen-recorder': 'video',
  'crop-video': 'video',
  'video-to-mp4': 'video',
  'mp4-to-mp3': 'video',
  'cut-video': 'video',

  // productivity
  'pomodoro-timer': 'productivity',
  'stl-viewer': 'productivity',
  'sprint-retro-board': 'productivity',
  'coin-flip': 'productivity',
  'signature-pad': 'productivity',
  'online-stopwatch': 'productivity',
  'typing-speed-test': 'productivity',
  'bulk-rename': 'productivity',
  'invoice-generator': 'productivity',

  // color
  'color-contrast-checker': 'color',
  'color-converter': 'color',
  'color-palette-extractor': 'color',
  'color-generator': 'color',
  'color-palette-generator': 'color',

  // generators
  'random-number-generator': 'generators',
  'password-generator': 'generators',
  'qr-code-generator': 'generators',
  'utm-builder': 'generators',
  'uuid-generator': 'generators',
  'barcode-generator': 'generators',
  'random-name-picker': 'generators',
  'bulk-qr-generator': 'generators',

  // education
  'assignment-writing-helper': 'education',
  'handwriting-generator': 'education',

  // date-time
  'countdown-timer': 'date-time',
  'birthday-calculator': 'date-time',
  'alarm-clock-timer': 'date-time',

  // website_auditing
  'broken-link-checker': 'website_auditing',
  'redirect-checker': 'website_auditing',
  'indexability-checker': 'website_auditing',

  // keyword_research
  'keyword-idea-generator': 'keyword_research',
  'keyword-density-checker': 'keyword_research',
};

function updateDefinitionFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Extract slug from the file content
  const slugMatch = content.match(/slug:\s*['"]([^'"]+)['"]/);
  if (!slugMatch) {
    console.log('  No slug found in ' + path.basename(filePath));
    return false;
  }
  
  const slug = slugMatch[1];
  const category = SLUG_TO_CATEGORY[slug];
  
  if (!category) {
    console.log('  No category mapping for slug: ' + slug);
    return false;
  }
  
  // Replace icon line: icon: 'LucideName' -> icon: '@/icons/{category}/{slug}.svg'
  const newContent = content.replace(
    /(\s*icon:\s*)['"][^'"]+['"]/,
    '$1\'@/icons/' + category + '/' + slug + '.svg\''
  );
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log('  Updated: ' + path.basename(filePath) + ' -> @/icons/' + category + '/' + slug + '.svg');
    return true;
  }
  
  return false;
}

// Find all definition files
const toolsDir = path.join(__dirname, '..', 'src/tools');
const definitionFiles = [];

function findDefinitionFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      findDefinitionFiles(fullPath);
    } else if (entry.name.endsWith('.definition.ts')) {
      definitionFiles.push(fullPath);
    }
  }
}

findDefinitionFiles(toolsDir);

console.log('Found ' + definitionFiles.length + ' definition files\n');

let updated = 0;
let skipped = 0;

for (const file of definitionFiles) {
  if (updateDefinitionFile(file)) {
    updated++;
  } else {
    skipped++;
  }
}

console.log('\nDone! Updated: ' + updated + ', Skipped: ' + skipped);
