import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';
import { GithubIcon, ArrowIcon } from '@/components/Icons';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  return {
    title: project.title,
    description: project.description,
    keywords: project.technologies,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    notFound();
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Link
        href="/projects"
        className="mb-10 inline-flex items-center gap-2 font-mono text-sm text-zinc-400 transition hover:text-white"
      >
        ← cd ../proyectos
      </Link>

      <article>
        <header className="animate-fade-up">
          <div className="flex flex-wrap gap-2">
            <span
              className="inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-ink-950"
              style={{ background: `linear-gradient(90deg, ${project.accent[0]}, ${project.accent[1]})` }}
            >
              {project.category}
            </span>
            {project.badge && (
              <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs font-semibold text-white">
                ★ {project.badge}
              </span>
            )}
          </div>
          <h1 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-xl text-zinc-400">{project.description}</p>
        </header>

        <div className="group relative mt-12 h-72 animate-fade-up overflow-hidden rounded-3xl border border-white/10 [animation-delay:150ms] md:h-[30rem]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover transition duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
          />
          <div
            className="absolute inset-0 opacity-30 mix-blend-color"
            style={{ background: `linear-gradient(135deg, ${project.accent[0]}, ${project.accent[1]})` }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-transparent to-transparent" />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="font-mono text-sm text-pink">{'// sobre el proyecto'}</h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-300">{project.longDescription}</p>

            <h2 className="mt-12 font-mono text-sm text-pink">{'// lo más destacado'}</h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="glass flex items-start gap-3 rounded-2xl p-4 text-zinc-200">
                  <span className="mt-0.5 text-lime">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit space-y-6 rounded-3xl border-gradient p-7 lg:sticky lg:top-28">
            <div>
              <h2 className="mb-4 font-mono text-sm text-zinc-500">Tecnologías Utilizadas</h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-pink via-violet to-cyan px-6 py-3.5 font-semibold text-white transition hover:scale-[1.02]"
                >
                  Ver Demo <ArrowIcon />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-semibold text-ink-950 transition hover:scale-[1.02]"
                >
                  <GithubIcon /> Ver Código
                </a>
              )}
            </div>
          </aside>
        </div>
      </article>

      {/* Siguiente proyecto */}
      <Link
        href={`/projects/${next.slug}`}
        className="group mt-24 flex items-center justify-between rounded-3xl border border-white/10 p-8 transition hover:border-white/30 hover:bg-white/5"
      >
        <div>
          <p className="font-mono text-sm text-zinc-500">siguiente proyecto</p>
          <p className="mt-1 text-3xl font-bold text-white transition group-hover:text-gradient md:text-4xl">
            {next.title}
          </p>
        </div>
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink-950 transition group-hover:rotate-45">
          <ArrowIcon className="h-6 w-6" />
        </span>
      </Link>
    </div>
  );
}