import Link from 'next/link';
import { ToolDefinition } from '@/lib/tools/types';

const pill =
  'inline-flex items-center rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-3 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-300 transition-colors hover:border-blue-400 hover:text-blue-800 dark:hover:text-blue-200';

const softCard =
  'rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4';

export function StarterToolGuide({ tool }: { tool: ToolDefinition }) {
  const subblog = tool.category.replace(/_/g, '-');
  const articleSlug = `${subblog}-intro`;
  const subArticleSlug = 'quick-tips';
  const guideUrl = `/tools/${tool.category}/${tool.slug}/guide`;
  const faqUrl = `/tools/${tool.category}/${tool.slug}/faq`;
  const articleUrl = `/blog/${subblog}/${articleSlug}`;
  const subArticleUrl = `/blog/${subblog}/${articleSlug}/${subArticleSlug}`;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/20 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            Tool Guide
          </span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Updated 2 January 2027
          </span>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-gray-100">
            About {tool.name}
          </h2>
          <p className="mt-2 max-w-3xl text-gray-700 dark:text-gray-300 leading-relaxed">
            {tool.shortDescription} This guide covers what the category includes, what you can do,
            how to use the tool, practical tips, common mistakes, and answers to common questions.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className={softCard}>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              What you will learn
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              The category focus, real use cases, a simple workflow, and the checks that help you
              get reliable results.
            </p>
          </div>
          <div className={softCard}>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Who it is for
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Beginners who want a clear starting point, intermediate users who want more control,
              and power users who need repeatable workflows.
            </p>
          </div>
          <div className={softCard}>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Start here
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Read the full guide for the complete walkthrough, or open the FAQ for quick answers.
              The blog versions are also available.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href={guideUrl} className={pill}>
            Read the full guide
          </Link>
          <Link href={faqUrl} className={pill}>
            Open the FAQ
          </Link>
          <Link href={articleUrl} className={pill}>
            Blog article
          </Link>
          <Link href={subArticleUrl} className={pill}>
            Quick tips
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className={softCard}>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">How this guide is organized</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
            <li>What the category covers and what you can do with it.</li>
            <li>A step-by-step way to use the tool and check the result.</li>
            <li>Tips, common mistakes, and answers to common questions.</li>
          </ul>
        </div>
        <div className={softCard}>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Keep exploring</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Browse the full category hub for related tools, or read the complete guide and quick
            tips for more detail.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/tools/${tool.category}`} className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
              {tool.category} hub
            </Link>
            <Link href={articleUrl} className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
              Blog article
            </Link>
            <Link href={subArticleUrl} className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
              Quick tips
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}