import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { personalInfo, skillGroups, timeline } from '@/lib/data';
import { Lang, alternates, href, t } from '@/lib/i18n';
import Reveal from '@/components/Reveal';

export function aboutMetadata(lang: Lang): Metadata {
  const d = t(lang).about;
  return { title: d.metaTitle, description: d.metaDesc, alternates: alternates(lang, '/about') };
}

/** Párrafo con partes resaltadas: las posiciones impares van en blanco. */
function Rich({ parts }: { parts: string[] }) {
  return (
    <p>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-white">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </p>
  );
}

export default function AboutView({ lang }: { lang: Lang }) {
  const d = t(lang).about;

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="animate-fade-up font-mono text-sm text-pink">{d.tag}</p>
      <h1 className="mt-3 animate-fade-up text-5xl font-bold tracking-tight text-white md:text-7xl">
        {d.title1} <span className="text-gradient">{d.title2}</span>
      </h1>

      <div className="mt-16 grid gap-14 md:grid-cols-[0.9fr_1.4fr]">
        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="relative rounded-[2rem] bg-linear-to-br from-pink via-violet to-cyan p-[2px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-2px)]">
              <Image
                src={personalInfo.avatar}
                alt={`${t(lang).home.photoAlt} ${personalInfo.fullName}`}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="glass mt-5 rounded-2xl p-5 font-mono text-sm">
            <p>
              <span className="text-zinc-500">{d.name}:</span> <span className="text-white">{personalInfo.fullName}</span>
            </p>
            <p>
              <span className="text-zinc-500">{d.base}:</span> <span className="text-white">{personalInfo.location[lang]}</span>
            </p>
            <p>
              <span className="text-zinc-500">{d.status}:</span> <span className="text-lime">{d.open}</span>
            </p>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:250ms]">
          <h2 className="text-3xl font-bold text-white">{d.hi(personalInfo.name)}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-400">
            <Rich parts={d.p1} />
            <Rich parts={d.p2} />
            <Rich parts={d.p3} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={href(lang, '/cv')}
              className="rounded-2xl bg-white px-6 py-3 font-semibold text-ink-950 transition hover:scale-105"
            >
              {d.cvCta} ↗
            </Link>
            <Link
              href={href(lang, '/contact')}
              className="glass rounded-2xl px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              {d.workCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Trayectoria */}
      <section className="mt-28">
        <Reveal>
          <p className="font-mono text-sm text-pink">{d.journeyTag}</p>
          <h2 className="mt-2 text-4xl font-bold text-white">{d.journeyTitle}</h2>
        </Reveal>

        <ol className="relative mt-12 space-y-10 before:absolute before:inset-y-2 before:left-[7px] before:w-px before:bg-linear-to-b before:from-pink before:via-violet before:to-cyan md:before:left-1/2">
          {timeline.map((item, i) => (
            <li key={item.title.es} className="relative md:grid md:grid-cols-2 md:gap-14">
              <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-ink-950 bg-linear-to-br from-pink to-cyan shadow-[0_0_20px_rgba(255,79,216,0.6)] md:left-1/2 md:-translate-x-1/2" />
              <Reveal delay={i * 80} className={`pl-9 md:pl-0 ${i % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`}>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan">{item.period[lang]}</p>
                <div className="glass mt-3 rounded-3xl p-6 text-left transition hover:border-violet/40">
                  <h3 className="text-lg font-semibold text-white">{item.title[lang]}</h3>
                  <p className="mt-2 text-zinc-400">{item.text[lang]}</p>
                  {item.tags && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Habilidades */}
      <section className="mt-28">
        <p className="font-mono text-sm text-pink">{d.skillsTag}</p>
        <h2 className="mt-2 text-4xl font-bold text-white">{d.skillsTitle}</h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <div
              key={group.title.es}
              className="glass group animate-fade-up rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-violet/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl transition group-hover:scale-110">
                {group.icon}
              </div>
              <h3 className="mb-4 text-lg font-bold text-white">{group.title[lang]}</h3>
              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 font-mono text-sm text-zinc-400">
                    <span className="h-1 w-1 rounded-full bg-cyan" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
