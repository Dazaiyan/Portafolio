export type Locale = "en" | "es";

export const profile = {
  name: "Juan Sebastián Daza",
  email: "jsdaza04@gmail.com",
  phone: "+353 (87) 499 9382",
  phoneHref: "tel:+353874999382",
  address: "58 Gracefield Road, Dublin 5, D05 Y6E5",
  website: "https://portafolio-sepia-delta.vercel.app",
  github: "https://github.com/Dazaiyan",
  linkedin: "https://www.linkedin.com/in/juan-daza-b40216346",
};

type Copy = [en: string, es: string];

const experience: { title: Copy; company: string; dates: Copy; location: Copy; bullets: Copy[] }[] = [
  {
    title: ["Full Stack Developer & Co-Founder", "Desarrollador full stack y cofundador"],
    company: "Vellum",
    dates: ["Jan 2026 – Present", "Ene 2026 – Actualidad"],
    location: ["Remote / Hybrid", "Remoto / híbrido"],
    bullets: [
      ["Co-developed and launched a scalable cloud platform for electronic invoicing and billing to streamline financial reporting and tax compliance.", "Codesarrollé y lancé una plataforma escalable en la nube para facturación electrónica y cobros, orientada a simplificar los informes financieros y el cumplimiento tributario."],
      ["Built Node.js and SQL services to preserve transaction accuracy and data integrity under concurrent usage.", "Desarrollé servicios con Node.js y SQL para mantener la precisión de las transacciones y la integridad de los datos bajo uso concurrente."],
      ["Implemented React and Next.js interfaces that reduced invoice turnaround time for clients.", "Implementé interfaces con React y Next.js que redujeron el tiempo de emisión de facturas para los clientes."],
      ["Integrated LLM APIs in the back end, including prompt design, structured responses, validation and error handling.", "Integré APIs de LLM en el backend, con diseño de instrucciones, respuestas estructuradas, validación y manejo de errores."],
      ["Prepared technical documentation and user guides for accounting and administrative teams.", "Preparé documentación técnica y guías para los equipos contables y administrativos."],
    ],
  },
  {
    title: ["Mobile Full Stack Developer", "Desarrollador móvil full stack"],
    company: "Lupio",
    dates: ["Apr 2026 – Present", "Abr 2026 – Actualidad"],
    location: ["Remote", "Remoto"],
    bullets: [
      ["Built a cross-platform mobile app for pet management, care tracking and community engagement.", "Desarrollé una aplicación móvil multiplataforma para la gestión de mascotas, el seguimiento de sus cuidados y la participación de la comunidad."],
      ["Designed REST endpoints and state persistence to synchronise data between mobile clients and databases.", "Diseñé endpoints REST y la persistencia del estado para sincronizar los datos entre los clientes móviles y las bases de datos."],
      ["Tested the app, tracked bugs and optimised its interface across devices and operating systems.", "Probé la aplicación, hice seguimiento de errores y optimicé la interfaz en distintos dispositivos y sistemas operativos."],
    ],
  },
  {
    title: ["IT Systems & Back-End Developer", "Desarrollador backend y técnico de sistemas"],
    company: "Medical Pluss",
    dates: ["Jul 2025 – Apr 2026", "Jul 2025 – Abr 2026"],
    location: ["Ecuador", "Ecuador"],
    bullets: [
      ["Assembled, configured and maintained office workstations, clinical terminals and peripherals.", "Ensamblé, configuré y mantuve equipos de oficina, terminales clínicas y periféricos."],
      ["Installed operating systems, security software and automated backups to protect patient databases.", "Instalé sistemas operativos, software de seguridad y copias de respaldo automatizadas para proteger las bases de datos de pacientes."],
      ["Designed and maintained secure back-end infrastructure for clinical data and scheduling.", "Diseñé y mantuve infraestructura backend segura para gestionar datos clínicos y citas."],
      ["Provided staff support for hardware, software and network connectivity issues.", "Brindé soporte al personal ante problemas de hardware, software y conectividad."],
    ],
  },
  {
    title: ["Software & IT Support Technician", "Técnico de software y soporte informático"],
    company: "Daza Dental Studio",
    dates: ["2025", "2025"],
    location: ["Ecuador", "Ecuador"],
    bullets: [
      ["Assembled and configured desktop PCs, set up local network sharing and integrated specialised peripherals.", "Ensamblé y configuré equipos de escritorio, habilité recursos compartidos en la red local e integré periféricos especializados."],
      ["Built a centralised system for electronic patient records, treatment histories and appointments, cutting administrative overhead by more than 30%.", "Desarrollé un sistema centralizado para expedientes electrónicos, historiales de tratamiento y citas, que redujo la carga administrativa en más del 30 %."],
      ["Trained staff to use Excel for billing, Word for report templates and the clinical software.", "Capacité al personal en Excel para el seguimiento de facturación, Word para plantillas de informes y el software clínico."],
      ["Performed routine diagnostics, maintenance and hardware component replacement.", "Realicé diagnósticos, mantenimiento preventivo y reemplazo de componentes."],
    ],
  },
  {
    title: ["Hospitality & Housekeeping Operative", "Operario de hotelería y limpieza"],
    company: "Hotel & Resort Operations",
    dates: ["Jun 2020 – Oct 2020", "Jun 2020 – Oct 2020"],
    location: ["United States", "Estados Unidos"],
    bullets: [
      ["Supported daily operations and facility maintenance in a high-volume hospitality environment.", "Apoyé las operaciones diarias y el mantenimiento de instalaciones en un entorno hotelero de alta demanda."],
      ["Followed corporate safety, hygiene and room presentation standards.", "Apliqué los estándares corporativos de seguridad, higiene y presentación de habitaciones."],
      ["Worked in English within a multicultural team and handled guest enquiries and operational requests.", "Trabajé en inglés con un equipo multicultural y atendí consultas de huéspedes y solicitudes operativas."],
    ],
  },
];

