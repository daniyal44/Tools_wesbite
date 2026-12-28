'use client';

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, FolderTree, ExternalLink, Code2, Rss } from "lucide-react";
import { SITE_NAME, SITE_LOGO } from "@/lib/site";
import { useLocale } from "@/components/i18n/locale-provider";

/**
 * Footer is a client component so its labels can follow the interface-language
 * picker. Counts are passed in from the root layout rather than importing the
 * registries here, which keeps every tool definition out of the client bundle.
 */
export function Footer({ toolCount, aiToolCount }: { toolCount: number; aiToolCount: number }) {
  const { t } = useLocale();

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950 text-gray-600 dark:text-gray-400">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Main 5-Column Mega Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand & Privacy Statement */}
          <div className="space-y-4 lg:col-span-1 sm:col-span-2">
            <div className="flex items-center gap-2">
              <Image
                src="/images/leadtools.webp"
                alt={`${SITE_NAME} — In-Browser Online Tools Suite Logo`}
                title={`${SITE_NAME} — ${toolCount}+ In-Browser Tools Suite`}
                width={122}
                height={31}
                style={{ height: "28px", width: "auto" }}
                className="max-h-7 w-auto object-contain rounded"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
              One place. Every useful tool. {toolCount}+ fast, browser-based utilities. More tools are added based on community requirements.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium border border-emerald-200 dark:border-emerald-800">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Browser-local tools</span>
            </div>
            <div className="text-[11px] text-gray-400 leading-normal">
              No account • No upload queue • No watermarks
            </div>
          </div>

          {/* Categories Part 1 */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3.5 text-xs uppercase tracking-wider">
              {t.footer.categoriesAtoI}
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/tools/text" className="hover:text-blue-600 dark:hover:text-blue-400">Text &amp; Content Tools</Link></li>
              <li><Link href="/tools/developer" className="hover:text-blue-600 dark:hover:text-blue-400">Developer &amp; Code Tools</Link></li>
              <li><Link href="/tools/image" className="hover:text-blue-600 dark:hover:text-blue-400">Image Editors &amp; Converters</Link></li>
              <li><Link href="/tools/video" className="hover:text-blue-600 dark:hover:text-blue-400">Video &amp; Frame Tools</Link></li>
              <li><Link href="/tools/audio" className="hover:text-blue-600 dark:hover:text-blue-400">Audio &amp; Voice Utilities</Link></li>
              <li><Link href="/tools/pdf" className="hover:text-blue-600 dark:hover:text-blue-400">PDF Document Suite</Link></li>
              <li><Link href="/tools/calculators" className="hover:text-blue-600 dark:hover:text-blue-400">Financial &amp; Math Calculators</Link></li>
              <li><Link href="/tools/converters" className="hover:text-blue-600 dark:hover:text-blue-400">Unit &amp; File Converters</Link></li>
              <li><Link href="/tools/generators" className="hover:text-blue-600 dark:hover:text-blue-400">Generators &amp; QR Barcodes</Link></li>
            </ul>
          </div>

          {/* Categories Part 2 */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3.5 text-xs uppercase tracking-wider">
              {t.footer.categoriesMtoZ}
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/tools/seo" className="hover:text-blue-600 dark:hover:text-blue-400">SEO &amp; Web Auditing</Link></li>
              <li><Link href="/tools/security" className="hover:text-blue-600 dark:hover:text-blue-400">Security &amp; Hash Utilities</Link></li>
              <li><Link href="/tools/business" className="hover:text-blue-600 dark:hover:text-blue-400">Business &amp; Resume Builder</Link></li>
              <li><Link href="/tools/marketing" className="hover:text-blue-600 dark:hover:text-blue-400">Marketing &amp; Outreach</Link></li>
              <li><Link href="/applications/rice-management" className="hover:text-blue-600 dark:hover:text-blue-400">Rice Management</Link></li>
              <li><Link href="/applications/diesel-management" className="hover:text-blue-600 dark:hover:text-blue-400">Diesel Management</Link></li>
              <li><Link href="/ai-tools" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400 flex items-center gap-1"><span>{t.footer.aiDirectory}</span></Link></li>
              <li><Link href="/tools/ai" className="hover:text-blue-600 dark:hover:text-blue-400">Built-in AI Utilities</Link></li>
              <li><Link href="/tools/translation" className="hover:text-blue-600 dark:hover:text-blue-400">Language &amp; Text Direction</Link></li>
              <li><Link href="/tools/color" className="hover:text-blue-600 dark:hover:text-blue-400">Color Palette &amp; Pickers</Link></li>
              <li><Link href="/tools/date-time" className="hover:text-blue-600 dark:hover:text-blue-400">Date, Time &amp; Alarms</Link></li>
              <li><Link href="/tools/education" className="hover:text-blue-600 dark:hover:text-blue-400">Education &amp; Science</Link></li>
              <li><Link href="/categories" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">{t.footer.browseCategories} &rarr;</Link></li>
            </ul>
          </div>

          {/* Trending Tools Directory */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3.5 text-xs uppercase tracking-wider">
              {t.footer.featuredUtilities}
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/tools/text/word-counter" className="hover:text-blue-600 dark:hover:text-blue-400">Word &amp; Character Counter</Link></li>
              <li><Link href="/tools/developer/json-formatter" className="hover:text-blue-600 dark:hover:text-blue-400">JSON Formatter &amp; Validator</Link></li>
              <li><Link href="/tools/video/video-to-frames" className="hover:text-blue-600 dark:hover:text-blue-400">Video to Image Frames</Link></li>
              <li><Link href="/tools/video/video-to-jpg" className="hover:text-blue-600 dark:hover:text-blue-400">Video to JPG Converter</Link></li>
              <li><Link href="/tools/video/video-to-png" className="hover:text-blue-600 dark:hover:text-blue-400">Video to PNG Converter</Link></li>
              <li><Link href="/tools/image/image-background-remover" className="hover:text-blue-600 dark:hover:text-blue-400">Background Remover</Link></li>
              <li><Link href="/tools/pdf/pdf-to-image" className="hover:text-blue-600 dark:hover:text-blue-400">PDF to Image Converter</Link></li>
              <li><Link href="/tools/business/resume-cv-builder" className="hover:text-blue-600 dark:hover:text-blue-400">Free Resume &amp; CV Builder</Link></li>
              <li><Link href="/tools/generators/barcode-generator" className="hover:text-blue-600 dark:hover:text-blue-400">Barcode Generator (Code 128)</Link></li>
              <li><Link href="/tools" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">{t.footer.allTools} ({toolCount}) &rarr;</Link></li>
            </ul>
          </div>

          {/* Crawl & Backlink Hub */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3.5 text-xs uppercase tracking-wider">
              {t.footer.crawlHub}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/sitemap" className="flex items-center gap-1.5 font-medium text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                  <FolderTree className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.footer.htmlSitemap}</span>
                </Link>
              </li>
              <li>
                <Link href="/ai-tools" className="flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.footer.aiDirectory} ({aiToolCount})</span>
                </Link>
              </li>
              <li>
                <Link href="/badges" className="flex items-center gap-1.5 font-medium text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                  <Code2 className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.footer.badges}</span>
                </Link>
              </li>
              <li>
                <Link href="/resources" className="flex items-center gap-1.5 font-medium text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                  <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.footer.resources}</span>
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" target="_blank" className="hover:text-blue-600 dark:hover:text-blue-400">
                  XML Sitemap (sitemap.xml)
                </a>
              </li>
              <li>
                <a href="/feed.xml" target="_blank" className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
                  <Rss className="w-3 h-3 text-amber-500" />
                  <span>RSS 2.0 Syndication Feed</span>
                </a>
              </li>
              <li>
                <Link href="/activity" className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
                  <Code2 className="w-3 h-3 text-emerald-500" />
                  <span>Repository commit activity</span>
                </Link>
              </li>
              <li className="pt-2 border-t border-gray-200 dark:border-gray-800">
                <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium text-blue-600 dark:text-blue-400">{t.footer.requestTool}</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">{t.footer.about} {SITE_NAME}</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">{t.footer.contact}</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400">{t.footer.privacy}</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600 dark:hover:text-blue-400">{t.footer.terms}</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. {t.footer.allRights}</p>
          <div className="flex items-center gap-4">
            <Link href="/sitemap" className="hover:underline">{t.footer.htmlSitemap}</Link>
            <Link href="/badges" className="hover:underline">{t.footer.badges}</Link>
            <Link href="/resources" className="hover:underline">{t.footer.resources}</Link>
            <Link href="/privacy" className="hover:underline">{t.footer.privacy}</Link>
            <Link href="/terms" className="hover:underline">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
