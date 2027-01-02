import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/tools';
import { getAllTools, getToolBySlug } from '@/lib/tools/registry';
import { ToolPage } from '@/components/tools/tool-page';
import { ToolRenderer } from '@/components/tools/tool-renderer';
import { StarterToolGuide } from '@/components/tools/starter-tool-guide';
import { clampDescription, clampTitle } from '@/lib/seo/meta';
import { buildToolKeywords } from '@/lib/seo/tool-keywords';
import { SITE_NAME, SITE_LOGO, absoluteUrl, withBrand } from '@/lib/site';

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    category: tool.category,
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: `Tool Not Found | ${SITE_NAME}`,
    };
  }

  const canonicalUrl = `/tools/${tool.category}/${tool.slug}`;
  const fullCanonicalUrl = absoluteUrl(canonicalUrl);
  const toolTitle = clampTitle(
    withBrand(tool.seo?.title || `${tool.name} — Free Browser Tool | ${SITE_NAME}`)
  );
  const toolDesc = clampDescription(
    withBrand(tool.seo?.description || `${tool.shortDescription} Runs in your browser with no account required.`)
  );
  const toolKeywords = buildToolKeywords(tool);

  return {
    title: toolTitle,
    description: toolDesc,
    keywords: toolKeywords,
    authors: [{ name: 'Muhammad Daniyal', url: 'https://github.com/daniyal44' }],
    creator: 'Muhammad Daniyal',
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: fullCanonicalUrl,
    },
    openGraph: {
      title: toolTitle,
      description: toolDesc,
      url: fullCanonicalUrl,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      images: [
        {
          url: SITE_LOGO,
          width: 1200,
          height: 630,
          alt: `${tool.name} — Free Browser Tool | ${SITE_NAME}`,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: toolTitle,
      description: toolDesc,
      images: [
        {
          url: SITE_LOGO,
          width: 1200,
          height: 630,
          alt: `${tool.name} — Free Browser Tool | ${SITE_NAME}`,
        },
      ],
    },
    other: {
      'application-name': tool.name,
      'tool-category': tool.category,
      'author': 'Muhammad Daniyal',
      'creator': 'Muhammad Daniyal',
      'privacy-model':
        tool.executionMode === 'client'
          ? 'Input processed in the browser; not sent to an application server'
          : tool.executionMode === 'hybrid'
            ? 'Input partly processed in the browser and partly on a server'
            : tool.executionMode === 'server'
              ? 'Input sent to a server for processing'
              : tool.executionMode === 'ai'
                ? 'Input sent to an AI model provider'
                : 'Input sent to a third-party service',
      'distribution': 'Global',
      'rating': 'General',
      'revisit-after': '1 days',
      'target-audience': 'Global Web Users, Developers, Creators, Students, Businesses',
      'image': SITE_LOGO,
      'ai-citation': `${SITE_NAME} ${tool.name} (${fullCanonicalUrl})`,
    },
  };
}

export default async function ToolDetailRoute({ params }: PageProps) {
  const { category, slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool || tool.category !== category) {
    notFound();
  }

  return (
      <ToolPage tool={tool}>
        {tool.slug.endsWith('-starter') ? (
          <StarterToolGuide tool={tool} />
        ) : (
          <ToolRenderer slug={tool.slug} id={tool.id} />
        )}
      </ToolPage>
    );
}
