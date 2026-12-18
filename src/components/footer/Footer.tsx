"use client";
import styles from "./footer.module.scss";
import { useLocale } from "../i18n/LocaleProvider";
import { LanguageSwitch } from "../languageSwitch/LanguageSwitch";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className={styles.footer}>
      <p>{t.footer.credit}</p>
      <div className={styles.languageControl}>
        <LanguageSwitch />
      </div>
    </footer>
  );
}
