import { Metadata } from "next"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getArticle } from "@/lib/blog"

export async function generateMetadata(
  { params }: { params: Promise<{ subblog: string; article: string }> }
): Promise<Metadata> {
  const { subblog, article } = await params
  const art = await getArticle(subblog, article)
  if (!art) return {}
  return {
    title: art.title,
    description: art.description,
    keywords: art.keywords,
    alternates: { canonical: `/blog/${subblog}/${article}` },
  }
}

export default async function ArticlePage(
  { params }: { params: Promise<{ subblog: string; article: string }> }
) {
  const { subblog, article } = await params
  const art = await getArticle(subblog, article)
  if (!art) {
    redirect("/blog")
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">{art.title}</h1>
      <article className="prose dark:prose-invert max-w-none">
        {art.content}
      </article>
      <nav className="mt-6">
        <Link href={`/blog/${subblog}`} className="font-medium hover:underline">← Back to {subblog} hub</Link>
        {art.keywords?.length && (
          <span className="ml-4 text-sm text-muted-foreground">Keywords: {art.keywords.join(", ")}</span>
        )}
      </nav>
    </main>
  )
}
