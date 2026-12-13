export interface ServiceCopy {
  code: string;
  title: string;
  description: string;
}

export interface Dictionary {
  meta: {
    title: string;
  };
  nav: {
    homeAriaLabel: string;
    about: string;
    services: string;
    work: string;
    projects: string;
    contact: string;
    toggleMenuAriaLabel: string;
    languageSwitchAriaLabel: string;
  };
  presentation: {
    rolePrimary: string;
    roleSpecialty: string;
    lead: string;
    scrollAriaLabel: string;
  };
  about: {
    title: string;
    paragraphs: readonly string[];
    profileAlt: string;
    resumeButton: string;
  };
  services: {
    title: string;
    items: readonly ServiceCopy[];
  };
  jobs: {
    title: string;
    tabListAriaLabel: string;
  };
  projects: {
    title: string;
    diagramAltSuffix: string;
    githubLabel: string;
    githubAriaSuffix: string;
    liveDemoLabel: string;
    liveDemoAriaSuffix: string;
  };
  contact: {
    title: string;
    emailPrompt: string;
    socialPrompt: string;
  };
  footer: {
    credit: string;
  };
}
