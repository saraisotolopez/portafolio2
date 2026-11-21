import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Explora los proyectos de Sarai Soto: apps Android con Kotlin, aplicaciones web con React y backends con Spring Boot y microservicios.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Proyectos - Portafolio de Sarai Soto',
    description: 'Apps móviles, web y backends construidos por Sarai Soto.',
  },
};

export default function ProjectsPage() {
  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <header className="mb-16 animate-fade-up">
        <p className="font-mono text-sm text-pink">{'// ls ~/proyectos'}</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-white md:text-7xl">
          Mis <span className="text-gradient">Proyectos</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-400">
          Desde mi tesis en producción para un cliente real hasta apps Android offline-first,
          APIs seguras y sistemas que escalan en la nube.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-4 py-1.5 font-mono text-xs font-semibold text-ink-950">
            {projects.length} proyectos
          </span>
          {categories.map((cat) => (
            <span
              key={cat}
              className="glass rounded-full px-4 py-1.5 font-mono text-xs text-zinc-300"
            >
              {cat} · {projects.filter((p) => p.category === cat).length}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}