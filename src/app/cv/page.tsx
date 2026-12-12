"use client";
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import styles from "./page.module.scss";
import NavBar from "@/src/components/navBar/NavBar";
import { getJobs } from "@/src/infrastructure/JobRepository";
import { getEducation } from "@/src/infrastructure/EducationRepository";
import { getPersonalInfo } from "@/src/infrastructure/PersonaInfoRepository";

const experience = getJobs();
const education = getEducation();
const cvData = getPersonalInfo();

function renderBulletText(text: string) {
  const colonIndex = text.indexOf(":");
  if (colonIndex > 0 && colonIndex < 45) {
    const label = text.slice(0, colonIndex + 1);
    const rest = text.slice(colonIndex + 1);
    return (
      <>
        <strong className={styles.bulletLead}>{label}</strong>
        {rest}
      </>
    );
  }
  return text;
}

export default function CvPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: `${cvData.name} - CV`,
  });

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.navWrapper}>
        <NavBar />
      </div>

      <main className={styles.main} ref={contentRef}>
        <header className={styles.header}>
          <h1 className={styles.h1}>{cvData.name}</h1>
          <h2 className={styles.h2}>{cvData.title}</h2>
          <div className={styles.contactLine}>
            <a href={`mailto:${cvData.contact.email}`}>
              {cvData.contact.email}
            </a>
            <span className={styles.separator} aria-hidden="true">
              |
            </span>
            <span>{cvData.contact.phone}</span>
            <span className={styles.separator} aria-hidden="true">
              |
            </span>
            <span>{cvData.contact.location}</span>
            <span className={styles.separator} aria-hidden="true">
              |
            </span>
            <a
              href={`https://${cvData.contact.website}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cvData.contact.website}
            </a>
            <span className={styles.separator} aria-hidden="true">
              |
            </span>
            <a
              href={`https://${cvData.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cvData.contact.linkedin}
            </a>
          </div>
        </header>

        <section className={styles.section}>
          <h3 className={styles.h3}>Summary</h3>
          <p className={styles.summary}>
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
            .map((exp) => (
              <article key={exp.id} className={styles.experienceItem}>
                <div className={styles.experienceHeader}>
                  <div className={styles.roleLine}>
                    <strong className={styles.jobTitle}>{exp.title}</strong>
                    <span className={styles.rolePipe} aria-hidden="true">
                      {" "}
                      |{" "}
                    </span>
                    <span className={styles.company}>{exp.company}</span>
                  </div>
                  <span className={styles.dateRange}>
                    {exp.timeRange.replace("->", "–")}
                  </span>
                </div>
                <ul className={styles.bulletList}>
                  {exp.itemsDescriptions.map((d, j) => (
                    <li key={j} className={styles.bulletItem}>
                      {renderBulletText(d.description)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
        </section>

        <section className={styles.section}>
          <h3 className={styles.h3}>Technical Skills &amp; Languages</h3>
          <div className={styles.skillsGrid}>
            {cvData.skillCategories.map((group) => (
              <div key={group.category} className={styles.skillRow}>
                <span className={styles.skillCategory}>{group.category}</span>
                <div className={styles.pills}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.pill}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.h3}>Education</h3>
          <ul className={styles.educationList}>
            {education.map((edu, i) => (
              <li key={i} className={styles.educationItem}>
                <div className={styles.educationHeader}>
                  <div>
                    <strong className={styles.degree}>{edu.degree}</strong>
                    <span className={styles.institution}>
                      {" "}
                      — {edu.institution}
                    </span>
                    {edu.note && (
                      <span className={styles.eduNote}> · {edu.note}</span>
                    )}
                  </div>
                  <span className={styles.dateRange}>{edu.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <button
        type="button"
        className={styles.downloadButton}
        onClick={handlePrint}
      >
        Download CV as PDF
      </button>
    </div>
  );
}
