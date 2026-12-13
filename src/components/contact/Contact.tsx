"use client";
import React from "react";
import styles from "./contact.module.scss";
import { Icon } from "../icon/Icon";
import { SectionTitle } from "../atoms/section-title/SectionTitle";
import { useLocale } from "../i18n/LocaleProvider";

export default function Contact() {
  const { t } = useLocale();

  return (
    <section className={styles.contact}>
      <SectionTitle referenceId="contact">{t.contact.title}</SectionTitle>
      <div className={styles.contactContainer}>
        <p>{t.contact.emailPrompt}</p>
        <a href="mailto:mstefanutti24@gmail.com" target="blank">
          <i className={styles.emailIcon}>
            <Icon size="small" icon="email"></Icon>
          </i>{" "}
          mstefanutti24@gmail.com
        </a>
        <p>{t.contact.socialPrompt}</p>
        <div>
          <a href="https://www.linkedin.com/in/matiasstefanutti/" target="blank">
            <i>
              <Icon size="large" icon="linkedin"></Icon>
            </i>
          </a>
          <a href="https://github.com/mstefa" target="blank">
            <i>
              <Icon size="large" icon="github"></Icon>
            </i>
          </a>
          <a href="https://twitter.com/mstefanutti" target="blank">
            <i>
              <Icon size="large" icon="twitter"></Icon>
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}
