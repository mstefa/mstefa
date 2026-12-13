"use client";

import React from "react";
import { Locale, SUPPORTED_LOCALES } from "@/src/domain/Locale";
import { useLocale } from "../i18n/LocaleProvider";
import styles from "./languageSwitch.module.scss";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  es: "ES",
};

interface LanguageSwitchProps {
  onSelect?: () => void;
}

export function LanguageSwitch({ onSelect }: LanguageSwitchProps) {
  const { locale, setLocale, t } = useLocale();

  const handleSelect = (nextLocale: Locale) => {
    if (nextLocale !== locale) {
      setLocale(nextLocale);
    }
    onSelect?.();
  };

  return (
    <div
      className={styles.switcher}
      role="group"
      aria-label={t.nav.languageSwitchAriaLabel}
    >
      {SUPPORTED_LOCALES.map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            className={isActive ? styles.optionActive : styles.option}
            aria-pressed={isActive}
            onClick={() => handleSelect(code)}
          >
            {LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
