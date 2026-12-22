#!/usr/bin/env node
/**
 * Generates real, unique, per-tool SVG icons from the installed Lucide icon set
 * (lucide-react, ISC license) and rewrites definition `icon` fields to public URLs.
 *
 * What it does:
 *   1. Scans every *.definition.ts for slug / category.
 *   2. Picks a semantically relevant Lucide icon per tool (explicit overrides,
 *      then token keywords, then an unused fallback from a large pool).
 *   3. Writes `public/icons/<category>/<slug>.svg` (stroke colour #2563EB).
 *   4. Writes `public/icons/<category>/<category>.svg` category icons.
 *   5. Rewrites every definition's `icon` field to `/icons/<category>/<slug>.svg`.
 *   6. Writes `public/icons/ICON_SOURCES.md` attribution.
 *
 * The source SVG geometry is read from `node_modules/lucide-react/dist/esm/icons/<name>.mjs`
 * (no network access needed). Existing files under `Leadtools/icons/` are left untouched.
 *
 * Usage (from Leadtools/):  node scripts/generate-real-icons.mjs
 */

import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, 'src', 'tools');
const LUCIDE_DIR = path.join(ROOT, 'node_modules', 'lucide-react', 'dist', 'esm', 'icons');
const PUBLIC_ICONS = path.join(ROOT, 'public', 'icons');
const STROKE = '#2563EB';

