"use client";
import React from "react";
import styles from "./about.module.scss";
import { SectionTitle } from "../atoms/section-title/SectionTitle";
import { useLocale } from "../i18n/LocaleProvider";

export default function About() {
  const { t } = useLocale();

  return (
    <section className={styles.aboutSection}>
      <SectionTitle referenceId="about">{t.about.title}</SectionTitle>
      <div>
        <div className={styles.textContainer}>
          {t.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.imgContainer}>
          <img src="./images/profilePic.webp" alt={t.about.profileAlt} />
          <a
            href="/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="mainButton"
          >
            {t.about.resumeButton}
          </a>
        </div>
      </div>
    </section>
  );
}
