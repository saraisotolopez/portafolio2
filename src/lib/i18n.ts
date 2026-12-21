export type Lang = 'es' | 'en';

/** Texto o valor en los dos idiomas. */
export type L<T = string> = { es: T; en: T };

export const langs: Lang[] = ['es', 'en'];

/** Ruta interna según idioma: el español vive en la raíz y el inglés bajo /en. */
export function href(lang: Lang, path: string) {
  if (lang === 'es') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

/** Quita el prefijo de idioma de una ruta: /en/projects -> /projects */
export function basePath(pathname: string) {
  if (pathname === '/en') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname;
}

/** Misma página en el otro idioma. */
export function switchPath(pathname: string, to: Lang) {
  return href(to, basePath(pathname));
}

/** Enlaces canónicos y alternos para SEO (hreflang). */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: href(lang, path),
    languages: { es: href('es', path), en: href('en', path), 'x-default': href('es', path) },
  };
}

type Service = { title: string; text: string; tags: string[] };

const es = {
  locale: 'es_PE',
  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    about: 'Sobre mí',
    cv: 'CV',
    contact: 'Contacto',
    search: 'Buscar',
    theme: 'Cambiar tema',
    menu: 'Menú',
    close: 'Cerrar',
    switchTo: 'Switch to English',
  },
  command: {
    placeholder: 'Escribe un comando o busca una página…',
    pages: 'Páginas',
    projects: 'Proyectos',
    actions: 'Acciones',
    theme: 'Cambiar a tema claro / oscuro',
    lang: 'Ver el sitio en inglés',
    cv: 'Abrir mi CV',
    github: 'Abrir GitHub',
    linkedin: 'Abrir LinkedIn',
    empty: 'Sin resultados para',
    move: 'moverse',
    open: 'abrir',
    esc: 'cerrar',
  },
  home: {
    hiA: 'Hola, soy Sarai —',
    hiB: 'desarrolladora de software que lleva ideas',
    hiC: 'de Android a la nube.',
    worksWith: 'Hoy construyo con',
    intro:
      'Estudio Desarrollo de Software en Tecsup como becaria PRONABEC. Hago apps móviles, webs y backends que funcionan de verdad, y mi tesis ya está en producción para un cliente real.',
    seeProjects: 'Ver proyectos',
    downloadCv: 'Descargar CV',
    orPress: 'o presiona',
    toExplore: 'para explorar',
    localTime: 'hora en Lima',
    badge: 'disponible para prácticas · freelance · ',
    photoAlt: 'Foto de',
    stats: ['Proyectos publicados', 'Sistema en producción', 'Stacks que domino', 'Tecnologías que uso'],
    s1: '01 — Lo que hago',
    s1Title: 'Del diseño al deploy,',
    s1TitleB: 'en cualquier pantalla.',
    services: [
      {
        title: 'Apps Android',
        text: 'Apps nativas con Kotlin y Jetpack Compose, arquitectura MVVM, Room para trabajar sin conexión y Retrofit para consumir APIs.',
        tags: ['Kotlin', 'Compose', 'Room', 'MVVM'],
      },
      {
        title: 'Web moderna',
        text: 'Interfaces rápidas y accesibles con React, Next.js y Tailwind, cuidando el rendimiento y el SEO desde el primer commit.',
        tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
      },
      {
        title: 'Backends sólidos',
        text: 'APIs REST, microservicios con Spring Boot y Node.js, autenticación con JWT y bases de datos SQL y NoSQL.',
        tags: ['Spring Boot', 'Node.js', 'PostgreSQL', 'JWT'],
      },
      {
        title: 'Cloud & DevOps',
        text: 'Despliegues en AWS, Render y Vercel, contenedores con Docker, balanceo de carga y pipelines de CI/CD. Ahora sumando Go y Kubernetes.',
        tags: ['AWS', 'Docker', 'CI/CD', 'Go'],
      },
    ] as Service[],
    s2: '02 — Trabajo seleccionado',
    s2Title: 'Proyectos que',
    s2TitleB: 'me enorgullecen.',
    seeAll: (n: number) => `Ver los ${n} proyectos`,
    s3: '03 — En GitHub',
  },
  github: {
    title: 'Mi código,',
    titleB: 'en tiempo real.',
    text: 'Datos leídos en vivo de mi cuenta de GitHub cada vez que entras.',
    repos: 'Repos públicos',
    languages: 'Lenguajes',
    lastPush: 'Último push',
    since: 'En GitHub desde',
    langTitle: 'Lenguajes que más uso',
    langNote: 'por cantidad de repositorios',
    recent: 'Actualizados recientemente',
    seeProfile: 'Ver perfil completo',
    loading: 'Cargando datos de GitHub…',
    error: 'No se pudo cargar GitHub en este momento.',
    updated: 'actualizado',
  },
  projects: {
    metaTitle: 'Proyectos',
    metaDesc:
      'Explora los proyectos de Sarai Soto: apps Android con Kotlin, aplicaciones web con React y backends con Spring Boot y microservicios.',
    eyebrow: 'Archivo de proyectos',
    title: 'Cosas que',
    titleB: 'he construido.',
    text: 'Desde mi tesis en producción para un cliente real hasta apps Android offline-first, APIs seguras y sistemas que escalan en la nube.',
    all: 'Todos',
    count: (n: number) => (n === 1 ? '1 proyecto' : `${n} proyectos`),
  },
  project: {
    notFound: 'Proyecto no encontrado',
    back: 'Todos los proyectos',
    category: 'Categoría',
    stack: 'Stack',
    links: 'Enlaces',
    about: 'Sobre el proyecto',
    highlights: 'Lo más destacado',
    demo: 'Ver demo',
    code: 'Ver código',
    noLinks: 'Proyecto privado',
    next: 'Siguiente proyecto',
  },
  about: {
    metaTitle: 'Sobre mí',
    metaDesc: 'Conoce más sobre Sarai Soto, desarrolladora de software en Lima, Perú: trayectoria, stack y objetivos.',
    eyebrow: 'Sobre mí',
    title: 'Me gusta construir cosas',
    titleB: 'que funcionan de verdad.',
    p1: 'Soy Sarai Sthefanie Soto López, estudiante de Desarrollo de Software en Tecsup y becaria PRONABEC. Me muevo cómoda entre una app Android, una web en Next.js y un backend desplegado en la nube.',
    p2: 'He trabajado con Kotlin y Jetpack Compose en móvil, React y Next.js en web, y Spring Boot con microservicios en el backend, siempre cuidando la calidad con testing y buenas prácticas.',
    p3: 'Hoy me estoy especializando en Go, Cloud y DevOps. Mi meta es sumarme a un equipo remoto internacional donde pueda aprender rápido y aportar desde el primer día.',
    facts: [
      ['Base', 'Lima, Perú · remoto'],
      ['Estudios', 'Tecsup · PRONABEC'],
      ['Estado', 'Abierta a oportunidades'],
    ] as [string, string][],
    journey: 'Trayectoria',
    journeyTitle: 'El camino',
    journeyTitleB: 'hasta aquí.',
    skills: 'Stack',
    skillsTitle: 'Herramientas',
    skillsTitleB: 'de todos los días.',
    cvCta: 'Ver mi CV',
    workCta: 'Trabajemos juntos',
  },
  contact: {
    metaTitle: 'Contacto',
    metaDesc: 'Contacta a Sarai Soto para prácticas, proyectos freelance o colaboraciones en desarrollo de software.',
    eyebrow: 'Contacto',
    title: 'Hablemos de',
    titleB: 'tu próxima idea.',
    text: '¿Tienes una práctica, un proyecto freelance o una idea en mente? Escríbeme por LinkedIn y conversemos.',
    linkedinCta: 'Escríbeme por LinkedIn',
    linkedinText: 'Es la forma más rápida de contactarme. Normalmente respondo en menos de 24 horas.',
    githubCta: 'Mira mi código en GitHub',
    githubText: 'Todos mis proyectos y en qué estoy trabajando ahora.',
    basedIn: 'Estoy en',
    open: 'Abierta a',
    openTo: ['Prácticas', 'Proyectos freelance', 'Colaboraciones', 'Trabajo remoto'],
  },
  cv: {
    metaTitle: 'CV',
    metaDesc: 'Currículum de Sarai Soto, desarrolladora de software: perfil, proyectos, formación y habilidades.',
    eyebrow: 'Currículum',
    title: 'Mi CV,',
    titleB: 'en una hoja.',
    hint: 'Pulsa el botón y en la ventana de impresión elige “Guardar como PDF”.',
    download: 'Descargar PDF',
    profile: 'Perfil',
    featured: 'Experiencia destacada',
    projects: 'Proyectos seleccionados',
    education: 'Formación',
    skills: 'Habilidades',
    web: 'Portafolio',
  },
  footer: {
    eyebrow: '¿Tienes un proyecto en mente?',
    title: 'Construyamos algo',
    titleB: 'juntos.',
    write: 'Escríbeme por LinkedIn',
    localTime: 'Lima',
    backTop: 'Volver arriba',
    rights: 'Todos los derechos reservados.',
    made: 'Diseñado y construido con Next.js',
  },
};

