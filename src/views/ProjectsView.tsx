import { Metadata } from 'next';
import { Lang, alternates, t } from '@/lib/i18n';
import ProjectExplorer from '@/components/ProjectExplorer';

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

  return (
    <div className="container-page pt-10 md:pt-16">
      <header className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow animate-fade-up">{d.eyebrow}</p>
          <h1 className="display mt-5 animate-fade-up text-[clamp(3rem,8vw,7rem)] [animation-delay:80ms]">
            {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
          </h1>
        </div>
        <p className="max-w-md animate-fade-up text-lg leading-relaxed text-muted [animation-delay:160ms]">{d.text}</p>
      </header>

      <ProjectExplorer lang={lang} />
    </div>
  );
}
