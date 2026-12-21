import { Metadata } from "next"
import { absoluteUrl, SITE_NAME } from "@/lib/site"
import { getSubBlogs, getArticles } from "@/lib/blog"
import Link from "next/link"

export const metadata: Metadata = {
  title: `${SITE_NAME} Blog — Guides and Tutorials`,
  description:
    "Read authored guides and tutorials for LEADTOOLS browser-based tools. Learn how to merge PDFs, convert images, optimize SEO and more.",
  alternates: { canonical: absoluteUrl("/blog") },
}

export default async function BlogHub() {
  const subBlogs = await getSubBlogs()
  const articlesBySubBlog = await Promise.all(
    subBlogs.map(async (sb) => ({ subBlog: sb, articles: await getArticles(sb.slug) }))
  )

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">LEADTOOLS Blog</h1>
      <p className="mb-8 text-muted-foreground">
        Authored guides, tutorials and deep-dives for every tool category.
      </p>

      {articlesBySubBlog.map(({ subBlog, articles }) => (
        <section key={subBlog.slug} className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">
            <Link href={`/blog/${subBlog.slug}`} className="hover:underline">
              {subBlog.name}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground mb-4">{subBlog.description}</p>
          <ul className="space-y-2">
            {articles.map((a: any) => (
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
