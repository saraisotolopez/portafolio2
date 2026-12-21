'use client';

import { useState } from 'react';
import { projects } from '@/lib/data';
import { Lang, t } from '@/lib/i18n';
import ProjectCard from '@/components/ProjectCard';

/** Rejilla de proyectos con filtros por categoría. */
export default function ProjectExplorer({ lang }: { lang: Lang }) {
  const d = t(lang).projects;
  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const [filter, setFilter] = useState<string>('all');

  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const chips = [
    { id: 'all', label: d.all, count: projects.length },
    ...categories.map((c) => ({ id: c, label: c, count: projects.filter((p) => p.category === c).length })),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro">
          {chips.map((chip) => {
            const on = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                aria-pressed={on}
                className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                  on ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {chip.label}
                <span
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1 font-mono text-[10px] ${
                    on ? 'bg-accent text-white' : 'bg-soft text-muted'
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs text-muted" aria-live="polite">
          {d.count(shown.length)}
        </p>
      </div>

      {/* La key reinicia la animación de entrada al cambiar el filtro */}
      <div key={filter} className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} lang={lang} />
        ))}
      </div>
    </div>
  );
}