const skills: { title: Copy; items: Copy[] }[] = [
  {
    title: ["Hardware & IT Systems", "Hardware y sistemas informáticos"],
    items: [
      ["PC assembly, disassembly, upgrades and custom builds", "Montaje, desmontaje, actualización y configuración de PC a medida"],
      ["Hardware and software troubleshooting, diagnostics and preventive maintenance", "Diagnóstico, mantenimiento preventivo y resolución de incidencias de hardware y software"],
      ["Windows and Linux deployment, drivers and peripherals", "Instalación y configuración de Windows y Linux, controladores y periféricos"],
      ["CCNA networking basics", "Fundamentos de redes CCNA"],
    ],
  },
  {
    title: ["Office Tools & Administration", "Ofimática y administración"],
    items: [
      ["Microsoft Office (Word, Excel, Outlook, PowerPoint) and Google Workspace", "Microsoft Office (Word, Excel, Outlook, PowerPoint) y Google Workspace"],
      ["Technical documentation and quality standards", "Documentación técnica y estándares de calidad"],
      ["Ticketing and user support", "Gestión de incidencias y soporte a usuarios"],
      ["Inventory tracking and data entry", "Control de inventario y entrada de datos"],
    ],
  },
  {
    title: ["Front-End & Mobile Development", "Desarrollo frontend y móvil"],
    items: [
      ["React, Next.js, JavaScript (ES6+), TypeScript", "React, Next.js, JavaScript (ES6+), TypeScript"],
      ["HTML5, CSS3, Tailwind CSS and responsive design", "HTML5, CSS3, Tailwind CSS y diseño adaptable"],
      ["Full-stack web and cross-platform mobile development", "Desarrollo web y móvil multiplataforma full stack"],
    ],
  },
  {
    title: ["Back-End & Databases", "Backend y bases de datos"],
    items: [
      ["Node.js, Express, Nest.js, Python and RESTful APIs", "Node.js, Express, Nest.js, Python y APIs REST"],
      ["SQL (PostgreSQL, MySQL) and relational schema design", "SQL (PostgreSQL, MySQL) y diseño de esquemas relacionales"],
      ["Database management and system architecture", "Gestión de bases de datos y arquitectura de sistemas"],
    ],
  },
  {
    title: ["Tools, Platforms & AI", "Herramientas, plataformas e IA"],
    items: [
      ["LLM API integration, prompt engineering and AI-assisted development", "Integración de APIs de LLM, ingeniería de prompts y desarrollo asistido por IA"],
      ["Git, GitHub, Vercel, Docker basics and Linux CLI", "Git, GitHub, Vercel, fundamentos de Docker y terminal de Linux"],
    ],
  },
];

