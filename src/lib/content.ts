import type { CheckId, ScenarioId } from "./ledger";

export type Lang = "en" | "es";
export type ArtId = "chat" | "kitchen" | "agencies" | "ticket" | "lanes";

export const contact = {
  /** Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. Without it, the email button is hidden. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  whatsapp: "https://wa.me/50670701474",
  linkedin: "https://www.linkedin.com/in/juakcalvog",
  github: "https://github.com/juankcalvo",
};

const en = {
  meta: {
    title: "Juan Carlos Calvo, AI automation and full-stack engineer",
    description:
      "AI automation and full-stack engineer in Costa Rica. Co-founder of Aistraen, building business software where AI does the reading and fixed rules make the decisions.",
  },
  nav: { work: "Work", experience: "Experience", contact: "Contact", other: "Español", skip: "Skip to content" },
  cv: { label: "Download CV", href: "/Juan_Carlos_Calvo_CV_EN.pdf" },
  hero: {
    name: "Juan Carlos Calvo González",
    title: "I build AI automation a business can check",
    body: "I’m a full-stack engineer in San José, Costa Rica, and co-founder of Aistraen. I take products from the first conversation to deployment.",
    work: "See my work",
  },
  demo: {
    heading: "Try to get a bad invoice past it",
    intro: "This is the idea behind ContaOS, my accounting automation. AI reads the invoice, then fixed rules decide.",
    pick: "Choose an invoice to test",
    scenarios: {
      clean: "Correct invoice",
      corrected: "AI “fixes” the total",
      wrong: "Total doesn’t add up",
      twice: "Same invoice twice",
    } as Record<ScenarioId, string>,
    paper: { kind: "Invoice", supplier: "Papelería El Roble", item: "Office supplies", subtotal: "Subtotal", tax: "Tax 13%", total: "Total CRC" },
    read: "Total read by the AI",
    checks: {
      printed: "Every amount is printed on the invoice",
      sum: "Subtotal plus tax equals the total",
      unique: "The invoice isn’t in the books yet",
    } as Record<CheckId, string>,
    states: { pass: "Passed", fail: "Failed", skipped: "Not run", waiting: "Checking" },
    posted: "Posted to the books",
    postedWhy: "All three rules passed, so nobody has to touch it.",
    review: "Sent to a person",
    why: {
      printed: "The AI returned a total that adds up, but that number isn’t on the paper.",
      sum: "The AI copied the paper faithfully. The paper itself is wrong.",
      unique: "Invoice A-104 was already posted, so it can’t be counted twice.",
    } as Record<CheckId, string>,
    note: "Simplified demo with a made-up invoice. It runs in your browser.",
  },
  work: {
    heading: "Products I’ve built",
    intro: "All at Aistraen. The pictures are illustrations, not screenshots.",
    play: "Play animations",
    pause: "Pause animations",
    items: [
      {
        art: "chat",
        name: "Customer support that never closes",
        what: "AI assistant for Facel, Aistraen’s commercial partner",
        body: "It answers customers 24 hours a day. Most of the staff who used to reply to messages could move to other work.",
        role: "Part of the Aistraen team that delivered it",
        stack: "",
      },
      {
        art: "kitchen",
        name: "Orbexa",
        what: "Platform for restaurants and hospitality",
        body: "A management site, a point of sale with kitchen display, and one API behind them with 550+ documented operations: orders, reservations, inventory and payroll.",
        role: "Lead developer",
        stack: "Next.js, Fastify, PostgreSQL",
      },
      {
        art: "agencies",
        name: "Real-estate CRM",
        what: "One platform that many agencies can share",
        body: "Agents work their contacts and publish listings to a public site. Each agency’s data is kept apart by the database itself, not only by the screens.",
        role: "Lead developer",
        stack: "NestJS, Next.js, PostgreSQL row-level security",
      },
      {
        art: "ticket",
        name: "Event ticketing and access",
        what: "From paper lists to a phone at the door",
        body: "Staff scan a QR code with any phone instead of searching a printed list. Tickets go out as PDFs, with notices by email and WhatsApp.",
        role: "Designed, built and deployed on AWS",
        stack: "Angular, Node.js, PostgreSQL",
      },
      {
        art: "lanes",
        name: "Agent Team",
        what: "A plugin that lets AI agents build software in parallel",
        body: "It splits a request into lanes that can’t edit the same files. Nothing is accepted until its tests pass and an independent reviewer agrees.",
        role: "Creator",
        stack: "Claude Code, Node.js",
      },
    ] as { art: ArtId; name: string; what: string; body: string; role: string; stack: string }[],
    art: {
      chat: { q: "Hi, can I still cancel yesterday’s invoice?", a: "Yes. I’ll walk you through it, it takes about a minute.", q2: "Perfect, thank you!", time: "2:14 a.m." },
      kitchen: ["New", "Cooking", "Ready"],
      table: "Table",
      dishes: ["Casado", "Ceviche", "Gallo pinto", "Olla de carne", "Patacones", "Chifrijo"],
      agencies: ["Agency A", "Agency B", "Agency C"],
      ticket: { event: "Annual conference", admit: "Access granted" },
      lanes: ["Screens", "API", "Data"],
      gate: "Tests and review",
    },
  },
  experience: {
    heading: "Experience",
    items: [
      { when: "2025 – present", role: "AI and full-stack engineer, co-founder", where: "Aistraen", what: "Lead development of platforms for hospitality and real estate, from requirements to deployment." },
      { when: "Dec 2024 – 2026", role: "Full-stack developer, freelance", where: "Mayoreo del Istmo", what: "Built a time-tracking platform for a retailer with several locations, with role-based access, encryption and automated data retrieval for Costa Rica’s official time reports." },
      { when: "Apr – Jul 2024", role: "Software engineer", where: "CREDID.NET", what: "Built 10+ automations and web scrapers that cut data collection from hours to minutes." },
      { when: "May – Jun 2023", role: "Full-stack developer, volunteer", where: "Asociación Roblealto", what: "Built an inventory system for a children’s nonprofit with several sites." },
    ],
  },
  about: {
    heading: "What I work with",
    skills: [
      ["AI and automation", "Claude Code, OpenAI Codex, LangGraph, AI agents, human review, web scraping"],
      ["Development", "TypeScript, Node.js, Python, C#, React, Next.js, Angular, NestJS, Fastify"],
      ["Data and cloud", "PostgreSQL, SQL Server, Prisma, AWS, Docker, Linux"],
      ["Quality and security", "Playwright, Vitest, Jest, role-based access, OWASP Top 10"],
    ],
    studyHeading: "Studies and languages",
    study: ["M.Sc. in Cybersecurity, in progress. Universidad CENFOTEC", "B.Sc. in Systems Engineering. Universidad Fidélitas", "Spanish, native. English, B2"],
    gameHeading: "Outside work",
    game: "I’m making Pray for Us, a cooperative horror game in Unreal Engine 5, by directing AI coding agents.",
  },
  contact: {
    heading: "Have a process that still runs on copy and paste?",
    body: "I’m available for full-time roles and freelance projects, remote or in Costa Rica.",
    write: "Email me",
    whatsapp: "Message me on WhatsApp",
  },
};

export type Content = typeof en;

const es: Content = {
  meta: {
    title: "Juan Carlos Calvo, ingeniero en automatización con IA y full-stack",
    description:
      "Ingeniero en automatización con IA y desarrollo full-stack en Costa Rica. Cofundador de Aistraen: software de negocio donde la IA lee y las reglas fijas deciden.",
  },
  nav: { work: "Proyectos", experience: "Experiencia", contact: "Contacto", other: "English", skip: "Ir al contenido" },
  cv: { label: "Descargar CV", href: "/Juan_Carlos_Calvo_CV_ES.pdf" },
  hero: {
    name: "Juan Carlos Calvo González",
    title: "Creo automatización con IA que un negocio puede comprobar",
    body: "Soy ingeniero full-stack en San José, Costa Rica, y cofundador de Aistraen. Llevo productos desde la primera conversación hasta el despliegue.",
    work: "Ver mis proyectos",
  },
  demo: {
    heading: "Intenta colarle una factura mala",
    intro: "Esta es la idea detrás de ContaOS, mi automatización contable. La IA lee la factura y luego deciden reglas fijas.",
    pick: "Elige una factura para probar",
    scenarios: { clean: "Factura correcta", corrected: "La IA «corrige» el total", wrong: "El total no cuadra", twice: "La misma factura otra vez" },
    paper: { kind: "Factura", supplier: "Papelería El Roble", item: "Útiles de oficina", subtotal: "Subtotal", tax: "IVA 13 %", total: "Total CRC" },
    read: "Total que leyó la IA",
    checks: {
      printed: "Todos los montos están impresos en la factura",
      sum: "Subtotal más impuesto da el total",
      unique: "La factura no está ya en los libros",
    },
    states: { pass: "Pasó", fail: "Falló", skipped: "Sin revisar", waiting: "Revisando" },
    posted: "Registrada en los libros",
    postedWhy: "Pasó las tres reglas, así que nadie tiene que tocarla.",
    review: "Enviada a una persona",
    why: {
      printed: "La IA devolvió un total que cuadra, pero ese número no está en el papel.",
      sum: "La IA copió bien el papel. El error está en la factura.",
      unique: "La factura A-104 ya estaba registrada; no se puede contar dos veces.",
    },
    note: "Demo simplificada con una factura inventada. Todo ocurre en tu navegador.",
  },
  work: {
    heading: "Productos que he construido",
    intro: "Todos en Aistraen. Las imágenes son ilustraciones, no capturas.",
    play: "Activar animaciones",
    pause: "Pausar animaciones",
    items: [
      {
        art: "chat",
        name: "Atención al cliente que nunca cierra",
        what: "Asistente con IA para Facel, aliado comercial de Aistraen",
        body: "Responde a los clientes las 24 horas. La mayoría del personal que contestaba mensajes pudo pasar a otras tareas.",
        role: "Parte del equipo de Aistraen que lo entregó",
        stack: "",
      },
      {
        art: "kitchen",
        name: "Orbexa",
        what: "Plataforma para restaurantes y hostelería",
        body: "Un sitio de gestión, un punto de venta con pantalla de cocina y una sola API detrás, con más de 550 operaciones documentadas: pedidos, reservas, inventario y planilla.",
        role: "Desarrollador principal",
        stack: "Next.js, Fastify, PostgreSQL",
      },
      {
        art: "agencies",
        name: "CRM inmobiliario",
        what: "Una plataforma que pueden compartir muchas inmobiliarias",
        body: "Los agentes atienden sus contactos y publican propiedades en un sitio público. Los datos de cada inmobiliaria los separa la propia base de datos, no solo las pantallas.",
        role: "Desarrollador principal",
        stack: "NestJS, Next.js, seguridad por filas de PostgreSQL",
      },
      {
        art: "ticket",
        name: "Boletería y acceso a eventos",
        what: "De la lista en papel a un teléfono en la puerta",
        body: "El personal lee un código QR con cualquier teléfono en lugar de buscar en una lista impresa. Las entradas salen en PDF, con avisos por correo y WhatsApp.",
        role: "Diseño, desarrollo y despliegue en AWS",
        stack: "Angular, Node.js, PostgreSQL",
      },
      {
        art: "lanes",
        name: "Agent Team",
        what: "Un plugin para que varios agentes de IA programen en paralelo",
        body: "Divide una petición en carriles que no pueden editar los mismos archivos. Nada se acepta hasta que pasa sus pruebas y lo aprueba un revisor independiente.",
        role: "Creador",
        stack: "Claude Code, Node.js",
      },
    ],
    art: {
      chat: { q: "Hola, ¿todavía puedo anular la factura de ayer?", a: "Sí. Te guío paso a paso, toma como un minuto.", q2: "¡Perfecto, gracias!", time: "2:14 a. m." },
      kitchen: ["Nuevo", "En cocina", "Listo"],
      table: "Mesa",
      dishes: ["Casado", "Ceviche", "Gallo pinto", "Olla de carne", "Patacones", "Chifrijo"],
      agencies: ["Agencia A", "Agencia B", "Agencia C"],
      ticket: { event: "Congreso anual", admit: "Acceso permitido" },
      lanes: ["Pantallas", "API", "Datos"],
      gate: "Pruebas y revisión",
    },
  },
  experience: {
    heading: "Experiencia",
    items: [
      { when: "2025 – actualidad", role: "Ingeniero de IA y full-stack, cofundador", where: "Aistraen", what: "Lidero el desarrollo de plataformas para hostelería y bienes raíces, desde los requisitos hasta el despliegue." },
      { when: "Dic. 2024 – 2026", role: "Desarrollador full-stack, freelance", where: "Mayoreo del Istmo", what: "Construí una plataforma de control de asistencia para un comercio con varias sedes, con acceso por roles, cifrado y consulta automática de datos para el reporte oficial de jornadas en Costa Rica." },
      { when: "Abr. – jul. 2024", role: "Ingeniero de software", where: "CREDID.NET", what: "Construí más de 10 automatizaciones y extractores web que redujeron la recolección de datos de horas a minutos." },
      { when: "May. – jun. 2023", role: "Desarrollador full-stack, voluntario", where: "Asociación Roblealto", what: "Construí un sistema de inventario para una organización infantil con varias sedes." },
    ],
  },
  about: {
    heading: "Con qué trabajo",
    skills: [
      ["IA y automatización", "Claude Code, OpenAI Codex, LangGraph, agentes de IA, revisión humana, web scraping"],
      ["Desarrollo", "TypeScript, Node.js, Python, C#, React, Next.js, Angular, NestJS, Fastify"],
      ["Datos y nube", "PostgreSQL, SQL Server, Prisma, AWS, Docker, Linux"],
      ["Calidad y seguridad", "Playwright, Vitest, Jest, acceso por roles, OWASP Top 10"],
    ],
    studyHeading: "Estudios e idiomas",
    study: ["Maestría en Ciberseguridad, en curso. Universidad CENFOTEC", "Bachillerato en Ingeniería en Sistemas. Universidad Fidélitas", "Español nativo. Inglés B2"],
    gameHeading: "Fuera del trabajo",
    game: "Estoy haciendo Pray for Us, un juego de terror cooperativo en Unreal Engine 5, dirigiendo agentes de IA.",
  },
  contact: {
    heading: "¿Tienes un proceso que todavía vive de copiar y pegar?",
    body: "Estoy disponible para tiempo completo y proyectos freelance, remoto o en Costa Rica.",
    write: "Escríbeme un correo",
    whatsapp: "Escríbeme por WhatsApp",
  },
};

export const content: Record<Lang, Content> = { en, es };
