import { NextResponse } from 'next/server';
import '@/tools';
import { getAllTools } from '@/lib/tools/registry';
import { getSubBlogs, getArticles, getSubArticles } from '@/lib/blog';
import { SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site';

export async function GET() {
  const baseUrl = SITE_URL;
  const tools = getAllTools();
  const buildDate = new Date().toUTCString();

  const toolItems = tools
    .map((t) => {
      const url = absoluteUrl(`/tools/${t.category}/${t.slug}`);
      const title = escapeXml(t.name);
      const desc = escapeXml(t.shortDescription || t.longDescription);
      const cat = escapeXml(t.category);

      return `    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${desc}</description>
      <category>${cat}</category>
      <pubDate>${buildDate}</pubDate>
    </item>`;
    })
    .join('\n');

  // Blog articles and sub-articles
  const blogItems: string[] = [];
  try {
    const subBlogs = await getSubBlogs();
    for (const sb of subBlogs) {
      const articles = await getArticles(sb.slug);
      for (const art of articles) {
        const url = absoluteUrl(`/blog/${sb.slug}/${art.slug}`);
        blogItems.push(`    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(art.description)}</description>
      <category>${escapeXml(sb.slug)}</category>
      <pubDate>${new Date(art.publishedAt).toUTCString()}</pubDate>
    </item>`);
        const subs = await getSubArticles(sb.slug, art.slug);
        for (const sub of subs) {
          const subUrl = absoluteUrl(`/blog/${sb.slug}/${art.slug}/${sub.slug}`);
          blogItems.push(`    <item>
      <title>${escapeXml(sub.title)}</title>
      <link>${subUrl}</link>
      <guid isPermaLink="true">${subUrl}</guid>
      <description>${escapeXml(sub.description)}</description>
      <category>${escapeXml(sb.slug)}</category>
      <pubDate>${new Date(sub.publishedAt).toUTCString()}</pubDate>
    </item>`);
        }
      }
    }
  } catch {
    // ignore
  }

  const items = [toolItems, ...blogItems].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} — Free Online Utilities &amp; Tools</title>
    <link>${baseUrl}</link>
    <description>Fast, browser-based tools for developers, creators, and professionals.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
