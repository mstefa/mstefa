"use client";
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import styles from "./page.module.scss";
import { getJobs } from "@/src/infrastructure/JobRepository";
import { getEducation } from "@/src/infrastructure/EducationRepository";
import { getPersonalInfo } from "@/src/infrastructure/PersonaInfoRepository";

const experience = getJobs();
const education = getEducation();

const cvData = getPersonalInfo();

export default function CvPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: `${cvData.name}-CV`,
  });

  return (
    <>
      <main className={styles.main} ref={contentRef}>
        <header className={styles.header}>
          <h1 className={styles.h1}>{cvData.name}</h1>
          <h2 className={styles.h2}>{cvData.title}</h2>
          <div className={styles.div}>
            <span>{cvData.contact.email} | </span>
            <span>{cvData.contact.phone} | </span>
            <span>{cvData.contact.location} | </span>
            <span>
              <a
                href={`https://${cvData.contact.website}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cvData.contact.website}
              </a>
              {" | "}
            </span>
            <span>
              <a
                href={`https://${cvData.contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cvData.contact.linkedin}
              </a>
            </span>
          </div>
        </header>

        <section className={styles.section}>
          <p className={styles.mainDescription}>
            Senior Software Engineer specializing in AI agents, Model Context
            Protocol (MCP) infrastructure, and scalable backend systems in Go,
            TypeScript, and Node.js. Experienced in designing production
            conversational platforms handling hundreds of thousands of monthly
            interactions, automating complex B2B and post-purchase workflows,
            and building multi-turn evaluation pipelines. Combines a pragmatic
            Clean/Hexagonal Architecture mindset with an Aeronautical
            Engineering background (Siemens, Airbus) focused on reliability,
            observability, and measurable business outcomes.
          </p>
        </section>

        <section className={styles.section}>
          <h3 className={styles.h3}>Experience</h3>
          {experience
            .filter((exp) => exp.showOnCv)
            .map((exp, i) => (
              <div key={i} className={styles.div}>
                <div>
                  <strong>{exp.title}</strong>, {exp.company}
                  <span className={styles.span}>
                    {exp.timeRange.replace("->", "–")}
                  </span>
                </div>
                <ul className={styles.ul}>
                  {exp.itemsDescriptions.map((d, j) => (
                    <li key={j} className={styles.li}>
                      · {d.description}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </section>

        <section className={styles.section}>
          <h3 className={styles.h3}>Education</h3>
          <ul className={styles.ul}>
            {education.map((edu, i) => (
              <li key={i} className={styles.li}>
                <strong>{edu.degree}</strong>, {edu.institution}
                <span className={styles.span}>{edu.year}</span>
                <p>{edu.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.h3}>Technical Skills &amp; Languages</h3>
          <ul className={styles.ul}>
            {cvData.skillCategories.map((group) => (
              <li key={group.category} className={styles.li}>
                · <strong>{group.category}:</strong> {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <button className={styles.downloadButton} onClick={handlePrint}>
        Download CV as PDF
      </button>
    </>
  );
}
