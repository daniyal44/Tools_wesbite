import { Metadata } from "next"
import { redirect } from "next/navigation"
import { getSubArticle } from "@/lib/blog"
import { SITE_NAME } from "@/lib/site"
import Link from "next/link"

export async function generateMetadata(
  { params }: { params: Promise<{ subblog: string; article: string; subarticle: string }> }
): Promise<Metadata> {
  const { subblog, article, subarticle } = await params
  const art = await getSubArticle(subblog, article, subarticle)
  if (!art) return {}
  return {
    title: `${art.title} — ${SITE_NAME} Blog`,
    description: art.description,
    alternates: { canonical: `/blog/${subblog}/${article}/${subarticle}` },
  }
}

export default async function SubArticlePage(
  { params }: { params: Promise<{ subblog: string; article: string; subarticle: string }> }
) {
  const { subblog, article, subarticle } = await params
  const art = await getSubArticle(subblog, article, subarticle)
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
        <Link href={`/blog/${subblog}/${article}`} className="font-medium hover:underline">
          ← Back to {article}
        </Link>
      </nav>
    </main>
  )
}
