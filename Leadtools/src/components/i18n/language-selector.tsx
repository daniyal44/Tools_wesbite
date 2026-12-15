'use client';

import * as React from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LOCALES, type Locale } from '@/lib/i18n/config';
import { useLocale } from './locale-provider';

/**
 * Interface-language picker. Labels name each language in that language, which
 * is what visitors who cannot read English need in order to find their own.
 */
export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = LOCALES.find((entry) => entry.code === locale) ?? LOCALES[0];

  const choose = (next: Locale) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${t.common.language}: ${current.nativeName}`}
        title={t.common.language}
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50/80 px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900/80 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
      >
        <Globe className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
        {!compact && <span className="hidden lg:inline">{current.nativeName}</span>}
        <ChevronDown
          className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.common.language}
          className="absolute end-0 z-50 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-900"
        >
          <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            {t.common.language}
          </p>
          <div className="max-h-72 space-y-0.5 overflow-y-auto">
            {LOCALES.map((entry) => {
              const selected = entry.code === locale;
              return (
                <button
                  key={entry.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => choose(entry.code)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-sm transition-colors ${
                    selected
                      ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="flex items-baseline gap-2">
                    <span>{entry.nativeName}</span>
                    <span className="text-[10px] font-normal uppercase tracking-wide text-gray-400">
                      {entry.code}
                    </span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <p className="mt-2 border-t border-gray-100 px-3 pt-2 text-[11px] leading-relaxed text-gray-500 dark:border-gray-800 dark:text-gray-400">
            {t.common.languageNote}
          </p>
        </div>
      )}
    </div>
  );
}
