import fs from "node:fs/promises"
import path from "node:path"
import { compileMDX } from "next-mdx-remote/rsc"

const CONTENT_ROOT = path.join(process.cwd(), "src", "content", "blog")

export type SubBlog = {
  slug: string
  name: string
  description: string
}

export const SUB_BLOGS: SubBlog[] = [
  { slug: "seo", name: "SEO Tools", description: "Guides and tips for search engine optimisation." },
  { slug: "calculators", name: "Calculators", description: "How-to guides for loan, EMI and other calculations." },
  { slug: "image-tools", name: "Image Tools", description: "Conversion and format guides for images." },
]

export async function getSubBlogs(): Promise<SubBlog[]> {
  return SUB_BLOGS
}

export type ArticleMeta = {
  slug: string
  title: string
  description: string
  h1: string
  subblog: string
  publishedAt: string
  author: string
  readingTime: number
  keywords: string[]
}

export type Article = ArticleMeta & {
  content: any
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
      return { slug, ...(frontmatter as any) } as ArticleMeta
    })
  )
  return articles
}

export async function getArticle(subblog: string, slug: string): Promise<Article | null> {
  const file = path.join(CONTENT_ROOT, subblog, `${slug}.mdx`)
  try {
    const raw = await fs.readFile(file, "utf8")
    const { content, frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
    return { slug, ...(frontmatter as any), content } as Article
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
      return { slug, ...(frontmatter as any) } as ArticleMeta
    })
  )
  return subs
}

export async function getSubArticle(subblog: string, article: string, subslug: string): Promise<Article | null> {
  const file = path.join(CONTENT_ROOT, subblog, article, `${subslug}.mdx`)
  try {
    const raw = await fs.readFile(file, "utf8")
    const { content, frontmatter } = await compileMDX({ source: raw, options: { parseFrontmatter: true } })
    return { slug: subslug, ...(frontmatter as any), content } as Article
  } catch {
    return null
  }
}
