import React from "react";
import styles from "./presentation.module.scss";
import { Icon } from "../icon/Icon";

export default function Presentation() {
  return (
    <section className={styles.container}>
      <div className={styles.heroContent}>
        <h1 className={styles.name}>Matías Stefanutti</h1>
        <h2 className={styles.role}>
          <span className={styles.rolePrimary}>Senior Software Engineer</span>
          <span className={styles.roleDivider} aria-hidden="true">
            {" "}
            —{" "}
          </span>
          <span className={styles.roleSpecialty}>
            AI Agents, MCP Infrastructure &amp; Process Automation
          </span>
        </h2>
        <p className={styles.lead}>
          Building{" "}
          <strong>production-grade backend systems in Go &amp; TypeScript</strong>{" "}
          and <strong>autonomous AI workflows</strong> that turn complex
          operations into reliable, self-service experiences.
        </p>
      </div>
      <div className={styles.arrow}>
        <a href="#about" aria-label="Scroll to About section">
          <Icon icon="chevronDown" size="large"></Icon>
        </a>
      </div>
    </section>
  );
}
