import { DEFAULT_LOCALE, Locale } from "@/src/domain/Locale";
import { en } from "./en";
import { es } from "./es";
import { Dictionary } from "./types";

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  es,
};

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export type { Dictionary, ServiceCopy } from "./types";
