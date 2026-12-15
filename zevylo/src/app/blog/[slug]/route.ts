import { AI_TOOLS_DATABASE } from '@/lib/ai-directory/database';

/**
 * Legacy AI review resolver.
 *
 * `/blog/<slug>` was generated from `public/blog/*.md` by
 * `scripts/generate-blog.mjs`. No `/blog/[slug]` page ever existed, so every
 * one of those links returned HTTP 404 — Google was being shown roughly 280
 * dead URLs from a page that is itself listed in the XML sitemap.
 *
 * The generated stubs are thin templates ("Company: Unknown", a template
 * pricing line) and must not be published, but the slugs do match real
 * directory profiles. Resolve them to the canonical profile so the dead ends
 * become relevant destinations. Unknown slugs fall back to the AI directory.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const exists = AI_TOOLS_DATABASE.some((tool) => tool.slug === slug);
  const target = exists ? `/ai-tools/tool/${slug}` : '/ai-tools';

  return Response.redirect(new URL(target, request.url), 308);
}
