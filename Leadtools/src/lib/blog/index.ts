import fs from "node:fs/promises"
import path from "node:path"
import { compileMDX } from "next-mdx-remote/rsc"

const CONTENT_ROOT = path.join(process.cwd(), "src", "content", "blog")

export type SubBlog = {
  slug: string
  name: string
  description: string
}

const SUB_BLOG_META: Record<string, { name: string; description: string }> = {
  seo: { name: "SEO Tools", description: "Guides and tips for search engine optimisation." },
  calculators: { name: "Calculators", description: "How-to guides for loan, EMI and other calculations." },
  "image-tools": { name: "Image Tools", description: "Conversion and format guides for images." },
  "pdf-tools": { name: "PDF Tools", description: "Guides for merging, splitting and converting PDF files." },
  "developer-tools": { name: "Developer Tools", description: "Guides for JSON, Base64, regex and other developer utilities." },
}

function titleCaseSlug(slug: string): string {
  return slug
    .split(/[-_]/g)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
}

export async function hasMdx(dir: string): Promise<boolean> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true })
    for (const e of entries) {
      if (e.isFile() && e.name.endsWith(".mdx")) return true
      if (e.isDirectory()) {
        const sub = path.join(dir, e.name)
        if (await hasMdx(sub)) return true
      }
    }
  } catch {
    // ignore
  }
  return false
}

export async function getSubBlogs(): Promise<SubBlog[]> {
  let entries: string[] = []
  try {
    entries = await fs.readdir(CONTENT_ROOT)
  } catch {
    return []
  }

  const slugs: string[] = []
  for (const entry of entries) {
    const full = path.join(CONTENT_ROOT, entry)
    let stat
    try {
      stat = await fs.stat(full)
    } catch {
      continue
    }
    if (!stat.isDirectory()) continue
    if (!(await hasMdx(full))) continue
    slugs.push(entry)
  }

  return slugs
    .sort()
    .map((slug) => {
      const meta = SUB_BLOG_META[slug]
      return {
        slug,
        name: meta?.name ?? titleCaseSlug(slug),
        description: meta?.description ?? `Guides and tutorials for ${titleCaseSlug(slug).toLowerCase()}.`,
      }
    })
}

export type FaqItem = { question: string; answer: string }

export type ArticleMeta = {
  slug: string
  title: string
  description: string
  h1?: string
  subblog: string
  publishedAt: string
  updatedAt?: string
  author: string
  readingTime: number
  keywords: string[]
  faq?: FaqItem[]
  relatedTools?: string[]
  relatedArticles?: string[]
  image?: string
}

export type Article = ArticleMeta & {
  content: any
}

function normalizeMeta(slug: string, subblog: string, frontmatter: any): ArticleMeta {
  return {
    slug,
    title: frontmatter?.title ?? slug,
    description: frontmatter?.description ?? "",
    h1: frontmatter?.h1,
    subblog: frontmatter?.subblog ?? subblog,
    publishedAt: frontmatter?.publishedAt ?? new Date().toISOString().slice(0, 10),
    updatedAt: frontmatter?.updatedAt,
    author: frontmatter?.author ?? "Muhammad Daniyal",
    readingTime: frontmatter?.readingTime ?? 5,
    keywords: Array.isArray(frontmatter?.keywords) ? frontmatter.keywords : [],
    faq: Array.isArray(frontmatter?.faq) ? frontmatter.faq : undefined,
    relatedTools: Array.isArray(frontmatter?.relatedTools) ? frontmatter.relatedTools : undefined,
    relatedArticles: Array.isArray(frontmatter?.relatedArticles) ? frontmatter.relatedArticles : undefined,
    image: frontmatter?.image,
  }
}

export async function getArticles(subblog: string): Promise<ArticleMeta[]> {
  const dir = path.join(CONTENT_ROOT, subblog)
  let files: string[] = []
  try {
    files = await fs.readdir(dir)
  } catch {
    return []
  }
  const mdxFiles = files.filter((f) => f.endsWith(".mdx"))

  const articles = await Promise.all(
    mdxFiles.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "")
      const raw = await fs.readFile(path.join(dir, file), "utf8")
      const { frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
      return normalizeMeta(slug, subblog, frontmatter)
    })
  )
  return articles.sort((a, b) => a.title.localeCompare(b.title))
}

export async function getArticle(subblog: string, slug: string): Promise<Article | null> {
  const file = path.join(CONTENT_ROOT, subblog, `${slug}.mdx`)
  try {
    const raw = await fs.readFile(file, "utf8")
    const { content, frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
    return { ...normalizeMeta(slug, subblog, frontmatter), content } as Article
  } catch {
    return null
  }
}

export async function getSubArticles(subblog: string, article: string): Promise<ArticleMeta[]> {
  const dir = path.join(CONTENT_ROOT, subblog, article)
  let files: string[] = []
  try {
    files = await fs.readdir(dir)
  } catch {
    return []
  }
  const mdxFiles = files.filter((f) => f.endsWith(".mdx"))

  const subs = await Promise.all(
    mdxFiles.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "")
      const raw = await fs.readFile(path.join(dir, file), "utf8")
      const { frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
      return normalizeMeta(slug, subblog, frontmatter)
    })
  )
  return subs.sort((a, b) => a.title.localeCompare(b.title))
}

export async function getSubArticle(subblog: string, article: string, subslug: string): Promise<Article | null> {
  const file = path.join(CONTENT_ROOT, subblog, article, `${subslug}.mdx`)
  try {
    const raw = await fs.readFile(file, "utf8")
    const { content, frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
    return { ...normalizeMeta(subslug, subblog, frontmatter), content } as Article
  } catch {
    return null
  }
}

export async function getAllBlogArticles(): Promise<{ subblog: string; article: string; meta: ArticleMeta }[]> {
  const subBlogs = await getSubBlogs()
  const out: { subblog: string; article: string; meta: ArticleMeta }[] = []
  for (const sb of subBlogs) {
    const articles = await getArticles(sb.slug)
    for (const art of articles) {
      out.push({ subblog: sb.slug, article: art.slug, meta: art })
      const subs = await getSubArticles(sb.slug, art.slug)
      for (const sub of subs) {
        out.push({ subblog: sb.slug, article: `${art.slug}/${sub.slug}`, meta: sub })
      }
    }
  }
  return out
}
