import React from "react";
import styles from "./about.module.scss";
import { SectionTitle } from "../atoms/section-title/SectionTitle";

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <SectionTitle referenceId="about">About Me</SectionTitle>
      <div>
        <div className={styles.textContainer}>
          <p>
            I&apos;m a Senior Software Engineer specializing in{" "}
            <b>AI agents</b>, <b>Model Context Protocol (MCP) infrastructure</b>
            , and backend systems that automate complex business workflows.
          </p>
          <p>
            Currently at <b>Mercado Libre</b>, I design and ship production AI
            capabilities for Customer Experience—building resilient MCP servers
            in <b>Go</b>, migrating high-volume support flows into modular
            Skills architectures, and engineering evaluation pipelines to ensure
            reliability at regional scale.
          </p>
          <p>
            Beyond enterprise engineering, I partner with businesses to automate
            operational bottlenecks—connecting ERPs, CRMs, APIs, and LLM agents
            into practical systems that typically cut repetitive manual work.
          </p>
          <p>
            With roots in <b>Aeronautical Engineering</b> (Siemens, Airbus) and
            a pragmatic, <b>Clean Architecture</b> mindset, I focus on
            deterministic reliability, observability, and measurable business
            outcomes rather than AI hype.
          </p>
        </div>
        <div className={styles.imgContainer}>
          <img src="./images/profilePic.webp" alt="profile" />
          <a
            href="https://mstefanutti.com/cv"
            target="blank"
            className="mainButton"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
