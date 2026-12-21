import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { absoluteUrl, SITE_NAME, SITE_URL, SITE_LOGO } from "@/lib/site"
import { getSubBlogs, getArticles, getSubArticles } from "@/lib/blog"

export async function generateStaticParams() {
  const subBlogs = await getSubBlogs()
  return subBlogs.map((sb) => ({ subblog: sb.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ subblog: string }> }
): Promise<Metadata> {
  const { subblog } = await params
  const subBlogs = await getSubBlogs()
  const sb = subBlogs.find((s) => s.slug === subblog)
  if (!sb) {
    return { title: `Not Found | ${SITE_NAME}`, robots: { index: false, follow: false } }
  }
  const title = `${sb.name} — ${SITE_NAME} Blog`
  const description = sb.description
  return {
    title,
    description,
    keywords: [sb.slug.replace(/-/g, " "), `${sb.name.toLowerCase()} guide`, "leadtools blog"],
    authors: [{ name: "Muhammad Daniyal", url: "https://github.com/daniyal44" }],
    creator: "Muhammad Daniyal",
    publisher: SITE_NAME,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    alternates: { canonical: absoluteUrl(`/blog/${subblog}`) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/blog/${subblog}`),
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: SITE_LOGO, width: 1200, height: 630, alt: `${sb.name} — ${SITE_NAME} Blog` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_LOGO],
    },
  }
}

export default async function SubBlogHub(
  { params }: { params: Promise<{ subblog: string }> }
) {
  const { subblog } = await params
  const subBlogs = await getSubBlogs()
  const sb = subBlogs.find((s) => s.slug === subblog)
  if (!sb) {
    // Legacy redirect: if the slug matches an AI tool slug, redirect to its profile.
    const { AI_TOOLS_DATABASE } = await import("@/lib/ai-directory/database")
    const exists = AI_TOOLS_DATABASE.some((t) => t.slug === subblog)
    if (exists) {
      const { redirect } = await import("next/navigation")
      redirect(`/ai-tools/tool/${subblog}`)
    }
    notFound()
  }

  const articles = await getArticles(subblog)
  const articlesWithSubs = await Promise.all(
    articles.map(async (a) => ({ article: a, subs: await getSubArticles(subblog, a.slug) }))
  )

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: sb.name,
    description: sb.description,
    url: absoluteUrl(`/blog/${subblog}`),
    hasPart: articles.map((a) => ({
      "@type": "Article",
      headline: a.title,
      url: absoluteUrl(`/blog/${subblog}/${a.slug}`),
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: sb.name, item: absoluteUrl(`/blog/${subblog}`) },
    ],
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav aria-label="Breadcrumbs" className="flex items-center text-sm text-gray-500 dark:text-gray-400">
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-gray-900 dark:hover:text-gray-100">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-gray-100 font-medium">{sb.name}</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">{sb.name}</h1>
        <p className="text-muted-foreground">{sb.description}</p>
      </header>

      <ul className="space-y-6">
        {articlesWithSubs.map(({ article, subs }) => (
          <li key={article.slug} className="space-y-2">
            <Link href={`/blog/${subblog}/${article.slug}`} className="text-lg font-medium hover:underline">
              {article.title}
            </Link>
            <p className="text-sm text-muted-foreground">{article.description}</p>
            {subs.length > 0 && (
              <ul className="ml-4 list-disc space-y-1">
                {subs.map((sub) => (
                  <li key={sub.slug}>
                    <Link href={`/blog/${subblog}/${article.slug}/${sub.slug}`} className="text-sm hover:underline">
                      {sub.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <nav className="mt-6">
        <Link href="/blog" className="font-medium hover:underline">← Back to blog hub</Link>
      </nav>
    </main>
  )
}
