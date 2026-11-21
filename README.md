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

- 🎨 **Diseño premium** estilo terminal oscuro con degradados "aurora", efecto glass y animaciones
- ⌨️ Texto con efecto **máquina de escribir**, órbita de tecnologías y luz que sigue al mouse
- 📂 **11 proyectos** con página de detalle propia generada estáticamente (SSG)
- 📬 **Página de contacto** con formulario que abre el correo con el mensaje listo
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
| URLs canónicas | `alternates.canonical` en cada página |
| Imágenes optimizadas | `next/image` con AVIF/WebP, `sizes` responsive y `loading="lazy"` |
| Fuentes optimizadas | `next/font` (Space Grotesk + JetBrains Mono) sin bloqueo de render |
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
│   ├── layout.tsx              # Layout raíz + metadata global + JSON-LD
│   ├── page.tsx                # Inicio
│   ├── about/page.tsx          # Sobre mí
│   ├── contact/page.tsx        # Contacto
│   ├── projects/
│   │   ├── page.tsx            # Listado de proyectos
│   │   └── [slug]/
│   │       ├── page.tsx        # Detalle con meta tags dinámicos
│   │       └── opengraph-image.tsx
│   ├── opengraph-image.tsx     # Imagen OG del sitio
│   ├── sitemap.ts              # Sitemap dinámico
│   ├── robots.ts               # robots.txt
│   └── globals.css             # Tema, animaciones y utilidades
├── components/                 # Header, Footer, ProjectCard, ContactForm, etc.
├── lib/data.ts                 # Datos personales y proyectos
└── types/index.ts              # Tipos TypeScript
```

## 🚀 Ejecutar en local

**Requisitos:** Node.js 18.18 o superior

```bash
git clone https://github.com/saraisoto-crypto/portafolio2.git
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
| `/` | Inicio |
| `/projects` | Todos los proyectos |
| `/projects/[slug]` | Detalle de cada proyecto |
| `/about` | Sobre mí |
| `/contact` | Contacto |
| `/sitemap.xml` | Sitemap |
| `/robots.txt` | Robots |

## ☁️ Despliegue

Desplegado en **Vercel** con deploy automático en cada `push` a `main`.

## 👩‍💻 Autora

**Sarai Sthefanie Soto López**
Estudiante de Desarrollo de Software — Tecsup · Becaria PRONABEC

[GitHub](https://github.com/saraisoto-crypto) · [LinkedIn](https://www.linkedin.com/in/sarai-sthefanie-soto-lopez-219b68429) · sarai.soto@tecsup.edu.pe

---

<div align="center">
<sub>Hecho con Next.js, Tailwind y mucho ☕ en Lima, Perú 🇵🇪</sub>
</div>
