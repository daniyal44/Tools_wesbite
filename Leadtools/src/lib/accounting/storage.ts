import type { AppState } from './types';

export function storageKeyFor(appId: string): string {
  return `leadtools_${appId}_ledger_v1`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/**
 * Reads persisted state. Version 1 records (before vehicles/fuel usage) are
 * migrated in memory to version 2 without rewriting the stored payload until
 * the next save. Invalid payloads fall back to the caller's empty state.
 */
function migrate(value: unknown): AppState | null {
  if (!isRecord(value)) return null;

  if (value.version === 1) {
    const base = value as unknown as AppState;
    if (
      !Array.isArray(base.items) ||
      !Array.isArray(base.parties) ||
      !Array.isArray(base.transactions) ||
      typeof base.cashOpening !== 'number' ||
      typeof base.capital !== 'number'
    ) {
      return null;
    }
    return { ...base, version: 2, vehicles: [], fuelUsage: [] };
  }

  if (value.version === 2) {
    const candidate = value as unknown as AppState;
    return (
      Array.isArray(candidate.items) &&
      Array.isArray(candidate.parties) &&
      Array.isArray(candidate.transactions) &&
      Array.isArray(candidate.vehicles) &&
      Array.isArray(candidate.fuelUsage) &&
      typeof candidate.cashOpening === 'number' &&
      typeof candidate.capital === 'number'
        ? candidate
        : null
    );
  }

  return null;
}

/** Reads persisted state; never throws and never writes. */
export function loadState(key: string, fallback: AppState): AppState {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return migrate(parsed) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Persists state; quota/private-mode failures are ignored so the app still works for the session. */
export function saveState(key: string, state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Ignore storage errors; the in-session state remains valid.
  }
}

export function clearState(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore.
  }
}
