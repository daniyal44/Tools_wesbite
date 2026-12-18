import * as React from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  ShieldCheck, 
  ArrowLeft, 
  ArrowRight, 
  FolderTree, 
  Quote, 
  Sparkles, 
  BookOpen, 
  HelpCircle,
  CheckCircle2,
  Lock,
  Zap,
} from "lucide-react";
import { ToolDefinition, ToolFAQ } from "@/lib/tools/types";
import { getToolById, getToolBySlug, getToolsByCategory } from "@/lib/tools/registry";
import { categories } from "@/lib/tools/categories";
import { buildToolKeywords, buildRelatedSearchTerms } from "@/lib/seo/tool-keywords";
import { SITE_NAME, SITE_URL, SITE_LOGO, absoluteUrl, withBrand } from "@/lib/site";
import { Card, CardContent } from "@/components/ui";
import { ToolInteractiveBar } from "./tool-interactive-bar";
import { ToolIcon } from "./tool-icon";

interface ToolPageProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function ToolPage({ tool, children }: ToolPageProps) {
  return (
    <React.Suspense fallback={
      <div className="mx-auto max-w-4xl py-8 px-4">
        <div className="flex h-72 w-full items-center justify-center rounded-xl border border-dashed border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Loading tool…</span>
          </div>
        </div>
      </div>
    }>
      <ToolPageInner tool={tool}>
        {children}
      </ToolPageInner>
    </React.Suspense>
  );
}

