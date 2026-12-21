import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { ArrowIcon } from '@/components/Icons';
import { Lang, href } from '@/lib/i18n';

interface ProjectCardProps {
  project: Project;
  index?: number;
  lang: Lang;
}

export default function ProjectCard({ project, index = 0, lang }: ProjectCardProps) {
  const [from, to] = project.accent;

  return (
    <Link
      href={href(lang, `/projects/${project.slug}`)}
      className="group relative block animate-fade-up rounded-3xl bg-white/10 p-px transition duration-500 hover:-translate-y-2 hover:bg-linear-to-br hover:from-pink hover:via-violet hover:to-cyan hover:shadow-[0_30px_80px_-20px_rgba(139,92,246,0.55)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-[23px] bg-ink-900">
        {/* Imagen con lazy loading */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="lazy"
            className="object-cover transition duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Capa de color del proyecto */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-color transition duration-500 group-hover:opacity-0"
            style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/30 to-transparent" />

          {/* Etiquetas */}
          <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
            {project.badge ? (
              <span
                className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-ink-950 shadow-lg"
                style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
              >
                ★ {project.badge[lang]}
              </span>
            ) : (
              <span />
            )}
            <span className="rounded-full border border-white/15 bg-ink-950/60 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur">
              {project.category}
            </span>
          </div>

          {/* Título sobre la imagen */}
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
            <h3 className="text-2xl font-bold leading-tight text-white drop-shadow-lg">{project.title}</h3>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink-950">
              <ArrowIcon />
            </span>
          </div>
        </div>

        <div className="flex grow flex-col p-6 pt-4">
          <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.description[lang]}</p>

          <div className="mt-auto flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-500">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}