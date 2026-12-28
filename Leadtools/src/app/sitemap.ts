import { MetadataRoute } from 'next';
import '@/tools';
import { getSubBlogs, getArticles, getSubArticles } from '@/lib/blog';
import { getAllTools } from '@/lib/tools/registry';
import { getActiveCategories } from '@/lib/tools/categories';
import { AI_CATEGORIES } from '@/lib/ai-directory/categories';
import { AI_TOOLS_DATABASE } from '@/lib/ai-directory/database';
import { SITE_URL } from '@/lib/site';

/**
 * Canonical-only sitemap.
 *
 * `lastModified` is intentionally omitted. It used to be set to `new Date()`
 * on every request, which stamped all 566 URLs with the current date on every
 * render. Google only honours <lastmod> when it is verifiably accurate, so a
 * build-time timestamp on every entry is noise rather than a crawl hint.
 * Re-add real per-URL modification dates if and when content changes are
 * tracked.
 *
 * Retired /articles/* and /ai-tools/article/* URLs must never be listed here: they redirect.
 * /blog is now a live blog hub with sub-blogs, articles and sub-articles.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // ── 1️⃣ Static platform pages ─────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/tools`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/categories`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/ai-tools`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/ai-tools/categories`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/sitemap`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/resources`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/badges`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/activity`, changeFrequency: 'daily', priority: 0.4 },
    { url: `${baseUrl}/applications/rice-management`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/applications/diesel-management`, changeFrequency: 'weekly', priority: 0.8 },
  ];

  // ── 2️⃣ Tools category hub pages ───────────────────────────
  // Only categories that actually contain tools. Reserved category slots with
  // zero tools return 404 and must never be listed.
  const categoryPages: MetadataRoute.Sitemap = getActiveCategories()
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((cat) => ({
      url: `${baseUrl}/tools/${cat.slug}`,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

  // ── 3️⃣ AI category hub pages ─────────────────────────────
  // One entry per AI niche (23 niches → 23 URLs)
  const aiCategoryPages: MetadataRoute.Sitemap = [...AI_CATEGORIES]
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((cat) => ({
      url: `${baseUrl}/ai-tools/${cat.slug}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  // ── 4️⃣ Individual tool pages ─────────────────────────────
  // All public, non‑disabled tools from the registry (sorted by category then slug)
  const toolPages: MetadataRoute.Sitemap = [...getAllTools()]
    .sort((a, b) => {
      if (a.category !== b.category) return a.category.localeCompare(b.category);
      return a.slug.localeCompare(b.slug);
    })
    .map((tool) => ({
      url: `${baseUrl}/tools/${tool.category}/${tool.slug}`,
      changeFrequency: 'monthly',
      priority: 0.75,
    }));

  // ── 5️⃣ Individual AI tool pages ──────────────────────────
  // All AI listings from the database, deduplicated by name (301 entries)
  const aiToolPages: MetadataRoute.Sitemap = [...AI_TOOLS_DATABASE]
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((tool) => ({
      url: `${baseUrl}/ai-tools/tool/${tool.slug}`,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));

  // ── 6️⃣ Blog pages (hub + sub-blogs + articles + sub-articles) ──
  const blogPages: MetadataRoute.Sitemap = []
  try {
    const subBlogs = await getSubBlogs()
    blogPages.push({ url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 })
    for (const sb of subBlogs) {
      blogPages.push({ url: `${baseUrl}/blog/${sb.slug}`, changeFrequency: 'weekly', priority: 0.75 })
      const articles = await getArticles(sb.slug)
      for (const art of articles) {
        blogPages.push({ url: `${baseUrl}/blog/${sb.slug}/${art.slug}`, changeFrequency: 'monthly', priority: 0.7 })
        const subs = await getSubArticles(sb.slug, art.slug)
        for (const sub of subs) {
          blogPages.push({ url: `${baseUrl}/blog/${sb.slug}/${art.slug}/${sub.slug}`, changeFrequency: 'monthly', priority: 0.65 })
        }
      }
    }
  } catch {
    // Blog content unavailable at build time; skip.
  }

  // ── 7️⃣ Compose final sitemap ─────────────────────────────
  return [
    ...staticPages,
    ...categoryPages,
    ...aiCategoryPages,
    ...toolPages,
    ...aiToolPages,
    ...blogPages,
  ];
}
