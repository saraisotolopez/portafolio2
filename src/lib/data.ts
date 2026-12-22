import { Project, SkillGroup, TimelineItem } from '@/types';
import type { L } from '@/lib/i18n';

export const githubUser = 'saraisotolopez';

export const personalInfo = {
  name: 'Sarai Soto',
  fullName: 'Sarai Sthefanie Soto López',
  title: { es: 'Desarrolladora de Software', en: 'Software Developer' } as L,
  tagline: {
    es: 'Construyo cosas que funcionan, de Android a la nube.',
    en: 'I build things that work, from Android to the cloud.',
  } as L,
  description: {
    es: 'Desarrolladora de software en formación en Tecsup. Creo apps móviles, web y backends escalables, de Android a la nube.',
    en: 'Software developer in training at Tecsup. I build mobile apps, websites and scalable backends, from Android to the cloud.',
  } as L,
  location: { es: 'Lima, Perú', en: 'Lima, Peru' } as L,
  github: `https://github.com/${githubUser}`,
  linkedin: 'https://www.linkedin.com/in/sarai-sthefanie-soto-lopez-219b68429',
  siteUrl: 'https://sarai-soto.vercel.app',
  avatar: '/foto.jpg',
  availability: {
    es: 'Disponible para prácticas y proyectos freelance',
    en: 'Available for internships and freelance projects',
  } as L,
};

const repo = (name: string) => `https://github.com/${githubUser}/${name}`;

