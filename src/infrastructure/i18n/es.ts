import { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title:
      "Matías Stefanutti | Ingeniero de Software Senior — Agentes de IA y Automatización de Procesos",
  },
  nav: {
    homeAriaLabel: "Inicio de Matías Stefanutti",
    about: "Sobre mí",
    services: "Servicios",
    work: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
    toggleMenuAriaLabel: "Abrir o cerrar menú de navegación",
    languageSwitchAriaLabel: "Selector de idioma",
  },
  presentation: {
    rolePrimary: "Ingeniero de Software Senior",
    roleSpecialty: "Agentes de IA y Automatización de Procesos",
    scrollAriaLabel: "Ir a la sección Sobre mí",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy un Ingeniero de Software enfocado en producto que trabaja en agentes de IA y automatización de procesos.",
      "Actualmente en Mercado Libre construyo los servicios y las integraciones detrás de nuestros asistentes de Customer Experience: conectando LLMs a sistemas transaccionales core, implementando flujos de autogestión y desarrollando herramientas de evaluación para detectar regresiones antes que los usuarios.",
      "Fuera de mi trabajo diario, ayudo a empresas a mejorar sus procesos y automatizar el trabajo operativo repetitivo, para que puedan enfocar su energía en crear valor.",
      "Mis primeras experiencias fueron en industrias alejadas del software, trabajando en proyectos para Siemens y Airbus. Ese recorrido me dio un enfoque pragmático y una visión más amplia para entender sistemas y procesos complejos, e identificar sus cuellos de botella.",
    ],
    profileAlt: "Foto de perfil de Matías Stefanutti",
    resumeButton: "Currículum",
  },
  services: {
    title: "Cómo puedo ayudarte",
    items: [
      {
        code: "01",
        title: "Asistentes de IA Internos e Integraciones MCP",
        description:
          "Conecto LLMs a tus bases de datos, APIs y herramientas internas para que tu equipo o tus clientes resuelvan solicitudes reales, no solo chatear con un PDF.",
      },
      {
        code: "02",
        title: "Automatización Operativa y de Back-Office",
        description:
          "Automatizo flujos manuales como validación de facturas, seguimiento de pedidos, onboarding y reportes usando Go, TypeScript y Node.js.",
      },
      {
        code: "03",
        title: "Arquitectura Backend y Saneamiento",
        description:
          "Ordeno integraciones legacy, diseño microservicios limpios y sumo logging y métricas adecuadas para que tu stack sea confiable y esté listo para IA.",
      },
    ],
  },
  jobs: {
    title: "Dónde trabajé",
    tabListAriaLabel: "Pestañas de experiencia laboral",
  },
  projects: {
    title: "Algunos proyectos",
    diagramAltSuffix: "diagrama de arquitectura",
    githubLabel: "GitHub",
    githubAriaSuffix: "repositorio en GitHub",
    liveDemoLabel: "Demo en vivo",
    liveDemoAriaSuffix: "demo en vivo",
  },
  contact: {
    title: "Contacto",
    emailPrompt:
      "Si tienes alguna consulta o simplemente quieres saludar, envíame un correo:",
    socialPrompt: "o sígueme en cualquiera de mis redes:",
  },
  footer: {
    credit: "Diseñado y desarrollado por Matías Stefanutti",
  },
};