const EXPLICIT = {
  // existing special slugs
  'base64': 'binary',
  'regex-tester': 'regex',
  'hash-generator': 'hash',
  'jwt-decoder': 'key-round',
  'sql-formatter': 'database',
  'json-formatter': 'braces',
  'json-to-typescript': 'file-code',
  'csv-json-converter': 'table',
  'xml-formatter': 'file-code',
  'yaml-json-converter': 'file-cog',
  'html-entity-encoder': 'code-xml',
  'chmod-calculator': 'shield-check',
  'cron-generator': 'clock',
  'keycode-inspector': 'keyboard',
  'code-minifier': 'minimize-2',
  'code-to-image': 'image',
  'prompt-enhancer': 'wand-sparkles',
  'user-agent-parser': 'monitor-smartphone',
  'http-header-analyzer': 'file-text',
  'curl-to-fetch-converter': 'arrow-left-right',
  'gitignore-generator': 'file-x',
  'number-base-converter': 'binary',
  'roi-calculator': 'trending-up',
  'profit-margin-calculator': 'chart-pie',
  'profit-loss-calculator': 'chart-column',
  'loan-emi-calculator': 'banknote',
  'sip-calculator': 'piggy-bank',
  'gst-calculator': 'receipt-text',
  'sales-tax-calculator': 'receipt',
  'salary-calculator': 'wallet',
  'inflation-calculator': 'trending-up',
  'crypto-profit-calculator': 'bitcoin',
  'pregnancy-due-date-calculator': 'baby',
  'tdee-calculator': 'flame',
  'bmi-calculator': 'weight',
  'steps-to-distance': 'footprints',
  'aov': 'calculator',
  'gpa-calculator': 'graduation-cap',
  'scientific-calculator': 'sigma',
  'average-calculator': 'chart-line',
  'percentage-calculator': 'percent',
  'tip-calculator': 'hand-coins',
  'discount-calculator': 'badge-percent',
  'dice-roller': 'dices',
  'age-calculator': 'cake',
  'fuel-cost-calculator': 'fuel',
  'date-difference-calculator': 'calendar-range',
  'timestamp-converter': 'clock-3',
  'timezone-converter': 'globe',
  'alarm-clock-timer': 'alarm-clock',
  'birthday-calculator': 'cake',
  'countdown-timer': 'timer',
  'color-contrast-checker': 'contrast',
  'color-converter': 'swatch-book',
  'color-generator': 'palette',
  'color-palette-extractor': 'pipette',
  'color-palette-generator': 'swatch-book',
  'binary-text-converter': 'binary',
  'braille-translator': 'braille',
  'currency-converter': 'coins',
  'data-size-converter': 'hard-drive',
  'html-to-markdown': 'file-text',
  'morse-code-translator': 'radio',
  'number-to-words': 'spell-check',
  'roman-numeral-converter': 'landmark',
  'rot13-encoder': 'lock-keyhole',
  'srt-to-vtt-converter': 'captions',
  'unit-converter': 'ruler',
  'metronome': 'timer',
  'piano-chords': 'piano',
  'tap-bpm': 'activity',
  'text-to-speech': 'volume-2',
  'tone-generator': 'audio-waveform',
  'voice-to-text': 'mic',
  'audio-speed-changer': 'gauge',
  'audio-trimmer': 'scissors',
  'price-estimator': 'calculator',
  'resume-cv-builder': 'contact',
  'invoice-generator': 'receipt-text',
  'assignment-writing-helper': 'notebook-pen',
  'handwriting-generator': 'pen-line',
  'barcode-generator': 'barcode',
  'bulk-qr-generator': 'qr-code',
  'password-generator': 'key-round',
  'qr-code-generator': 'qr-code',
  'random-name-picker': 'shuffle',
  'random-number-generator': 'dice-5',
  'utm-builder': 'link',
  'uuid-generator': 'fingerprint',
  'keyword-density-analyzer': 'search-check',
  'keyword-density-checker': 'search-check',
  'keyword-idea-generator': 'lightbulb',
  'ok': 'check',
  'seo': 'search',
  'meta-tag-generator': 'tags',
  'og-generator': 'share-2',
  'robots-txt-generator': 'bot',
  'serp-preview': 'search',
  'serp-pixel-checker': 'ruler',
  'sitemap-generator': 'list-tree',
  'twitter-card-preview': 'twitter',
  'url-cleaner': 'link-2',
  'hreflang-generator': 'languages',
  'hashtag-generator': 'hash',
  'heading-structure-analyzer': 'heading-1',
  'canonical-tag-checker': 'link',
  'llms-txt-generator': 'bot',
  'language-detector': 'languages',
  'rtl-text-formatter': 'text-align-end',
  'unicode-text-inspector': 'type',
  'arabic-diacritics-remover': 'languages',
  'broken-link-checker': 'unlink-2',
  'redirect-checker': 'corner-up-right',
  'indexability-checker': 'file-check',
  'password-strength': 'shield-check',
  'hmac-generator': 'key-round',
  'youtube-tag-generator': 'youtube',
  'social-video-downloader-helper': 'download',
  'bulk-email-generator': 'mails',
  'ai-article-writer': 'newspaper',
  'ai-bio-generator': 'user-round-pen',
  'ai-business-name-generator': 'building-2',
  'ai-code-assistant': 'bot',
  'ai-content-detector': 'scan-text',
  'ai-email-subject-line-generator': 'mail',
  'ai-excel-formula-generator': 'file-spreadsheet',
  'ai-faq-schema-generator': 'circle-help',
  'ai-humanizer': 'pen-line',
  'ai-presentation-generator': 'presentation',
  'ai-prompt-generator': 'sparkles',
  'ai-social-hook-generator': 'megaphone',
  'ai-sql-regex-generator': 'database-zap',
  'ai-story-generator': 'book-open',
  'geo-aeo-optimizer': 'globe',
  'youtube-summarizer': 'youtube',
  'aeo-answer-readiness': 'circle-check',
  'aeo-faq-builder': 'list-checks',
  'direct-answer-snapshot': 'zap',
  'geo-entity-prompt-tester': 'building-2',
  'geo-citation-prompt-tester': 'quote',
  'ai-search-readiness-checklist': 'clipboard-check',
  'video-to-frames': 'film',
  'video-to-jpg': 'image',
  'video-to-png': 'image-down',
  'video-compressor': 'minimize-2',
  'video-trimmer': 'scissors',
  'video-quality-checker': 'badge-check',
  'video-to-gif': 'clapperboard',
  'gif-to-mp4': 'clapperboard',
  'rotate-video': 'rotate-cw',
  'reverse-video': 'undo-2',
  'video-speed-changer': 'gauge',
  'mute-video': 'volume-x',
  'screen-recorder': 'video',
  'crop-video': 'crop',
  'video-to-mp4': 'clapperboard',
  'mp4-to-mp3': 'music',
  'cut-video': 'scissors',
  'pomodoro-timer': 'timer',
  'stl-viewer': 'box',
  'sprint-retro-board': 'notebook-pen',
  'coin-flip': 'circle-dollar-sign',
  'signature-pad': 'signature',
  'online-stopwatch': 'stopwatch',
  'typing-speed-test': 'keyboard',
  'bulk-rename': 'file-pen',
  'bulk-rename-files': 'file-pen',
  'image-compressor': 'minimize-2',
  'sketch-canvas': 'paintbrush',
  'aspect-ratio-calculator': 'ratio',
  'image-cropper': 'crop',
  'svg-to-png': 'file-image',
  'favicon-generator': 'star',
  'meme-generator': 'laugh',
  'image-filters': 'sliders-horizontal',
  'ascii-art-generator': 'type',
  'png-to-jpg': 'image',
  'png-to-webp': 'image-up',
  'jpg-to-png': 'images',
  'jpg-to-webp': 'image-up',
  'webp-to-png': 'images',
  'webp-to-jpg': 'image',
  'png-to-ico': 'app-window',
  'jpg-to-ico': 'app-window',
  'webp-to-ico': 'app-window',
  'image-to-pdf': 'file-text',
  'image-resizer': 'scaling',
  'image-size-checker': 'ruler',
  'image-combiner': 'combine',
  'image-comparator': 'git-compare',
  'image-background-remover': 'eraser',
  'gif-maker': 'film',
  'exif-remover': 'image-off',
  'image-to-datauri': 'file-code',
  'jpg-to-pdf': 'file-text',
  'avif-to-jpg': 'image',
  'heic-to-jpg': 'image',
  'bmp-to-png': 'image',
  'bulk-image-converter': 'images',
  'bulk-image-watermarker': 'stamp',
  'bulk-image-cropper': 'crop',
  'bulk-image-resizer': 'scaling',
  'bulk-image-compressor': 'minimize-2',
  'passport-photo-maker': 'id-card',
  'view-metadata': 'info',
  'lottie-to-gif': 'film',
  'pdf-merge-split': 'combine',
  'pdf-rotator': 'rotate-cw',
  'pdf-to-text': 'file-text',
  'pdf-watermark': 'stamp',
  'pdf-to-image': 'file-image',
  'crop-pdf': 'crop',
  'pdf-page-numberer': 'list-ordered',
  'protect-pdf': 'shield-check',
  'pdf-metadata-editor': 'file-cog',
  'compress-pdf': 'minimize-2',
  'text-to-pdf': 'file-output',
  'word-counter': 'whole-word',
  'case-converter': 'case-sensitive',
  'text-diff': 'file-diff',
  'lorem-ipsum-generator': 'type',
  'slug-generator': 'link',
  'readability-calculator': 'book-open',
  'markdown-table-generator': 'table-2',
  'remove-duplicate-lines': 'copy-check',
  'find-replace': 'replace',
  'text-sorter': 'arrow-down-a-z',
  'whitespace-cleaner': 'sparkles',
  'text-repeater': 'repeat',
  'markdown-previewer': 'eye',
  'stylish-text-generator': 'sparkles',
  'text-extractor': 'scan-text',
  'slug-to-title-converter': 'heading',
  'bulk-find-replace': 'replace-all',
  'bulk-text-case-converter': 'case-sensitive',
  'remove-line-breaks': 'wrap-text',
  'bionic-reading-converter': 'glasses',
  'upside-down-text-generator': 'flip-vertical-2',
  'zalgo-glitch-text-generator': 'ghost',
  'json': 'braces',
  'code-editor': 'code',
  'sql': 'database',
  // Expansion wave 1 (2026-12-18)
  'kinetic-energy-calculator': 'orbit',
  'force-calculator': 'move',
  'density-calculator': 'box',
  'wavelength-frequency-calculator': 'waves',
  'molarity-calculator': 'flask-conical',
  'dilution-calculator': 'droplets',
  'ideal-gas-law-calculator': 'wind',
  'ph-calculator': 'test-tube',
  'ohms-law-calculator': 'zap',
  'voltage-divider-calculator': 'split',
  'resistor-color-code-calculator': 'rainbow',
  'led-resistor-calculator': 'flashlight',
  'concrete-volume-calculator': 'blocks',
  'brick-calculator': 'brick-wall',
  'slope-calculator': 'mountain',
  'rebar-weight-calculator': 'grip',
  'rental-yield-calculator': 'house',
  'cap-rate-calculator': 'badge-dollar-sign',
  'rent-to-income-ratio-calculator': 'wallet-minimal',
  'property-appreciation-calculator': 'line-chart',
  'quadratic-equation-solver': 'square-function',
  'gcd-lcm-calculator': 'divide',
  'prime-factorization-calculator': 'hash',
  'standard-deviation-calculator': 'chart-bar',
  'one-rep-max-calculator': 'dumbbell',
  'heart-rate-zones-calculator': 'heart-pulse',
  'running-pace-calculator': 'route',
  'body-fat-navy-calculator': 'scale',
};

