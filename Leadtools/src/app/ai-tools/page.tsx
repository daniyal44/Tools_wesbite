import { Metadata } from 'next';
import { AIToolsClient } from './ai-tools-client';
import { AI_TOOLS_DATABASE } from '@/lib/ai-directory/database';
import { AI_CATEGORIES } from '@/lib/ai-directory/categories';
import { clampDescription } from '@/lib/seo/meta';
import { SITE_NAME, SITE_LOGO, SITE_URL, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: `AI Tools Directory — ${AI_TOOLS_DATABASE.length} AI Tools & Pricing | ${SITE_NAME}`,
  description:
    clampDescription(`Browse ${AI_TOOLS_DATABASE.length} AI tools across ${AI_CATEGORIES.length} categories. Compare pricing models, features and limitations, and open each vendor's official site.`),
  alternates: {
    canonical: '/ai-tools',
  },
  openGraph: {
    title: `AI Tools Directory — AI Tools & Pricing | ${SITE_NAME}`,
    description:
        clampDescription(`Browse ${AI_TOOLS_DATABASE.length} AI products with pricing, features and limitations. Listing details are compiled from public information; confirm them with the vendor.`),
    url: '/ai-tools',
    type: 'website',
    siteName: SITE_NAME,
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} AI Tools Directory — ${AI_TOOLS_DATABASE.length} AI Tools`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `AI Tools Directory — AI Tools & Pricing | ${SITE_NAME}`,
    description: `${AI_TOOLS_DATABASE.length} AI tools with pricing, features and limitations.`,
    images: [SITE_LOGO],
  },
  other: {
    'image': SITE_LOGO,
  },
};

export default function AIToolsPage() {
  const directorySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Tools Directory & Discovery Hub',
    description: `Catalog of ${AI_TOOLS_DATABASE.length}+ top artificial intelligence tools and free in-browser utilities across 23 specialized categories.`,
    url: absoluteUrl('/ai-tools'),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE_LOGO),
      caption: `${SITE_NAME} AI Tools Directory`,
      width: 1200,
      height: 630,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }}
      />
      <AIToolsClient initialTools={AI_TOOLS_DATABASE} categories={AI_CATEGORIES} />
    </div>
  );
}
