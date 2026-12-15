/**
 * Interface-language configuration.
 *
 * Scope: the language selector translates the site chrome (header, footer,
 * search dialog and the notices around it). It does not translate tool
 * interfaces or tool copy, and it does not create localized URLs, so no
 * `hreflang` annotations are emitted. Publishing machine-translated tool pages
 * would be worse for users and search engines than shipping an honest,
 * partial interface translation, so that is deliberately out of scope for this
 * release — see `.md files/MULTILINGUAL_GUIDE.md` for the phased plan.
 */

export type Locale =
  | 'en'
  | 'ur'
  | 'ar'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'hi'
  | 'zh'
  | 'ja';

export type Direction = 'ltr' | 'rtl';

export interface LocaleDefinition {
  code: Locale;
  /** Name written in the language itself. */
  nativeName: string;
  /** English name, used for the accessible label and the docs. */
  englishName: string;
  dir: Direction;
}

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALES: LocaleDefinition[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese (Simplified)', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr' },
];

const LOCALE_CODES = new Set<string>(LOCALES.map((locale) => locale.code));

export function isLocale(value: string | null | undefined): value is Locale {
  return value !== null && value !== undefined && LOCALE_CODES.has(value);
}

export function getLocaleDefinition(locale: Locale): LocaleDefinition {
  return LOCALES.find((entry) => entry.code === locale) ?? LOCALES[0];
}

export function getDirection(locale: Locale): Direction {
  return getLocaleDefinition(locale).dir;
}
