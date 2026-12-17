import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Pin the tracing root to this app so the lockfile in the parent folder is ignored.
  outputFileTracingRoot: process.cwd(),

  images: {
    // Allow the site logo and tool images from the same origin to be optimised.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'leadtools.netlify.app',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
        pathname: '/s2/favicons*',
      },
      {
        protocol: 'https',
        hostname: 'icons.duckduckgo.com',
        pathname: '/ip3/*.ico',
      },
    ],
  },

  // The per-tool "guides" and per-product AI "reviews" were generated from
  // templates and contained unsupported claims. They have been retired in
  // favour of the live tool pages and the directory profiles.
  //
  // NOTE: /articles/:slug and /blog/:slug are deliberately NOT listed here.
  // Both are handled by route handlers (src/app/articles/[slug]/route.ts and
  // src/app/blog/[slug]/route.ts) that resolve each retired slug to the exact
  // live tool or AI profile. A config redirect would run first and shadow them.
  async redirects() {
    return [
      {
        source: "/articles",
        destination: "/tools",
        permanent: true,
      },
      {
        source: "/ai-tools/article",
        destination: "/ai-tools",
        permanent: true,
      },
      {
        source: "/ai-tools/article/:slug",
        destination: "/ai-tools/tool/:slug",
        permanent: true,
      },
      {
        // The /blog hub only listed auto-generated review stubs and duplicated
        // /ai-tools. Individual /blog/:slug URLs are still resolved by the
        // route handler so the ~280 discovery links do not become 404s.
        source: "/blog",
        destination: "/ai-tools",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
