'use client';

import React from 'react';
import Image from 'next/image';

interface ToolIconProps {
  icon: string;
  size?: number;
  alt?: string;
}

export default function ToolIcon({ icon, size = 24, alt = 'Tool icon' }: ToolIconProps) {
  return (
    <div className="flex items-center justify-center">
      <Image
        src={icon}
        alt={alt}
        width={size}
        height={size}
        className="rounded object-contain"
        unoptimized={false}
      />
    </div>
  );
}
