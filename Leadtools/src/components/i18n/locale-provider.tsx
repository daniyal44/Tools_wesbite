'use client';

import * as React from 'react';
import {
  DEFAULT_LOCALE,
  getDirection,
  getLocaleDefinition,
  isLocale,
  type Direction,
  type Locale,
} from '@/lib/i18n/config';
import { getDictionary, type Dictionary } from '@/lib/i18n/dictionaries';
import { STORAGE_KEYS, readStorage, writeStorage } from '@/lib/storage';

interface LocaleContextValue {
  locale: Locale;
  dir: Direction;
  /** False until the stored preference has been read on the client. */
  ready: boolean;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = React.createContext<LocaleContextValue | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // English on the server and on the first client render, so hydration matches.
  // The stored preference is applied in an effect, which also updates the
  // document's lang and dir attributes.
  const [locale, setLocaleState] = React.useState<Locale>(DEFAULT_LOCALE);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const stored = readStorage(STORAGE_KEYS.locale);
    // The stored preference is only readable on the client, and applying it
    // during render would desynchronise hydration. This effect is the intended
    // boundary, so the synchronous update is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isLocale(stored)) setLocaleState(stored);
    setReady(true);
  }, []);

  React.useEffect(() => {
    const { dir } = getLocaleDefinition(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    writeStorage(STORAGE_KEYS.locale, next);
  }, []);

  const value = React.useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: getDirection(locale),
      ready,
      setLocale,
      t: getDictionary(locale),
    }),
    [locale, ready, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/**
 * Reads the active interface locale. Components outside the provider fall back
 * to English rather than throwing, so the provider can be mounted around the
 * chrome without making every consumer a hard requirement.
 */
export function useLocale(): LocaleContextValue {
  const context = React.useContext(LocaleContext);
  if (context) return context;

  return {
    locale: DEFAULT_LOCALE,
    dir: getDirection(DEFAULT_LOCALE),
    ready: false,
    setLocale: () => undefined,
    t: getDictionary(DEFAULT_LOCALE),
  };
}
