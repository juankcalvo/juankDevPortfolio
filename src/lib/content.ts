export type Lang = "en" | "es";
/** Each project has its own form; see src/components/form.tsx. */
export type Shape = "sphere" | "ring" | "plates" | "trio" | "sheet" | "arch" | "strands";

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
    description: "AI and software engineer in San José, Costa Rica. Co-founder of Aistraen.",
  },
  nav: { work: "Work", experience: "Experience", contact: "Contact", other: "ES", otherLabel: "Español", skip: "Skip to content" },
  cv: { label: "Curriculum", href: "/Juan_Carlos_Calvo_CV_EN.pdf" },
  motion: { play: "Turn motion on", pause: "Turn motion off" },
  hero: { name: "Juan Carlos Calvo", line: "AI and software engineer. Co-founder of Aistraen, in San José, Costa Rica." },
  work: {
    heading: "Work",
    items: [
      { shape: "ring", name: "Assistant for Facel", body: "It answers customers day and night. Most of the staff who replied to messages could move to other work.", role: "Delivered with the Aistraen team" },
      { shape: "plates", name: "Orbexa", body: "One platform for restaurants: management, point of sale, kitchen, reservations and payroll.", role: "Lead developer. Next.js, Fastify, PostgreSQL" },
      { shape: "trio", name: "Real-estate CRM", body: "Shared by many agencies, with each one’s data kept apart by the database itself.", role: "Lead developer. NestJS, Next.js, PostgreSQL" },
      { shape: "sheet", name: "ContaOS", body: "AI reads the invoice and fixed rules decide. If a number isn’t on the paper, a person reviews it.", role: "Creator. Python, LangGraph" },
      { shape: "arch", name: "Event access", body: "A phone at the door in place of a printed list. Tickets, QR scanning and staff access.", role: "Designed, built and deployed. Angular, Node.js, AWS" },
      { shape: "strands", name: "Agent Team", body: "Several AI agents write software in parallel. Nothing is accepted without tests and an independent review.", role: "Creator. Claude Code, Node.js" },
    ] as { shape: Shape; name: string; body: string; role: string }[],
  },
  experience: {
    heading: "Experience",
    items: [
      { when: "2025 – present", where: "Aistraen", role: "AI and full-stack engineer, co-founder" },
      { when: "2024 – 2026", where: "Mayoreo del Istmo", role: "Full-stack developer, freelance. Time tracking for a retailer with several locations" },
      { when: "2024", where: "CREDID.NET", role: "Software engineer. Automations that cut data collection from hours to minutes" },
      { when: "2023", where: "Asociación Roblealto", role: "Full-stack developer, volunteer. Inventory for a children’s nonprofit" },
    ],
  },
  about: {
    heading: "Practice",
    items: [
      ["AI", "Claude Code, Codex, LangGraph, agents"],
      ["Software", "TypeScript, Node.js, Python, C#, React, Next.js, Angular, NestJS"],
      ["Data and cloud", "PostgreSQL, SQL Server, AWS, Docker"],
      ["Studies", "M.Sc. in Cybersecurity in progress, CENFOTEC. B.Sc. in Systems Engineering, Fidélitas"],
      ["Languages", "Spanish, native. English, B2"],
    ],
  },
  contact: { heading: "Let’s talk", body: "Available for full-time roles and selected freelance projects.", email: "Email" },
};

export type Content = typeof en;

const es: Content = {
  meta: {
    title: "Juan Carlos Calvo, ingeniero de IA y software",
    description: "Ingeniero de IA y software en San José, Costa Rica. Cofundador de Aistraen.",
  },
  nav: { work: "Proyectos", experience: "Experiencia", contact: "Contacto", other: "EN", otherLabel: "English", skip: "Ir al contenido" },
  cv: { label: "Currículum", href: "/Juan_Carlos_Calvo_CV_ES.pdf" },
  motion: { play: "Activar movimiento", pause: "Detener movimiento" },
  hero: { name: "Juan Carlos Calvo", line: "Ingeniero de IA y software. Cofundador de Aistraen, en San José, Costa Rica." },
  work: {
    heading: "Proyectos",
    items: [
      { shape: "ring", name: "Asistente para Facel", body: "Atiende a los clientes con IA de día y de noche. La mayoría del personal que contestaba mensajes pudo pasar a otras tareas.", role: "Entregado con el equipo de Aistraen" },
      { shape: "plates", name: "Orbexa", body: "Una sola plataforma para restaurantes: gestión, punto de venta, cocina, reservas y planilla.", role: "Desarrollador principal. Next.js, Fastify, PostgreSQL" },
      { shape: "trio", name: "CRM inmobiliario", body: "Lo comparten varias inmobiliarias, y la propia base de datos mantiene separados los datos de cada una.", role: "Desarrollador principal. NestJS, Next.js, PostgreSQL" },
      { shape: "sheet", name: "ContaOS", body: "La IA lee la factura y reglas fijas deciden. Si un número no está en el papel, lo revisa una persona.", role: "Creador. Python, LangGraph" },
      { shape: "arch", name: "Acceso a eventos", body: "Un teléfono en la puerta en lugar de una lista impresa. Entradas, lectura de QR y acceso del personal.", role: "Diseño, desarrollo y despliegue. Angular, Node.js, AWS" },
      { shape: "strands", name: "Agent Team", body: "Varios agentes de IA programan en paralelo. Nada se acepta sin pruebas y una revisión independiente.", role: "Creador. Claude Code, Node.js" },
    ],
  },
  experience: {
    heading: "Experiencia",
    items: [
      { when: "2025 – actualidad", where: "Aistraen", role: "Ingeniero de IA y full-stack, cofundador" },
      { when: "2024 – 2026", where: "Mayoreo del Istmo", role: "Desarrollador full-stack, freelance. Control de asistencia para un comercio con varias sedes" },
      { when: "2024", where: "CREDID.NET", role: "Ingeniero de software. Automatizaciones que redujeron la recolección de datos de horas a minutos" },
      { when: "2023", where: "Asociación Roblealto", role: "Desarrollador full-stack, voluntario. Inventario para una organización infantil" },
    ],
  },
  about: {
    heading: "Oficio",
    items: [
      ["IA", "Claude Code, Codex, LangGraph, agentes"],
      ["Software", "TypeScript, Node.js, Python, C#, React, Next.js, Angular, NestJS"],
      ["Datos y nube", "PostgreSQL, SQL Server, AWS, Docker"],
      ["Estudios", "Maestría en Ciberseguridad en curso, CENFOTEC. Bachillerato en Ingeniería en Sistemas, Fidélitas"],
      ["Idiomas", "Español nativo. Inglés B2"],
    ],
  },
  contact: { heading: "Hablemos", body: "Disponible para tiempo completo y algunos proyectos freelance.", email: "Correo" },
};

export const content: Record<Lang, Content> = { en, es };
