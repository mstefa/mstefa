"use client";
import React from "react";
import styles from "./projects.module.scss";
import MainProject from "./MainProject";
import { getProjects } from "@/src/infrastructure/ProjectRepository";
import { SectionTitle } from "../atoms/section-title/SectionTitle";
import { useLocale } from "../i18n/LocaleProvider";

export default function Projects() {
  const { locale, t } = useLocale();
  const projects = getProjects(locale);

  return (
    <section className={styles.projectsContainer}>
      <SectionTitle referenceId="projects">{t.projects.title}</SectionTitle>
      {projects.map((project) => {
        if (project.show && project.main) {
          return <MainProject key={project.id} project={project} />;
        }
        return null;
      })}
    </section>
  );
}
