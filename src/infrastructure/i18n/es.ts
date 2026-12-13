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
    lead: "Desarrollo backends en Go y TypeScript, integraciones MCP y automatizaciones prácticas con IA diseñadas para producción.",
    scrollAriaLabel: "Ir a la sección Sobre mí",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy un Ingeniero de Software enfocado en backend que trabaja en agentes de IA, servidores Model Context Protocol (MCP) y automatización de procesos.",
      "Actualmente en Mercado Libre construyo el backend y las integraciones MCP detrás de nuestros asistentes de Customer Experience: conectando LLMs a sistemas transaccionales core, implementando flujos de autogestión y desarrollando herramientas de evaluación para detectar regresiones antes que los usuarios.",
      "Fuera de mi trabajo diario, ayudo a empresas a automatizar tareas operativas repetitivas. La mayoría de los negocios no necesita una demo llamativa de IA; necesita que su ERP, facturación y soporte se comuniquen entre sí sin que alguien copie y pegue datos todo el día. Eso es lo que construyo.",
      "Antes de pasarme al software, trabajé como Ingeniero Aeronáutico en proyectos para Siemens y Airbus. Esa experiencia me quedó marcada: prefiero arquitecturas modulares, manejo claro de errores y sistemas que realmente se puedan depurar cuando algo falla a las 2 AM.",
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