// Ordered token → candidate icon names (all must exist in Lucide; existence is verified at runtime).
const TOKEN_ICONS = {
  'image': ['image', 'images', 'file-image', 'camera', 'aperture', 'gallery-horizontal'],
  'photo': ['image', 'camera', 'aperture'],
  'qr': ['qr-code', 'scan-qr-code', 'barcode'],
  'barcode': ['barcode', 'scan-barcode'],
  'pdf': ['file-text', 'file', 'book-open'],
  'csv': ['table', 'table-2', 'file-spreadsheet'],
  'json': ['braces', 'file-json', 'file-code'],
  'xml': ['file-code', 'code-xml'],
  'yaml': ['file-cog', 'file-text'],
  'sql': ['database', 'table'],
  'code': ['code', 'code-xml', 'terminal', 'file-code'],
  'regex': ['regex'],
  'hash': ['hash'],
  'base64': ['binary'],
  'jwt': ['key-round', 'key'],
  'url': ['link', 'link-2', 'external-link'],
  'text': ['type', 'text', 'align-left', 'whole-word'],
  'word': ['whole-word', 'spell-check', 'type'],
  'words': ['spell-check', 'type'],
  'markdown': ['file-text', 'md'],
  'html': ['code-xml', 'file-code'],
  'css': ['palette', 'paintbrush', 'brush'],
  'color': ['palette', 'swatch-book', 'pipette'],
  'palette': ['palette', 'swatch-book', 'pipette'],
  'contrast': ['contrast'],
  'font': ['type', 'case-sensitive'],
  'case': ['case-sensitive'],
  'audio': ['audio-lines', 'headphones', 'music', 'mic'],
  'music': ['music', 'audio-lines', 'disc-3'],
  'video': ['video', 'film', 'clapperboard'],
  'film': ['film', 'clapperboard'],
  'gif': ['film', 'clapperboard'],
  'mp4': ['clapperboard', 'film'],
  'mp3': ['music', 'audio-lines'],
  'braille': ['braille'],
  'morse': ['radio'],
  'timestamp': ['clock-3', 'clock'],
  'timezone': ['globe', 'earth'],
  'clock': ['clock', 'alarm-clock', 'timer'],
  'timer': ['timer', 'hourglass', 'alarm-clock'],
  'alarm': ['alarm-clock', 'bell-ring'],
  'countdown': ['timer', 'hourglass'],
  'date': ['calendar', 'calendar-days', 'calendar-range'],
  'calendar': ['calendar', 'calendar-days'],
  'birthday': ['cake'],
  'age': ['cake'],
  'calculator': ['calculator'],
  'percentage': ['percent'],
  'profit': ['trending-up', 'chart-column'],
  'margin': ['chart-pie', 'chart-column'],
  'loan': ['banknote', 'landmark'],
  'emi': ['banknote', 'landmark'],
  'roi': ['trending-up', 'chart-line'],
  'salary': ['wallet', 'banknote'],
  'tax': ['receipt-text', 'receipt'],
  'gst': ['receipt-text'],
  'discount': ['badge-percent', 'percent'],
  'interest': ['trending-up', 'percent'],
  'inflation': ['trending-up'],
  'crypto': ['bitcoin'],
  'dice': ['dices', 'dice-5'],
  'roller': ['dices'],
  'coin': ['circle-dollar-sign', 'coins'],
  'flip': ['refresh-cw'],
  'bmi': ['weight', 'scale'],
  'tdee': ['flame'],
  'pregnancy': ['baby'],
  'fuel': ['fuel'],
  'gas': ['fuel', 'flame'],
  'water': ['droplets', 'droplet', 'glass-water'],
  'steps': ['footprints'],
  'distance': ['route', 'ruler'],
  'gpa': ['graduation-cap'],
  'scientific': ['sigma', 'calculator'],
  'average': ['chart-line', 'sigma'],
  'tip': ['hand-coins'],
  'password': ['key-round', 'lock-keyhole', 'lock'],
  'strength': ['dumbbell', 'shield-check'],
  'security': ['shield-check', 'shield'],
  'hmac': ['key-round'],
  'random': ['shuffle', 'dices'],
  'name': ['shuffle', 'user-round'],
  'uuid': ['fingerprint-pattern', 'fingerprint'],
  'generator': ['wand-sparkles', 'sparkles'],
  'converter': ['arrow-left-right', 'repeat'],
  'converter2': ['arrow-up-down'],
  'compress': ['minimize-2'],
  'compressor': ['minimize-2'],
  'resize': ['scaling'],
  'resizer': ['scaling'],
  'crop': ['crop'],
  'cropper': ['crop'],
  'rotate': ['rotate-cw', 'rotate-ccw'],
  'rotator': ['rotate-cw'],
  'split': ['split', 'scissors'],
  'merge': ['combine', 'git-merge'],
  'combine': ['combine'],
  'watermark': ['stamp'],
  'watermarker': ['stamp'],
  'stamp': ['stamp'],
  'filters': ['sliders-horizontal', 'filter'],
  'filter': ['filter', 'sliders-horizontal'],
  'metadata': ['info', 'file-cog'],
  'remover': ['eraser', 'trash-2'],
  'extractor': ['pipette', 'scan-text'],
  'picker': ['pipette', 'mouse-pointer-click'],
  'ascii': ['type'],
  'art': ['palette', 'brush', 'paintbrush'],
  'meme': ['laugh'],
  'sketch': ['paintbrush', 'pen-tool'],
  'canvas': ['paintbrush', 'frame'],
  'favicon': ['star'],
  'icon': ['app-window'],
  'passport': ['id-card'],
  'metadata2': ['info'],
  'lottie': ['film'],
  'exif': ['image-off', 'image'],
  'datauri': ['file-code'],
  'heic': ['image'],
  'avif': ['image'],
  'bmp': ['image'],
  'png': ['image', 'images', 'file-image'],
  'jpg': ['image', 'images', 'file-image'],
  'jpeg': ['image', 'images', 'file-image'],
  'webp': ['image', 'images', 'file-image'],
  'ico': ['app-window'],
  'svg': ['shapes', 'file-code'],
  'pdf2': ['file-text'],
  'prompt': ['sparkles', 'wand-sparkles', 'message-square-text'],
  'ai': ['bot', 'sparkles', 'brain'],
  'bot': ['bot'],
  'humanizer': ['pen-line'],
  'detector': ['scan-text', 'search-check'],
  'writer': ['pen-line', 'newspaper'],
  'article': ['newspaper', 'file-text'],
  'bio': ['user-round-pen', 'contact'],
  'business': ['briefcase', 'building-2'],
  'brand': ['badge', 'sparkles'],
  'email': ['mail', 'mails'],
  'mail': ['mail', 'mails'],
  'subject': ['mail', 'at-sign'],
  'excel': ['file-spreadsheet'],
  'formula': ['function-square', 'sigma'],
  'faq': ['circle-help', 'list-checks'],
  'schema': ['file-code', 'blocks'],
  'presentation': ['presentation'],
  'social': ['share-2', 'megaphone'],
  'hook': ['megaphone', 'anchor'],
  'story': ['book-open'],
  'youtube': ['youtube'],
  'summarizer': ['file-text', 'scroll-text'],
  'seo': ['search', 'trending-up'],
  'meta': ['tags'],
  'og': ['share-2'],
  'robots': ['bot'],
  'serp': ['search'],
  'pixel': ['ruler', 'grid-3x3'],
  'sitemap': ['list-tree', 'network'],
  'twitter': ['twitter'],
  'card': ['credit-card'],
  'canonical': ['link'],
  'hreflang': ['languages'],
  'hashtag': ['hash'],
  'heading': ['heading-1', 'heading'],
  'llms': ['bot'],
  'language': ['languages'],
  'languages': ['languages'],
  'rtl': ['text-align-end'],
  'unicode': ['type'],
  'arabic': ['languages'],
  'diacritics': ['languages'],
  'broken': ['unlink-2', 'unlink'],
  'link': ['link', 'link-2'],
  'redirect': ['corner-up-right', 'route'],
  'indexability': ['file-check', 'search-check'],
  'checker': ['circle-check', 'clipboard-check'],
  'audit': ['clipboard-check', 'search-check'],
  'keyword': ['tag', 'search'],
  'keywords': ['tags'],
  'density': ['chart-column', 'percent'],
  'idea': ['lightbulb'],
  'ideas': ['lightbulb'],
  'youtube2': ['youtube'],
  'tag': ['tags', 'tag'],
  'bulk': ['layers', 'copy'],
  'rename': ['file-pen'],
  'resume': ['contact', 'file-user'],
  'cv': ['contact'],
  'invoice': ['receipt-text'],
  'price': ['calculator', 'tags'],
  'estimator': ['calculator'],
  'assignment': ['notebook-pen'],
  'handwriting': ['pen-line'],
  'education': ['graduation-cap'],
  'file': ['file'],
  'files': ['files'],
  'zip': ['file-archive'],
  'archive': ['archive'],
  'encrypt': ['lock'],
  'decrypt': ['lock-open'],
  'protect': ['shield-check'],
  'qr2': ['qr-code'],
  'scanner': ['scan-line'],
  'reader': ['book-open'],
  'viewer': ['eye'],
  'preview': ['eye'],
  'markdown2': ['file-text'],
  'table': ['table-2'],
  'list': ['list'],
  'sorter': ['arrow-down-a-z'],
  'sort': ['arrow-down-a-z'],
  'duplicate': ['copy-check'],
  'remove': ['eraser', 'trash-2'],
  'line': ['wrap-text'],
  'breaks': ['wrap-text'],
  'whitespace': ['sparkles'],
  'cleaner': ['sparkles', 'eraser'],
  'repeater': ['repeat'],
  'repeat': ['repeat'],
  'diff': ['file-diff'],
  'compare': ['git-compare'],
  'comparator': ['git-compare'],
  'extract': ['scan-text'],
  'extractor2': ['scan-text'],
  'stylish': ['sparkles'],
  'bionic': ['glasses'],
  'upside': ['flip-vertical-2'],
  'down': ['flip-vertical-2', 'arrow-down'],
  'zalgo': ['ghost'],
  'glitch': ['ghost'],
  'lorem': ['type'],
  'ipsum': ['type'],
  'slug': ['link'],
  'title': ['heading'],
  'readability': ['book-open'],
  'typing': ['keyboard'],
  'speed': ['gauge'],
  'test': ['circle-check'],
  'boss': ['swords'],
  'chat': ['message-square-text'],
  'message': ['message-square-text'],
  'echo': ['audio-lines'],
  'voice': ['mic'],
  'speech': ['volume-2', 'mic'],
  'tts': ['volume-2'],
  'transcribe': ['mic'],
  'transcriber': ['mic'],
  'trim': ['scissors'],
  'trimmer': ['scissors'],
  'cut': ['scissors'],
  'metronome': ['timer'],
  'piano': ['piano'],
  'chords': ['music'],
  'bpm': ['activity'],
  'tap': ['hand'],
  'tone': ['audio-waveform'],
  'oscilloscope': ['activity'],
  'screen': ['monitor'],
  'recorder': ['video', 'circle-dot'],
  'frames': ['film'],
  'quality': ['badge-check'],
  'reverse': ['undo-2'],
  'mute': ['volume-x'],
  'stl': ['box'],
  'board': ['kanban'],
  'retro': ['notebook-pen'],
  'signature': ['signature'],
  'stopwatch': ['stopwatch'],
  'pomodoro': ['timer'],
  'sprint': ['kanban'],
  'typing2': ['keyboard'],
  'image2': ['image'],
  'ratio': ['ratio'],
  'aspect': ['ratio'],
  'size': ['ruler'],
  'checker2': ['ruler'],
  'source': ['code'],
  'out': ['code'],
  'event': ['calendar'],
  'tutorial': ['book-open'],
  'guide': ['book-open'],
  'course': ['graduation-cap'],
  'quiz': ['circle-help'],
  'flashcard': ['layers'],
  'flashcards': ['layers'],
  'notes': ['notebook-pen'],
  'note': ['notebook-pen'],
  'planner': ['calendar-check'],
  'plan': ['clipboard-list'],
  'tracker': ['activity'],
  'track': ['activity'],
  'todo': ['list-todo'],
  'task': ['list-checks'],
  'checklist': ['list-checks'],
  'progress': ['trending-up'],
  'goal': ['target'],
  'target': ['target'],
  'score': ['award'],
  'scorer': ['award'],
  'rating': ['star'],
  'review': ['star'],
  'feedback': ['message-square'],
  'comment': ['message-square'],
  'comments': ['messages-square'],
  'emoji': ['smile'],
  'emojis': ['smile'],
  'joke': ['laugh'],
  'jokes': ['laugh'],
  'comedy': ['laugh', 'smile'],
  'letter': ['mail'],
  'letters': ['mail'],
  'request': ['send'],
  'requesting': ['send'],
  'application': ['clipboard-list'],
  'submit': ['upload', 'send'],
  'country': ['globe', 'earth'],
  'countries': ['globe', 'earth'],
  'city': ['building-2', 'map-pin'],
  'cities': ['building-2', 'map-pin'],
  'topic': ['lightbulb', 'shuffle'],
  'pick': ['mouse-pointer-click', 'shuffle'],
  'picker2': ['mouse-pointer-click'],
  'history': ['history', 'clock'],
  'artifacts': ['boxes', 'package'],
  'artifact': ['boxes', 'package'],
  'cli': ['terminal', 'square-terminal'],
  'gui': ['app-window', 'layout-template'],
  'commands': ['terminal', 'command'],
  'command': ['terminal', 'command'],
  'plugin': ['puzzle'],
  'plugins': ['puzzle'],
  'mcp': ['plug', 'blocks'],
  'open': ['unlock', 'book-open'],
  'source2': ['git-branch'],
  'assets': ['package', 'boxes'],
  'asset': ['package', 'boxes'],
  'wooden': ['axe', 'tree-pine'],
  'wood': ['axe', 'tree-pine'],
  'construction': ['hard-hat', 'construction'],
  'welding': ['flame', 'zap'],
  'weld': ['flame', 'zap'],
  'engineer': ['hard-hat', 'wrench'],
  'engineering': ['hard-hat', 'wrench'],
  'electrical': ['zap', 'plug-zap'],
  'electric': ['zap', 'plug-zap'],
  'civil': ['building-2', 'hard-hat'],
  'physics': ['atom', 'orbit'],
  'chemical': ['flask-conical', 'test-tube'],
  'chemistry': ['flask-conical', 'test-tube'],
  'bio': ['dna', 'microscope'],
  'biology': ['dna', 'microscope'],
  'food': ['utensils', 'apple', 'salad'],
  'kitchen': ['chef-hat', 'utensils'],
  'house': ['house', 'home'],
  'home': ['house', 'home'],
  'real': ['house', 'building-2'],
  'estate': ['house', 'building-2'],
  'rental': ['key-round', 'house'],
  'rent': ['key-round', 'house'],
  'mortgage': ['house', 'landmark'],
  'property': ['house', 'building-2'],
  'gym': ['dumbbell'],
  'fitness': ['dumbbell', 'heart-pulse'],
  'diet': ['salad', 'apple'],
  'calorie': ['flame'],
  'macro': ['pie-chart'],
  'macros': ['pie-chart'],
  'fitness2': ['dumbbell'],
  'washing': ['washing-machine'],
  'laundry': ['washing-machine'],
  'windows': ['app-window', 'panels-top-left'],
  'window': ['app-window'],
  'appliances': ['plug', 'refrigerator'],
  'appliance': ['plug', 'refrigerator'],
  'dustbins': ['trash-2', 'recycle'],
  'bin': ['trash-2', 'recycle'],
  'clothes': ['shirt'],
  'clothing': ['shirt'],
  'appearance': ['shirt', 'glasses'],
  'relationship': ['heart-handshake', 'heart'],
  'friends': ['users', 'handshake'],
  'friendship': ['handshake', 'users'],
  'divorced': ['heart-crack', 'heart-off'],
  'divorce': ['heart-crack', 'heart-off'],
  'lawyers': ['gavel', 'scale'],
  'lawyer': ['gavel', 'scale'],
  'legal': ['scale', 'gavel'],
  'court': ['landmark', 'gavel'],
  'rules': ['list-checks', 'scroll-text'],
  'army': ['shield', 'medal'],
  'military': ['shield', 'medal'],
  'guns': ['crosshair', 'shield-alert'],
  'gun': ['crosshair', 'shield-alert'],
  'fighter': ['swords', 'shield'],
  'fight': ['swords'],
  'defense': ['shield', 'shield-check'],
  'martial': ['swords', 'medal'],
  'arts': ['palette', 'brush'],
  'art2': ['palette'],
  'creations': ['sparkles', 'wand-sparkles'],
  'creative': ['sparkles', 'wand-sparkles'],
  'prompt2': ['message-square-text'],
  'quality2': ['badge-check'],
  'marketing': ['megaphone'],
  'campaign': ['megaphone', 'target'],
  'lead': ['target', 'users'],
  'analytics': ['chart-column', 'chart-line'],
  'charts': ['chart-column'],
  'chart': ['chart-column'],
  'data': ['database', 'table-2'],
  'scraping': ['spider', 'scan-line'],
  'scrapping': ['spider', 'scan-line'],
  'api': ['plug', 'network'],
  'testing': ['flask-conical', 'circle-check'],
  'database': ['database'],
  'cloud': ['cloud'],
  'server': ['server'],
  'hosting': ['server', 'cloud'],
  'email2': ['mail'],
  'campaign2': ['megaphone'],
  'presentation2': ['presentation'],
  'design': ['palette', 'pen-tool'],
  'ui': ['layout-template', 'mouse-pointer-click'],
  'ux': ['layout-template', 'mouse-pointer-click'],
  'research': ['search', 'microscope'],
  'finance': ['wallet', 'coins'],
  'ecommerce': ['shopping-cart'],
  'automation': ['workflow', 'zap'],
  'project': ['kanban', 'clipboard-list'],
  'management': ['kanban', 'briefcase'],
  'productivity': ['zap', 'check-circle'],
  'personal': ['user'],
  'skills': ['award', 'graduation-cap'],
  'skill': ['award', 'graduation-cap'],
  'tools': ['wrench'],
  'tool': ['wrench'],
  'web': ['globe'],
  'website': ['globe'],
  'industrial': ['factory'],
  'industry': ['factory'],
  'commercial': ['store', 'briefcase'],
  'services': ['handshake', 'concierge-bell'],
  'service': ['handshake', 'concierge-bell'],
  'education2': ['graduation-cap'],
  'physical': ['dumbbell', 'heart-pulse'],
  '3d': ['cuboid', 'box'],
  '2d': ['square', 'layout-grid'],
  'mathematics': ['sigma', 'pi'],
  'math': ['sigma', 'pi'],
  'maths': ['sigma', 'pi'],
};

