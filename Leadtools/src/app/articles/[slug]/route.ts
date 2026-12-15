import '@/tools';
import { getToolBySlug } from '@/lib/tools/registry';

/**
 * Legacy tool-guide resolver.
 *
 * `/articles/<slug>` used to serve 214 auto-generated guides that were retired
 * because they were templated duplicates with unsupported technical claims.
 * Search Console still shows impressions and internal links for those URLs
 * (for example /articles/robots-txt-generator), so they must not be dropped.
 *
 * A blanket redirect to /tools is a poor destination: it is a directory hub,
 * not the page the searcher wanted. Instead, resolve the retired slug against
 * the live tool registry and send the request to the matching tool page, which
 * is the page that actually answers the query. Unknown slugs fall back to the
 * tools directory.
 *
 * 308 (permanent) preserves the little link equity these URLs accumulated.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const target = tool ? `/tools/${tool.category}/${tool.slug}` : '/tools';

  return Response.redirect(new URL(target, request.url), 308);
}
