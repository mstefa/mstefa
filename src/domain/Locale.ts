export type Locale = "en" | "es";

export const DEFAULT_LOCALE: Locale = "en";
export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "es"] as const;
export const LOCALE_STORAGE_KEY = "mstefa-locale";

export function isSupportedLocale(value: unknown): value is Locale {
  return value === "en" || value === "es";
}

export function resolveLocale(
  preferredLanguages: readonly string[] = [],
  storedLocale?: string | null,
): Locale {
  if (isSupportedLocale(storedLocale)) {
    return storedLocale;
  }

  for (const lang of preferredLanguages) {
    const normalized = lang.trim().toLowerCase();
    if (!normalized) continue;

    const base = normalized.split("-")[0];
    if (isSupportedLocale(base)) {
      return base;
    }
  }

  return DEFAULT_LOCALE;
}
