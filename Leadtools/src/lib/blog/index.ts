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
  "beauty-parlor-tools": { name: "Beauty Parlor Tools", description: "Guides and tutorials for beauty parlor tools." },
  "thinking-tools": { name: "Thinking Tools", description: "Guides and tutorials for thinking tools." },
  "plumber-tools": { name: "Plumber Tools", description: "Guides and tutorials for plumber tools." },
  "hanging-tools": { name: "Hanging Tools", description: "Guides and tutorials for hanging tools." },
  "mobile-tools": { name: "Mobile Tools", description: "Guides and tutorials for mobile tools." },
  "mobile-accessory-tools": { name: "Mobile Accessory Tools", description: "Guides and tutorials for mobile accessory tools." },
  "clothing-tools": { name: "Clothing Tools", description: "Guides and tutorials for clothing tools." },
  "cricket-tools": { name: "Cricket Tools", description: "Guides and tutorials for cricket tools." },
  "football-tools": { name: "Football Tools", description: "Guides and tutorials for football tools." },
  "sports-tools": { name: "Sports Tools", description: "Guides and tutorials for sports tools." },
  "swimming-tools": { name: "Swimming Tools", description: "Guides and tutorials for swimming tools." },
  "payment-tools": { name: "Payment Tools", description: "Guides and tutorials for payment tools." },
  "bag-tools": { name: "Bag Tools", description: "Guides and tutorials for bag tools." },
  "seat-tools": { name: "Seat Tools", description: "Guides and tutorials for seat tools." },
  "paint-tools": { name: "Paint Tools", description: "Guides and tutorials for paint tools." },
  "light-tools": { name: "Light Tools", description: "Guides and tutorials for light tools." },
  "extension-tools": { name: "Extension Tools", description: "Guides and tutorials for extension tools." },
  "watching-tools": { name: "Watching Tools", description: "Guides and tutorials for watching tools." },
  "countdown-tools": { name: "Countdown Tools", description: "Guides and tutorials for countdown tools." },
  "gaming-tools": { name: "Gaming Tools", description: "Guides and tutorials for gaming tools." },
  "screen-recording-tools": { name: "Screen Recording Tools", description: "Guides and tutorials for screen recording tools." },
  "notes-tools": { name: "Notes Tools", description: "Guides and tutorials for notes tools." },
  "wallet-tools": { name: "Wallet Tools", description: "Guides and tutorials for wallet tools." },
  "music-tools": { name: "Music Tools", description: "Guides and tutorials for music tools." },
  "map-tools": { name: "Map Tools", description: "Guides and tutorials for map tools." },
  "mouse-tools": { name: "Mouse Tools", description: "Guides and tutorials for mouse tools." },
  "system-tools": { name: "System Tools", description: "Guides and tutorials for system tools." },
  "international-tools": { name: "International Tools", description: "Guides and tutorials for international tools." },
  "keys-tools": { name: "Keys Tools", description: "Guides and tutorials for keys tools." },
  "internet-tools": { name: "Internet Tools", description: "Guides and tutorials for internet tools." },
  "ai-latest-tools": { name: "AI Latest Tools", description: "Guides and tutorials for ai latest tools." },
  "tower-tools": { name: "Tower Tools", description: "Guides and tutorials for tower tools." },
  "master-tools": { name: "Master Tools", description: "Guides and tutorials for master tools." },
  "body-tools": { name: "Body Tools", description: "Guides and tutorials for body tools." },
  "view-tools": { name: "View Tools", description: "Guides and tutorials for view tools." },
  "media-tools": { name: "Media Tools", description: "Guides and tutorials for media tools." },
  "anime-tools": { name: "Anime Tools", description: "Guides and tutorials for anime tools." },
  "cartoon-tools": { name: "Cartoon Tools", description: "Guides and tutorials for cartoon tools." },
  "sticker-tools": { name: "Sticker Tools", description: "Guides and tutorials for sticker tools." },
  "candy-tools": { name: "Candy Tools", description: "Guides and tutorials for candy tools." },
  "vending-machine-tools": { name: "Vending Machine Tools", description: "Guides and tutorials for vending machine tools." },
  "handfree-tools": { name: "Handfree Tools", description: "Guides and tutorials for handfree tools." },
  "hotpot-tools": { name: "Hotpot Tools", description: "Guides and tutorials for hotpot tools." },
  "name-suggest-tools": { name: "Name Suggest Tools", description: "Guides and tutorials for name suggest tools." },
  "smoking-tools": { name: "Smoking Tools", description: "Guides and tutorials for smoking tools." },
  "fire-tools": { name: "Fire Tools", description: "Guides and tutorials for fire tools." },
  "campfire-tools": { name: "Campfire Tools", description: "Guides and tutorials for campfire tools." },
  "beach-tools": { name: "Beach Tools", description: "Guides and tutorials for beach tools." },
  "skincare-tools": { name: "Skincare Tools", description: "Guides and tutorials for skincare tools." },
  "motor-tools": { name: "Motor Tools", description: "Guides and tutorials for motor tools." },
  "emoji-tools": { name: "Emoji Tools", description: "Guides and tutorials for emoji tools." },
  "glasses-tools": { name: "Glasses Tools", description: "Guides and tutorials for glasses tools." },
  "eyes-tools": { name: "Eyes Tools", description: "Guides and tutorials for eyes tools." },
  "weather-tools": { name: "Weather Tools", description: "Guides and tutorials for weather tools." },
  "reels-tools": { name: "Reels Tools", description: "Guides and tutorials for reels tools." },
  "facebook-tools": { name: "Facebook Tools", description: "Guides and tutorials for facebook tools." },
  "youtube-tools": { name: "YouTube Tools", description: "Guides and tutorials for youtube tools." },
  "instagram-tools": { name: "Instagram Tools", description: "Guides and tutorials for instagram tools." },
  "pinterest-tools": { name: "Pinterest Tools", description: "Guides and tutorials for pinterest tools." },
  "reddit-tools": { name: "Reddit Tools", description: "Guides and tutorials for reddit tools." },
  "toss-tools": { name: "Toss Tools", description: "Guides and tutorials for toss tools." },
  "coin-tools": { name: "Coin Tools", description: "Guides and tutorials for coin tools." },
  "match-making-tools": { name: "Match Making Tools", description: "Guides and tutorials for match making tools." },
  "basic-tools": { name: "Basic Tools", description: "Guides and tutorials for basic tools." },
  "advanced-tools": { name: "Advanced Tools", description: "Guides and tutorials for advanced tools." },
  "beginner-tools": { name: "Beginner Tools", description: "Guides and tutorials for beginner tools." },
  "intermediate-tools": { name: "Intermediate Tools", description: "Guides and tutorials for intermediate tools." },
  "professional-tools": { name: "Professional Tools", description: "Guides and tutorials for professional tools." },
  "ninja-tools": { name: "Ninja Tools", description: "Guides and tutorials for ninja tools." },
  "finding-anything-tools": { name: "Finding Anything Tools", description: "Guides and tutorials for finding anything tools." },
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
