import { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title:
      "Matías Stefanutti | Senior Software Engineer — AI Agents & Process Automation",
  },
  nav: {
    homeAriaLabel: "Matías Stefanutti Home",
    about: "About me",
    services: "Services",
    work: "Work",
    projects: "Projects",
    contact: "Contact",
    toggleMenuAriaLabel: "Toggle navigation menu",
    languageSwitchAriaLabel: "Language selector",
  },
  presentation: {
    rolePrimary: "Senior Software Engineer",
    roleSpecialty: "AI Agents & Process Automation",
    lead: "I build Go and TypeScript backends, MCP integrations, and practical AI automations that hold up in production.",
    scrollAriaLabel: "Scroll to About section",
  },
  about: {
    title: "About Me",
    paragraphs: [
      "I'm a backend-focused Software Engineer working on AI agents, Model Context Protocol (MCP) servers, and process automation.",
      "Right now at Mercado Libre, I build the backend and MCP integrations behind our Customer Experience assistants—connecting LLMs to core transactional systems, shipping self-service flows, and building evaluation tools so we can catch regressions before users do.",
      "Outside of my day job, I help companies automate repetitive operational work. Most businesses don't need a flashy AI demo; they need their ERP, billing, and support tools to talk to each other without someone copying and pasting data all day. That's what I build.",
      "Before moving into software, I worked as an Aeronautical Engineer on projects for Siemens and Airbus. That background stuck with me: I like modular architectures, clear error handling, and systems you can actually debug when things go wrong at 2 AM.",
    ],
    profileAlt: "Matías Stefanutti profile photo",
    resumeButton: "Resume",
  },
  services: {
    title: "How I Can Help",
    items: [
      {
        code: "01",
        title: "Internal AI Assistants & MCP Integrations",
        description:
          "Connecting LLMs to your existing databases, APIs, and internal tools so your team or customers can resolve real requests—not just chat with a PDF.",
      },
      {
        code: "02",
        title: "Operational & Back-Office Automation",
        description:
          "Automating manual workflows like invoice validation, order tracking, onboarding, and reporting using Go, TypeScript, and Node.js.",
      },
      {
        code: "03",
        title: "Backend Architecture & Cleanup",
        description:
          "Untangling legacy integrations, designing clean microservices, and adding proper logging and metrics so your stack is reliable and ready for AI.",
      },
    ],
  },
  jobs: {
    title: "Where I’ve Worked",
    tabListAriaLabel: "Job tabs",
  },
  projects: {
    title: "Some Things I’ve Built",
    diagramAltSuffix: "architecture diagram",
    githubLabel: "GitHub",
    githubAriaSuffix: "GitHub repository",
    liveDemoLabel: "Live Demo",
    liveDemoAriaSuffix: "live demo",
  },
  contact: {
    title: "Get In Touch",
    emailPrompt:
      "Whether you have a question or just want to say hi, feel free to send me an email:",
    socialPrompt: "or follow me in any social network:",
  },
  footer: {
    credit: "Designed & Built by Matías Stefanutti",
  },
};
