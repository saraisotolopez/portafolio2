import { Project, SkillGroup } from '@/types';

export const personalInfo = {
  name: 'Sarai Soto',
  fullName: 'Sarai Sthefanie Soto López',
  title: 'Desarrolladora de Software',
  tagline: 'Construyo cosas que funcionan, de Android a la nube.',
  description:
    'Desarrolladora de software en formación en Tecsup. Creo apps móviles, web y backends escalables, de Android a la nube.',
  location: 'Lima, Perú',
  email: 'sarai.soto@tecsup.edu.pe',
  github: 'https://github.com/saraisoto-crypto',
  linkedin: 'https://www.linkedin.com/in/sarai-sthefanie-soto-lopez-219b68429',
  siteUrl: 'https://saraisoto.vercel.app',
  avatar: '/foto.jpg',
  availability: 'Disponible para prácticas y proyectos freelance',
};

export const projects: Project[] = [
  {
    slug: 'singris-digital',
    title: 'SINGRIS Digital',
    badge: 'Tesis · En producción',
    description:
      'Plataforma web con chatbot para difundir, hacer seguimiento y cobrar proyectos de remodelación e interiorismo.',
    longDescription:
      'Mi proyecto de tesis (PFC) en Tecsup, desarrollado para un cliente real: SINGRIS, empresa de remodelación de departamentos, diseño de interiores y renders 3D. Reemplaza el seguimiento por WhatsApp y los cobros por transferencia con una web institucional, un panel de administración, perfiles de cliente y un chatbot con IA. Ya está publicada en singris.com y desplegada en AWS con Docker.',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1618221639244-c1a8502c0eb9?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'AWS Lightsail', 'Groq AI'],
    highlights: [
      'Web institucional en producción con dominio propio',
      'Panel de administración y perfil de cliente',
      'Chatbot con IA (Groq) para consultas frecuentes',
      'Próximamente: app móvil en Flutter y pagos con Culqi',
    ],
    accent: ['#f97316', '#ff4fd8'],
    demoUrl: 'https://singris.com',
    featured: true,
  },
  {
    slug: 'mundial-predictor',
    title: 'Mundial Predictor',
    description:
      'App de predicciones del Mundial con puntajes, salas privadas y balanceo de carga en la nube.',
    longDescription:
      'Polla mundialista para predecir resultados del Mundial con amigos: sistema de puntuación, salas con invitación y ranking. Desplegada con Docker, escalamiento horizontal y balanceo de carga, y validada con pruebas de estrés para el curso Desarrollo de Soluciones en la Nube.',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Docker', 'Nginx', 'Load Balancing', 'AWS', 'Pruebas de estrés'],
    highlights: [
      'Salas privadas con invitación y ranking',
      'Escalamiento horizontal con balanceo de carga',
      'Pruebas de estrés para validar el rendimiento',
    ],
    accent: ['#a3e635', '#22d3ee'],
    featured: true,
  },
  {
    slug: 'gymtracker-pro',
    title: 'GymTracker Pro',
    description:
      'App Android para el seguimiento de rutinas de gimnasio con persistencia local.',
    longDescription:
      'Aplicación nativa de Android para registrar rutinas, ejercicios y progreso en el gimnasio. Guarda todo de forma local con Room, por lo que funciona sin conexión, y sigue una arquitectura MVVM para mantener el código ordenado y testeable.',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'MVVM'],
    highlights: [
      'Persistencia local offline-first con Room',
      'UI declarativa con Jetpack Compose',
      'Arquitectura MVVM con estados reactivos',
    ],
    accent: ['#ff4fd8', '#8b5cf6'],
    githubUrl: 'https://github.com/saraisoto-crypto/gymtracker-pro',
    featured: true,
  },
  {
    slug: 'technova-ai',
    title: 'TechNova AI',
    description:
      'Sistema de e-commerce multiplataforma desarrollado para el curso de Construcción de Software.',
    longDescription:
      'Plataforma de comercio electrónico multiplataforma construida en equipo. Combina un frontend en React con un backend en Spring Boot, separando responsabilidades por capas y exponiendo una API REST que alimenta la tienda, el catálogo y la gestión de pedidos.',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'Spring Boot', 'Java', 'REST API', 'MySQL'],
    highlights: [
      'Arquitectura cliente-servidor con API REST',
      'Catálogo de productos, carrito y pedidos',
      'Trabajo colaborativo con Git y ramas por funcionalidad',
    ],
    accent: ['#8b5cf6', '#22d3ee'],
    githubUrl: 'https://github.com/saraisoto-crypto/technova-ai',
    featured: false,
  },
  {
    slug: 'citas-medicas-ms',
    title: 'Citas Médicas MS',
    description:
      'Sistema de citas médicas con microservicios, enfocado en patrones de resiliencia.',
    longDescription:
      'Sistema de reserva de citas médicas dividido en microservicios independientes con Spring Boot. Aplica patrones de resiliencia como Circuit Breaker, reintentos y fallbacks para que el sistema siga respondiendo aunque un servicio falle.',
    category: 'Backend',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Spring Boot', 'Microservicios', 'Resilience4j', 'Java', 'Docker'],
    highlights: [
      'Servicios desacoplados con comunicación REST',
      'Circuit Breaker, retries y fallbacks',
      'Diseño pensado para alta disponibilidad',
    ],
    accent: ['#22d3ee', '#a3e635'],
    githubUrl: 'https://github.com/saraisoto-crypto/citas-medicas-ms',
    featured: false,
  },
  {
    slug: 'securedocs',
    title: 'SecureDocs',
    description:
      'Gestor de documentos corporativos con control de acceso RBAC + ABAC.',
    longDescription:
      'Aplicación web de gestión documental para una empresa ficticia (TechCorp S.A.) del curso Cloud Security. Combina control de acceso basado en roles (RBAC) con reglas basadas en atributos (ABAC), de modo que quién puede ver o editar un documento depende de su rol, su área y el tipo de documento.',
    category: 'Backend',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['RBAC', 'ABAC', 'JWT', 'Cloud Security'],
    highlights: [
      'Permisos por rol y por atributos combinados',
      'Autenticación con tokens JWT',
      'Diseño orientado a la seguridad en la nube',
    ],
    accent: ['#22d3ee', '#8b5cf6'],
    featured: false,
  },
  {
    slug: 'express-auth-api',
    title: 'Auth API + CI/CD',
    description:
      'API de autenticación con JWT desplegada en Render, con MongoDB Atlas y CI/CD en GitHub Actions.',
    longDescription:
      'API REST con Express y MongoDB Atlas que implementa registro, login y rutas protegidas con JWT. Desplegada en Render, con un pipeline de CI/CD en GitHub Actions que vuelve a desplegar automáticamente con cada push mediante un deploy hook.',
    category: 'Backend',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Node.js', 'Express', 'MongoDB Atlas', 'JWT', 'Render', 'GitHub Actions'],
    highlights: [
      'Registro, login y rutas protegidas con JWT',
      'Base de datos en la nube con MongoDB Atlas',
      'Deploy automático con GitHub Actions + Render',
    ],
    accent: ['#a3e635', '#8b5cf6'],
    githubUrl: 'https://github.com/saraisoto-crypto/express-mongo-auth',
    featured: false,
  },
  {
    slug: 'biblioteca-nextjs',
    title: 'Sistema de Biblioteca',
    description:
      'Gestión de autores y libros con API Routes de Next.js, Prisma y PostgreSQL en Neon.',
    longDescription:
      'Sistema de biblioteca construido con las API Routes del App Router de Next.js y Prisma como ORM sobre PostgreSQL (Neon). Incluye CRUD de autores y libros, búsqueda con paginación, estadísticas por autor y despliegue en Vercel.',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Neon', 'Vercel'],
    highlights: [
      'API Routes con App Router',
      'Búsqueda con paginación y estadísticas',
      'Base de datos serverless en Neon',
    ],
    accent: ['#f97316', '#facc15'],
    featured: false,
  },
  {
    slug: 'cinespoilers',
    title: 'CineSpoilers',
    description:
      'Examen práctico bajo tiempo que consume la API de TMDB para explorar películas.',
    longDescription:
      'Aplicación de películas construida contra reloj consumiendo la API de TMDB. Usa TanStack Query para el fetching y la caché de datos, Zustand para el estado global y shadcn/ui para una interfaz limpia y accesible.',
    category: 'Frontend',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'shadcn/ui'],
    highlights: [
      'Consumo de la API de TMDB',
      'Caché y fetching con TanStack Query',
      'Estado global ligero con Zustand',
    ],
    accent: ['#f97316', '#ff4fd8'],
    githubUrl: 'https://github.com/saraisoto-crypto/cinespoilers',
    featured: false,
  },
  {
    slug: 'world-explorer',
    title: 'World Explorer',
    description:
      'Explorador de países con la REST Countries API y favoritos guardados en localStorage.',
    longDescription:
      'Aplicación para explorar países del mundo usando la REST Countries API. Permite buscar, ver el detalle de cada país y guardar favoritos en localStorage. Navegación con React Router y despliegue en Vercel.',
    category: 'Frontend',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'React Router', 'REST Countries API', 'Vercel'],
    highlights: [
      'Búsqueda y detalle de países',
      'Favoritos persistentes en localStorage',
      'Desplegado en Vercel',
    ],
    accent: ['#22d3ee', '#8b5cf6'],
    githubUrl: 'https://github.com/saraisoto-crypto/world-explorer',
    featured: false,
  },
  {
    slug: 'dragonball-api',
    title: 'Dragon Ball API',
    description:
      'Proyecto colaborativo en equipo que consume la Dragon Ball API.',
    longDescription:
      'Proyecto en equipo que consume la Dragon Ball API para listar personajes, planetas y transformaciones. Desarrollado con React y TypeScript, con flujo de trabajo colaborativo en GitHub mediante ramas y pull requests.',
    category: 'Frontend',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'TypeScript', 'Git', 'Colaborativo'],
    highlights: [
      'Consumo de API pública con tipado estricto',
      'Componentes reutilizables',
      'Flujo con ramas y pull requests',
    ],
    accent: ['#facc15', '#f97316'],
    githubUrl: 'https://github.com/saraisoto-crypto/dragonball-api',
    featured: false,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Mobile',
    icon: '📱',
    items: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Room', 'MVVM', 'Firebase'],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    items: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind', 'Zustand', 'TanStack Query'],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    items: ['Spring Boot', 'Django REST', 'Node.js', 'MySQL', 'MongoDB', 'JWT / Auth'],
  },
  {
    title: 'Aprendiendo',
    icon: '🚀',
    items: ['Go', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
  },
];

export const allTech = Array.from(new Set(skillGroups.flatMap((g) => g.items)));