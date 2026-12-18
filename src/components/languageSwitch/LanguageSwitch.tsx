"use client";

import React, { useEffect, useRef, useState } from "react";
import { Locale, SUPPORTED_LOCALES } from "@/src/domain/Locale";
import { useLocale } from "../i18n/LocaleProvider";
import styles from "./languageSwitch.module.scss";

const LOCALE_OPTIONS: Record<Locale, { code: string; label: string }> = {
  en: { code: "EN", label: "English" },
  es: { code: "ES", label: "Español" },
};

interface LanguageSwitchProps {
  onSelect?: () => void;
}

export function LanguageSwitch({ onSelect }: LanguageSwitchProps) {
  const { locale, setLocale, t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextLocale: Locale) => {
    if (nextLocale !== locale) {
      setLocale(nextLocale);
    }
    setIsOpen(false);
    onSelect?.();
  };

  const current = LOCALE_OPTIONS[locale];

  return (
    <div ref={containerRef} className={styles.switcher}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t.nav.languageSwitchAriaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg
          className={styles.globe}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span>{current.code}</span>
        <svg
          className={isOpen ? styles.chevronOpen : styles.chevron}
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul
          className={styles.menu}
          role="listbox"
          aria-label={t.nav.languageSwitchAriaLabel}
        >
          {SUPPORTED_LOCALES.map((code) => {
            const isActive = locale === code;
            const option = LOCALE_OPTIONS[code];
            return (
              <li key={code} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={isActive ? styles.itemActive : styles.item}
                  onClick={() => handleSelect(code)}
                >
                  <span className={styles.itemCode}>{option.code}</span>
                  <span className={styles.itemLabel}>{option.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
