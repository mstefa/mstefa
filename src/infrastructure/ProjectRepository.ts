import projectDataEn from "../../data/projectsData.json";
import projectDataEs from "../../data/projectsData.es.json";
import Project from "../domain/Project";
import { DEFAULT_LOCALE, Locale } from "../domain/Locale";

const PROJECTS_BY_LOCALE: Record<Locale, Project[]> = {
  en: projectDataEn.projects as unknown as Project[],
  es: projectDataEs.projects as unknown as Project[],
};

export function getProjects(locale: Locale = DEFAULT_LOCALE): Project[] {
  return PROJECTS_BY_LOCALE[locale] ?? PROJECTS_BY_LOCALE[DEFAULT_LOCALE];
}
