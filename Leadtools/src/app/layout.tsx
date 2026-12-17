import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { LocaleProvider } from '@/components/i18n/locale-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import '@/tools';
import { getAllTools } from '@/lib/tools/registry';
import { getActiveCategories } from '@/lib/tools/categories';
import { AI_TOOLS_DATABASE } from '@/lib/ai-directory/database';
import { SITE_URL, SITE_NAME, SITE_LOGO, SITE_ICON, absoluteUrl } from '@/lib/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const baseUrl = SITE_URL;

const TOOL_COUNT = getAllTools().length;
const CATEGORY_COUNT = getActiveCategories().length;

export const metadata: Metadata = {
  // Plain string (no template) — child pages already include "| LEADTOOLS" in their own titles.
  title: `${SITE_NAME} — Free Online Tools That Run in Your Browser`,
  description:
    `Convert, calculate, generate, and analyze with ${TOOL_COUNT} free browser utilities. Most inputs are processed in your browser, with no account required.`,
  keywords: [
    'online tools',
    'free tools',
    'ezgif alternative',
    'ilovepdf alternative',
    'tinypng alternative',
    'smallseotools alternative',
    'calculator online',
    'file converter browser',
    'video to gif',
    'crop pdf online',
    'heic to jpg',
    'developer utilities',
    'SEO tools',
    'browser tools',
  ],
  authors: [{ name: 'Muhammad Daniyal', url: 'https://github.com/daniyal44' }],
  creator: 'Muhammad Daniyal',
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: 'Technology & Online Tools',
  classification: 'Web Utilities & Developer Tools',
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Free Online Tools That Run in Your Browser`,
    description:
      `${TOOL_COUNT} free browser tools across ${CATEGORY_COUNT} categories. Convert files, calculate finances, extract video frames, and build resumes with no account required.`,
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - One Place. Every Useful Tool.`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — One Place. Every Useful Tool.`,
    description:
      `${TOOL_COUNT} free browser utilities across ${CATEGORY_COUNT} categories. Most inputs are processed in your browser.`,
    images: [SITE_LOGO],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
  verification: {
    google: 'Q-Zq3sa2VtEBVvj8sRF0IafUtF7MqAUbl8JoG_q_H3Q',
  },
  other: {
    'google-site-verification': 'Q-Zq3sa2VtEBVvj8sRF0IafUtF7MqAUbl8JoG_q_H3Q',
    'google-adsense-account': 'ca-pub-5869892726772309',
    'llms-txt': `${baseUrl}/llms.txt`,
    'ai-citation': `${SITE_NAME} (${baseUrl})`,
    'format-detection': 'telephone=no',
    'rating': 'General',
    'distribution': 'Global',
    'revisit-after': '1 days',
    'target-audience': 'Global Web Users, Developers, Creators, Students, Businesses',
    'privacy-architecture': 'Most tools process input in the browser; each tool page states where its input goes',
  },
  icons: {
    icon: [
      { url: SITE_ICON },
      { url: SITE_ICON, sizes: '32x32', type: 'image/png' },
      { url: SITE_ICON, sizes: '16x16', type: 'image/png' },
    ],
    shortcut: SITE_ICON,
    apple: [
      { url: SITE_ICON, sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

const globalGraphSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: SITE_NAME,
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(SITE_LOGO),
      },
      sameAs: ['https://github.com/daniyal44'],
      founder: {
        '@type': 'Person',
        name: 'Muhammad Daniyal',
        url: 'https://github.com/daniyal44',
      },
      description: `${SITE_NAME} provides ${TOOL_COUNT} browser-based utilities. Most tool inputs are processed in the page, and no account is required.`,
      knowsAbout: [
        'WebAssembly Browser Utilities',
        'Client-Side PDF Processing',
        'In-Browser Video & Audio Conversion',
        'Privacy-Preserving Image Compression',
        'Developer Formatting Tools',
        'SEO & Search Engine Optimization',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${baseUrl}/tools?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" href={SITE_ICON} />
        <link rel="shortcut icon" type="image/png" href={SITE_ICON} />
        <link rel="apple-touch-icon" href={SITE_ICON} />
        <link rel="help" type="text/plain" href="/llms.txt" />
        {/* Google AdSense Script — deferred so ad code does not block page/interaction render */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5869892726772309"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraphSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <ThemeProvider>
          <LocaleProvider>
            <div className="flex min-h-screen flex-col">
              <Header toolCount={TOOL_COUNT} />
              <main className="flex-1">
                {children}
              </main>
              <Footer toolCount={TOOL_COUNT} aiToolCount={AI_TOOLS_DATABASE.length} />
            </div>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
