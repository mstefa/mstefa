"use client";
import React from "react";
import styles from "./presentation.module.scss";
import { Icon } from "../icon/Icon";
import { useLocale } from "../i18n/LocaleProvider";

export default function Presentation() {
  const { t } = useLocale();

  return (
    <section className={styles.container}>
      <div className={styles.heroContent}>
        <h1 className={styles.name}>Matías Stefanutti</h1>
        <h2 className={styles.role}>
          <span className={styles.rolePrimary}>
            {t.presentation.rolePrimary}
          </span>
          <span className={styles.roleDivider} aria-hidden="true">
            {" "}
            —{" "}
          </span>
          <span className={styles.roleSpecialty}>
            {t.presentation.roleSpecialty}
          </span>
        </h2>
        <p className={styles.lead}>{t.presentation.lead}</p>
      </div>
      <div className={styles.arrow}>
        <a href="#about" aria-label={t.presentation.scrollAriaLabel}>
          <Icon icon="chevronDown" size="large"></Icon>
        </a>
      </div>
    </section>
  );
}
