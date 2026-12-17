'use client';

import React from 'react';
import Image from 'next/image';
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

function isSvgPath(icon: string): boolean {
  return icon.endsWith('.svg') || icon.startsWith('@/icons/');
}

function getIconSize(size: number | 'sm' | 'md' | 'lg'): number {
  if (size === 'sm') return 24;
  if (size === 'md') return 32;
  if (size === 'lg') return 48;
  return typeof size === 'number' ? size : 24;
}

export function ToolIcon({ icon, size = 24, alt = 'Tool icon', className = '' }: ToolIconProps) {
  const numericSize = getIconSize(size);
  
  // If no icon provided, show fallback
  if (!icon) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <span className="text-sm font-bold uppercase">
          ?
        </span>
      </div>
    );
  }
  
  // If icon is an SVG path, render with next/image
  if (isSvgPath(icon)) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Image
          src={icon}
          alt={alt}
          width={numericSize}
          height={numericSize}
          className="rounded object-contain"
          unoptimized={false}
        />
      </div>
    );
  }
  
  // Otherwise treat as Lucide icon name
  const LucideComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ size: number; className?: string }>>)[icon];
  
  if (LucideComponent) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <LucideComponent size={numericSize} className="rounded object-contain" />
      </div>
    );
  }
  
  // Fallback: show first letter
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <span className="text-sm font-bold uppercase">
        {icon.charAt(0)}
      </span>
    </div>
  );
}
