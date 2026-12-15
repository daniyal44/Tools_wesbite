import type { MetadataRoute } from 'next';
import '@/tools';
import { getAllTools } from '@/lib/tools/registry';
import { SITE_NAME, SITE_ICON } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Every Useful Tool`,
    short_name: SITE_NAME,
    description: `${getAllTools().length} free browser tools for developers, creators, and professionals. Tool inputs are processed locally.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#2563eb',
    icons: [
      {
        src: SITE_ICON,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: SITE_ICON,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
