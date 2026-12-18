'use client';

import React, { useEffect, useState } from 'react';
import * as LucideIcons from 'lucide-react';

interface ToolIconProps {
  icon?: string;
  size?: number | 'sm' | 'md' | 'lg';
  alt?: string;
  className?: string;
  slug?: string;
  category?: string;
  name?: string;
  withBackground?: boolean;
  [key: string]: unknown;
}

function getIconSize(size: number | 'sm' | 'md' | 'lg'): number {
  if (size === 'sm') return 24;
  if (size === 'md') return 32;
  if (size === 'lg') return 48;
  return typeof size === 'number' ? size : 24;
}

/**
 * Resolve a definition `icon` value into a public SVG URL.
 *
 * Accepts:
 *   - `@/icons/<category>/<slug>.svg` (legacy asset-alias form) → `/icons/<category>/<slug>.svg`
 *   - `/icons/...svg` or any absolute URL ending in `.svg`
 *   - `icons/...svg` → `/icons/...svg`
 * Returns null when the value is not an SVG path (i.e. it is a Lucide icon name).
 */
function resolveSvgPath(icon?: string, category?: string): string | null {
  if (icon) {
    if (icon.startsWith('@/icons/')) return `/${icon.slice(2)}`;
    if (/^https?:\/\//i.test(icon) && icon.endsWith('.svg')) return icon;
    if (icon.startsWith('/icons/') && icon.endsWith('.svg')) return icon;
    if (icon.startsWith('icons/') && icon.endsWith('.svg')) return `/${icon}`;
    if (icon.endsWith('.svg')) return icon.startsWith('/') ? icon : `/${icon}`;
  }
  if (!icon && category) return `/icons/${category}/${category}.svg`;
  return null;
}

type LucideComponent = React.ComponentType<{ size: number; className?: string }>;

const CATEGORY_FALLBACK_ICONS: Record<string, string[]> = {
  image: ['Image', 'Images', 'Camera', 'Aperture'],
  developer: ['Code', 'Terminal', 'Braces', 'FileCode'],
  calculators: ['Calculator', 'Percent', 'Sigma', 'Divide'],
  text: ['Type', 'FileText', 'AlignLeft', 'WholeWord'],
  ai: ['Bot', 'Sparkles', 'Brain', 'WandSparkles'],
  video: ['Video', 'Film', 'Clapperboard', 'Play'],
  seo: ['Search', 'TrendingUp', 'Tags', 'Globe'],
  converters: ['ArrowLeftRight', 'Repeat', 'RefreshCw', 'ArrowUpDown'],
  pdf: ['FileText', 'File', 'BookOpen', 'Files'],
  audio: ['AudioLines', 'Headphones', 'Music', 'Mic'],
  productivity: ['Zap', 'ListChecks', 'Clock', 'Timer'],
  generators: ['WandSparkles', 'KeyRound', 'QrCode', 'Shuffle'],
  'date-time': ['Calendar', 'Clock', 'Timer', 'AlarmClock'],
  color: ['Palette', 'Pipette', 'SwatchBook', 'Contrast'],
  business: ['Briefcase', 'Building2', 'Receipt', 'Wallet'],
  marketing: ['Megaphone', 'Share2', 'Mail', 'Target'],
  translation: ['Languages', 'Type', 'Globe', 'AlignEnd'],
  aeo_tools: ['CircleHelp', 'ListChecks', 'Zap', 'MessageSquareText'],
  education: ['GraduationCap', 'NotebookPen', 'BookOpen', 'PenLine'],
  geo_tools: ['Globe', 'Quote', 'Building2', 'ClipboardCheck'],
  website_auditing: ['ClipboardCheck', 'SearchCheck', 'Route', 'Unlink2'],
  keyword_research: ['Search', 'Tag', 'Lightbulb', 'Tags'],
  security: ['ShieldCheck', 'KeyRound', 'Lock', 'Fingerprint'],
  physics: ['Atom', 'Orbit', 'Waves', 'Move'],
  chemical: ['FlaskConical', 'TestTube', 'Droplets', 'Wind'],
  electrical_engineer: ['Zap', 'PlugZap', 'Lightbulb', 'Split'],
  civil_engineer: ['HardHat', 'Blocks', 'BrickWall', 'Mountain'],
  real_estate: ['House', 'Building2', 'KeyRound', 'TrendingUp'],
  mathematics: ['Sigma', 'SquareFunction', 'Divide', 'ChartBar'],
  physical_fitness: ['Dumbbell', 'HeartPulse', 'Footprints', 'Scale'],
};

const GENERIC_FALLBACK = ['Wrench', 'Settings', 'Sparkles', 'Layers', 'Box', 'Package'];

const STOP_TOKENS = new Set([
  'a', 'an', 'and', 'the', 'to', 'of', 'for', 'in', 'on', 'with', 'tool', 'tools',
  'online', 'free', 'calculator', 'generator', 'checker', 'analyzer', 'converter',
  'maker', 'builder', 'helper', 'app', 'web',
]);

let canonicalIconNames: string[] | null = null;
let canonicalIconsObj: Record<string, LucideComponent> | null = null;

function getCanonicalIcons(): { names: string[]; icons: Record<string, LucideComponent> } {
  if (canonicalIconNames && canonicalIconsObj) {
    return { names: canonicalIconNames, icons: canonicalIconsObj };
  }
  const lib = LucideIcons as unknown as Record<string, unknown>;
  const index = lib.icons as Record<string, LucideComponent> | undefined;
  const obj: Record<string, LucideComponent> =
    index && typeof index === 'object'
      ? index
      : Object.fromEntries(
          Object.entries(lib)
            .filter(([key, value]) => /^[A-Z]/.test(key) && key !== 'Icon' && value)
            .map(([key]) => [key, lib[key] as LucideComponent]),
        );
  const names = Object.keys(obj).sort();
  canonicalIconsObj = obj;
  canonicalIconNames = names;
  return { names, icons: obj };
}

function pascalToTokens(name: string): string[] {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/([a-zA-Z])([0-9])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Pick a deterministic, semantically-relevant Lucide icon for a tool slug.
 * Used as a runtime safety net when the static SVG asset is absent.
 */
function pickFallbackLucide(category?: string, slug?: string, name?: string): LucideComponent | null {
  const { names, icons } = getCanonicalIcons();
  const slugText = (slug || name || '').toLowerCase();
  const tokens = new Set(
    slugText
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length > 1 && !STOP_TOKENS.has(token)),
  );

  if (tokens.size > 0 && names.length > 0) {
    let bestScore = 0;
    const best: string[] = [];
    for (const iconName of names) {
      const iconTokens = pascalToTokens(iconName);
      let score = 0;
      for (const t of tokens) {
        if (iconTokens.includes(t)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best.length = 0;
        best.push(iconName);
      } else if (score === bestScore && score > 0) {
        best.push(iconName);
      }
    }
    if (best.length > 0 && bestScore > 0) {
      const chosen = best[hashString(slug || name || category || '') % best.length];
      if (icons[chosen]) return icons[chosen];
    }
  }

  // No semantic token match: pick deterministically from the full canonical
  // Lucide set by slug hash so different tools rarely share the same glyph.
  if (slug && names.length > 0) {
    const chosen = names[hashString(slug || name || category || '') % names.length];
    if (icons[chosen]) return icons[chosen];
  }

  // Category pool fallback, varied by slug, then generic pool.
  const lib = LucideIcons as unknown as Record<string, LucideComponent>;
  const pool = (category && CATEGORY_FALLBACK_ICONS[category]) || GENERIC_FALLBACK;
  const seed = slug || name || category || '';
  const start = hashString(seed) % pool.length;
  for (let i = 0; i < pool.length; i++) {
    const candidate = lib[pool[(start + i) % pool.length]];
    if (candidate) return candidate;
  }
  for (const candidateName of GENERIC_FALLBACK) {
    if (lib[candidateName]) return lib[candidateName];
  }
  return null;
}

export function ToolIcon({
  icon,
  size = 24,
  alt = 'Tool icon',
  className = '',
  category,
  slug,
  name,
}: ToolIconProps) {
  const numericSize = getIconSize(size);
  const svgPath = resolveSvgPath(icon, category);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [svgPath]);

  // SVG icon file (served from public/icons) — plain img avoids the Next
  // image optimizer rejecting SVGs while staying lazy-loaded. If the asset is
  // missing, fall back to a real Lucide glyph based on category + slug.
  if (svgPath && !imgFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgPath}
          alt={alt || (name ? `${name} icon` : 'Tool icon')}
          width={numericSize}
          height={numericSize}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="rounded object-contain"
        />
      </div>
    );
  }

  // Lucide icon name passed directly in the definition.
  let directLucide: LucideComponent | undefined;
  if (icon && !icon.endsWith('.svg')) {
    directLucide = (LucideIcons as unknown as Record<string, LucideComponent>)[icon];
  }

  if (directLucide) {
    const DirectLucide = directLucide;
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <DirectLucide size={numericSize} className="rounded object-contain" />
      </div>
    );
  }

  // Fallback: real Lucide glyph chosen from the category pool, varied per slug.
  const fallback = pickFallbackLucide(category, slug, name);
  if (fallback) {
    const FallbackIcon = fallback;
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <FallbackIcon size={numericSize} className="rounded object-contain" />
      </div>
    );
  }

  // Last resort: first letter.
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <span className="text-sm font-bold uppercase">
        {(name || category || icon || '?').charAt(0)}
      </span>
    </div>
  );
}
