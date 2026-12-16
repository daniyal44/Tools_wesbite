/**
 * Browser storage keys for per-visitor preferences.
 *
 * The site was previously published under a different name, and every key was
 * prefixed with that name. Renaming the keys outright would silently discard a
 * returning visitor's starred tools, recent list and theme choice, so
 * `readStorage` falls back to the legacy key once, copies the value to the new
 * key, and removes the old one.
 *
 * The legacy prefix appears only in this file. Nothing else in the app reads or
 * writes it, and the privacy policy documents the current key names.
 */

const PREFIX = 'leadtools';
const LEGACY_PREFIX = 'leadtools';

export const STORAGE_KEYS = {
  /** `leadtools-theme` — "light" or "dark". */
  theme: `${PREFIX}-theme`,
  /** JSON array of starred tool slugs. */
  favorites: `${PREFIX}_favorite_tools`,
  /** JSON array of `{ slug, name, category, timestamp }` for recently opened tools. */
  recent: `${PREFIX}_recent_tools`,
  /** JSON object of per-slug "up" / "down" feedback. */
  feedback: `${PREFIX}_tool_feedback`,
  /** JSON array of bookmarked AI directory entry slugs. */
  savedAiTools: `${PREFIX}_saved_ai_tools`,
  /** JSON array of sprint retrospective cards. */
  retroCards: `${PREFIX}_retro_cards`,
  /** JSON object with video frame extractor settings. */
  videoFrames: `${PREFIX}_video_frames_settings`,
  /** Interface language code, e.g. "en" or "ur". */
  locale: `${PREFIX}_locale`,
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

const LEGACY_KEYS: Record<string, string> = {
  [STORAGE_KEYS.theme]: `${LEGACY_PREFIX}-theme`,
  [STORAGE_KEYS.favorites]: `${LEGACY_PREFIX}_favorite_tools`,
  [STORAGE_KEYS.recent]: `${LEGACY_PREFIX}_recent_tools`,
  [STORAGE_KEYS.feedback]: `${LEGACY_PREFIX}_tool_feedback`,
  [STORAGE_KEYS.savedAiTools]: `${LEGACY_PREFIX}_saved_ai_tools`,
  [STORAGE_KEYS.retroCards]: `${LEGACY_PREFIX}_retro_cards`,
  [STORAGE_KEYS.videoFrames]: `${LEGACY_PREFIX}_video_frames_settings`,
};

export const FAVORITES_EVENT = `${PREFIX}_favorites_updated`;
/** Event name other tabs/listeners may still listen for. */
export const LEGACY_FAVORITES_EVENT = `${LEGACY_PREFIX}_favorites_updated`;

/**
 * Reads a preference, migrating a legacy value on first access. Storage can
 * throw in private browsing or when site data is blocked, so callers always get
 * a value or `null` rather than an exception.
 */
export function readStorage(key: StorageKey): string | null {
  try {
    const current = localStorage.getItem(key);
    if (current !== null) return current;

    const legacyKey = LEGACY_KEYS[key];
    if (!legacyKey) return null;

    const legacy = localStorage.getItem(legacyKey);
    if (legacy === null) return null;

    localStorage.setItem(key, legacy);
    localStorage.removeItem(legacyKey);
    return legacy;
  } catch {
    return null;
  }
}

export function writeStorage(key: StorageKey, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage unavailable or full — preference falls back to the default.
  }
}

export function removeStorage(key: StorageKey): void {
  try {
    localStorage.removeItem(key);
    const legacyKey = LEGACY_KEYS[key];
    if (legacyKey) localStorage.removeItem(legacyKey);
  } catch {
    // Nothing to do.
  }
}
