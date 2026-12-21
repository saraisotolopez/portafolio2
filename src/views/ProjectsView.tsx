import { Metadata } from 'next';
import { projects } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import ProjectCard from '@/components/ProjectCard';

export function projectsMetadata(lang: Lang): Metadata {
  const d = t(lang).projects;
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: alternates(lang, '/projects'),
    openGraph: { title: `${d.metaTitle} - Sarai Soto`, description: d.metaDesc },
  };
}

export default function ProjectsView({ lang }: { lang: Lang }) {
  const d = t(lang).projects;
  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <header className="mb-16 animate-fade-up">
        <p className="font-mono text-sm text-pink">{d.tag}</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-white md:text-7xl">
          {d.title1} <span className="text-gradient">{d.title2}</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-400">
          {d.text}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-4 py-1.5 font-mono text-xs font-semibold text-ink-950">
            {d.count(projects.length)}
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
          <ProjectCard key={project.slug} project={project} index={i} lang={lang} />
        ))}
      </div>
    </div>
  );
}