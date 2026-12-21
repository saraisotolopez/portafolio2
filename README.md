<div align="center">

# ✦ Sarai Soto — Portafolio

**Desarrolladora de Software · Android · Web · Cloud**

_Construyo cosas que funcionan, de Android a la nube._

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel)](https://vercel.com)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20SEO-a3e635)

[🌐 Ver sitio](https://saraisoto.vercel.app) · [💼 LinkedIn](https://www.linkedin.com/in/sarai-sthefanie-soto-lopez-219b68429) · [✉️ Contacto](mailto:sarai.soto@tecsup.edu.pe)

</div>

---

## 📌 Sobre el proyecto

Portafolio personal desarrollado con **Next.js (App Router)** aplicando las mejores prácticas de **SEO, rendimiento y optimización de recursos**. Forma parte del laboratorio **GLAB-S14 – Optimización y SEO** del curso _Desarrollo de Aplicaciones Web Avanzado_ en **Tecsup**.

## ✨ Características

- 🎨 **Diseño editorial** crema y tinta con un solo color de acento, modo claro/oscuro y tipografía Geist + Instrument Serif
- ⌨️ **Interactivo**: menú de comandos (Ctrl/⌘ + K), botones magnéticos, vista previa de proyectos al pasar el mouse, filtros por categoría, contadores animados, reloj de Lima en vivo y botón para copiar el email
- ⌨️ Texto con efecto **máquina de escribir**, órbita de tecnologías y luz que sigue al mouse
- 📂 **11 proyectos** con página de detalle propia generada estáticamente (SSG)
- 📬 **Página de contacto** con formulario que abre el correo con el mensaje listo
- 🌎 **Bilingüe español / inglés** (`/` y `/en`) con botón ES/EN y `hreflang` para SEO
- 🧭 **Trayectoria** en línea de tiempo y **CV descargable** en PDF de una hoja (`/cv`)
- 📊 **Estadísticas de GitHub en vivo**: repos, lenguajes y actividad reciente
- 📱 **100% responsive**, con menú móvil
- ♿ Accesible y con soporte para `prefers-reduced-motion`

## 🔍 SEO y optimización

| Técnica | Implementación |
|---|---|
| Meta tags dinámicos | `metadata` y `generateMetadata()` por página y por proyecto |
| Open Graph / Twitter Cards | Etiquetas `og:*` y `twitter:*` en todas las rutas |
| Imágenes OG generadas | `opengraph-image.tsx` con `ImageResponse`, una por proyecto |
| Sitemap dinámico | `app/sitemap.ts` → `/sitemap.xml` |
| Robots | `app/robots.ts` → `/robots.txt` |
| Datos estructurados | JSON-LD tipo `Person` (schema.org) |
| URLs canónicas | `alternates.canonical` y `hreflang` (es/en) en cada página |
| Imágenes optimizadas | `next/image` con AVIF/WebP, `sizes` responsive y `loading="lazy"` |
| Fuentes optimizadas | `next/font` (Geist, Geist Mono e Instrument Serif) sin bloqueo de render |
| Generación estática | `generateStaticParams()` para las rutas de proyectos |

### 📊 Resultados Lighthouse

| | Performance | Accessibility | Best Practices | SEO |
|---|:---:|:---:|:---:|:---:|
| 🖥️ Desktop | 100 | 100 | 100 | 100 |
| 📱 Mobile | 98 | 100 | 100 | 100 |

## 🗂️ Estructura

```
src/
├── app/
│   ├── (es)/                   # Español (layout raíz con lang="es"): /, /projects, /about, /cv, /contact
│   ├── (en)/en/                # Inglés (layout raíz con lang="en"): /en, /en/projects, ...
│   ├── global-not-found.tsx    # 404 bilingüe
│   ├── opengraph-image.tsx     # Imagen OG del sitio
│   ├── sitemap.ts              # Sitemap con las dos versiones
│   ├── robots.ts               # robots.txt
│   └── globals.css             # Tema, animaciones, utilidades y estilos de impresión
├── views/                      # Contenido de cada página, compartido por los dos idiomas
├── components/                 # Header (con ES/EN), Footer, GithubStats, ProjectCard, etc.
├── lib/
│   ├── data.ts                 # Datos personales, proyectos y trayectoria (es/en)
│   ├── i18n.ts                 # Textos de la interfaz en español e inglés
│   └── metadata.ts             # Metadata base por idioma
└── types/index.ts              # Tipos TypeScript
```

## 🚀 Ejecutar en local

**Requisitos:** Node.js 18.18 o superior

```bash
git clone https://github.com/saraisotolopez/portafolio2.git
cd portafolio2
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Servir el build de producción |
| `npm run lint` | Revisar el código con ESLint |

## 🌍 Rutas

| Ruta | Descripción |
|---|---|
| `/` | Inicio (con estadísticas de GitHub en vivo) |
| `/projects` | Todos los proyectos |
| `/projects/[slug]` | Detalle de cada proyecto |
| `/about` | Sobre mí y trayectoria |
| `/cv` | CV listo para descargar en PDF |
| `/contact` | Contacto |
| `/en/...` | Las mismas páginas en inglés |
| `/sitemap.xml` | Sitemap |
| `/robots.txt` | Robots |

## ☁️ Despliegue

Desplegado en **Vercel** con deploy automático en cada `push` a `main`.

## 👩‍💻 Autora

**Sarai Sthefanie Soto López**
Estudiante de Desarrollo de Software — Tecsup · Becaria PRONABEC

[GitHub](https://github.com/saraisotolopez) · [LinkedIn](https://www.linkedin.com/in/sarai-sthefanie-soto-lopez-219b68429) · sarai.soto@tecsup.edu.pe

---

<div align="center">
<sub>Hecho con Next.js, Tailwind y mucho ☕ en Lima, Perú 🇵🇪</sub>
</div>
