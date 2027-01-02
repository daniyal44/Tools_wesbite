import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllTools, getToolBySlug } from '@/lib/tools/registry';
import { getArticle, getSubArticle } from '@/lib/blog';
import { absoluteUrl, SITE_NAME, SITE_LOGO } from '@/lib/site';

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
    section: string;
  }>;
}

const SECTIONS = ['guide', 'faq'] as const;
type Section = (typeof SECTIONS)[number];

function isStarter(tool: { slug: string }) {
  return tool.slug.endsWith('-starter');
}

function getSlugs(tool: { category: string }) {
  const subblog = tool.category.replace(/_/g, '-');
  const articleSlug = `${subblog}-intro`;
  return { subblog, articleSlug, subArticleSlug: 'quick-tips' };
}

export async function generateStaticParams() {
  const tools = getAllTools().filter(isStarter);
  return tools.flatMap((tool) =>
    SECTIONS.map((section) => ({
      category: tool.category,
      slug: tool.slug,
      section,
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug, section } = await params;
  const tool = getToolBySlug(slug);

  if (!tool || tool.category !== category || !isStarter(tool) || !SECTIONS.includes(section as Section)) {
    return { title: `Page Not Found | ${SITE_NAME}`, robots: { index: false, follow: false } };
  }

  const { subblog, articleSlug, subArticleSlug } = getSlugs(tool);
  const art =
    section === 'guide'
      ? await getArticle(subblog, articleSlug)
      : await getSubArticle(subblog, articleSlug, subArticleSlug);

  if (!art) {
    return { title: `Page Not Found | ${SITE_NAME}`, robots: { index: false, follow: false } };
  }

  const canonical = absoluteUrl(`/tools/${tool.category}/${tool.slug}/${section}`);
  const title = `${art.title} | ${SITE_NAME}`;
  const description = art.description;

  return {
    title,
    description,
    keywords: art.keywords,
    authors: [{ name: art.author, url: 'https://github.com/daniyal44' }],
    creator: art.author,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_US',
      publishedTime: art.publishedAt,
      modifiedTime: art.updatedAt ?? art.publishedAt,
      authors: [art.author],
      images: [{ url: SITE_LOGO, width: 1200, height: 630, alt: art.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE_LOGO],
    },
  };
}

export default async function StarterToolSubPage({ params }: PageProps) {
  const { category, slug, section } = await params;
  const tool = getToolBySlug(slug);

  if (!tool || tool.category !== category || !isStarter(tool) || !SECTIONS.includes(section as Section)) {
    notFound();
  }

  const { subblog, articleSlug, subArticleSlug } = getSlugs(tool);
  const art =
    section === 'guide'
      ? await getArticle(subblog, articleSlug)
      : await getSubArticle(subblog, articleSlug, subArticleSlug);

  if (!art) notFound();

  const isGuide = section === 'guide';
  const toolUrl = `/tools/${tool.category}/${tool.slug}`;
  const otherUrl = isGuide ? `/tools/${tool.category}/${tool.slug}/faq` : `/tools/${tool.category}/${tool.slug}/guide`;
  const blogArticleUrl = `/blog/${subblog}/${articleSlug}`;
  const blogSubArticleUrl = `/blog/${subblog}/${articleSlug}/${subArticleSlug}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <nav aria-label="Breadcrumbs" className="flex items-center text-sm text-gray-500 dark:text-gray-400 flex-wrap">
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/tools/${tool.category}`} className="hover:text-gray-900 dark:hover:text-gray-100">
          {tool.category} Tools
        </Link>
        <span className="mx-2">/</span>
        <Link href={toolUrl} className="hover:text-gray-900 dark:hover:text-gray-100">
          {tool.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-gray-100 font-medium">{isGuide ? 'Guide' : 'FAQ'}</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
          {art.h1 ?? art.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          By {art.author} · {art.publishedAt} · {art.readingTime} min read
        </p>
      </header>

      <article className="prose dark:prose-invert max-w-none">{art.content}</article>

      <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/50 p-5 space-y-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Keep exploring</h2>
        <div className="flex flex-wrap gap-2">
          <Link href={toolUrl} className="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Back to {tool.name}
          </Link>
          <Link href={otherUrl} className="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {isGuide ? 'Open the FAQ' : 'Read the full guide'}
          </Link>
          <Link href={blogArticleUrl} className="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Blog article
          </Link>
          <Link href={blogSubArticleUrl} className="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Quick tips
          </Link>
        </div>
      </section>
    </main>
  );
}