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
    title: "AI Agents & Copilot Integrations",
    description:
      "Custom LLM assistants connected to your internal tools, databases, and APIs via Model Context Protocol (MCP) to resolve customer or team requests autonomously.",
  },
  {
    code: "02",
    title: "End-to-End Process Automation",
    description:
      "Replacing manual, error-prone workflows (invoicing, order tracking, onboarding, reporting) with event-driven backend pipelines in Go, TypeScript, and Node.js.",
  },
  {
    code: "03",
    title: "Backend Architecture & Legacy Modernization",
    description:
      "Designing scalable microservices, refactoring fragile integrations, and adding production observability so your core systems are ready for AI adoption.",
  },
];

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <SectionTitle referenceId="services">
        How We Can Work Together
      </SectionTitle>
      <div className={styles.grid}>
        {SERVICES.map((service) => (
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
