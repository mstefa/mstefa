"use client";
import React, { FunctionComponent } from "react";
import styles from "./mainProject.module.scss";
import Project from "@/src/domain/Project";
import { Icon } from "../icon/Icon";
import { useLocale } from "../i18n/LocaleProvider";

interface MainProjectProps {
  project: Project;
}

const MainProject: FunctionComponent<MainProjectProps> = ({ project }) => {
  const { t } = useLocale();
  const primaryLink = project.page || project.repository;

  return (
    <article id={project.id} className={styles.mainProject}>
      <div className={styles.imgContainer}>
        {primaryLink ? (
          <a href={primaryLink} target="_blank" rel="noopener noreferrer">
            <img
              src={project.img}
              alt={`${project.name} ${t.projects.diagramAltSuffix}`}
            />
          </a>
        ) : (
          <img
            src={project.img}
            alt={`${project.name} ${t.projects.diagramAltSuffix}`}
          />
        )}
      </div>

      <div className={styles.textContainer}>
        <header className={styles.header}>
          {primaryLink ? (
            <a href={primaryLink} target="_blank" rel="noopener noreferrer">
              <h3>{project.name}</h3>
            </a>
          ) : (
            <h3>{project.name}</h3>
          )}
          {project.subtitle && (
            <p className={styles.subtitle}>{project.subtitle}</p>
          )}
        </header>

        <p className={styles.description}>{project.description}</p>

        <ul className={styles.tags}>
          {project.technologies.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>

        {(project.repository || project.page) && (
          <div className={styles.links}>
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} ${t.projects.githubAriaSuffix}`}
              >
                <i>
                  <Icon size="small" icon="github" />
                </i>
                <span>{t.projects.githubLabel}</span>
              </a>
            )}
            {project.page && (
              <a
                href={project.page}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} ${t.projects.liveDemoAriaSuffix}`}
              >
                <i>
                  <Icon size="small" icon="link" />
                </i>
                <span>{t.projects.liveDemoLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default MainProject;
