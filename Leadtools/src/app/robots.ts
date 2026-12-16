import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_URL;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // API routes are private. The tools directory exposes client-side
        // search only via a query string, which should not be crawled as
        // separate pages.
        disallow: ['/api/', '/*?q='],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/images/', '/badge.svg', '/Leadtools_tab_logo.png'],
      },
    ],
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      `${baseUrl}/feed.xml`,
    ],
    host: baseUrl,
  };
}
