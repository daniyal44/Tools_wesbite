import { Metadata } from "next"
import { absoluteUrl } from "@/lib/site"
import { getArticles, SUB_BLOGS } from "@/lib/blog"
import Link from "next/link"

export async function generateMetadata(
  { params }: { params: Promise<{ subblog: string }> }
): Promise<Metadata> {
  const { subblog } = await params
  const sb = SUB_BLOGS.find((s) => s.slug === subblog)
  if (!sb) return {}
  return {
    title: `${sb.name} — ${SITE_NAME} Blog`,
    description: sb.description,
    alternates: { canonical: absoluteUrl(`/blog/${subblog}`) },
  }
}

import { SITE_NAME } from "@/lib/site"

export default async function SubBlogHub(
  { params }: { params: Promise<{ subblog: string }> }
) {
  const { subblog } = await params
  const sb = SUB_BLOGS.find((s) => s.slug === subblog)
  if (!sb) {
    // Legacy redirect: if the slug matches an AI tool slug, redirect to its profile.
    const { AI_TOOLS_DATABASE } = await import("@/lib/ai-directory/database")
    const exists = AI_TOOLS_DATABASE.some((t) => t.slug === subblog)
    if (exists) {
      const { redirect } = await import("next/navigation")
      redirect(`/ai-tools/tool/${subblog}`)
    }
    // Otherwise show a simple 404-like message.
    return <main className="mx-auto max-w-5xl px-4 py-10"><h1>Not found</h1></main>
  }

  const articles = await getArticles(subblog)

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">{sb.name}</h1>
      <p className="mb-8 text-muted-foreground">{sb.description}</p>
      <ul className="space-y-2">
        {articles.map((a: any) => (
          <li key={a.slug}>
            <Link href={`/blog/${subblog}/${a.slug}`} className="font-medium hover:underline">
              {a.title}
            </Link>
            <p className="text-sm text-muted-foreground">{a.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
