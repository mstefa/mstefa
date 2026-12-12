import React from "react";
import styles from "./projects.module.scss";
import MainProject from "./MainProject";
import { getProjects } from "@/src/infrastructure/ProjectRepository";
import { SectionTitle } from "../atoms/section-title/SectionTitle";

export default function Projects() {
  const visibleProjects = getProjects().filter(
    (project) => project.show && project.main,
  );
  const [featuredProject, ...secondaryProjects] = visibleProjects;

  return (
    <section className={styles.projectsContainer}>
      <SectionTitle referenceId="projects">Some Things I’ve Built</SectionTitle>
      {featuredProject && (
        <MainProject project={featuredProject} featured />
      )}
      {secondaryProjects.length > 0 && (
        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project) => (
            <MainProject key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
