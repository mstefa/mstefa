import { describe, expect, it } from "vitest";
import { getDictionary } from "./index";
import { getJobs } from "../JobRepository";
import { getProjects } from "../ProjectRepository";

describe("i18n dictionaries and repositories", () => {
  it("keeps EN and ES dictionary structures in parity", () => {
    const en = getDictionary("en");
    const es = getDictionary("es");

    expect(en.about.paragraphs.length).toBe(es.about.paragraphs.length);
    expect(en.services.items.map((s) => s.code)).toEqual(
      es.services.items.map((s) => s.code),
    );
    expect(en.nav.about).not.toBe(es.nav.about);
    expect(en.presentation.roleSpecialty).not.toBe(
      es.presentation.roleSpecialty,
    );
  });

  it("loads localized jobs with matching IDs and defaults to English", () => {
    const defaultJobs = getJobs();
    const enJobs = getJobs("en");
    const esJobs = getJobs("es");

    expect(defaultJobs).toEqual(enJobs);
    expect(esJobs.map((j) => j.id)).toEqual(enJobs.map((j) => j.id));
    expect(esJobs[0].title).not.toBe(enJobs[0].title);
  });

  it("loads localized projects with matching IDs and defaults to English", () => {
    const defaultProjects = getProjects();
    const enProjects = getProjects("en");
    const esProjects = getProjects("es");

    expect(defaultProjects).toEqual(enProjects);
    expect(esProjects.map((p) => p.id)).toEqual(enProjects.map((p) => p.id));
    expect(esProjects[0].name).not.toBe(enProjects[0].name);
  });
});
