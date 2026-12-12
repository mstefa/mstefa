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
            I&apos;m a backend-focused Software Engineer working on AI agents,
            Model Context Protocol (MCP) servers, and process automation.
          </p>
          <p>
            Right now at Mercado Libre, I build the backend and MCP integrations
            behind our Customer Experience assistants—connecting LLMs to core
            transactional systems, shipping self-service flows, and building
            evaluation tools so we can catch regressions before users do.
          </p>
          <p>
            Outside of my day job, I help companies automate repetitive
            operational work. Most businesses don&apos;t need a flashy AI demo;
            they need their ERP, billing, and support tools to talk to each
            other without someone copying and pasting data all day. That&apos;s
            what I build.
          </p>
          <p>
            Before moving into software, I worked as an Aeronautical Engineer on
            projects for Siemens and Airbus. That background stuck with me: I
            like modular architectures, clear error handling, and systems you
            can actually debug when things go wrong at 2 AM.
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