const FALLBACK_POOL = [
  'wrench', 'settings', 'sparkles', 'layers', 'box', 'package', 'puzzle', 'component', 'blocks',
  'grid-3x3', 'layout-grid', 'sliders-horizontal', 'file-text', 'book-open', 'lightbulb', 'zap',
  'activity', 'rocket', 'star', 'award', 'trophy', 'target', 'flag', 'compass', 'map', 'globe',
  'clock', 'calendar', 'message-square', 'mail', 'link', 'share-2', 'download', 'upload',
  'refresh-cw', 'repeat', 'shuffle', 'circle-check', 'info', 'circle-help', 'shield', 'lock',
  'key-round', 'hash', 'binary', 'code', 'terminal', 'database', 'server', 'cloud', 'cpu',
  'monitor', 'smartphone', 'camera', 'image', 'video', 'music', 'mic', 'volume-2', 'headphones',
  'pen-tool', 'pencil', 'ruler', 'scissors', 'copy', 'clipboard', 'folder', 'file', 'archive',
  'recycle', 'leaf', 'sprout', 'flame', 'droplets', 'wind', 'sun', 'moon', 'thermometer',
  'heart-pulse', 'dumbbell', 'footprints', 'bike', 'car', 'plane', 'ship', 'truck', 'home',
  'building-2', 'factory', 'store', 'warehouse', 'shopping-cart', 'receipt', 'wallet', 'coins',
  'banknote', 'piggy-bank', 'percent', 'calculator', 'sigma', 'infinity', 'divide', 'equal',
  'plus', 'minus', 'function-square', 'radical', 'shapes', 'triangle', 'circle', 'square',
  'hexagon', 'diamond', 'crop', 'scan', 'aperture', 'focus', 'palette', 'brush', 'paintbrush',
  'paint-roller', 'stamp', 'id-card', 'contact', 'user', 'users', 'baby', 'utensils', 'chef-hat',
  'apple', 'carrot', 'cup-soda', 'coffee', 'wine', 'beer', 'martini', 'pizza', 'sandwich',
  'salad', 'cookie', 'cake-slice', 'ice-cream-bowl', 'refrigerator', 'washing-machine',
  'microwave', 'oven', 'fan', 'plug', 'plug-zap', 'battery', 'cable', 'wifi', 'radio',
  'satellite', 'telescope', 'microscope', 'atom', 'dna', 'flask-conical', 'test-tube', 'syringe',
  'pill', 'stethoscope', 'bandage', 'bone', 'brain', 'eye', 'ear', 'hand', 'handshake', 'gavel',
  'scale', 'landmark', 'briefcase', 'graduation-cap', 'backpack', 'newspaper', 'scroll-text',
  'feather', 'highlighter', 'eraser', 'type', 'heading-1', 'quote', 'languages', 'globe-lock',
  'earth', 'map-pin', 'route', 'signpost', 'fence', 'hammer', 'drill', 'axe', 'shovel',
  'brick-wall', 'construction', 'hard-hat', 'traffic-cone', 'tractor', 'forklift', 'crane',
  'container', 'boxes', 'package-open', 'combine', 'split', 'git-branch', 'git-merge',
  'square-terminal', 'command', 'keyboard', 'mouse', 'bug', 'circuit-board', 'memory-stick',
  'hard-drive', 'network', 'bot', 'gamepad-2', 'dices', 'medal', 'party-popper', 'gift', 'smile',
  'laugh', 'heart', 'thumbs-up', 'wand-sparkles', 'orbit', 'radar', 'gauge', 'waves', 'tornado',
  'cloud-lightning', 'rainbow', 'umbrella', 'shirt', 'glasses', 'watch', 'gem', 'crown',
  'swords', 'shield-check', 'shield-alert', 'crosshair', 'webhook', 'cog', 'filter',
];