export const projects: Project[] = [
  {
    slug: 'singris-digital',
    title: 'SINGRIS Digital',
    badge: { es: 'Tesis · En producción', en: 'Thesis · In production' },
    description: {
      es: 'Plataforma web con chatbot para difundir, hacer seguimiento y cobrar proyectos de remodelación e interiorismo.',
      en: 'Web platform with a chatbot to showcase, track and bill interior design and remodeling projects.',
    },
    longDescription: {
      es: 'Mi proyecto de tesis (PFC) en Tecsup, desarrollado para un cliente real: SINGRIS, empresa de remodelación de departamentos, diseño de interiores y renders 3D. Reemplaza el seguimiento por WhatsApp y los cobros por transferencia con una web institucional, un panel de administración, perfiles de cliente y un chatbot con IA. Ya está publicada en singris.com y desplegada en AWS con Docker.',
      en: 'My final thesis project at Tecsup, built for a real client: SINGRIS, a company focused on apartment remodeling, interior design and 3D renders. It replaces WhatsApp follow-ups and bank-transfer payments with an institutional website, an admin panel, client profiles and an AI chatbot. It is live at singris.com and deployed on AWS with Docker.',
    },
    category: 'Full Stack',
    image: '/projects/singris-digital.jpg',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'AWS Lightsail', 'Groq AI'],
    highlights: {
      es: [
        'Web institucional en producción con dominio propio',
        'Panel de administración y perfil de cliente',
        'Chatbot con IA (Groq) para consultas frecuentes',
        'Próximamente: app móvil en Flutter y pagos con Culqi',
      ],
      en: [
        'Institutional website in production with its own domain',
        'Admin panel and client profile',
        'AI chatbot (Groq) for frequently asked questions',
        'Coming soon: Flutter mobile app and Culqi payments',
      ],
    },
    accent: ['#f97316', '#ff4fd8'],
    demoUrl: 'https://singris.com',
    featured: true,
  },
  {
    slug: 'maestroya',
    title: 'MaestroYa',
    badge: { es: 'Producto real · En desarrollo', en: 'Real product · In progress' },
    description: {
      es: 'Plataforma que conecta hogares con técnicos verificados (gasfitería, electricidad, pintura y más) en Lima.',
      en: 'Platform that connects households with verified technicians (plumbing, electrical, painting and more) in Lima.',
    },
    longDescription: {
      es: 'Producto real que construimos en un equipo de cuatro personas. El hogar publica gratis lo que necesita, los técnicos verificados de su zona postulan y acuerdan el presupuesto por chat, y al terminar se califican mutuamente. Tiene una API con las reglas del negocio, un panel de administración que revisa el DNI y el CUL de cada técnico, y una web informativa pensada para buscadores. El piloto es en Santa Anita y Ate (Lima), y la app móvil en Flutter viene en camino.',
      en: 'A real product we are building as a team of four. Households post what they need for free, verified technicians in their area apply and agree on a quote by chat, and when the job is done they rate each other. It has an API with the business rules, an admin panel that checks each technician’s national ID and criminal record certificate, and a search-friendly informational website. The pilot runs in Santa Anita and Ate (Lima), and the Flutter mobile app is on the way.',
    },
    category: 'Full Stack',
    image: '/projects/maestroya.jpg',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'SEO'],
    highlights: {
      es: [
        'API con las reglas del negocio y pruebas automáticas',
        'Panel de administración con verificación de DNI y CUL',
        'Web informativa con SEO y modo claro y oscuro',
        'Próximamente: app móvil en Flutter para hogares y técnicos',
      ],
      en: [
        'API with the business rules and automated tests',
        'Admin panel with ID and record-certificate verification',
        'Informational website with SEO and light and dark mode',
        'Coming soon: Flutter mobile app for households and technicians',
      ],
    },
    accent: ['#7c5cff', '#f472b6'],
    featured: true,
  },
  {
    slug: 'mundial-predictor',
    title: 'Mundial Predictor',
    description: {
      es: 'App de predicciones del Mundial con puntajes, salas privadas y balanceo de carga en la nube.',
      en: 'World Cup prediction app with scoring, private rooms and cloud load balancing.',
    },
    longDescription: {
      es: 'Polla mundialista para predecir resultados del Mundial con amigos: sistema de puntuación, salas con invitación y ranking. Desplegada con Docker, escalamiento horizontal y balanceo de carga, y validada con pruebas de estrés para el curso Desarrollo de Soluciones en la Nube.',
      en: 'A World Cup prediction game to play with friends: scoring system, invite-only rooms and leaderboard. Deployed with Docker, horizontal scaling and load balancing, and validated with stress tests for the Cloud Solutions Development course.',
    },
    category: 'Cloud',
    image: '/projects/mundial-predictor.jpg',
    technologies: ['Docker', 'Nginx', 'Load Balancing', 'AWS', 'Stress testing'],
    highlights: {
      es: [
        'Salas privadas con invitación y ranking',
        'Escalamiento horizontal con balanceo de carga',
        'Pruebas de estrés para validar el rendimiento',
      ],
      en: [
        'Invite-only private rooms and leaderboard',
        'Horizontal scaling with load balancing',
        'Stress tests to validate performance',
      ],
    },
    accent: ['#a3e635', '#22d3ee'],
    githubUrl: repo('apuesta-de-futbol'),
    featured: true,
  },
  {
    slug: 'gymtracker-pro',
    title: 'GymTracker Pro',
    description: {
      es: 'App Android para el seguimiento de rutinas de gimnasio con persistencia local.',
      en: 'Android app to track gym routines with local persistence.',
    },
    longDescription: {
      es: 'Aplicación nativa de Android para registrar rutinas, ejercicios y progreso en el gimnasio. Guarda todo de forma local con Room, por lo que funciona sin conexión, y sigue una arquitectura MVVM para mantener el código ordenado y testeable.',
      en: 'Native Android app to log routines, exercises and gym progress. Everything is stored locally with Room so it works offline, and it follows an MVVM architecture to keep the code clean and testable.',
    },
    category: 'Mobile',
    image: '/projects/gymtracker-pro.jpg',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'MVVM'],
    highlights: {
      es: [
        'Persistencia local offline-first con Room',
        'UI declarativa con Jetpack Compose',
        'Arquitectura MVVM con estados reactivos',
      ],
      en: [
        'Offline-first local persistence with Room',
        'Declarative UI with Jetpack Compose',
        'MVVM architecture with reactive state',
      ],
    },
    accent: ['#ff4fd8', '#8b5cf6'],
    githubUrl: repo('GymTrackerPro'),
    featured: true,
  },
  {
    slug: 'technova-ai',
    title: 'TechNova AI',
    description: {
      es: 'Sistema de e-commerce multiplataforma desarrollado para el curso de Construcción de Software.',
      en: 'Cross-platform e-commerce system built for the Software Construction course.',
    },
    longDescription: {
      es: 'Plataforma de comercio electrónico multiplataforma construida en equipo. Combina un frontend en React con un backend en Spring Boot, separando responsabilidades por capas y exponiendo una API REST que alimenta la tienda, el catálogo y la gestión de pedidos.',
      en: 'A cross-platform e-commerce platform built as a team. It combines a React frontend with a Spring Boot backend, with layered responsibilities and a REST API powering the store, the catalog and order management.',
    },
    category: 'Full Stack',
    image: '/projects/technova-ai.jpg',
    technologies: ['React', 'Spring Boot', 'Java', 'REST API', 'MySQL'],
    highlights: {
      es: [
        'Arquitectura cliente-servidor con API REST',
        'Catálogo de productos, carrito y pedidos',
        'Trabajo colaborativo con Git y ramas por funcionalidad',
      ],
      en: [
        'Client-server architecture with a REST API',
        'Product catalog, cart and orders',
        'Team workflow with Git and feature branches',
      ],
    },
    accent: ['#8b5cf6', '#22d3ee'],
    githubUrl: repo('technova-ai'),
    featured: false,
  },
  {
    slug: 'citas-medicas-ms',
    title: 'Citas Médicas MS',
    description: {
      es: 'Sistema de citas médicas con microservicios, enfocado en patrones de resiliencia.',
      en: 'Medical appointments system built with microservices, focused on resilience patterns.',
    },
    longDescription: {
      es: 'Sistema de reserva de citas médicas dividido en microservicios independientes con Spring Boot. Aplica patrones de resiliencia como Circuit Breaker, reintentos y fallbacks para que el sistema siga respondiendo aunque un servicio falle.',
      en: 'A medical appointment booking system split into independent Spring Boot microservices. It applies resilience patterns such as Circuit Breaker, retries and fallbacks so the system keeps responding even when a service fails.',
    },
    category: 'Backend',
    image: '/projects/citas-medicas-ms.jpg',
    technologies: ['Spring Boot', 'Microservices', 'Resilience4j', 'Java', 'Docker'],
    highlights: {
      es: [
        'Servicios desacoplados con comunicación REST',
        'Circuit Breaker, retries y fallbacks',
        'Diseño pensado para alta disponibilidad',
      ],
      en: [
        'Decoupled services communicating over REST',
        'Circuit Breaker, retries and fallbacks',
        'Designed for high availability',
      ],
    },
    accent: ['#22d3ee', '#a3e635'],
    featured: false,
  },
  {
    slug: 'securedocs',
    title: 'SecureDocs',
    description: {
      es: 'Gestor de documentos corporativos con control de acceso RBAC + ABAC.',
      en: 'Corporate document manager with RBAC + ABAC access control.',
    },
    longDescription: {
      es: 'Aplicación web de gestión documental para una empresa ficticia (TechCorp S.A.) del curso Cloud Security. Combina control de acceso basado en roles (RBAC) con reglas basadas en atributos (ABAC), de modo que quién puede ver o editar un documento depende de su rol, su área y el tipo de documento.',
      en: 'A document management web app for a fictional company (TechCorp S.A.) from the Cloud Security course. It combines role-based access control (RBAC) with attribute-based rules (ABAC), so who can view or edit a document depends on their role, department and document type.',
    },
    category: 'Backend',
    image: '/projects/securedocs.jpg',
    technologies: ['RBAC', 'ABAC', 'JWT', 'Cloud Security'],
    highlights: {
      es: [
        'Permisos por rol y por atributos combinados',
        'Autenticación con tokens JWT',
        'Diseño orientado a la seguridad en la nube',
      ],
      en: [
        'Combined role- and attribute-based permissions',
        'JWT token authentication',
        'Cloud-security-oriented design',
      ],
    },
    accent: ['#22d3ee', '#8b5cf6'],
    githubUrl: repo('SecureDocs'),
    featured: false,
  },
  {
    slug: 'express-auth-api',
    title: 'Auth API + CI/CD',
    description: {
      es: 'API de autenticación con JWT desplegada en Render, con MongoDB Atlas y CI/CD en GitHub Actions.',
      en: 'JWT authentication API deployed on Render, with MongoDB Atlas and CI/CD on GitHub Actions.',
    },
    longDescription: {
      es: 'API REST con Express y MongoDB Atlas que implementa registro, login y rutas protegidas con JWT. Desplegada en Render, con un pipeline de CI/CD en GitHub Actions que vuelve a desplegar automáticamente con cada push mediante un deploy hook.',
      en: 'A REST API with Express and MongoDB Atlas implementing sign-up, login and JWT-protected routes. Deployed on Render, with a GitHub Actions CI/CD pipeline that automatically redeploys on every push through a deploy hook.',
    },
    category: 'Backend',
    image: '/projects/express-auth-api.jpg',
    technologies: ['Node.js', 'Express', 'MongoDB Atlas', 'JWT', 'Render', 'GitHub Actions'],
    highlights: {
      es: [
        'Registro, login y rutas protegidas con JWT',
        'Base de datos en la nube con MongoDB Atlas',
        'Deploy automático con GitHub Actions + Render',
      ],
      en: [
        'Sign-up, login and JWT-protected routes',
        'Cloud database with MongoDB Atlas',
        'Automatic deploys with GitHub Actions + Render',
      ],
    },
    accent: ['#a3e635', '#8b5cf6'],
    githubUrl: repo('express-mongo-auth'),
    featured: false,
  },
  {
    slug: 'biblioteca-nextjs',
    title: 'Sistema de Biblioteca',
    description: {
      es: 'Gestión de autores y libros con API Routes de Next.js, Prisma y PostgreSQL en Neon.',
      en: 'Authors and books management with Next.js API Routes, Prisma and PostgreSQL on Neon.',
    },
    longDescription: {
      es: 'Sistema de biblioteca construido con las API Routes del App Router de Next.js y Prisma como ORM sobre PostgreSQL (Neon). Incluye CRUD de autores y libros, búsqueda con paginación, estadísticas por autor y despliegue en Vercel.',
      en: 'A library system built with Next.js App Router API Routes and Prisma as the ORM on top of PostgreSQL (Neon). It includes CRUD for authors and books, paginated search, per-author statistics and deployment on Vercel.',
    },
    category: 'Full Stack',
    image: '/projects/biblioteca-nextjs.jpg',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Neon', 'Vercel'],
    highlights: {
      es: ['API Routes con App Router', 'Búsqueda con paginación y estadísticas', 'Base de datos serverless en Neon'],
      en: ['API Routes with the App Router', 'Paginated search and statistics', 'Serverless database on Neon'],
    },
    accent: ['#f97316', '#facc15'],
    demoUrl: 'https://biblioteca-3yrt.vercel.app',
    githubUrl: repo('biblioteca'),
    featured: false,
  },
  {
    slug: 'cinespoilers',
    title: 'CineSpoilers',
    description: {
      es: 'Examen práctico bajo tiempo que consume la API de TMDB para explorar películas.',
      en: 'Timed practical exam that consumes the TMDB API to explore movies.',
    },
    longDescription: {
      es: 'Aplicación de películas construida contra reloj consumiendo la API de TMDB. Usa TanStack Query para el fetching y la caché de datos, Zustand para el estado global y shadcn/ui para una interfaz limpia y accesible.',
      en: 'A movie app built against the clock on top of the TMDB API. It uses TanStack Query for data fetching and caching, Zustand for global state and shadcn/ui for a clean, accessible interface.',
    },
    category: 'Frontend',
    image: '/projects/cinespoilers.jpg',
    technologies: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'shadcn/ui'],
    highlights: {
      es: ['Consumo de la API de TMDB', 'Caché y fetching con TanStack Query', 'Estado global ligero con Zustand'],
      en: ['TMDB API integration', 'Caching and fetching with TanStack Query', 'Lightweight global state with Zustand'],
    },
    accent: ['#f97316', '#ff4fd8'],
    githubUrl: repo('CineSoilerS'),
    featured: false,
  },
  {
    slug: 'world-explorer',
    title: 'World Explorer',
    description: {
      es: 'Explorador de países con la REST Countries API y favoritos guardados en localStorage.',
      en: 'Country explorer using the REST Countries API with favorites saved in localStorage.',
    },
    longDescription: {
      es: 'Aplicación para explorar países del mundo usando la REST Countries API. Permite buscar, ver el detalle de cada país y guardar favoritos en localStorage. Navegación con React Router y despliegue en Vercel.',
      en: 'An app to explore countries around the world using the REST Countries API. You can search, see each country’s details and save favorites in localStorage. Navigation with React Router and deployment on Vercel.',
    },
    category: 'Frontend',
    image: '/projects/world-explorer.jpg',
    technologies: ['React', 'React Router', 'REST Countries API', 'Vercel'],
    highlights: {
      es: ['Búsqueda y detalle de países', 'Favoritos persistentes en localStorage', 'Desplegado en Vercel'],
      en: ['Country search and details', 'Favorites persisted in localStorage', 'Deployed on Vercel'],
    },
    accent: ['#22d3ee', '#8b5cf6'],
    githubUrl: repo('countries-react'),
    featured: false,
  },
  {
    slug: 'dragonball-api',
    title: 'Dragon Ball API',
    description: {
      es: 'Proyecto colaborativo en equipo que consume la Dragon Ball API.',
      en: 'Team project that consumes the Dragon Ball API.',
    },
    longDescription: {
      es: 'Proyecto en equipo que consume la Dragon Ball API para listar personajes, planetas y transformaciones. Desarrollado con React y TypeScript, con flujo de trabajo colaborativo en GitHub mediante ramas y pull requests.',
      en: 'A team project that consumes the Dragon Ball API to list characters, planets and transformations. Built with React and TypeScript, using a collaborative GitHub workflow with branches and pull requests.',
    },
    category: 'Frontend',
    image: '/projects/dragonball-api.jpg',
    technologies: ['React', 'TypeScript', 'Git', 'Pull Requests'],
    highlights: {
      es: ['Consumo de API pública con tipado estricto', 'Componentes reutilizables', 'Flujo con ramas y pull requests'],
      en: ['Public API consumption with strict typing', 'Reusable components', 'Branch and pull request workflow'],
    },
    accent: ['#facc15', '#f97316'],
    githubUrl: repo('dragonball-api'),
    featured: false,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: { es: 'Mobile', en: 'Mobile' },
    icon: '📱',
    items: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Room', 'MVVM', 'Firebase'],
  },
  {
    title: { es: 'Frontend', en: 'Frontend' },
    icon: '🎨',
    items: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind', 'Zustand', 'TanStack Query'],
  },
  {
    title: { es: 'Backend', en: 'Backend' },
    icon: '⚙️',
    items: ['Spring Boot', 'Django REST', 'Node.js', 'MySQL', 'MongoDB', 'JWT / Auth'],
  },
  {
    title: { es: 'Aprendiendo', en: 'Learning' },
    icon: '🚀',
    items: ['Go', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
  },
];

