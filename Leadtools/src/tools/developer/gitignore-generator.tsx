'use client';

import React, { useMemo, useState } from 'react';
import { FileX2, Copy, Check, Download, Info } from 'lucide-react';
import { copyToClipboard, downloadFile } from '@/lib/utils';

interface Template {
  id: string;
  label: string;
  group: string;
  lines: string[];
}

/**
 * Hand-maintained templates built from the ignore files each ecosystem's own
 * tooling documents. They are a starting point: every line is shown in the
 * output so the user can remove what their project needs to track.
 */
const TEMPLATES: Template[] = [
  {
    id: 'node',
    label: 'Node.js',
    group: 'Languages & runtimes',
    lines: ['node_modules/', 'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*', 'pnpm-debug.log*', '.npm', '.yarn/cache', '.pnpm-store/', 'coverage/', '.nyc_output/'],
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    group: 'Frameworks',
    lines: ['.next/', 'out/', '.vercel/', 'next-env.d.ts', '.turbo/'],
  },
  {
    id: 'react',
    label: 'React / Vite',
    group: 'Frameworks',
    lines: ['build/', 'dist/', '.vite/', '*.local'],
  },
  {
    id: 'python',
    label: 'Python',
    group: 'Languages & runtimes',
    lines: ['__pycache__/', '*.py[cod]', '*.egg-info/', '.eggs/', 'build/', 'dist/', '.venv/', 'venv/', '.pytest_cache/', '.mypy_cache/', '.ruff_cache/', '.coverage', 'htmlcov/'],
  },
  {
    id: 'java',
    label: 'Java / Gradle',
    group: 'Languages & runtimes',
    lines: ['*.class', 'target/', 'build/', '.gradle/', '*.jar', '!gradle/wrapper/gradle-wrapper.jar', '*.log'],
  },
  {
    id: 'go',
    label: 'Go',
    group: 'Languages & runtimes',
    lines: ['*.exe', '*.exe~', '*.dll', '*.so', '*.dylib', '*.test', '*.out', 'vendor/'],
  },
  {
    id: 'rust',
    label: 'Rust',
    group: 'Languages & runtimes',
    lines: ['target/', '**/*.rs.bk', '*.pdb'],
  },
  {
    id: 'dotnet',
    label: '.NET',
    group: 'Languages & runtimes',
    lines: ['bin/', 'obj/', '*.user', '*.suo', '*.userosscache', '*.sln.docstates', 'packages/', '*.nupkg'],
  },
  {
    id: 'php',
    label: 'PHP / Laravel',
    group: 'Languages & runtimes',
    lines: ['/vendor/', '.phpunit.result.cache', '.env', '.env.backup', 'storage/*.key', 'public/storage', 'Homestead.json', 'Homestead.yaml'],
  },
  {
    id: 'env',
    label: 'Environment files & secrets',
    group: 'Secrets',
    lines: ['.env', '.env.*', '!.env.example', '*.pem', '*.key', 'config/secrets.yml', 'credentials.json', 'serviceAccountKey.json'],
  },
  {
    id: 'os',
    label: 'macOS',
    group: 'Operating systems',
    lines: ['.DS_Store', '.AppleDouble', '.LSOverride', '._*', '.Spotlight-V100', '.Trashes'],
  },
  {
    id: 'windows',
    label: 'Windows',
    group: 'Operating systems',
    lines: ['Thumbs.db', 'ehthumbs.db', 'Desktop.ini', '$RECYCLE.BIN/', '*.lnk'],
  },
  {
    id: 'linux',
    label: 'Linux',
    group: 'Operating systems',
    lines: ['*~', '.fuse_hidden*', '.directory', '.Trash-*', '.nfs*'],
  },
  {
    id: 'editors',
    label: 'Editors & IDEs',
    group: 'Tooling',
    lines: ['.vscode/', '!.vscode/extensions.json', '.idea/', '*.iml', '*.swp', '*.swo', '.history/', '*.code-workspace'],
  },
  {
    id: 'logs',
    label: 'Logs & tidying',
    group: 'Tooling',
    lines: ['logs/', '*.log', 'tmp/', 'temp/', '*.tmp', '*.bak', '.cache/'],
  },
];

export default function GitignoreGenerator() {
  const [selected, setSelected] = useState<string[]>(['node', 'nextjs', 'env', 'os', 'editors', 'logs']);
  const [copied, setCopied] = useState(false);

  const groups = useMemo(() => {
    const map = new Map<string, Template[]>();
    for (const template of TEMPLATES) {
      map.set(template.group, [...(map.get(template.group) ?? []), template]);
    }
    return Array.from(map.entries());
  }, []);

  const output = useMemo(() => {
    const chosen = TEMPLATES.filter((template) => selected.includes(template.id));
    if (chosen.length === 0) return '# Select at least one template above.';
    const sections = chosen.map((template) => [`# ${template.label}`, ...template.lines].join('\n'));
    return `${sections.join('\n\n')}\n`;
  }, [selected]);

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const lineCount = output.split('\n').filter((line) => line.trim() && !line.startsWith('#')).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
            <FileX2 className="h-4 w-4 text-sky-500" />
            Choose your stack
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {selected.length} template{selected.length === 1 ? '' : 's'} selected
          </span>
        </div>

        {groups.map(([group, templates]) => (
          <div key={group} className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              {group}
            </h4>
            <div className="flex flex-wrap gap-2">
              {templates.map((template) => {
                const active = selected.includes(template.id);
                return (
                  <button
                    key={template.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(template.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-400'
                    }`}
                  >
                    {template.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">
            .gitignore
            <span className="ml-2 text-xs font-normal text-gray-500">{lineCount} rules</span>
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => downloadFile(output, '.gitignore')}
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>
        <pre className="max-h-96 overflow-auto whitespace-pre rounded-xl border border-gray-200 bg-gray-950 p-4 font-mono text-xs leading-relaxed text-gray-100 dark:border-gray-800">
          {output}
        </pre>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Review the file before committing. Ignoring a file never removes it from Git history, and
          an already-tracked file keeps being tracked until you run{' '}
          <code>git rm --cached &lt;file&gt;</code>.
        </p>
      </div>
    </div>
  );
}
