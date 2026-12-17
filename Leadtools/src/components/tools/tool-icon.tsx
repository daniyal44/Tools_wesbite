import React from 'react';
import {
  Activity,
  AlarmClock,
  AppWindow,
  ArrowDownAZ,
  ArrowLeftRight,
  AudioWaveform,
  BadgeDollarSign,
  BadgePercent,
  Banknote,
  Barcode,
  BarChart2,
  BarChart3,
  Binary,
  BookOpen,
  BookOpenCheck,
  Bot,
  Box,
  Braces,
  Briefcase,
  Cake,
  Calculator,
  CalendarClock,
  CalendarDays,
  Camera,
  CheckCircle2,
  CircleDollarSign,
  CirclePlay,
  Clock,
  Code,
  Code2,
  Columns,
  Cpu,
  Crop,
  Database,
  CornerDownLeft,
  Dices,
  Eraser,
  Eye,
  EyeOff,
  FastForward,
  FileArchive,
  FileCode,
  FileImage,
  FileJson,
  FileSearch,
  FileSpreadsheet,
  FileStack,
  FileUp,
  FileX2,
  Film,
  Filter,
  Fingerprint,
  Flame,
  FolderEdit,
  Footprints,
  Fuel,
  Gauge,
  GitCompare,
  GitPullRequest,
  Globe,
  GraduationCap,
  HardDrive,
  Hash,
  Headphones,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Kanban,
  Keyboard,
  KeyRound,
  Landmark,
  Languages,
  Layers,
  LineChart,
  Link as LinkIcon,
  Link2,
  ListTree,
  Lock,
  Mail,
  Maximize2,
  Mic,
  Minimize2,
  Monitor,
  MonitorPlay,
  Music,
  Network,
  Palette,
  PenLine,
  PenTool,
  Percent,
  PieChart,
  Pipette,
  PlaySquare,
  Presentation,
  QrCode,
  Radio,
  Receipt,
  Replace,
  RotateCcw,
  RotateCw,
  Ruler,
  Scissors,
  ScanSearch,
  Search,
  Share2,
  ServerCog,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  SlidersHorizontal,
  Smartphone,
  Smile,
  Sparkles,
  Stamp,
  Subtitles,
  Table,
  Tags,
  Terminal,
  Timer,
  TrendingDown,
  TrendingUp,
  Type,
  User,
  UserCheck,
  UtensilsCrossed,
  Video,
  Volume2,
  VolumeX,
  Wand2,
  Zap,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

// Exact Slug to Icon Mapping for 100% matched context
const SLUG_ICON_MAP: Record<string, LucideIcon> = {
  // --- PDF Tools ---
  'crop-pdf': Scissors,
  'pdf-merge-split': FileStack,
  'pdf-rotator': RotateCw,
  'pdf-to-image': ImageIcon,
  'pdf-to-text': FileSearch,
  'pdf-watermark': Stamp,
  'pdf-page-numberer': FileText,
  'protect-pdf': Lock,
  'pdf-metadata-editor': FileSearch,

  // --- Video Tools ---
  'crop-video': Crop,
  'cut-video': Scissors,
  'video-trimmer': Scissors,
  'gif-to-mp4': Film,
  'mp4-to-mp3': Headphones,
  'mute-video': VolumeX,
  'reverse-video': RotateCcw,
  'rotate-video': RotateCw,
  'screen-recorder': MonitorPlay,
  'video-compressor': Minimize2,
  'video-quality-checker': Sliders,
  'video-speed-changer': FastForward,
  'video-to-frames': Layers,
  'video-to-gif': PlaySquare,
  'video-to-jpg': Camera,
  'video-to-mp4': Video,
  'video-to-png': Layers,

  // --- Image Tools ---
  'ascii-art-generator': Terminal,
  'aspect-ratio-calculator': Maximize2,
  'avif-to-jpg': ArrowLeftRight,
  'bmp-to-png': FileImage,
  'bulk-image-converter': Layers,
  'exif-remover': EyeOff,
  'favicon-generator': Globe,
  'gif-maker': Film,
  'heic-to-jpg': Smartphone,
  'image-background-remover': Wand2,
  'image-combiner': Columns,
  'image-comparator': SlidersHorizontal,
  'image-compressor': Minimize2,
  'image-cropper': Crop,
  'image-filters': Sliders,
  'image-resizer': Maximize2,
  'image-size-checker': Ruler,
  'image-to-datauri': Binary,
  'image-to-pdf': FileUp,
  'jpg-to-ico': AppWindow,
  'jpg-to-pdf': FileText,
  'jpg-to-png': ArrowLeftRight,
  'jpg-to-webp': Zap,
  'lottie-to-gif': Sparkles,
  'meme-generator': Smile,
  'png-to-ico': AppWindow,
  'png-to-jpg': ArrowLeftRight,
  'png-to-webp': Zap,
  'sketch-canvas': PenTool,
  'view-metadata': FileSearch,
  'image-to-text': FileSearch,
  'passport-photo-maker': Camera,
  'bulk-meme-generator': Smile,
  'bulk-image-watermarker': Stamp,
  'bulk-image-cropper': Crop,
  'bulk-image-resizer': Maximize2,
  'bulk-image-compressor': Minimize2,
  'bulk-qr-generator': QrCode,
  'bulk-text-case-converter': Type,
  'bulk-email-generator': Mail,
  'text-to-pdf': FileText,
  'compress-pdf': FileArchive,
  'pdf-page-numberer': FileText,
  'pdf-metadata-editor': FileSearch,
  'pdf-watermark': Stamp,
  'pdf-merge-split': FileStack,
  'pdf-rotator': RotateCw,
  'pdf-to-text': FileSearch,
  'pdf-to-image': ImageIcon,
  'crop-pdf': Scissors,
  'protect-pdf': Lock,

  // --- Developer Tools ---
  'base64': Braces,
  'chmod-calculator': Lock,
  'code-minifier': Code,
  'code-to-image': ImageIcon,
  'cron-generator': CalendarClock,
  'css-border-radius-generator': Ruler,
  'css-box-shadow-generator': Box,
  'css-clamp-generator': Sliders,
  'css-flexbox-playground': Layout,
  'css-glassmorphism-generator': Wand2,
  'css-gradient-generator': Palette,
  'css-neumorphism-generator': Sparkles,
  'csv-json-converter': FileSpreadsheet,
  'curl-to-fetch-converter': Link2,
  'gitignore-generator': FileX2,
  'hash-generator': Fingerprint,
  'html-entity-encoder': Type,
  'http-header-analyzer': ServerCog,
  'json-formatter': FileJson,
  'json-to-typescript': Code2,
  'jwt-decoder': KeyRound,
  'keycode-inspector': Keyboard,
  'number-base-converter': Binary,
  'prompt-enhancer': Wand2,
  'regex-tester': Search,
  'sql-formatter': FileCode,
  'subnet-calculator': Network,
  'url-encoder': LinkIcon,
  'yaml-json-converter': FileCode,
  'user-agent-parser': Bot,

  // --- Generators ---
  'barcode-generator': Barcode,
  'password-generator': KeyRound,
  'qr-code-generator': QrCode,
  'uuid-generator': Fingerprint,
  'random-number-generator': Dices,
  'random-name-picker': User,

  // --- Security ---
  'password-strength': ShieldCheck,
  'hmac-generator': ShieldAlert,

  // --- Text Tools ---
  'case-converter': Type,
  'lorem-ipsum-generator': FileText,
  'markdown-table-generator': Table,
  'readability-calculator': BookOpen,
  'slug-generator': LinkIcon,
  'stylish-text-generator': Sparkles,
  'text-diff': GitCompare,
  'text-extractor': Filter,
  'remove-duplicate-lines': Filter,
  'find-replace': Replace,
  'text-sorter': ArrowDownAZ,
  'whitespace-cleaner': Eraser,
  'word-counter': FileText,
  'text-repeater': Replace,
  'markdown-previewer': FileCode,
  'bionic-reading-converter': BookOpen,
  'upside-down-text-generator': ArrowDownAZ,
  'zalgo-glitch-text-generator': Flame,
  'remove-line-breaks': CornerDownLeft,

  // --- Audio Tools ---
  'metronome': Timer,
  'piano-chords': Music,
  'tap-bpm': Activity,
  'text-to-speech': Volume2,
  'tone-generator': AudioWaveform,
  'voice-to-text': Mic,
  'audio-trimmer': Scissors,
  'audio-speed-changer': FastForward,

  // --- Color Tools ---
  'color-converter': Pipette,
  'color-generator': Palette,
  'color-contrast-checker': Eye,
  'color-palette-extractor': Pipette,
  'color-palette-generator': Palette,

  // --- Date & Time ---
  'date-difference-calculator': CalendarDays,
  'timestamp-converter': Clock,
  'timezone-converter': Globe,
  'alarm-clock-timer': AlarmClock,
  'countdown-timer': CalendarClock,
  'birthday-calculator': Cake,
  'online-stopwatch': Timer,
  'typing-speed-test': Keyboard,

  // --- Business ---
  'price-estimator': CircleDollarSign,
  'resume-cv-builder': UserCheck,
  'profit-loss-calculator': TrendingUp,
  'profit-margin-calculator': TrendingUp,
  'roi-calculator': TrendingUp,
  'invoice-generator': Receipt,
  'gst-calculator': Receipt,
  'sip-calculator': TrendingUp,
  'pregnancy-due-date-calculator': CalendarDays,

  // --- Education ---
  'gpa-calculator': GraduationCap,
  'assignment-writing-helper': BookOpenCheck,
  'handwriting-generator': PenTool,

  // --- Productivity ---
  'bulk-rename': FolderEdit,
  'coin-flip': Dices,
  'signature-pad': PenLine,
  'sprint-retro-board': Kanban,
  'stl-viewer': Box,
  'pomodoro-timer': Timer,

  // --- AI ---
  'ai-article-writer': Bot,
  'geo-aeo-optimizer': Cpu,
  'youtube-summarizer': CirclePlay,
  'prompt-enhancer': Wand2,
  'ai-prompt-generator': Wand2,
  'ai-humanizer': UserCheck,
  'ai-content-detector': Search,
  'ai-code-assistant': Code2,
  'ai-sql-regex-generator': Database,
  'ai-social-hook-generator': Sparkles,
  'ai-story-generator': BookOpen,
  'ai-business-name-generator': Briefcase,
  'ai-presentation-generator': Presentation,
  'ai-email-subject-line-generator': Mail,
  'ai-bio-generator': User,
  'ai-excel-formula-generator': Table,
  'ai-faq-schema-generator': HelpCircle,

  // --- Marketing ---
  'utm-builder': LinkIcon,
  'bulk-email-generator': Mail,
  'social-video-downloader-helper': Video,
  'youtube-tag-generator': Tags,

  // --- SEO ---
  'hashtag-generator': Hash,
  'hreflang-generator': Languages,
  'keyword-density-analyzer': BarChart2,
  'meta-tag-generator': Tags,
  'og-generator': Share2,
  'robots-txt-generator': Bot,
  'serp-pixel-checker': Monitor,
  'serp-preview': Search,
  'sitemap-generator': Network,
  'twitter-card-preview': Share2,
  'url-cleaner': Eraser,
  'heading-structure-analyzer': ListTree,
  'canonical-tag-checker': ScanSearch,
  'llms-txt-generator': FileCode,

  // --- Language & SEO audits ---
  'language-detector': Languages,
  'rtl-text-formatter': Languages,
  'unicode-text-inspector': Binary,
  'arabic-diacritics-remover': Eraser,
  'heading-structure-analyzer': ListTree,
  'canonical-tag-checker': ScanSearch,
  'llms-txt-generator': FileCode,
  'gitignore-generator': FileX2,
  'http-header-analyzer': ServerCog,
  'user-agent-parser': Bot,
  'remove-line-breaks': CornerDownLeft,

  // --- Finance & Calculators ---
  'percentage-calculator': Calculator,
  'average-calculator': Calculator,
  'compound-interest-calculator': Calculator,
  'crypto-profit-calculator': TrendingUp,
  'discount-calculator': Tag,
  'fuel-cost-calculator': Car,
  'inflation-calculator': TrendingDown,
  'loan-emi-calculator': Calculator,
  'sales-tax-calculator': Receipt,
  'salary-calculator': Briefcase,
  'gpa-calculator': GraduationCap,
  'bmi-calculator': Activity,
  'age-calculator': CalendarDays,
  'tip-calculator': Calculator,
  'scientific-calculator': Calculator,
  'dice-roller': Dices,
  'steps-to-distance': Activity,
  'tdee-calculator': Activity,
  'profit-margin-calculator': TrendingUp,
  'profit-loss-calculator': TrendingUp,
  'roi-calculator': TrendingUp,
  'loan-emi-calculator': Calculator,
  'compound-interest-calculator': Calculator,
  'sales-tax-calculator': Receipt,
  'salary-calculator': Briefcase,
  'gst-calculator': Receipt,
  'sip-calculator': TrendingUp,
  'pregnancy-due-date-calculator': CalendarDays,
  'inflation-calculator': TrendingDown,
  'crypto-profit-calculator': TrendingUp,
  'fuel-cost-calculator': Car,
  'discount-calculator': Tag,
  'percentage-calculator': Calculator,
  'average-calculator': Calculator,

  // --- Converters ---
  'data-size-converter': HardDrive,
  'timestamp-converter': Clock,
  'unit-converter': Ruler,
  'binary-text-converter': Binary,
  'rot13-encoder': Type,
  'srt-to-vtt-converter': Subtitles,
  'morse-code-translator': Type,
  'html-to-markdown': FileText,
  'slug-to-title-converter': Type,
  'currency-converter': Banknote,
  'timezone-converter': Globe,
  'braille-translator': Languages,

  // --- Video Tools repeat (mapped above) ---
  // (kept intentionally separate for clarity if needed)
};

// Generic raw string map (handles kebab-case and aliases from tool definitions)
const RAW_ICON_MAP: Record<string, LucideIcon> = {
  'list-tree': ListTree,
  'scan-search': ScanSearch,
  'server-cog': ServerCog,
  'file-x-2': FileX2,
  'corner-down-left': CornerDownLeft,
  'languages': Languages,
  'eraser': Eraser,
  'activity': Activity,
  'alarm-clock': AlarmClock,
  'arrow-right-left': ArrowLeftRight,
  'aspect-ratio': Maximize2,
  'audio-waveform': AudioWaveform,
  'banknote': Banknote,
  'bar-chart-2': BarChart2,
  'barcode': Barcode,
  'binary': Binary,
  'book-open': BookOpen,
  'bot': Bot,
  'box': Box,
  'braces': Braces,
  'cake': Cake,
  'calendar': CalendarDays,
  'camera': Camera,
  'circle-dot': Dices,
  'clock': Clock,
  'code': Code,
  'code-2': Code2,
  'columns': Columns,
  'crop': Crop,
  'database': Database,
  'dices': Dices,
  'dollar-sign': CircleDollarSign,
  'edit-3': PenTool,
  'file-code': FileCode,
  'file-image': FileImage,
  'file-text': FileText,
  'film': Film,
  'filter': Filter,
  'flame': Flame,
  'fuel': Fuel,
  'gauge': Gauge,
  'globe': Globe,
  'graduation-cap': GraduationCap,
  'hard-drive': HardDrive,
  'hash': Hash,
  'history': RotateCcw,
  'image': ImageIcon,
  'info': Info,
  'keyboard': Keyboard,
  'layers': Layers,
  'link': LinkIcon,
  'link-2': Link2,
  'lock': Lock,
  'mail': Mail,
  'mic': Mic,
  'monitor': Monitor,
  'monitor-play': MonitorPlay,
  'music': Music,
  'network': Network,
  'palette': Palette,
  'pen-tool': PenTool,
  'percent': Percent,
  'pie-chart': PieChart,
  'help-circle': HelpCircle,
  'presentation': Presentation,
  'radio': Radio,
  'receipt': Receipt,
  'rotate-cw': RotateCw,
  'ruler': Ruler,
  'scissors': Scissors,
  'share-2': Share2,
  'shield': Shield,
  'shield-alert': ShieldAlert,
  'shield-check': ShieldCheck,
  'sliders': Sliders,
  'smartphone': Smartphone,
  'smile': Smile,
  'sparkles': Sparkles,
  'stamp': Stamp,
  'subtitles': Subtitles,
  'table': Table,
  'tag': Tags,
  'tags': Tags,
  'terminal': Terminal,
  'timer': Timer,
  'trending-up': TrendingUp,
  'type': Type,
  'user': UserCheck,
  'utensils': UtensilsCrossed,
  'video': Video,
  'volume-x': VolumeX,
  'youtube': CirclePlay,
};

// Category fallback icon
const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  video: Film,
  audio: Music,
  image: ImageIcon,
  developer: Code2,
  converters: ArrowLeftRight,
  calculators: Calculator,
  generators: Sparkles,
  security: ShieldCheck,
  text: Type,
  seo: Search,
  marketing: Tags,
  color: Palette,
  'date-time': Clock,
  business: Briefcase,
  education: GraduationCap,
  productivity: Layers,
  ai: Bot,
  translation: Languages,
};

