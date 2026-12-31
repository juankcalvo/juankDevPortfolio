export type Lang = "en" | "es";
/** Each project has its own form; see src/components/form.tsx. */
export type Shape = "sphere" | "ring" | "plates" | "trio" | "sheet" | "arch" | "hourglass" | "strands" | "knot";
type Project = { shape: Shape; name: string; role: string; body: string; stack: string; sites?: string[] };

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
      { when: "2025 – present", where: "Aistraen", role: "AI and full-stack engineer, co-founder" },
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
    title: "Services",
    description: "Custom systems, AI assistants, automation and technical support for businesses, by Juan Carlos Calvo in Costa Rica.",
    line: "Systems, automation and technical support for businesses, by project or as a direct hire.",
    ask: "Tell me what you need on WhatsApp",
    heading: "What I can do",
    items: [
      ["IT department for your business", "Systems, automation and day-to-day technical problems, handled by one person who knows your operation."],
      ["Custom systems", "Point of sale, reservations, CRM, inventory, payroll or whatever the operation needs."],
      ["AI assistants", "They answer customers by chat, day and night, and hand over to a person when needed."],
      ["Automation", "Invoices that become accounting entries, data collection and reports, without copy and paste."],
      ["Electronic invoicing", "Help fixing errors and connecting it to the systems already in use."],
      ["Event accreditation and access", "Lists by company, bulk QR codes, facial recognition and entry control from a phone."],
    ],
    how: "How I work",
    steps: [
      ["Conversation", "We go over the problem and how the work is done today."],
      ["Proposal", "You get the scope and the price before anything starts."],
      ["Delivery", "The system arrives tested and working."],
    ],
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
      { when: "2025 – actualidad", where: "Aistraen", role: "Ingeniero de IA y full-stack, cofundador" },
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
    title: "Servicios",
    description: "Sistemas a la medida, asistentes con IA, automatización y apoyo técnico para empresas, por Juan Carlos Calvo en Costa Rica.",
    line: "Sistemas, automatización y apoyo técnico para empresas, por proyecto o con contratación directa.",
    ask: "Cuéntame qué necesitas por WhatsApp",
    heading: "Qué puedo hacer",
    items: [
      ["Departamento de TI para tu empresa", "Sistemas, automatización y problemas técnicos del día a día, a cargo de una persona que conoce tu operación."],
      ["Sistemas a la medida", "Punto de venta, reservas, CRM, inventario, planilla o lo que la operación necesite."],
      ["Asistentes con IA", "Atienden a los clientes por chat, de día y de noche, y pasan a una persona cuando hace falta."],
      ["Automatización", "Facturas que se convierten en asientos contables, recolección de datos y reportes, sin copiar y pegar."],
      ["Facturación electrónica", "Ayuda para resolver errores y conectarla con los sistemas que ya usas."],
      ["Acreditación y acceso a eventos", "Listas por empresa, envío masivo de QR, reconocimiento facial e ingreso desde el celular."],
    ],
    how: "Cómo trabajo",
    steps: [
      ["Conversación", "Vemos el problema y cómo se trabaja hoy."],
      ["Propuesta", "Recibes el alcance y el precio antes de empezar."],
      ["Entrega", "El sistema llega probado y funcionando."],
    ],
  },
  contact: { heading: "Hablemos", body: "Disponible para tiempo completo y algunos proyectos freelance.", email: "Correo" },
};

export const content: Record<Lang, Content> = { en, es };
