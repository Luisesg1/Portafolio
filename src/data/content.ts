export const services = [
  {
    n: '01',
    title: 'Web Development',
    desc: 'Landing pages, sitios corporativos y páginas comerciales de alto rendimiento.',
    tags: ['React', 'Vite', 'UI'],
  },
  {
    n: '02',
    title: 'Custom Systems',
    desc: 'Sistemas administrativos y soluciones empresariales a medida.',
    tags: ['Django', 'SQL', 'Auth'],
  },
  {
    n: '03',
    title: 'Applications',
    desc: 'Aplicaciones y herramientas digitales personalizadas de escritorio y web.',
    tags: ['Electron', 'React', 'API'],
  },
  {
    n: '04',
    title: 'REST APIs',
    desc: 'Diseño y desarrollo de APIs REST robustas y documentadas.',
    tags: ['Python', 'REST', 'JSON'],
  },
  {
    n: '05',
    title: 'Automation',
    desc: 'Automatización de procesos y herramientas internas que ahorran tiempo.',
    tags: ['Python', 'Scripts', 'CI'],
  },
  {
    n: '06',
    title: 'Backend & Data',
    desc: 'APIs, lógica de negocio y modelos de datos, con autenticación y roles.',
    tags: ['PostgreSQL', 'Auth', 'Roles'],
  },
] as const