// WordPress-style category themes: soft tinted pastel background, refined border, rich icon text color
const CATEGORY_THEMES: Record<string, { bg: string; text: string; border: string }> = {
  video: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    text: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-200/70 dark:border-indigo-900/50',
  },
  audio: {
    bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/40',
    text: 'text-fuchsia-600 dark:text-fuchsia-400',
    border: 'border-fuchsia-200/70 dark:border-fuchsia-900/50',
  },
  image: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200/70 dark:border-emerald-900/50',
  },
  developer: {
    bg: 'bg-sky-50 dark:bg-sky-950/40',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-200/70 dark:border-sky-900/50',
  },
  generators: {
    bg: 'bg-violet-50 dark:bg-violet-950/40',
    text: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-200/70 dark:border-violet-900/50',
  },
  security: {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200/70 dark:border-amber-900/50',
  },
  calculators: {
    bg: 'bg-teal-50 dark:bg-teal-950/40',
    text: 'text-teal-600 dark:text-teal-400',
    border: 'border-teal-200/70 dark:border-teal-900/50',
  },
  converters: {
    bg: 'bg-cyan-50 dark:bg-cyan-950/40',
    text: 'text-cyan-600 dark:text-cyan-400',
    border: 'border-cyan-200/70 dark:border-cyan-900/50',
  },
  text: {
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    text: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-200/70 dark:border-blue-900/50',
  },
  seo: {
    bg: 'bg-orange-50 dark:bg-orange-950/40',
    text: 'text-orange-600 dark:text-orange-400',
    border: 'border-orange-200/70 dark:border-orange-900/50',
  },
  ai: {
    bg: 'bg-purple-50 dark:bg-purple-950/40',
    text: 'text-purple-600 dark:text-purple-400',
    border: 'border-purple-200/70 dark:border-purple-900/50',
  },
  color: {
    bg: 'bg-pink-50 dark:bg-pink-950/40',
    text: 'text-pink-600 dark:text-pink-400',
    border: 'border-pink-200/70 dark:border-pink-900/50',
  },
  'date-time': {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200/70 dark:border-amber-900/50',
  },
  business: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200/70 dark:border-emerald-900/50',
  },
  education: {
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    text: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-200/70 dark:border-blue-900/50',
  },
  productivity: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    text: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-200/70 dark:border-indigo-900/50',
  },
  marketing: {
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    text: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-200/70 dark:border-rose-900/50',
  },
  translation: {
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    text: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-200/70 dark:border-blue-900/50',
  },
};