function parseField(source, field) {
  return new RegExp(`\\b${field}:\\s*['"]([^'"]+)['"]`).exec(source)?.[1];
}

async function walkDefinitions(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkDefinitions(full, out);
    else if (entry.name.endsWith('.definition.ts')) out.push(full);
  }
  return out;
}

async function nodesToSvg(iconName, nodes) {
  const inner = nodes
    .map(([tag, attrs]) => {
      const attrsStr = Object.entries(attrs)
        .filter(([key]) => key !== 'key')
        .map(([key, value]) => `${key}="${String(value).replace(/"/g, '&quot;')}"`)
        .join(' ');
      return `  <${tag}${attrsStr ? ` ${attrsStr}` : ''} />`;
    })
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${STROKE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-icon="${iconName}">\n${inner}\n</svg>\n`;
}

async function readLucideSvg(name, depth = 0, originalName = name) {
  if (depth > 5) throw new Error(`Too many re-exports for lucide icon "${name}"`);
  const file = path.join(LUCIDE_DIR, `${name}.mjs`);
  const source = await readFile(file, 'utf8');
  // Some icons are aliases that re-export another icon file. Preserve the
  // originally requested name so distinct aliases do not collapse into
  // identical SVG content (which would trip the unique-icon validation).
  const reexport = /export\s*\{\s*default\s*\}\s*from\s*['"]\.\/([^'"]+)\.mjs['"]/.exec(source);
  if (reexport) return readLucideSvg(reexport[1], depth + 1, originalName);
  const match = /const __iconData = (\{[\s\S]*?\});\s*\n/.exec(source);
  if (!match) throw new Error(`Could not parse lucide icon data for "${name}"`);
  const data = new Function(`return (${match[1]});`)();
  if (!data || !Array.isArray(data.node)) throw new Error(`Invalid lucide icon data for "${name}"`);
  return nodesToSvg(originalName, data.node);
}

async function main() {
  const files = await walkDefinitions(TOOLS_DIR);
  const available = new Set(
    (await readdir(LUCIDE_DIR))
      .filter((name) => name.endsWith('.mjs') && name !== 'index.mjs')
      .map((name) => name.replace(/\.mjs$/, '')),
  );

  const used = new Set();
  const records = [];

  // Pre-parse definitions and reserve explicit icons first so new/key tools
  // get their intended glyphs before generic tools fill the pool.
  const parsed = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const slug = parseField(source, 'slug');
    const category = parseField(source, 'category');
    if (slug && category) parsed.push({ file, slug, category });
  }
  const reservedBySlug = new Map();
  const reservedIcons = new Set();
  for (const { slug } of parsed) {
    const preferred = EXPLICIT[slug];
    if (preferred && available.has(preferred) && !reservedIcons.has(preferred)) {
      reservedBySlug.set(slug, preferred);
      reservedIcons.add(preferred);
    }
  }
  // Reserve explicit icons up front so later (non-reserved) tools never steal them.
  for (const iconName of reservedIcons) used.add(iconName);

  const pickUnused = (candidates) => {
    for (const name of candidates) {
      if (name && available.has(name) && !used.has(name)) {
        used.add(name);
        return name;
      }
    }
    return null;
  };

  for (const { file, slug, category } of parsed) {
    let iconName = null;
    if (reservedBySlug.has(slug)) {
      iconName = reservedBySlug.get(slug);
      used.add(iconName);
    }

    if (!iconName) {
      const tokens = slug.split('-').filter((t) => t.length > 1);
      const ordered = [...tokens].sort((a, b) => b.length - a.length);
      for (const token of ordered) {
        const list = TOKEN_ICONS[token];
        if (list) {
          iconName = pickUnused(list);
          if (iconName) break;
        }
      }
    }

    if (!iconName) {
      // deterministic offset so fallbacks are spread across the pool
      const offset = parseInt(crypto.createHash('sha1').update(slug).digest('hex').slice(0, 6), 16) % FALLBACK_POOL.length;
      for (let i = 0; i < FALLBACK_POOL.length && !iconName; i++) {
        const candidate = FALLBACK_POOL[(offset + i) % FALLBACK_POOL.length];
        if (available.has(candidate) && !used.has(candidate)) {
          used.add(candidate);
          iconName = candidate;
        }
      }
    }

    if (!iconName) {
      for (const candidate of [...available].sort()) {
        if (!used.has(candidate)) { used.add(candidate); iconName = candidate; break; }
      }
    }

    if (!iconName) throw new Error(`No available Lucide icon for ${slug}`);
    if (!available.has(iconName)) throw new Error(`Resolved icon "${iconName}" for ${slug} is not in lucide-react`);
    records.push({ file, slug, category, iconName });
  }

  // Write tool icons
  for (const rec of records) {
    const svg = await readLucideSvg(rec.iconName);
    const dir = path.join(PUBLIC_ICONS, rec.category);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${rec.slug}.svg`), svg, 'utf8');
  }

  // Category icons (one per active category present in definitions)
  const categories = [...new Set(records.map((r) => r.category))].sort();
  const CATEGORY_ICONS = {
    image: 'image', developer: 'code', calculators: 'calculator', text: 'type', ai: 'bot',
    video: 'clapperboard', seo: 'search', converters: 'arrow-left-right', pdf: 'file-text',
    audio: 'audio-lines', productivity: 'zap', generators: 'wand-sparkles', 'date-time': 'calendar-clock',
    color: 'palette', business: 'briefcase', marketing: 'megaphone', translation: 'languages',
    aeo_tools: 'circle-help', education: 'graduation-cap', geo_tools: 'globe',
    website_auditing: 'clipboard-check', keyword_research: 'search', security: 'shield-check',
    physics: 'atom', chemical: 'flask-conical', electrical_engineer: 'zap', civil_engineer: 'hard-hat',
    real_estate: 'house', mathematics: 'sigma', physical_fitness: 'dumbbell',
    diet_control: 'salad', gym: 'dumbbell', data_scrapping: 'scan-line', industrial: 'factory',
  };
  const catFallback = ['folder', 'folder-open', 'bookmark', 'flag', 'grid-3x3', 'layers'];
  for (const category of categories) {
    let iconName = CATEGORY_ICONS[category];
    if (!iconName || !available.has(iconName)) {
      iconName = catFallback.find((name) => available.has(name)) ?? 'folder';
    }
    const dir = path.join(PUBLIC_ICONS, category);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${category}.svg`), await readLucideSvg(iconName), 'utf8');
  }

  // Rewrite definition icon fields
  let updated = 0;
  for (const rec of records) {
    const source = await readFile(rec.file, 'utf8');
    const newIcon = `/icons/${rec.category}/${rec.slug}.svg`;
    const next = source.replace(/(\bicon:\s*)['"][^'"]+['"]/, `$1'${newIcon}'`);
    if (next !== source) {
      await writeFile(rec.file, next, 'utf8');
      updated += 1;
    }
  }

  await writeFile(
    path.join(PUBLIC_ICONS, 'ICON_SOURCES.md'),
    [
      '# Tool icon sources',
      '',
      'Per-tool and category icons in this folder are generated from **Lucide**',
      '(https://lucide.dev, ISC License) via `scripts/generate-real-icons.mjs`.',
      'Each tool maps to a distinct Lucide glyph; the stroke colour is used as-is (`#2563EB`).',
      'The original generated placeholder set remains archived under `Leadtools/icons/`.',
      '',
    ].join('\n'),
    'utf8',
  );

  const hashGroups = new Map();
  for (const rec of records) {
    const svg = await readFile(path.join(PUBLIC_ICONS, rec.category, `${rec.slug}.svg`));
    const h = crypto.createHash('sha1').update(svg).digest('hex');
    if (!hashGroups.has(h)) hashGroups.set(h, []);
    hashGroups.get(h).push(rec.slug);
  }
  const duplicates = [...hashGroups.values()].filter((g) => g.length > 1);

  console.log(JSON.stringify({
    definitions: records.length,
    iconsWritten: records.length,
    categories: categories.length,
    definitionsUpdated: updated,
    duplicateIconGroups: duplicates.length,
  }, null, 2));
  if (duplicates.length) {
    console.error('Duplicate icon content groups:', duplicates);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
