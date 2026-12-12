import React from "react";
import styles from "./services.module.scss";
import { SectionTitle } from "../atoms/section-title/SectionTitle";

interface ServiceItem {
  code: string;
  title: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    code: "01",
    title: "Internal AI Assistants & MCP Integrations",
    description:
      "Connecting LLMs to your existing databases, APIs, and internal tools so your team or customers can resolve real requests—not just chat with a PDF.",
  },
  {
    code: "02",
    title: "Operational & Back-Office Automation",
    description:
      "Automating manual workflows like invoice validation, order tracking, onboarding, and reporting using Go, TypeScript, and Node.js.",
  },
  {
    code: "03",
    title: "Backend Architecture & Cleanup",
    description:
      "Untangling legacy integrations, designing clean microservices, and adding proper logging and metrics so your stack is reliable and ready for AI.",
  },
];

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <SectionTitle referenceId="services">How I Can Help</SectionTitle>
      <ol className={styles.list}>
        {SERVICES.map((service) => (
          <li key={service.code} className={styles.row}>
            <span className={styles.rowCode}>{service.code}</span>
            <h3 className={styles.rowTitle}>{service.title}</h3>
            <p className={styles.rowDescription}>{service.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