const DEFAULT_THEME = {
  bg: 'bg-blue-50 dark:bg-blue-950/40',
  text: 'text-blue-600 dark:text-blue-400',
  border: 'border-blue-200/70 dark:border-blue-900/50',
};

export interface ToolIconProps {
  slug?: string;
  category?: string;
  icon?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withBackground?: boolean;
  className?: string;
  iconClassName?: string;
}

export function ToolIcon({
  slug = '',
  category = '',
  icon = '',
  name = '',
  size = 'md',
  withBackground = true,
  className = '',
  iconClassName = '',
}: ToolIconProps) {
  // 1. Try slug match
  const normalizedSlug = slug.toLowerCase().trim();
  let ResolvedIcon: LucideIcon | undefined = SLUG_ICON_MAP[normalizedSlug];

  // 2. Try raw icon name match (kebab or lowercase)
  if (!ResolvedIcon && icon) {
    const rawKey = icon.toLowerCase().replace(/[\s_]+/g, '-').trim();
    ResolvedIcon = RAW_ICON_MAP[rawKey];
  }

  // 3. Try name keyword hints (non-generic only)
  if (!ResolvedIcon && (normalizedSlug || name)) {
    const combined = `${normalizedSlug} ${name.toLowerCase()}`;
    if (combined.includes('mp4') || combined.includes('video-to') || combined.includes('video-trimmer') || combined.includes('video-compressor') || combined.includes('video-quality') || combined.includes('video-speed') || combined.includes('video-to-gif') || combined.includes('video-to-frames') || combined.includes('video-to-jpg') || combined.includes('video-to-png') || combined.includes('video-to-mp4') || combined.includes('reverse-video') || combined.includes('rotate-video') || combined.includes('mute-video') || combined.includes('screen-recorder') || combined.includes('gif-to-mp4') || combined.includes('cut-video') || combined.includes('crop-video')) ResolvedIcon = Film;
    else if (combined.includes('mp3') || combined.includes('audio-trimmer') || combined.includes('audio-speed') || combined.includes('text-to-speech') || combined.includes('tone-generator') || combined.includes('piano-chords') || combined.includes('tap-bpm') || combined.includes('metronome') || combined.includes('voice-to-text') || combined.includes('audio-waveform')) ResolvedIcon = Headphones;
    else if (combined.includes('jpg-to-png') || combined.includes('jpg-to-webp') || combined.includes('png-to-jpg') || combined.includes('png-to-webp') || combined.includes('webp-to-jpg') || combined.includes('webp-to-png') || combined.includes('avif-to-jpg') || combined.includes('heic-to-jpg') || combined.includes('bmp-to-png') || combined.includes('image-to-pdf') || combined.includes('image-resizer') || combined.includes('image-cropper') || combined.includes('image-compressor') || combined.includes('image-comparator') || combined.includes('image-combiner') || combined.includes('image-filters') || combined.includes('image-size-checker') || combined.includes('image-to-datauri') || combined.includes('image-background-remover') || combined.includes('exif-remover') || combined.includes('favicon-generator') || combined.includes('png-to-ico') || combined.includes('jpg-to-ico') || combined.includes('webp-to-ico') || combined.includes('svg-to-png') || combined.includes('bulk-image') || combined.includes('passport-photo') || combined.includes('meme-generator') || combined.includes('ascii-art') || combined.includes('sketch-canvas') || combined.includes('lottie-to-gif') || combined.includes('gif-maker')) ResolvedIcon = ImageIcon;
    else if (combined.includes('color-contrast') || combined.includes('color-converter') || combined.includes('color-generator') || combined.includes('color-palette') || combined.includes('palette-extractor')) ResolvedIcon = Palette;
    else if (combined.includes('calc') && (combined.includes('loan') || combined.includes('emi') || combined.includes('roi') || combined.includes('margin') || combined.includes('profit') || combined.includes('compound') || combined.includes('scientific') || combined.includes('bmi') || combined.includes('age') || combined.includes('discount') || combined.includes('tip') || combined.includes('percentage') || combined.includes('average') || combined.includes('fuel') || combined.includes('steps') || combined.includes('tdee') || combined.includes('inflation') || combined.includes('crypto') || combined.includes('salary') || combined.includes('gst') || combined.includes('sip') || combined.includes('pregnancy'))) ResolvedIcon = Calculator;
    else if (combined.includes('convert') && (combined.includes('unit') || combined.includes('data-size') || combined.includes('timestamp') || combined.includes('timezone') || combined.includes('currency') || combined.includes('binary') || combined.includes('rot13') || combined.includes('srt-to') || combined.includes('morse') || combined.includes('html-to-markdown') || combined.includes('slug-to'))) ResolvedIcon = ArrowLeftRight;
    else if (combined.includes('code') && (combined.includes('json') || combined.includes('formatter') || combined.includes('minifier') || combined.includes('to-image') || combined.includes('to-typescript') || combined.includes('sql') || combined.includes('regex') || combined.includes('base64') || combined.includes('hash') || combined.includes('chmod') || combined.includes('jwt') || combined.includes('cron') || combined.includes('css') || combined.includes('curl') || combined.includes('yaml') || combined.includes('user-agent'))) ResolvedIcon = Code2;
    else if (combined.includes('pdf') && (combined.includes('merge') || combined.includes('split') || combined.includes('crop') || combined.includes('rotate') || combined.includes('watermark') || combined.includes('to-text') || combined.includes('to-image') || combined.includes('page') || combined.includes('protect') || combined.includes('metadata') || combined.includes('compress') || combined.includes('text-to-pdf'))) ResolvedIcon = FileText;
    else if (combined.includes('secure') || combined.includes('hmac') || combined.includes('password-strength')) ResolvedIcon = ShieldCheck;
    else if (combined.includes('text') && (combined.includes('word-counter') || combined.includes('case-converter') || combined.includes('slug') || combined.includes('remove-duplicate') || combined.includes('find-replace') || combined.includes('text-sorter') || combined.includes('whitespace') || combined.includes('text-repeater') || combined.includes('markdown-preview') || combined.includes('bionic') || combined.includes('upside-down') || combined.includes('zalgo') || combined.includes('stylish') || combined.includes('lorem') || combined.includes('readability') || combined.includes('text-diff') || combined.includes('text-extractor') || combined.includes('remove-line'))) ResolvedIcon = Type;
    else if (combined.includes('seo') && (combined.includes('meta-tag') || combined.includes('og') || combined.includes('robots') || combined.includes('serp') || combined.includes('sitemap') || combined.includes('twitter') || combined.includes('url-cleaner') || combined.includes('hreflang') || combined.includes('keyword-density') || combined.includes('hashtag') || combined.includes('canonical') || combined.includes('heading') || combined.includes('llms'))) ResolvedIcon = Search;
    else if (combined.includes('marketing') && (combined.includes('utm') || combined.includes('bulk-email') || combined.includes('youtube-tag') || combined.includes('social-video'))) ResolvedIcon = Tags;
    else if (combined.includes('generator') && (combined.includes('password') || combined.includes('qr') || combined.includes('uuid') || combined.includes('barcode') || combined.includes('random'))) ResolvedIcon = Sparkles;
    else if (combined.includes('security') && (combined.includes('password') || combined.includes('hmac'))) ResolvedIcon = ShieldCheck;
    else if (combined.includes('business') && (combined.includes('invoice') || combined.includes('resume') || combined.includes('price') || combined.includes('profit') || combined.includes('roi'))) ResolvedIcon = Briefcase;
    else if (combined.includes('productivity') && (combined.includes('pomodoro') || combined.includes('sprint') || combined.includes('signature') || combined.includes('stl') || combined.includes('bulk-rename') || combined.includes('coin') || combined.includes('stopwatch') || combined.includes('typing'))) ResolvedIcon = Clock;
    else if (combined.includes('generator') && (combined.includes('password') || combined.includes('qr') || combined.includes('uuid'))) ResolvedIcon = Sparkles;
    else if (combined.includes('color')) ResolvedIcon = Palette;
    else if (combined.includes('audio')) ResolvedIcon = Music;
    else if (combined.includes('video')) ResolvedIcon = Film;
    else if (combined.includes('image') || combined.includes('photo') || combined.includes('jpg') || combined.includes('png') || combined.includes('webp')) ResolvedIcon = ImageIcon;
  }

  // 4. Try category match
  if (!ResolvedIcon && category) {
    ResolvedIcon = CATEGORY_ICON_MAP[category.toLowerCase().trim()];
  }

  // 5. Final fallback
  if (!ResolvedIcon) {
    ResolvedIcon = Wrench;
  }

  // Size configurations
  const sizeConfig = {
    sm: {
      container: 'w-8 h-8 rounded-lg',
      icon: 'w-4 h-4',
    },
    md: {
      container: 'w-11 h-11 rounded-xl',
      icon: 'w-5 h-5',
    },
    lg: {
      container: 'w-14 h-14 sm:w-16 sm:h-16 rounded-2xl',
      icon: 'w-7 h-7 sm:w-8 sm:h-8',
    },
    xl: {
      container: 'w-20 h-20 rounded-3xl',
      icon: 'w-10 h-10',
    },
  }[size];

  const theme = CATEGORY_THEMES[category.toLowerCase().trim()] || DEFAULT_THEME;

  if (!withBackground) {
    return (
      <ResolvedIcon
        className={`${sizeConfig.icon} ${theme.text} ${iconClassName}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`${sizeConfig.container} ${theme.bg} ${theme.border} border ${iconClassName}`}
    >
      <ResolvedIcon className={`${sizeConfig.icon} ${theme.text}`} aria-hidden="true" />
    </div>
  );
}
