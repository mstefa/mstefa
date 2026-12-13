"use client";
import styles from "./footer.module.scss";
import { useLocale } from "../i18n/LocaleProvider";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className={styles.footer}>
      <p>{t.footer.credit}</p>
    </footer>
  );
}
