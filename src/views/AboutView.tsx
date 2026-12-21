import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo, skillGroups, timeline } from '@/lib/data';
import { Lang, alternates, href, t } from '@/lib/i18n';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import { FileIcon } from '@/components/Icons';

export function aboutMetadata(lang: Lang): Metadata {
  const d = t(lang).about;
  return { title: d.metaTitle, description: d.metaDesc, alternates: alternates(lang, '/about') };
}

export default function AboutView({ lang }: { lang: Lang }) {
  const d = t(lang).about;

  return (
    <div className="container-page pt-10 md:pt-16">
      <p className="eyebrow animate-fade-up">{d.eyebrow}</p>
      <h1 className="display mt-5 max-w-5xl animate-fade-up text-[clamp(2.8rem,7vw,6.2rem)] [animation-delay:80ms]">
        {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
      </h1>

      <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-soft">
            <Image
              src={personalInfo.avatar}
              alt={`${t(lang).home.photoAlt} ${personalInfo.fullName}`}
              fill
              className="object-cover transition duration-[1.2s] group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:220ms]">
          <div className="space-y-6 text-xl leading-relaxed text-muted">
            <p className="text-2xl leading-snug text-ink">{d.p1}</p>
            <p>{d.p2}</p>
            <p>{d.p3}</p>
          </div>

          <dl className="mt-10 border-t border-line">
            {d.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
                <dt className="eyebrow pt-1">{k}</dt>
                <dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={href(lang, '/contact')}>{d.workCta}</Button>
            <Button href={href(lang, '/cv')} variant="ghost" icon={<FileIcon />}>
              {d.cvCta}
            </Button>
          </div>
        </div>
      </div>

      {/* Trayectoria */}
      <section className="mt-36">
        <Reveal className="mb-14">
          <p className="eyebrow">{d.journey}</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)]">
            {d.journeyTitle} <span className="serif-accent text-accent">{d.journeyTitleB}</span>
          </h2>
        </Reveal>

        <ol className="border-t border-line">
          {timeline.map((item, i) => (
            <li key={item.title.es}>
              <Reveal delay={i * 60} className="group grid gap-4 border-b border-line py-8 md:grid-cols-[14rem_1fr_auto] md:gap-10 md:py-10">
                <p className="font-mono text-sm text-accent">{item.period[lang]}</p>
                <div>
                  <h3 className="display text-3xl transition duration-500 group-hover:translate-x-2 md:text-4xl">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{item.text[lang]}</p>
                </div>
                {item.tags && (
                  <div className="flex flex-wrap content-start gap-1.5 md:max-w-56 md:justify-end">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-soft px-3 py-1 font-mono text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Habilidades */}
      <section className="mt-36">
        <Reveal className="mb-14">
          <p className="eyebrow">{d.skills}</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)]">
            {d.skillsTitle} <span className="serif-accent text-accent">{d.skillsTitleB}</span>
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title.es} delay={i * 80}>
              <div className="card group h-full p-7 transition duration-500 hover:-translate-y-1.5 hover:border-ink">
                <div className="flex items-center justify-between">
                  <span className="text-3xl transition duration-500 group-hover:scale-110 group-hover:-rotate-6">{group.icon}</span>
                  <span className="font-mono text-xs text-muted">{String(group.items.length).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{group.title[lang]}</h3>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li key={skill} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted transition group-hover:text-ink">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