export const projects = [
  {
    n: '02',
    title: 'Gestión Institucional',
    category: 'Web System',
    desc: 'Sistema web para gestión de usuarios, roles, permisos, inventario y procesos administrativos.',
    tech: ['Django', 'PostgreSQL', 'REST API'],
    accent: 'var(--violet)',
    year: '2025',
    role: 'Full Stack Developer',
    stack: ['Django', 'PostgreSQL', 'REST API', 'Python'],
    problem:
      'Los procesos administrativos vivían dispersos en planillas y trámites manuales, sin control de acceso ni trazabilidad sobre quién hacía qué.',
    solution:
      'Una plataforma web con autenticación, roles y permisos granulares, módulos de inventario y gestión, respaldada por una API REST y una base de datos relacional.',
    result:
      'Unificó la operación en un solo sistema con control de acceso por rol, dando estructura y trazabilidad a procesos que antes eran manuales.',
    repo: 'https://github.com/Luisesg1/inventario-liceo' as string,
    demo: 'https://gestion.luisesg.com' as string,
    images: [
      '/projects/gestion-1.webp',
      '/projects/gestion-2.webp',
      '/projects/gestion-3.webp',
      '/projects/gestion-4.webp',
    ] as string[],
    wip: false,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Inicio', 'Inventario', 'Tickets', 'Personal'] as string[],
    site: false,
    addedAt: '' as string,
  },
  {
    n: '03',
    title: 'DEFCA',
    category: 'AgTech / Research',
    desc: 'Proyecto tecnológico enfocado en la detección de enfermedades foliares en cultivos de avellano.',
    tech: ['Python', 'Data', 'Vision'],
    accent: 'var(--coral)',
    year: '2026',
    role: 'Developer / Research',
    stack: ['Python', 'Computer Vision', 'Data'],
    problem:
      'La detección temprana de enfermedades foliares en avellano depende de inspección visual manual, lenta y difícil de escalar a lo largo de un cultivo.',
    solution:
      'Un enfoque basado en visión por computador y análisis de datos para identificar signos de enfermedad en hojas a partir de imágenes, apoyando la decisión agronómica.',
    result:
      'Proyecto de investigación aplicada que explora cómo la tecnología puede asistir el diagnóstico agrícola de forma más rápida y objetiva.',
    repo: '' as string,
    demo: '' as string,
    images: [
      '/projects/defca-1.webp',
      '/projects/defca-2.webp',
      '/projects/defca-3.webp',
    ] as string[],
    wip: true,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Características', 'Por qué DEFCA', 'Nosotros'] as string[],
    site: false,
    addedAt: '' as string,
  },
  {
    n: '05',
    title: 'Sistema de Cotizaciones',
    category: 'Web System',
    desc: 'App web para gestionar cotizaciones: clientes, cálculo automático de IVA, numeración diaria y PDF profesional con firma digital.',
    tech: ['React', 'TypeScript', 'Supabase'],
    accent: 'var(--magenta)',
    year: '2026',
    role: 'Full Stack Developer',
    stack: ['React 18', 'TypeScript', 'TailwindCSS', 'Supabase', 'PostgreSQL', 'jsPDF'],
    problem:
      'Generar cotizaciones a mano en Word/Excel —sin numeración consistente, sin registro histórico ni control de clientes— es un proceso lento y propenso a errores.',
    solution:
      'App web de gestión de cotizaciones: CRUD de clientes, cálculo automático de subtotal/IVA/total, numeración diaria (AAMMDD-N), PDF profesional de una página con firma digital y datos bancarios, historial con búsqueda y duplicado, y configuración de la empresa. Autenticación con recuperación de contraseña.',
    result:
      'Sistema completo de punta a punta: genera cotizaciones en segundos con formato consistente, respaldo centralizado en la nube y PDF listo para enviar. Incluye modo demo sin backend.',
    repo: 'https://github.com/Luisesg1/sistema-cotizacion' as string,
    demo: 'https://cotizacion.luisesg.com' as string,
    images: [
      '/projects/cotiza-1.webp',
      '/projects/cotiza-3.webp',
      '/projects/cotiza-4.webp',
      '/projects/cotiza-2.webp',
      '/projects/cotiza-5.webp',
    ] as string[],
    wip: false,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Dashboard', 'Historial', 'Clientes', 'Nueva Cotización', 'Configuración'] as string[],
    site: false,
    addedAt: '' as string,
  },
  {
    n: '06',
    title: 'DM Running Coach',
    category: 'Client Web',
    desc: 'Web de ventas para un entrenador de running en Chile: el atleta completa un formulario de ingreso, paga en línea y recibe un plan personalizado.',
    tech: ['Next.js', 'TypeScript', 'Supabase'],
    accent: 'var(--lime)',
    year: '2026',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Flow', 'Vercel'],
    problem:
      'Un entrenador de running necesitaba vender y organizar sus asesorías en línea: elegir plan, cobrar y recibir la información de cada atleta sin depender de mensajes sueltos ni planillas.',
    solution:
      'Un sitio y pasarela de ventas donde el atleta elige plan (Plus o Premium 1:1, mensual o 3 meses), responde un formulario de ingreso de 9 pasos y paga con Flow (Webpay, tarjetas) o por transferencia. El entrenador gestiona todo desde un panel privado: solicitudes con estado y plazo de 48 h, estadísticas, contenido editable y blog.',
    result:
      'Un canal de ventas completo en producción: el atleta pasa de elegir plan a pagar en una sola sesión, y el entrenador administra solicitudes, contenido y cobros sin tocar código.',
    repo: '' as string,
    demo: 'https://www.diegomarianocoach.com' as string,
    images: [
      '/projects/dm-portada.webp',
      '/projects/dm-1.webp',
      '/projects/dm-2.webp',
      '/projects/dm-3.webp',
      '/projects/dm-4.webp',
    ] as string[],
    wip: false,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Resumen', 'Portada', 'Planes', 'Formulario', 'Blog'] as string[],
    site: true,
    addedAt: '2026-11-23' as string,
  },
  {
    n: '07',
    title: 'Obsidian Med',
    category: 'Client App',
    desc: 'App instalable para un gimnasio en Chile: cobros y pagos en línea, rutinas con imágenes, seguimiento de alumnos, avisos al celular y logros.',
    tech: ['React', 'TypeScript', 'Supabase'],
    accent: 'var(--obsidian)',
    year: '2026',
    role: 'Full Stack Developer',
    stack: ['React 18', 'TypeScript', 'Vite', 'PWA', 'Supabase', 'PostgreSQL', 'TUU', 'Cloudflare'],
    problem:
      'El gimnasio necesitaba llevar alumnos, pagos y rutinas en un sistema propio, usable desde el celular y sin pagar una mensualidad por una plataforma de terceros.',
    solution:
      'Una app web instalable con tres roles. El dueño ve ingresos, cobra, envía avisos y configura planes; los coaches arman rutinas y siguen a sus alumnos; el alumno entrena, ve su progreso y paga desde el celular.',
    result:
      'En producción en obsidianmed.cl: el gimnasio gestiona alumnos, cobros y rutinas en un solo lugar, y cada alumno ve cuánto le queda y qué le toca entrenar.',
    repo: '' as string,
    demo: 'https://obsidianmed.cl' as string,
    images: [
      '/projects/obsidian-1.webp',
      '/projects/obsidian-9.webp',
      '/projects/obsidian-2.webp',
      '/projects/obsidian-5.webp',
      '/projects/obsidian-3.webp',
      '/projects/obsidian-7.webp',
      '/projects/obsidian-10.webp',
      '/projects/obsidian-4.webp',
      '/projects/obsidian-8.webp',
    ] as string[],
    wip: false,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Panel', 'En el celular', 'Alumnos', 'Ficha del alumno', 'Pagos en línea', 'Personalizados', 'Progreso y pago', 'Progreso', 'Logros'] as string[],
    site: true,
    // Fecha en que se subió el proyecto. El badge "NEW" se muestra durante los
    // 14 días siguientes a esta fecha (ver NEW_BADGE_DAYS en Projects.tsx) y
    // luego desaparece solo. Al agregar un proyecto nuevo, pon aquí la fecha
    // de hoy (formato AAAA-MM-DD). Déjalo '' para que no muestre "NEW".
    addedAt: '2026-11-23' as string,
  },
  {
    n: '08',
    title: 'Parina',
    category: 'Open Data',
    desc: 'Buscador de datos oficiales de Chile: escribes una pregunta y responde con la cifra, su fecha y el enlace a la fuente.',
    tech: ['SvelteKit', 'Open Data', 'Cloudflare'],
    accent: 'var(--parina)',
    year: '2026',
    role: 'Co-creator',
    stack: ['SvelteKit', 'Cloudflare'],
    problem:
      'Los datos de Chile son públicos, pero están repartidos en los sitios de decenas de instituciones. Una sola pregunta puede obligar a abrir varias planillas, entender cómo está hecha cada una y sacar las cuentas a mano.',
    solution:
      'Una web donde preguntas con tus palabras. Parina elige las fuentes, junta los datos aunque vengan de instituciones distintas y responde con la cifra, su fecha y el enlace al documento original. Si el dato no existe, lo dice y ofrece alternativas oficiales.',
    result:
      'En producción en parina.cl: el sitio está publicado con respuestas de ejemplo hechas con datos reales, comparador y una página por cada una de las 345 comunas. Las preguntas libres llegan con el lanzamiento, y hay lista de espera.',
    repo: '' as string,
    demo: 'https://parina.cl' as string,
    coauthor: { name: 'José Sepúlveda Pino', github: 'https://github.com/josesepulvedapino' },
    images: [
      '/projects/parina-1.webp',
      '/projects/parina-2.webp',
      '/projects/parina-3.webp',
      '/projects/parina-4.webp',
      '/projects/parina-5.webp',
      '/projects/parina-6.webp',
      '/projects/parina-7.webp',
      '/projects/parina-8.webp',
      '/projects/parina-9.webp',
      '/projects/parina-10.webp',
      '/projects/parina-11.webp',
    ] as string[],
    wip: false,
    device: 'browser' as 'phone' | 'browser',
    screens: ['Inicio', 'Respuesta', 'Cómo funciona', 'Comparador', 'Comunas', 'Ficha de comuna', 'Fuentes', 'Respuesta con fuentes', 'Gráfico', 'Mapa', 'Historial'] as string[],
    site: true,
    addedAt: '2026-12-30' as string,
  },
  // Beast — en pausa: pasará a ser otra app. Para reactivarlo, descomenta este
  // objeto, su item en dict.ts (projects.items, ES y EN) y agrégalo a ORDER en
  // Projects.tsx. Las imágenes beast-*.webp se conservan en public/projects/.
  /*
  {
    n: '04',
    title: 'Beast',
    category: 'Fitness App',
    desc: 'App de gimnasio que registra entrenamientos, records y progreso, con un coach de IA que analiza tu historial.',
    tech: ['React', 'Firebase', 'IA'],
    accent: 'var(--cyan)',
    year: '2026',
    role: 'Mobile Developer',
    stack: ['React', 'Vite', 'Capacitor', 'Firebase', 'IA'],
    problem:
      'Llevar el control del gym —series, PRs, RPE, volumen por músculo— a mano o en notas es tedioso y no entrega retroalimentación útil para progresar.',
    solution:
      'Una app Android que registra sesiones, calcula records y 1RM, detecta músculos descuidados y suma un coach de IA (BRUX) que analiza tu historial y responde en lenguaje natural, con logros y rachas que sostienen la constancia.',
    result:
      'Convierte el registro de entrenamientos en datos accionables —PRs, insights y recomendaciones— con una capa de gamificación que mantiene al usuario volviendo.',
    repo: 'https://github.com/Luisesg1/gym-app' as string,
    demo: '' as string,
    images: [
      '/projects/beast-1.webp',
      '/projects/beast-5.webp',
      '/projects/beast-2.webp',
      '/projects/beast-3.webp',
      '/projects/beast-4.webp',
    ] as string[],
    wip: true,
    device: 'phone' as 'phone' | 'browser',
    screens: ['Home', 'Menú', 'Dashboard', 'Coach IA', 'Records'] as string[],
    site: false,
    addedAt: '' as string,
  },
  */
] as const