export const allTech = Array.from(new Set(skillGroups.flatMap((g) => g.items)));

/** Trayectoria: del inicio de la carrera a hoy (más reciente primero). */
export const timeline: TimelineItem[] = [
  {
    period: { es: 'Ahora', en: 'Now' },
    title: { es: 'Go · Cloud · DevOps', en: 'Go · Cloud · DevOps' },
    text: {
      es: 'Enfocada en backend con Go, Docker, Kubernetes y AWS, con la meta de trabajar en remoto para equipos internacionales.',
      en: 'Focused on backend with Go, Docker, Kubernetes and AWS, aiming to work remotely with international teams.',
    },
    tags: ['Go', 'Kubernetes', 'AWS'],
  },
  {
    period: { es: '2026 · Tesis', en: '2026 · Thesis' },
    title: { es: 'SINGRIS Digital en producción', en: 'SINGRIS Digital goes live' },
    text: {
      es: 'Plataforma web con panel de administración, perfil de cliente y chatbot con IA para una empresa real, publicada en singris.com sobre AWS y Docker.',
      en: 'Web platform with an admin panel, client profile and AI chatbot for a real company, live at singris.com on AWS and Docker.',
    },
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    period: { es: '2026 · II', en: '2026 · II' },
    title: { es: 'Nube, seguridad y despliegue', en: 'Cloud, security and deployment' },
    text: {
      es: 'Contenedores con Docker y Nginx, balanceo de carga, CI/CD con GitHub Actions, control de acceso RBAC/ABAC y APIs con Next.js + Prisma.',
      en: 'Docker and Nginx containers, load balancing, CI/CD with GitHub Actions, RBAC/ABAC access control and APIs with Next.js + Prisma.',
    },
    tags: ['Docker', 'CI/CD', 'JWT', 'Prisma'],
  },
  {
    period: { es: '2026 · I', en: '2026 · I' },
    title: { es: 'Móvil, web y microservicios', en: 'Mobile, web and microservices' },
    text: {
      es: 'Apps Android con Kotlin y Jetpack Compose, frontends en React + TypeScript y arquitectura de microservicios con Spring Boot.',
      en: 'Android apps with Kotlin and Jetpack Compose, React + TypeScript frontends and a Spring Boot microservices architecture.',
    },
    tags: ['Kotlin', 'React', 'Spring Boot'],
  },
  {
    period: { es: '2024 — Actualidad', en: '2024 — Present' },
    title: { es: 'Desarrollo de Software · Tecsup', en: 'Software Development · Tecsup' },
    text: {
      es: 'Formación en desarrollo móvil, web, microservicios, testing y cloud, con laboratorios prácticos cada semana. Becaria PRONABEC.',
      en: 'Training in mobile, web, microservices, testing and cloud development, with hands-on labs every week. PRONABEC scholarship holder.',
    },
    tags: ['PRONABEC'],
  },
];

/** Proyectos que aparecen en el CV, en este orden. */
export const cvProjectSlugs = ['maestroya', 'mundial-predictor', 'technova-ai', 'securedocs', 'express-auth-api', 'gymtracker-pro'];