export type Dict = typeof es;

const en: Dict = {
  locale: 'en_US',
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    cv: 'Resume',
    contact: 'Contact',
    search: 'Search',
    theme: 'Toggle theme',
    menu: 'Menu',
    close: 'Close',
    switchTo: 'Cambiar a español',
  },
  command: {
    placeholder: 'Type a command or search a page…',
    pages: 'Pages',
    projects: 'Projects',
    actions: 'Actions',
    theme: 'Switch light / dark theme',
    lang: 'View the site in Spanish',
    cv: 'Open my resume',
    github: 'Open GitHub',
    linkedin: 'Open LinkedIn',
    empty: 'No results for',
    move: 'move',
    open: 'open',
    esc: 'close',
  },
  home: {
    hiA: 'Hi, I’m Sarai —',
    hiB: 'a software developer taking ideas',
    hiC: 'from Android to the cloud.',
    worksWith: 'Currently building with',
    intro:
      'I study Software Development at Tecsup on a PRONABEC national scholarship. I build mobile apps, websites and backends that actually work, and my thesis is already live for a real client.',
    seeProjects: 'See projects',
    downloadCv: 'Download resume',
    orPress: 'or press',
    toExplore: 'to explore',
    localTime: 'in Lima',
    badge: 'open to internships · freelance · ',
    photoAlt: 'Photo of',
    stats: ['Published projects', 'System in production', 'Tech stacks', 'Technologies I use'],
    s1: '01 — What I do',
    s1Title: 'From design to deploy,',
    s1TitleB: 'on any screen.',
    services: [
      {
        title: 'Android apps',
        text: 'Native apps with Kotlin and Jetpack Compose, MVVM architecture, Room for offline-first and Retrofit to consume APIs.',
        tags: ['Kotlin', 'Compose', 'Room', 'MVVM'],
      },
      {
        title: 'Modern web',
        text: 'Fast, accessible interfaces with React, Next.js and Tailwind, caring about performance and SEO from the first commit.',
        tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
      },
      {
        title: 'Solid backends',
        text: 'REST APIs, Spring Boot and Node.js microservices, JWT authentication and both SQL and NoSQL databases.',
        tags: ['Spring Boot', 'Node.js', 'PostgreSQL', 'JWT'],
      },
      {
        title: 'Cloud & DevOps',
        text: 'Deployments on AWS, Render and Vercel, Docker containers, load balancing and CI/CD pipelines. Now adding Go and Kubernetes.',
        tags: ['AWS', 'Docker', 'CI/CD', 'Go'],
      },
    ],
    s2: '02 — Selected work',
    s2Title: 'Projects I’m',
    s2TitleB: 'proud of.',
    seeAll: (n: number) => `See all ${n} projects`,
    s3: '03 — On GitHub',
  },
  github: {
    title: 'My code,',
    titleB: 'in real time.',
    text: 'Pulled live from my GitHub account every time you visit.',
    repos: 'Public repos',
    languages: 'Languages',
    lastPush: 'Last push',
    since: 'On GitHub since',
    langTitle: 'Languages I use most',
    langNote: 'by number of repositories',
    recent: 'Recently updated',
    seeProfile: 'See full profile',
    loading: 'Loading GitHub data…',
    error: 'Couldn’t load GitHub right now.',
    updated: 'updated',
  },
  projects: {
    metaTitle: 'Projects',
    metaDesc:
      "Explore Sarai Soto's projects: Android apps with Kotlin, web apps with React and backends with Spring Boot and microservices.",
    eyebrow: 'Project archive',
    title: 'Things',
    titleB: 'I’ve built.',
    text: 'From my thesis running in production for a real client to offline-first Android apps, secure APIs and systems that scale in the cloud.',
    all: 'All',
    count: (n: number) => (n === 1 ? '1 project' : `${n} projects`),
  },
  project: {
    notFound: 'Project not found',
    back: 'All projects',
    category: 'Category',
    stack: 'Stack',
    links: 'Links',
    about: 'About the project',
    highlights: 'Highlights',
    demo: 'Live demo',
    code: 'View code',
    noLinks: 'Private project',
    next: 'Next project',
  },
  about: {
    metaTitle: 'About',
    metaDesc: 'Get to know Sarai Soto, a software developer based in Lima, Peru: journey, stack and goals.',
    eyebrow: 'About me',
    title: 'I love building things',
    titleB: 'that actually work.',
    p1: 'I’m Sarai Sthefanie Soto López, a Software Development student at Tecsup on a PRONABEC national scholarship. I’m comfortable moving between an Android app, a Next.js website and a backend deployed in the cloud.',
    p2: 'I’ve worked with Kotlin and Jetpack Compose on mobile, React and Next.js on the web, and Spring Boot microservices on the backend, always caring about quality through testing and good practices.',
    p3: 'Right now I’m specializing in Go, Cloud and DevOps. My goal is to join an international remote team where I can learn fast and contribute from day one.',
    facts: [
      ['Based in', 'Lima, Peru · remote'],
      ['Studies', 'Tecsup · PRONABEC'],
      ['Status', 'Open to opportunities'],
    ],
    journey: 'Journey',
    journeyTitle: 'The road',
    journeyTitleB: 'so far.',
    skills: 'Stack',
    skillsTitle: 'Everyday',
    skillsTitleB: 'tools.',
    cvCta: 'See my resume',
    workCta: 'Let’s work together',
  },
  contact: {
    metaTitle: 'Contact',
    metaDesc: 'Contact Sarai Soto for internships, freelance projects or software development collaborations.',
    eyebrow: 'Contact',
    title: 'Let’s talk about',
    titleB: 'your next idea.',
    text: 'Do you have an internship, a freelance project or an idea in mind? Message me on LinkedIn and let’s talk.',
    linkedinCta: 'Message me on LinkedIn',
    linkedinText: 'It’s the fastest way to reach me. I usually reply within 24 hours.',
    githubCta: 'See my code on GitHub',
    githubText: 'All my projects and what I’m working on right now.',
    basedIn: 'Based in',
    open: 'Open to',
    openTo: ['Internships', 'Freelance projects', 'Collaborations', 'Remote work'],
  },
  cv: {
    metaTitle: 'Resume',
    metaDesc: "Sarai Soto's resume, software developer: profile, projects, education and skills.",
    eyebrow: 'Resume',
    title: 'My resume,',
    titleB: 'on one page.',
    hint: 'Press the button and choose “Save as PDF” in the print dialog.',
    download: 'Download PDF',
    profile: 'Profile',
    featured: 'Featured experience',
    projects: 'Selected projects',
    education: 'Education',
    skills: 'Skills',
    web: 'Portfolio',
  },
  footer: {
    eyebrow: 'Got a project in mind?',
    title: 'Let’s build something',
    titleB: 'together.',
    write: 'Message me on LinkedIn',
    localTime: 'Lima',
    backTop: 'Back to top',
    rights: 'All rights reserved.',
    made: 'Designed and built with Next.js',
  },
};

const dict: Record<Lang, Dict> = { es, en };

export function t(lang: Lang): Dict {
  return dict[lang];
}
