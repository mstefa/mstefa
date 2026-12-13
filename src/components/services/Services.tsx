"use client";
import React from "react";
import styles from "./services.module.scss";
import { SectionTitle } from "../atoms/section-title/SectionTitle";
import { useLocale } from "../i18n/LocaleProvider";

export default function Services() {
  const { t } = useLocale();

  return (
    <section className={styles.servicesSection}>
      <SectionTitle referenceId="services">{t.services.title}</SectionTitle>
      <div className={styles.grid}>
        {t.services.items.map((service) => (
          <article key={service.code} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardCode}>{service.code}</span>
              <span className={styles.cardAccent} aria-hidden="true" />
            </div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.cardDescription}>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