function getContent(locale: Locale) {
  const local = (copy: Copy) => copy[locale === "en" ? 0 : 1];
  const role = "Software Engineer | AI Builder | AI solutions";

  return {
    welcome: local(["Welcome", "Bienvenido"]),
    nav: {
      profile: local(["Profile", "Perfil"]),
      experience: local(["Experience", "Experiencia"]),
      education: local(["Education", "Educación"]),
      skills: local(["Skills", "Habilidades"]),
      projects: local(["Projects", "Proyectos"]),
      contact: local(["Contact", "Contacto"]),
      contactCta: local(["Contact me →", "Escríbeme →"]),
    },
    hero: {
      eyebrow: local(["Portfolio", "Portafolio"]),
      title: local(["Hi, I’m Juan Sebastián Daza", "Hola, soy Juan Sebastián Daza"]),
      subtitle: role,
      description: local(["Full-stack web and mobile development, LLM integration and hands-on IT support. Based in Dublin and available immediately.", "Desarrollo web y móvil full stack, integración de LLM y soporte informático. En Dublín y con disponibilidad inmediata."]),
      primaryCta: local(["Contact me", "Contactarme"]),
      secondaryCta: local(["View my work", "Ver mi trabajo"]),
    },
    personalInfo: {
      ...profile,
      city: local(["Dublin, Ireland", "Dublín, Irlanda"]),
      currentRole: role,
      citizenship: local(["Italian nationality · EU citizen", "Nacionalidad italiana · Ciudadano de la Unión Europea"]),
    },
    email: profile.email,
    about: local([
      "I build full-stack web and mobile applications, integrate LLM APIs to deliver reliable AI features, and provide hands-on IT support. My experience and studies span Ecuador, Spain and the United States. I assemble and diagnose PCs, install operating systems, troubleshoot hardware and software, and help users with office tools and technical documentation. I’m based in Dublin and available immediately for IT operations, technical support, hardware assembly, data management or software development.",
      "Desarrollo aplicaciones web y móviles full stack, integro APIs de LLM para crear funciones de IA fiables y brindo soporte informático. Mi trayectoria profesional y académica abarca Ecuador, España y Estados Unidos. Ensamblo y diagnostico equipos, instalo sistemas operativos, resuelvo incidencias de hardware y software y apoyo a usuarios con ofimática y documentación técnica. Vivo en Dublín y tengo disponibilidad inmediata para operaciones de TI, soporte técnico, montaje de equipos, gestión de datos o desarrollo de software.",
    ]),
    experience: experience.map(({ title, company, dates, location, bullets }) => ({
      title: local(title), company, dates: local(dates), location: local(location), bullets: bullets.map(local),
    })),
    education: [
      {
        title: local(["B.Sc. in Software Engineering", "Ingeniería en Software"]),
        institution: "Pontificia Universidad Católica del Ecuador (PUCE), Manabí",
        location: "Manabí, Ecuador",
        dates: "2022 – 2026",
        description: local(["Received the Academic Excellence Scholarship from 2023 to 2025 and won first place in the 2024 Dojo Code algorithmic competition during University Cultural Week.", "Recibí la Beca de Excelencia Académica de 2023 a 2025 y obtuve el primer lugar en el concurso de algoritmos Dojo Code 2024 durante la Semana Cultural universitaria."]),
        tags: [local(["Software engineering", "Ingeniería de software"]), local(["Algorithms", "Algoritmos"])],
      },
      {
        title: local(["International Academic Exchange in Computer Science & Technology", "Intercambio académico internacional en Informática y Tecnología"]),
        institution: "Universidad Europea del Atlántico",
        location: local(["Santander, Spain", "Santander, España"]),
        dates: "2025",
        description: local(["Selected through a competitive merit scholarship to complete coursework in advanced software engineering practices and European technology methodologies.", "Seleccionado mediante una beca competitiva por mérito para cursar formación en prácticas avanzadas de ingeniería de software y metodologías tecnológicas europeas."]),
        tags: [local(["International exchange", "Intercambio internacional"]), local(["Software engineering", "Ingeniería de software"])],
      },
    ],
    certifications: [
      "CCNA: Introduction to Networks — Cisco Networking Academy (2024)",
      local(["Next.js Course — DevTalleres by Fernando Herrera (2025)", "Curso de Next.js — DevTalleres por Fernando Herrera (2025)"]),
    ],
    skills: skills.map(({ title, items }) => ({ title: local(title), items: items.map(local) })),
    languages: [
      { name: local(["Spanish", "Español"]), level: local(["Native (C2)", "Nativo (C2)"]) },
      { name: local(["English", "Inglés"]), level: "B1+" },
    ],
    softSkills: [
      local(["Cross-cultural communication", "Comunicación intercultural"]),
      local(["Attention to detail", "Atención al detalle"]),
      local(["Problem solving", "Resolución de problemas"]),
      local(["Customer and user support", "Atención a clientes y usuarios"]),
    ],
    footer: local(["© 2026 Juan Sebastián Daza. All rights reserved.", "© 2026 Juan Sebastián Daza. Todos los derechos reservados."]),
  };
}

export type Content = ReturnType<typeof getContent>;
export const translations = { en: getContent("en"), es: getContent("es") };
