export type Lang = "en" | "es";
/** Each project has its own form; see src/components/form.tsx. */
export type Shape = "sphere" | "ring" | "plates" | "trio" | "sheet" | "arch" | "hourglass" | "strands" | "knot";
export type Project = { shape: Shape; name: string; role: string; body: string; stack: string; sites?: string[] };

export const contact = {
  /** Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. Without it, the email link is hidden. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  whatsapp: "https://wa.me/50670701474",
  linkedin: "https://www.linkedin.com/in/juakcalvog",
  github: "https://github.com/juankcalvo",
};

const en = {
  meta: {
    title: "Juan Carlos Calvo, AI and software engineer",
    description: "AI and software engineer in San José, Costa Rica. Projects in AI automation, business platforms and cloud, and the tools behind them.",
  },
  nav: { work: "Projects", services: "Services", experience: "Experience", contact: "Contact", other: "ES", otherLabel: "Español", skip: "Skip to content" },
  cv: { label: "Curriculum", href: "/Juan_Carlos_Calvo_CV_EN.pdf" },
  motion: { play: "Turn motion on", pause: "Turn motion off" },
  hero: { name: "Juan Carlos Calvo", line: "AI and software engineer. Co-founder of Aistraen, in San José, Costa Rica." },
  work: {
    heading: "Projects",
    items: [
      { shape: "ring", name: "Assistant for Facel", role: "Aistraen team", body: "Answers customers with AI, day and night. Most of the staff who replied to messages could move to other work.", stack: "AI customer support" },
      { shape: "plates", name: "Orbexa", role: "Lead developer", body: "Restaurant platform: management, point of sale, kitchen and one API with 550+ documented operations.", stack: "Next.js, Fastify, PostgreSQL", sites: ["orbexa.studio", "pos.orbexa.studio"] },
      { shape: "trio", name: "Real-estate CRM", role: "Lead developer", body: "CRM and public listings for many agencies. The database itself keeps each one’s data apart.", stack: "NestJS, Next.js, PostgreSQL row-level security" },
      { shape: "sheet", name: "ContaOS", role: "Creator", body: "Turns invoices into journal entries. AI reads, fixed rules decide, and any doubtful amount goes to a person.", stack: "Python, LangGraph" },
      { shape: "arch", name: "Event access", role: "Design, build and deployment", body: "PDF tickets and QR scanning from any phone, in place of a printed list at the door.", stack: "Angular, Node.js, PostgreSQL, AWS" },
      { shape: "hourglass", name: "Time tracking", role: "Freelance, Mayoreo del Istmo", body: "Attendance for a retailer with several locations, with roles, encryption and data for the official time report.", stack: "Angular, Node.js, PostgreSQL" },
      { shape: "strands", name: "Agent Team", role: "Creator", body: "Runs several AI coding agents in parallel. Nothing is accepted without tests and an independent review.", stack: "Claude Code, Node.js" },
      { shape: "knot", name: "Pray for Us", role: "Personal project", body: "Cooperative horror game, in development, made by directing AI coding agents.", stack: "Unreal Engine 5, C++" },
    ] as Project[],
  },
  experience: {
    heading: "Experience",
    items: [
      { when: "2025 – present", where: "Aistraen", role: "AI and full-stack engineer, co-founder. Commercial partner of Facel" },
      { when: "2024 – 2026", where: "Mayoreo del Istmo", role: "Full-stack developer, freelance" },
      { when: "2024", where: "CREDID.NET", role: "Software engineer. 10+ automations and web scrapers that cut data collection from hours to minutes" },
      { when: "2023", where: "Asociación Roblealto", role: "Full-stack developer, volunteer. Inventory for a children’s nonprofit, in ASP.NET Core and SQL Server" },
    ],
    studies: "Studies",
    study: [
      { when: "In progress", where: "Universidad CENFOTEC", role: "M.Sc. in Cybersecurity" },
      { when: "Completed", where: "Universidad Fidélitas", role: "B.Sc. in Systems Engineering" },
    ],
  },
  about: {
    heading: "Skills",
    items: [
      ["AI and automation", "Claude Code, OpenAI Codex, LangGraph, AI agents, structured extraction, human review, web scraping"],
      ["Languages", "TypeScript, Python, C#"],
      ["Interfaces", "React, Next.js, Angular"],
      ["Services and APIs", "Node.js, NestJS, Fastify, Express, ASP.NET Core, REST, OpenAPI"],
      ["Data", "PostgreSQL, SQL Server, Prisma, multi-tenant isolation"],
      ["Cloud", "AWS (EC2, S3, CloudFront, Aurora), Docker, Linux. Preparing for the KCNA Kubernetes exam"],
      ["Quality and security", "Playwright, Vitest, Jest, role-based access, OWASP Top 10"],
      ["Spoken languages", "Spanish, native. English, B2"],
    ],
  },
  services: {
    title: "IT department for businesses",
    description: "An outside IT department for businesses in Costa Rica: custom systems, automation, AI, electronic invoicing, cloud and technical support.",
    heading: "Your company’s IT department",
    line: "Systems, automation and technical support with one person in charge, from the first conversation to daily use.",
    ask: "Talk on WhatsApp",
    scope: "What it covers",
    items: [
      { shape: "plates", name: "Custom systems", role: "Development", body: "Point of sale, reservations, inventory, payroll, customers or whatever your operation needs, on computers and phones.", stack: "Examples: Orbexa for restaurants, and access control for events" },
      { shape: "strands", name: "Automation", role: "Processes", body: "Invoices that become accounting entries, data that collects itself and reports nobody has to put together by hand.", stack: "Example: from hours to minutes collecting data at CREDID.NET" },
      { shape: "ring", name: "AI assistants", role: "Customer service", body: "They answer your customers’ questions day and night, so your staff can focus on other work.", stack: "Example: the assistant for Facel, delivered with the Aistraen team" },
      { shape: "sheet", name: "Electronic invoicing", role: "Finance", body: "I look into what is failing, fix the errors and connect it to the systems you already use.", stack: "Invoices, accounting and point of sale" },
      { shape: "arch", name: "Cloud and security", role: "Infrastructure", body: "Servers, backups, updates and permissions, so each person only gets into what they need.", stack: "AWS, Docker, Linux and PostgreSQL" },
      { shape: "trio", name: "Technical support", role: "Day to day", body: "One direct contact to solve problems, deal with technology vendors and decide what comes first.", stack: "Remote, or on site in Costa Rica by arrangement" },
    ] as Project[],
    start: "How we start",
    steps: [
      ["Assessment", "I learn how your company works, which systems you use and where time is being lost."],
      ["Plan", "You get the priorities in writing, with scope, cost and what each one solves."],
      ["First improvement", "We start with whatever helps your operation most, tested before anyone uses it."],
      ["Follow-up", "I support your team, fix what comes up and keep the plan up to date."],
    ],
    ways: "Ways to work together",
    options: [
      ["By project", "For one specific system or problem, quoted before starting."],
      ["Monthly", "Ongoing IT department, with a scope agreed for each month."],
      ["Direct hire", "I join your company as part of the team."],
    ],
    terms: "What you can count on",
    promises: [
      ["Your data is yours", "Accounts, access and data stay in your company’s name."],
      ["No surprises", "No extra work starts without its price approved."],
      ["Confidentiality", "Your company’s information stays between us, with a signed agreement if you want one."],
      ["Documentation", "Everything is written down, so you never depend on one person’s memory."],
    ],
    background: "Experience",
    closing: "Let’s talk about your company",
    invite: "Tell me what is taking up your time today and I’ll tell you how I would solve it.",
  },
  contact: { heading: "Let’s talk", body: "Available for full-time roles and selected freelance projects.", email: "Email" },
};

export type Content = typeof en;

const es: Content = {
  meta: {
    title: "Juan Carlos Calvo, ingeniero de IA y software",
    description: "Ingeniero de IA y software en San José, Costa Rica. Proyectos de automatización con IA, plataformas de negocio y nube, y las herramientas detrás.",
  },
  nav: { work: "Proyectos", services: "Servicios", experience: "Experiencia", contact: "Contacto", other: "EN", otherLabel: "English", skip: "Ir al contenido" },
  cv: { label: "Currículum", href: "/Juan_Carlos_Calvo_CV_ES.pdf" },
  motion: { play: "Activar movimiento", pause: "Detener movimiento" },
  hero: { name: "Juan Carlos Calvo", line: "Ingeniero de IA y software. Cofundador de Aistraen, en San José, Costa Rica." },
  work: {
    heading: "Proyectos",
    items: [
      { shape: "ring", name: "Asistente para Facel", role: "Equipo de Aistraen", body: "Atiende a los clientes con IA, de día y de noche. La mayoría del personal que contestaba mensajes pudo pasar a otras tareas.", stack: "Atención al cliente con IA" },
      { shape: "plates", name: "Orbexa", role: "Desarrollador principal", body: "Plataforma para restaurantes: gestión, punto de venta, cocina y una API con más de 550 operaciones.", stack: "Next.js, Fastify, PostgreSQL", sites: ["orbexa.studio", "pos.orbexa.studio"] },
      { shape: "trio", name: "CRM inmobiliario", role: "Desarrollador principal", body: "CRM y sitio de propiedades para varias inmobiliarias. La propia base de datos separa los datos de cada una.", stack: "NestJS, Next.js, seguridad por filas de PostgreSQL" },
      { shape: "sheet", name: "ContaOS", role: "Creador", body: "Convierte facturas en asientos contables. La IA lee, reglas fijas deciden y todo monto dudoso pasa a una persona.", stack: "Python, LangGraph" },
      { shape: "arch", name: "Acceso a eventos", role: "Diseño, desarrollo y despliegue", body: "Entradas en PDF y lectura de QR desde cualquier teléfono, en lugar de una lista impresa en la puerta.", stack: "Angular, Node.js, PostgreSQL, AWS" },
      { shape: "hourglass", name: "Control de asistencia", role: "Freelance, Mayoreo del Istmo", body: "Jornadas de un comercio con varias sedes, con roles, cifrado y datos para el reporte oficial.", stack: "Angular, Node.js, PostgreSQL" },
      { shape: "strands", name: "Agent Team", role: "Creador", body: "Pone a varios agentes de IA a programar en paralelo. Nada se acepta sin pruebas ni revisión independiente.", stack: "Claude Code, Node.js" },
      { shape: "knot", name: "Pray for Us", role: "Proyecto personal", body: "Juego de terror cooperativo, en desarrollo, hecho dirigiendo agentes de IA.", stack: "Unreal Engine 5, C++" },
    ],
  },
  experience: {
    heading: "Experiencia",
    items: [
      { when: "2025 – actualidad", where: "Aistraen", role: "Ingeniero de IA y full-stack, cofundador. Empresa aliada comercial de Facel" },
      { when: "2024 – 2026", where: "Mayoreo del Istmo", role: "Desarrollador full-stack, freelance" },
      { when: "2024", where: "CREDID.NET", role: "Ingeniero de software. Más de 10 automatizaciones y extractores web que redujeron la recolección de datos de horas a minutos" },
      { when: "2023", where: "Asociación Roblealto", role: "Desarrollador full-stack, voluntario. Inventario para una organización infantil, en ASP.NET Core y SQL Server" },
    ],
    studies: "Estudios",
    study: [
      { when: "En curso", where: "Universidad CENFOTEC", role: "Maestría en Ciberseguridad" },
      { when: "Completado", where: "Universidad Fidélitas", role: "Bachillerato en Ingeniería en Sistemas" },
    ],
  },
  about: {
    heading: "Conocimientos",
    items: [
      ["IA y automatización", "Claude Code, OpenAI Codex, LangGraph, agentes de IA, extracción estructurada, revisión humana, web scraping"],
      ["Lenguajes", "TypeScript, Python, C#"],
      ["Interfaces", "React, Next.js, Angular"],
      ["Servicios y APIs", "Node.js, NestJS, Fastify, Express, ASP.NET Core, REST, OpenAPI"],
      ["Datos", "PostgreSQL, SQL Server, Prisma, aislamiento multiempresa"],
      ["Nube", "AWS (EC2, S3, CloudFront, Aurora), Docker, Linux. Preparando la certificación KCNA de Kubernetes"],
      ["Calidad y seguridad", "Playwright, Vitest, Jest, acceso por roles, OWASP Top 10"],
      ["Idiomas", "Español nativo. Inglés B2"],
    ],
  },
  services: {
    title: "Departamento de TI para empresas",
    description: "Departamento de TI externo para empresas en Costa Rica: sistemas a la medida, automatización, IA, facturación electrónica, nube y apoyo técnico.",
    heading: "El departamento de TI de su empresa",
    line: "Sistemas, automatización y apoyo técnico con un solo responsable, desde la primera conversación hasta el uso diario.",
    ask: "Conversar por WhatsApp",
    scope: "Qué cubre",
    items: [
      { shape: "plates", name: "Sistemas a la medida", role: "Desarrollo", body: "Punto de venta, reservas, inventario, planilla, clientes o lo que su operación necesite, en computadora y celular.", stack: "Ejemplos: Orbexa para restaurantes y control de acceso para eventos" },
      { shape: "strands", name: "Automatización", role: "Procesos", body: "Facturas que pasan a contabilidad, datos que se recolectan solos y reportes que nadie tiene que armar a mano.", stack: "Ejemplo: de horas a minutos en la recolección de datos de CREDID.NET" },
      { shape: "ring", name: "Asistentes con IA", role: "Atención al cliente", body: "Responden las consultas de sus clientes de día y de noche, para que su personal se dedique a otras tareas.", stack: "Ejemplo: el asistente para Facel, entregado con el equipo de Aistraen" },
      { shape: "sheet", name: "Facturación electrónica", role: "Finanzas", body: "Reviso qué está fallando, corrijo los errores y la conecto con los sistemas que ya usan.", stack: "Facturas, contabilidad y punto de venta" },
      { shape: "arch", name: "Nube y seguridad", role: "Infraestructura", body: "Servidores, respaldos, actualizaciones y permisos, para que cada persona entre solo a lo que necesita.", stack: "AWS, Docker, Linux y PostgreSQL" },
      { shape: "trio", name: "Apoyo técnico", role: "Día a día", body: "Un contacto directo para resolver problemas, tratar con proveedores de tecnología y decidir qué va primero.", stack: "Remoto, o presencial en Costa Rica según se acuerde" },
    ],
    start: "Cómo empezamos",
    steps: [
      ["Diagnóstico", "Conozco cómo trabaja su empresa, qué sistemas usan y dónde se pierde tiempo."],
      ["Plan", "Reciben las prioridades por escrito, con alcance, costo y qué resuelve cada una."],
      ["Primera mejora", "Empezamos por lo que más ayude a la operación, probado antes de que lo usen."],
      ["Seguimiento", "Acompaño a su equipo, corrijo lo que surja y mantengo el plan al día."],
    ],
    ways: "Formas de trabajar",
    options: [
      ["Por proyecto", "Para un sistema o un problema puntual, cotizado antes de empezar."],
      ["Mensual", "Departamento de TI continuo, con un alcance acordado para cada mes."],
      ["Contratación directa", "Me incorporo a su empresa como parte del equipo."],
    ],
    terms: "Con qué pueden contar",
    promises: [
      ["Sus datos son suyos", "Las cuentas, los accesos y los datos quedan a nombre de su empresa."],
      ["Sin sorpresas", "Ningún trabajo adicional empieza sin su precio aprobado."],
      ["Confidencialidad", "La información de su empresa queda entre nosotros, con acuerdo firmado si lo desean."],
      ["Documentación", "Todo queda por escrito, para no depender de la memoria de una persona."],
    ],
    background: "Experiencia",
    closing: "Hablemos de su empresa",
    invite: "Cuénteme qué les quita tiempo hoy y le digo cómo lo resolvería.",
  },
  contact: { heading: "Hablemos", body: "Disponible para tiempo completo y algunos proyectos freelance.", email: "Correo" },
};

export const content: Record<Lang, Content> = { en, es };
