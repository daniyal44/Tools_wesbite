import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { absoluteUrl, SITE_NAME, SITE_URL, SITE_LOGO } from "@/lib/site"
import { getSubBlogs, getArticles, getArticle, getSubArticle, getSubArticles } from "@/lib/blog"
import { getToolBySlug } from "@/lib/tools/registry"

export async function generateStaticParams() {
  const subBlogs = await getSubBlogs()
  const params: { subblog: string; article: string; subarticle: string }[] = []
  for (const sb of subBlogs) {
    const articles = await getArticles(sb.slug)
    for (const a of articles) {
      const subs = await getSubArticles(sb.slug, a.slug)
      for (const sub of subs) {
        params.push({ subblog: sb.slug, article: a.slug, subarticle: sub.slug })
      }
    }
  }
  return params
}

export async function generateMetadata(
  { params }: { params: Promise<{ subblog: string; article: string; subarticle: string }> }
): Promise<Metadata> {
  const { subblog, article, subarticle } = await params
  const art = await getSubArticle(subblog, article, subarticle)
  if (!art) return { title: `Not Found | ${SITE_NAME}`, robots: { index: false, follow: false } }

  const title = `${art.title} — ${SITE_NAME} Blog`
  const description = art.description
  const canonical = absoluteUrl(`/blog/${subblog}/${article}/${subarticle}`)
  return {
    title,
    description,
    keywords: art.keywords,
    authors: [{ name: art.author, url: "https://github.com/daniyal44" }],
    creator: art.author,
    publisher: SITE_NAME,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      publishedTime: art.publishedAt,
      modifiedTime: art.updatedAt ?? art.publishedAt,
      authors: [art.author],
      images: [{ url: art.image ?? SITE_LOGO, width: 1200, height: 630, alt: art.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [art.image ?? SITE_LOGO],
    },
  }
}

export default async function SubArticlePage(
  { params }: { params: Promise<{ subblog: string; article: string; subarticle: string }> }
) {
  const { subblog, article, subarticle } = await params
  const art = await getSubArticle(subblog, article, subarticle)
  if (!art) notFound()

  const subBlogs = await getSubBlogs()
  const sb = subBlogs.find((s) => s.slug === subblog)
  const parent = await getArticle(subblog, article)

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: art.title,
    description: art.description,
    url: absoluteUrl(`/blog/${subblog}/${article}/${subarticle}`),
    datePublished: art.publishedAt,
    dateModified: art.updatedAt ?? art.publishedAt,
    author: { "@type": "Person", name: art.author, url: "https://github.com/daniyal44" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    keywords: (art.keywords ?? []).join(", "),
    isPartOf: parent
      ? { "@type": "Article", headline: parent.title, url: absoluteUrl(`/blog/${subblog}/${article}`) }
      : undefined,
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: sb?.name ?? subblog, item: absoluteUrl(`/blog/${subblog}`) },
      { "@type": "ListItem", position: 4, name: parent?.title ?? article, item: absoluteUrl(`/blog/${subblog}/${article}`) },
      { "@type": "ListItem", position: 5, name: art.title, item: absoluteUrl(`/blog/${subblog}/${article}/${subarticle}`) },
    ],
  }

  const faqSchema =
    art.faq && art.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: art.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null

  const relatedTools = (art.relatedTools ?? [])
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean)

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <nav aria-label="Breadcrumbs" className="flex items-center text-sm text-gray-500 dark:text-gray-400 flex-wrap">
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-gray-900 dark:hover:text-gray-100">Blog</Link>
        <span className="mx-2">/</span>
        <Link href={`/blog/${subblog}`} className="hover:text-gray-900 dark:hover:text-gray-100">{sb?.name ?? subblog}</Link>
        <span className="mx-2">/</span>
        <Link href={`/blog/${subblog}/${article}`} className="hover:text-gray-900 dark:hover:text-gray-100">{parent?.title ?? article}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-gray-100 font-medium">{art.title}</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{art.h1 ?? art.title}</h1>
        <p className="text-sm text-muted-foreground">
          By {art.author} · {art.publishedAt} · {art.readingTime} min read
        </p>
      </header>

      <article className="prose dark:prose-invert max-w-none">{art.content}</article>

      {art.faq && art.faq.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
          <div className="grid gap-4">
            {art.faq.map((f, i) => (
              <div key={i} className="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/60 dark:bg-gray-950/40 p-4 space-y-1.5">
                <h3 className="text-base font-semibold">{f.question}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {relatedTools.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold">Related Tools</h2>
          <ul className="flex flex-wrap gap-2">
            {relatedTools.map((t) => (
              <li key={t!.slug}>
                <Link
                  href={`/tools/${t!.category}/${t!.slug}`}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 text-sm font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t!.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="mt-6 flex flex-wrap gap-4">
        <Link href={`/blog/${subblog}/${article}`} className="font-medium hover:underline">
          ← Back to {parent?.title ?? article}
        </Link>
      </nav>
    </main>
  )
}
