import { Metadata } from "next"
import Link from "next/link"
import { absoluteUrl, SITE_NAME, SITE_URL, SITE_LOGO, withBrand } from "@/lib/site"
import { getSubBlogs, getArticles, getSubArticles } from "@/lib/blog"
import { getToolBySlug } from "@/lib/tools/registry"

export const metadata: Metadata = {
  title: `${SITE_NAME} Blog — Guides and Tutorials`,
  description:
    "Read authored guides and tutorials for LEADTOOLS browser-based tools. Learn how to merge PDFs, convert images, optimize SEO and more.",
  keywords: [
    "leadtools blog",
    "browser tools guides",
    "pdf tools guide",
    "image conversion guide",
    "seo tools guide",
  ],
  authors: [{ name: "Muhammad Daniyal", url: "https://github.com/daniyal44" }],
  creator: "Muhammad Daniyal",
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: `${SITE_NAME} Blog — Guides and Tutorials`,
    description:
      "Authored guides, tutorials and deep-dives for every tool category on LEADTOOLS.",
    url: absoluteUrl("/blog"),
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [{ url: SITE_LOGO, width: 1200, height: 630, alt: `${SITE_NAME} Blog` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} Blog — Guides and Tutorials`,
    description: "Authored guides, tutorials and deep-dives for every tool category.",
    images: [SITE_LOGO],
  },
}

export default async function BlogHub() {
  const subBlogs = await getSubBlogs()
  const articlesBySubBlog = await Promise.all(
    subBlogs.map(async (sb) => ({
      subBlog: sb,
      articles: await getArticles(sb.slug),
    }))
  )

  const allArticles = articlesBySubBlog.flatMap(({ subBlog, articles }) =>
    articles.map((a) => ({ subBlog, article: a }))
  )

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} Blog`,
    description: "Authored guides and tutorials for LEADTOOLS browser-based tools.",
    url: absoluteUrl("/blog"),
    hasPart: allArticles.map(({ subBlog, article }) => ({
      "@type": "Article",
      headline: article.title,
      url: absoluteUrl(`/blog/${subBlog.slug}/${article.slug}`),
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
    ],
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav aria-label="Breadcrumbs" className="flex items-center text-sm text-gray-500 dark:text-gray-400">
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-gray-100 font-medium">Blog</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">{SITE_NAME} Blog</h1>
        <p className="text-muted-foreground">
          Authored guides, tutorials and deep-dives for every tool category.
        </p>
      </header>

      {articlesBySubBlog.map(({ subBlog, articles }) => (
        <section key={subBlog.slug} className="space-y-3">
          <h2 className="text-2xl font-semibold">
            <Link href={`/blog/${subBlog.slug}`} className="hover:underline">
              {subBlog.name}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground">{subBlog.description}</p>
          <ul className="space-y-2">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${subBlog.slug}/${a.slug}`} className="font-medium hover:underline">
                  {a.title}
                </Link>
                <span className="text-sm text-muted-foreground ml-2">— {a.description}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
