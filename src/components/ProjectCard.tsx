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
  return (
    <Link
      href={href(lang, `/projects/${project.slug}`)}
      className="group block animate-pop"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <article>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-soft">
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="lazy"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/15" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-ink backdrop-blur">
              {project.category}
            </span>
            {project.badge && (
              <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] text-white">
                {project.badge[lang]}
              </span>
            )}
          </div>
          <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-bg text-ink opacity-0 shadow-lg transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowIcon className="h-5 w-5 transition duration-500 group-hover:rotate-45" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">{project.title}</h3>
          <span className="mt-1.5 font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{project.description[lang]}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
              {tech}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
