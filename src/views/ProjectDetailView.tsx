import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';
import { Lang, alternates, href, t } from '@/lib/i18n';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import { ArrowIcon, GithubIcon } from '@/components/Icons';

export function projectParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: t(lang).project.notFound };

  const description = project.description[lang];
  return {
    title: project.title,
    description,
    keywords: project.technologies,
    alternates: alternates(lang, `/projects/${project.slug}`),
    openGraph: { title: project.title, description, type: 'article' },
    twitter: { card: 'summary_large_image', title: project.title, description },
  };
}

export default function ProjectDetailView({ lang, slug }: { lang: Lang; slug: string }) {
  const d = t(lang).project;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container-page pt-10 md:pt-14">
      <Link
        href={href(lang, '/projects')}
        className="group inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
      >
        <span className="transition group-hover:-translate-x-1">←</span> {d.back}
      </Link>

      <header className="mt-10 animate-fade-up">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          {project.badge && (
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] text-white">{project.badge[lang]}</span>
          )}
        </div>
        <h1 className="display mt-5 text-[clamp(3rem,9vw,8rem)]">{project.title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">{project.description[lang]}</p>
      </header>

      {/* Ficha */}
      <dl className="mt-12 grid gap-px overflow-hidden border-y border-line bg-line md:grid-cols-[1fr_2fr_1.2fr]">
        <div className="bg-bg py-6 md:pr-6">
          <dt className="eyebrow">{d.category}</dt>
          <dd className="mt-3 text-lg">{project.category}</dd>
        </div>
        <div className="bg-bg py-6 md:px-6">
          <dt className="eyebrow">{d.stack}</dt>
          <dd className="mt-3 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs">
                {tech}
              </span>
            ))}
          </dd>
        </div>
        <div className="bg-bg py-6 md:pl-6">
          <dt className="eyebrow">{d.links}</dt>
          <dd className="mt-3 flex flex-wrap gap-2">
            {project.demoUrl && (
              <Button href={project.demoUrl} external icon={<ArrowIcon />}>
                {d.demo}
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} external variant="ghost" icon={<GithubIcon className="h-4 w-4" />}>
                {d.code}
              </Button>
            )}
            {!project.demoUrl && !project.githubUrl && <span className="text-muted">{d.noLinks}</span>}
          </dd>
        </div>
      </dl>

      <div className="group relative mt-12 aspect-[16/10] animate-fade-up overflow-hidden rounded-[2.25rem] bg-soft [animation-delay:150ms]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover object-top transition duration-[1.5s] ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 1280px) 100vw, 1216px"
        />
      </div>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="eyebrow">{d.about}</p>
          <p className="mt-5 text-xl leading-relaxed md:text-2xl">{project.longDescription[lang]}</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow">{d.highlights}</p>
          <ol className="mt-5 border-t border-line">
            {project.highlights[lang].map((item, i) => (
              <li key={item} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-5 text-lg">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {/* Siguiente proyecto */}
      <Link href={href(lang, `/projects/${next.slug}`)} className="group mt-28 block border-t border-line pt-10">
        <p className="eyebrow">{d.next}</p>
        <div className="mt-4 flex items-center justify-between gap-6">
          <p className="display text-[clamp(2.5rem,7vw,6rem)] transition duration-500 group-hover:translate-x-3 group-hover:text-accent">
            {next.title}
          </p>
          <span className="relative hidden h-25 w-40 shrink-0 overflow-hidden rounded-2xl md:block">
            <Image
              src={next.image}
              alt=""
              fill
              sizes="160px"
              className="object-cover object-top transition duration-700 group-hover:scale-110"
            />
          </span>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-bg transition duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
            <ArrowIcon className="h-6 w-6" />
          </span>
        </div>
      </Link>
    </article>
  );
}
