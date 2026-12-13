import jobsDataEn from "../../data/jobsData.json";
import jobsDataEs from "../../data/jobsData.es.json";
import JobData from "../domain/Job";
import { DEFAULT_LOCALE, Locale } from "../domain/Locale";

const JOBS_BY_LOCALE: Record<Locale, JobData[]> = {
  en: jobsDataEn as unknown as JobData[],
  es: jobsDataEs as unknown as JobData[],
};

export function getJobs(locale: Locale = DEFAULT_LOCALE): JobData[] {
  return JOBS_BY_LOCALE[locale] ?? JOBS_BY_LOCALE[DEFAULT_LOCALE];
}