function ToolPageInner({ tool, children }: ToolPageProps) {
  const categoryDef = categories[tool.category];
  const categoryName = categoryDef?.name ?? tool.category;
  const toolKeywords = buildToolKeywords(tool);
  const relatedSearchTerms = buildRelatedSearchTerms(tool);
  const toolUrl = absoluteUrl(`/tools/${tool.category}/${tool.slug}`);
  const altNames = [
    tool.name,
    `${tool.name} Online`,
    `${tool.name} Tool`,
    `${tool.name} Free`,
  ].filter((v, i, arr) => arr.indexOf(v) === i);

  // Construct JSON-LD Structured Data for Google Rich Snippets & AI Search Crawlers
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.name,
    "alternateName": altNames,
    "url": toolUrl,
    "description": tool.shortDescription,
    "applicationCategory": "UtilitiesApplication",
    "applicationSubCategory": categoryName,
    "operatingSystem": "Windows, macOS, Linux, Android, iOS (All modern web browsers)",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "softwareVersion": tool.version || "1.0",
    "inLanguage": "en",
    "isAccessibleForFree": true,
    "keywords": toolKeywords.slice(0, 30).join(", "),
    "about": [
      { "@type": "Thing", "name": tool.name },
      ...relatedSearchTerms.slice(0, 6).map((term) => ({ "@type": "Thing", "name": term })),
    ],
    "audience": {
      "@type": "Audience",
      "audienceType": "General web users, students, professionals, and small businesses",
    },
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "name": SITE_NAME,
      "url": SITE_URL,
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": toolUrl,
      "name": tool.name,
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".quick-answer"],
    },
    "author": {
      "@type": "Person",
      "name": "Muhammad Daniyal",
      "url": "https://github.com/daniyal44",
    },
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD",
    },
    "creator": {
      "@type": "Organization",
      "name": SITE_NAME,
      "url": SITE_URL,
    },
    "image": {
      "@type": "ImageObject",
      "url": absoluteUrl(SITE_LOGO),
      "caption": `${tool.name} — free online tool by ${SITE_NAME}`,
      "width": 1200,
      "height": 630,
    },
    "featureList": [
      ...(tool.executionMode === 'client'
        ? [
            "Client-side browser processing",
            `Tool input is not uploaded to a ${SITE_NAME} server`,
          ]
        : [
            tool.executionMode === 'ai'
              ? "AI processing via a model provider"
              : "Server-side or third-party processing",
          ]),
      tool.requiresAuth ? "Sign-in required" : "No account or subscription required",
      tool.requiresUpload ? "File input supported" : "No file upload required",
      "Works in modern desktop and mobile browsers",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `${tool.category.charAt(0).toUpperCase() + tool.category.slice(1)} Tools`,
        "item": absoluteUrl(`/tools/${tool.category}`),
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tool.name,
        "item": absoluteUrl(`/tools/${tool.category}/${tool.slug}`),
      },
    ],
  };

  // ── Per-tool copy ────────────────────────────────────────────
  // Everything below is derived from this tool's own definition, so the visible
  // how-to box and the FAQPage/HowTo schema differ between tools and stay
  // truthful for the one non-browser tool. The previous copy asserted
  // client-side processing and "files are read from local memory" on every page.
  const inputNoun: string =
    ({
      image: 'image',
      video: 'video',
      audio: 'audio clip',
      pdf: 'PDF',
      text: 'text',
      developer: 'code or data',
      converters: 'file or value',
      calculators: 'values',
      'date-time': 'date or time',
      generators: 'settings',
      color: 'colour value',
      seo: 'URL or text',
      security: 'value',
      business: 'figures',
      education: 'text',
      productivity: 'input',
      marketing: 'text',
      ai: 'text',
      physics: 'value',
      chemical: 'value',
      electrical_engineer: 'value',
      civil_engineer: 'measurement',
      real_estate: 'value',
      mathematics: 'number',
      physical_fitness: 'measurement',
    } as Partial<Record<ToolDefinition['category'], string>>)[tool.category] ?? 'input';

  const runsInBrowser = tool.executionMode === 'client';

  const processingTarget =
    tool.executionMode === 'ai'
      ? 'an AI model provider'
      : tool.executionMode === 'external-api'
        ? 'a third-party service'
        : `a ${SITE_NAME} server`;

  const outputOptions: string[] = [];
  if (tool.supportsDownload) outputOptions.push('download the result');
  if (tool.supportsCopy) outputOptions.push('copy it to the clipboard');
  if (tool.supportsShare) outputOptions.push('share a link to it');
  const outputFact =
    outputOptions.length === 0
      ? 'The result stays on the page.'
      : `You can ${
          outputOptions.length === 1
            ? outputOptions[0]
            : `${outputOptions.slice(0, -1).join(', ')} or ${outputOptions[outputOptions.length - 1]}`
        }.`;

  const batchFact = tool.supportsBatch
    ? 'Several items can be processed in one run.'
    : 'It processes one item per run.';

  const introLine = `${tool.name} ${
    runsInBrowser
      ? 'processes its input in your browser tab'
      : `sends its input to ${processingTarget}`
  }.`;

  const timingLine = runsInBrowser
    ? `How long it takes depends on the size of your ${inputNoun} and on your device.`
    : `How long it takes depends on the size of your ${inputNoun} and on how quickly ${processingTarget} responds.`;

  const quickAnswer = runsInBrowser
    ? `To use ${tool.name}, ${
        tool.requiresUpload
          ? `choose the ${inputNoun} you want to process`
          : `enter the ${inputNoun} in the interface`
      } above and run it. The work happens in this browser tab and your tool input is not sent to a ${SITE_NAME} server; very large inputs may be limited by your device's memory.`
    : `To use ${tool.name}, ${
        tool.requiresUpload ? `choose the ${inputNoun}` : `enter the ${inputNoun}`
      } above and run it. Your input is sent to ${processingTarget} to produce the result.`;

  const howToSteps = [
    {
      name: tool.requiresUpload ? 'Add your file' : 'Enter your input',
      text: tool.requiresUpload
        ? `Choose the ${inputNoun} you want to process. ${
            runsInBrowser
              ? 'It is read inside the browser tab, not uploaded.'
              : `It is sent to ${processingTarget} for processing.`
          }`
        : `Type or paste the ${inputNoun} ${tool.name} needs into the page. ${
            runsInBrowser
              ? `Nothing is sent to a ${SITE_NAME} server.`
              : `It is sent to ${processingTarget} for processing.`
          }`,
    },
    {
      name: runsInBrowser ? 'Run it in the browser' : 'Run it',
      text: runsInBrowser
        ? `Processing happens in the page with no upload queue. ${batchFact}`
        : `The tool returns the result after ${processingTarget} responds. ${batchFact}`,
    },
    {
      name: 'Take the result',
      text: tool.requiresAuth
        ? `${outputFact} This tool asks you to sign in first.`
        : `${outputFact} No account is needed.`,
    },
  ];

  // Guaranteed Rich FAQs for 100% of tools (AEO & Featured Snippets engine).
  // The fallbacks are generated per tool so the FAQPage schema is accurate and
  // no two tools emit the identical four answers.
  const generatedFaqs: ToolFAQ[] = [
    {
      question: `Is ${tool.name} free to use?`,
      answer: tool.requiresAuth
        ? `Yes. ${tool.name} is free, but it asks you to sign in before you use it. There is no subscription.`
        : `Yes. ${tool.name} is free, with no account and no subscription.`,
    },
    {
      question: `What happens to the ${inputNoun} I ${tool.requiresUpload ? 'choose' : 'enter'}?`,
      answer: tool.requiresUpload
        ? runsInBrowser
          ? `No. The ${inputNoun} is read inside the browser tab and is not uploaded. Normal page requests still reach the hosting provider.`
          : `It is sent to ${processingTarget} for processing, and the result comes back to the page.`
        : runsInBrowser
          ? `Nothing is uploaded. ${tool.name} works from the ${inputNoun} you type or paste in the page and does not send it to a ${SITE_NAME} server.`
          : `What you enter is sent to ${processingTarget} for processing, and the result comes back to the page.`,
    },
    {
      question: `Does ${tool.name} work on mobile browsers?`,
      answer: `Yes. ${tool.name} works in Chrome, Safari, Edge and Firefox on desktop and mobile. ${batchFact}`,
    },
    {
      question: `What affects how long ${tool.name} takes?`,
      answer: runsInBrowser
        ? `There is no upload queue, so time depends on the size and format of your ${inputNoun} and on your device's CPU and memory. Very large inputs may fail on low-memory devices.`
        : `Time depends on the size of your ${inputNoun} and on how quickly ${processingTarget} responds. Very large inputs may be rejected.`,
    },
  ];

  // Tool definitions store their own copy, some of which still names the retired
  // brand. Normalise once here so every rendered string and the FAQ schema agree.
  const effectiveFaqs = (
    tool.faq && tool.faq.length > 0 ? tool.faq : generatedFaqs
  ).map((f) => ({
    question: withBrand(f.question),
    answer: withBrand(f.answer),
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": effectiveFaqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  };

  // Built from the same steps the page renders, so the markup cannot describe a
  // different process from the visible box.
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to use ${tool.name} online`,
    "description": runsInBrowser
      ? `Step-by-step instructions to use ${tool.name} for free in your browser, without a tool-input upload.`
      : `Step-by-step instructions to use ${tool.name} for free.`,
    "step": howToSteps.map((step, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": step.name,
      "text": step.text,
    })),
  };

  // Circular Previous / Next navigation inside category for search spiders
  const categoryTools = getToolsByCategory(tool.category);
  const currentIndex = categoryTools.findIndex((t) => t.slug === tool.slug);
  const prevTool = categoryTools.length > 1
    ? categoryTools[(currentIndex - 1 + categoryTools.length) % categoryTools.length]
    : null;
  const nextTool = categoryTools.length > 1
    ? categoryTools[(currentIndex + 1) % categoryTools.length]
    : null;

  // Build a rich list of 6 related tools (with sister-tool fallback)
  const explicitRelated = (tool.relatedTools || [])
    .map((ref) => getToolBySlug(ref) || getToolById(ref))
    .filter((t): t is ToolDefinition => !!t && t.slug !== tool.slug);

  const sisterTools = categoryTools.filter(
    (t) => t.slug !== tool.slug && !explicitRelated.some((r) => r.slug === t.slug)
  );

  const combinedRelated = [...explicitRelated, ...sisterTools].slice(0, 6);

  // ── Per-tool data-handling facts ─────────────────────────────
  // Derived only from this tool's own flags, so the panel is accurate per page
  // and unique per page. Deliberately makes no claims about any other website.
  const whereItRuns: Record<ToolDefinition['executionMode'], string> = {
    client:
      `In your browser tab. The input you give this tool is not sent to a ${SITE_NAME} application server.`,
    hybrid:
      `Partly in your browser tab and partly on a ${SITE_NAME} server, so part of the input is sent for processing.`,
    server:
      `On a ${SITE_NAME} server, so the input you give this tool is sent there for processing.`,
    'external-api':
      'Through a third-party service this tool calls, so the input is sent to that provider.',
    ai:
      'Through an AI model provider this tool calls, so the input is sent to that provider.',
  };

  const inputFact = tool.requiresUpload
    ? tool.executionMode === 'client'
      ? 'You choose a file. It is read inside the browser tab and not uploaded.'
      : 'You choose a file, which leaves the browser for processing.'
    : 'No file upload. You type values or paste text into the page.';

  const handlingFacts = [
    { label: 'Where the work happens', value: whereItRuns[tool.executionMode] },
    { label: 'What you provide', value: inputFact },
    { label: 'Getting the result out', value: outputFact },
    {
      label: 'Batch processing',
      value: tool.supportsBatch
        ? 'Yes. Several items can be processed in one run.'
        : 'One item at a time.',
    },
    {
      label: 'Account',
      value: tool.requiresAuth
        ? 'Sign-in is required for this tool.'
        : 'No sign-up, account, or subscription.',
    },
    { label: 'Cost', value: 'Free to use, with no subscription.' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-10">
      {/* Google SEO JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumbs" className="flex items-center text-sm text-gray-500 dark:text-gray-400">
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <Link href={`/tools/${tool.category}`} className="hover:text-gray-900 dark:hover:text-gray-100 capitalize">
          {tool.category} Tools
        </Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <span className="text-gray-900 dark:text-gray-100 font-medium">{tool.name}</span>
      </nav>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <ToolIcon
            slug={tool.slug}
            category={tool.category}
            icon={tool.icon}
            name={tool.name}
            size="lg"
            className="rounded-2xl shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {tool.category} Tool
              </span>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                v{tool.version || '1.0'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
              {tool.name}
            </h1>
          </div>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{withBrand(tool.longDescription)}</p>
        
        {tool.executionMode === 'client' && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-sm font-medium border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-4 h-4" />
            Processed locally in your browser - no data is sent to our servers.
          </div>
        )}

        <ToolInteractiveBar slug={tool.slug} name={tool.name} category={tool.category} />
      </div>

      {/* Main Tool Interface */}
      <div className="min-h-[400px]">
        {children}
      </div>

      {/* AEO Step-by-Step Direct Answer Box (Google AI Overviews & Answer Engine Target) */}
      <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/50 p-6 sm:p-8 space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Answer & Quick Guide</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
            How to Use {tool.name} Online
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {introLine} Follow these three steps. {timingLine}
          </p>
        </div>

        {/* Featured Snippet Quick Answer Box */}
        <div className="quick-answer p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-xs sm:text-sm text-blue-900 dark:text-blue-200 leading-relaxed">
          <span className="font-bold">Quick Answer:</span> {quickAnswer}
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 m-0">
          {howToSteps.map((step, i) => (
            <li
              key={step.name}
              className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-2"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                {i + 1}
              </div>
              <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                {step.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Per-tool data-handling panel, generated from the tool's own flags.
          This replaces a hardcoded comparison table that made the same claims
          on all tool pages. */}
      <section
        aria-labelledby="data-handling"
        className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 sm:p-8 space-y-5 shadow-xs"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <h2
            id="data-handling"
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100"
          >
            How {tool.name} handles your data
          </h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Built from this tool&apos;s configuration: what it reads, where the work
          happens, and what it gives back.
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {handlingFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-950/40 p-4 space-y-1"
            >
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {fact.label}
              </dt>
              <dd className="text-sm font-medium text-gray-900 dark:text-gray-100 leading-relaxed">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            This describes the tool input only. Normal page requests still reach the
            hosting provider, and the site loads Google AdSense as described in the
            privacy policy.
          </p>
          <Link
            href="/privacy"
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            Privacy policy &rarr;
          </Link>
        </div>
      </section>

      {/* Spider Crawler Previous / Next Circular Navigation */}
      {(prevTool || nextTool) && (
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4 text-xs font-semibold">
          {prevTool ? (
            <Link
              href={`/tools/${prevTool.category}/${prevTool.slug}`}
              className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors max-w-[48%]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <div className="truncate">
                <span className="text-[10px] text-gray-400 block uppercase">Previous in {tool.category}</span>
                <span className="truncate">{prevTool.name}</span>
              </div>
            </Link>
          ) : <div />}

          <Link
            href={`/tools/${tool.category}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            <FolderTree className="w-3.5 h-3.5" />
            <span>All {tool.category} tools</span>
          </Link>

          {nextTool && (
            <Link
              href={`/tools/${nextTool.category}/${nextTool.slug}`}
              className="flex items-center justify-end gap-2 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-right max-w-[48%]"
            >
              <div className="truncate">
                <span className="text-[10px] text-gray-400 block uppercase">Next in {tool.category}</span>
                <span className="truncate">{nextTool.name}</span>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
        </div>
      )}

      {/* Embed & Backlink Attribution Callout */}
      <div className="rounded-xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/40 dark:bg-blue-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <Quote className="w-4 h-4 text-blue-500 shrink-0" />
          <span>
            Want to use <strong>{tool.name}</strong> on your own blog or website? Click <strong>&lt;&gt; Embed</strong> or <strong>Cite / Backlink</strong> at the top.
          </span>
        </div>
        <Link
          href="/badges"
          className="font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
        >
          View all badges &rarr;
        </Link>
      </div>

      {/* Guaranteed FAQ Section with Rich Schema (100% of Tools) */}
      <section className="space-y-6 pt-10 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid gap-4">
          {effectiveFaqs.map((item, i) => (
            <div key={i} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-gray-900/40 space-y-1.5">
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                  Q
                </span>
                <span>{item.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed pl-7">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related search terms (AEO / semantic terms) */}
      {relatedSearchTerms.length > 0 && (
        <section className="space-y-3 pt-8 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Key Terms &amp; Related Searches for {tool.name}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {tool.name} is part of the {categoryName} collection on {SITE_NAME}. People often search
            for these related terms when looking for this tool:
          </p>
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {relatedSearchTerms.map((term) => (
              <li
                key={term}
                className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                {term}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Tools Grid (Always guaranteed 6 tools for unbroken spider crawl) */}
      {combinedRelated.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Related Free Online Tools
            </h2>
            <Link
              href={`/tools/${tool.category}`}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Browse all {categoryTools.length} {tool.category} tools &rarr;
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {combinedRelated.map((rel) => {
              const href = `/tools/${rel.category}/${rel.slug}`;

              return (
                <Link key={rel.slug} href={href} className="group">
                  <Card className="hover:border-blue-500 transition-all h-full bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:shadow-sm">
                    <CardContent className="p-5 flex flex-col justify-between h-full">
                      <div className="flex items-start gap-3">
                        <ToolIcon
                          slug={rel.slug}
                          category={rel.category}
                          icon={rel.icon}
                          name={rel.name}
                          size="sm"
                          className="shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm line-clamp-1">
                            {rel.name}
                          </div>
                          {rel.shortDescription && (
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                              {withBrand(rel.shortDescription)}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="mt-3 inline-block self-start text-[11px] font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full capitalize">
                        {rel.category}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