/** Real, non-fabricated portfolio signals. No fake client counts or metrics. */
export const metrics = [
  { label: 'Projects Built', value: '06', sub: 'Real, built end-to-end' },
  { label: 'Focus', value: 'FULL', sub: 'Stack — front to back' },
  { label: 'Since', value: '2026', sub: 'Ingeniería · INACAP' },
  { label: 'Mode', value: 'BUILD', sub: 'Create · Learn · Iterate' },
] as const

/** SYSTEM status readout — capabilities, not fake uptime. */
export const systemStatus = [
  { key: 'FRONTEND', value: 'ONLINE' },
  { key: 'BACKEND', value: 'ONLINE' },
  { key: 'DATABASE', value: 'ONLINE' },
  { key: 'REST APIs', value: 'ONLINE' },
  { key: 'UI / UX', value: 'ONLINE' },
  { key: 'CREATIVE', value: 'ONLINE' },
] as const

/** Per-technology meta shown on hover in the Tech section. */
export const techMeta: Record<string, string> = {
  React: 'UI / Daily driver',
  TypeScript: 'Typed / Preferred',
  JavaScript: 'Core / Fluent',
  HTML: 'Semantic / Fundamentals',
  CSS: 'Motion / Layout',
  Tailwind: 'Utility / Rapid UI',
  Vite: 'Build / Dev speed',
  Python: 'Backend / Data',
  Django: 'Backend / Systems',
  Java: 'Backend / OOP',
  'Spring Boot': 'Backend / APIs',
  'REST API': 'Integration / Design',
  Kotlin: 'Android / Modern',
  'Jetpack Compose': 'Android / UI',
  'Android Studio': 'Mobile / IDE',
  MySQL: 'Relational / Queries',
  PostgreSQL: 'Relational / Production',
  H2: 'In-memory / Testing',
  Supabase: 'BaaS / Postgres',
  Git: 'Versioning / Workflow',
  GitHub: 'Collaboration / CI',
  Electron: 'Desktop / Cross-platform',
}

/** Technologies I reach for first — highlighted over the complementary ones. */
export const coreTech = new Set([
  'React',
  'TypeScript',
  'Python',
  'Django',
  'Kotlin',
  'PostgreSQL',
])

export const projectTypes = [
  'Web Development',
  'Web Application',
  'E-Commerce',
  'Custom Software',
  'Other',
] as const

export const stack = [
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Vite'],
  },
  { group: 'Backend', items: ['Python', 'Django', 'Java', 'Spring Boot', 'REST API'] },
  { group: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Android Studio'] },
  { group: 'Database', items: ['PostgreSQL', 'MySQL', 'Supabase', 'H2'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Electron'] },
] as const

export const process = [
  { n: '01' },
  { n: '02' },
  { n: '03' },
  { n: '04' },
  { n: '05' },
] as const

export const approach = [
  'Design',
  'Technology',
  'Performance',
  'UX',
  'Scalability',
  'Problem Solving',
] as const
