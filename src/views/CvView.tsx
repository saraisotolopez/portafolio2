import { Metadata } from 'next';
import { cvProjectSlugs, personalInfo, projects, skillGroups, timeline } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import PrintButton from '@/components/PrintButton';

export function cvMetadata(lang: Lang): Metadata {
  const d = t(lang).cv;
  return { title: d.metaTitle, description: d.metaDesc, alternates: alternates(lang, '/cv') };
}

const summary = {
  es: 'Desarrolladora de software en formación en Tecsup y becaria PRONABEC. Construyo apps Android con Kotlin y Jetpack Compose, aplicaciones web con React y Next.js y backends con Spring Boot y Node.js. Llevé mi proyecto de tesis a producción para un cliente real sobre AWS y Docker, y hoy me especializo en Go, Cloud y DevOps.',
  en: 'Software developer in training at Tecsup and PRONABEC scholarship holder. I build Android apps with Kotlin and Jetpack Compose, web apps with React and Next.js and backends with Spring Boot and Node.js. I took my thesis project to production for a real client on AWS and Docker, and I am now specializing in Go, Cloud and DevOps.',
};

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-violet-700">
      {children}
      <span className="h-px flex-1 bg-zinc-200" />
    </h2>
  );
}

export default function CvView({ lang }: { lang: Lang }) {
  const d = t(lang).cv;
  const singris = projects.find((p) => p.slug === 'singris-digital')!;
  const selected = cvProjectSlugs.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);
  const education = timeline[timeline.length - 1];

  const contacts = [
    { label: personalInfo.location[lang] },
    { label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: stripProtocol(personalInfo.linkedin).replace('linkedin.com/in/', 'in/'), href: personalInfo.linkedin },
    { label: stripProtocol(personalInfo.github), href: personalInfo.github },
    { label: stripProtocol(personalInfo.siteUrl), href: personalInfo.siteUrl },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 print:max-w-none print:p-0">
      {/* Cabecera de la página (no se imprime) */}
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end print:hidden">
        <div>
          <p className="animate-fade-up font-mono text-sm text-pink">{d.tag}</p>
          <h1 className="mt-3 animate-fade-up text-5xl font-bold tracking-tight text-white md:text-6xl">
            {d.title}
            <span className="text-gradient">.</span>
          </h1>
          <p className="mt-3 max-w-lg text-zinc-400">{d.hint}</p>
        </div>
        <PrintButton label={d.download} />
      </div>

      {/* Hoja del CV */}
      <article className="cv-sheet mx-auto rounded-3xl bg-white p-8 text-zinc-800 shadow-[0_40px_120px_-30px_rgba(139,92,246,0.6)] md:p-12 print:rounded-none print:p-0 print:shadow-none">
        <header className="border-b border-zinc-200 pb-6">
          <div className="h-1.5 w-20 rounded-full bg-linear-to-r from-pink via-violet to-cyan" />
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950">{personalInfo.fullName}</h1>
          <p className="mt-1 text-lg font-medium text-violet-700">
            {personalInfo.title[lang]} · Mobile · Web · Backend · Cloud
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[12px] text-zinc-600">
            {contacts.map((c) => (
              <li key={c.label}>
                {c.href ? (
                  <a href={c.href} className="hover:text-violet-700">
                    {c.label}
                  </a>
                ) : (
                  c.label
                )}
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-6 grid gap-8 md:grid-cols-[1.7fr_1fr] print:grid-cols-[1.7fr_1fr]">
          <div className="space-y-7 print:space-y-5">
            <section>
              <SectionTitle>{d.profile}</SectionTitle>
              <p className="text-[14px] leading-relaxed">{summary[lang]}</p>
            </section>

            <section>
              <SectionTitle>{d.featured}</SectionTitle>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-bold text-zinc-950">
                  {singris.title} <span className="font-normal text-zinc-500">· {singris.badge?.[lang]}</span>
                </h3>
                <a href={singris.demoUrl} className="font-mono text-[12px] text-violet-700">
                  {stripProtocol(singris.demoUrl ?? '')}
                </a>
              </div>
              <p className="mt-1 text-[13.5px] leading-relaxed">{singris.description[lang]}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[13.5px]">
                {singris.highlights[lang].map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-2 font-mono text-[11.5px] text-zinc-500">{singris.technologies.join(' · ')}</p>
            </section>

            <section>
              <SectionTitle>{d.projects}</SectionTitle>
              <ul className="space-y-3.5">
                {selected.map((p) => (
                  <li key={p.slug} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[14px] font-bold text-zinc-950">{p.title}</h3>
                      {p.githubUrl && (
                        <a href={p.githubUrl} className="font-mono text-[11.5px] text-violet-700">
                          {stripProtocol(p.githubUrl).replace('github.com/', '')}
                        </a>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed">{p.description[lang]}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{p.technologies.slice(0, 5).join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-7 print:space-y-5">
            <section>
              <SectionTitle>{d.education}</SectionTitle>
              <h3 className="text-[14px] font-bold text-zinc-950">{education.title[lang]}</h3>
              <p className="font-mono text-[11.5px] text-zinc-500">{education.period[lang]}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed">{education.text[lang]}</p>
            </section>

            <section>
              <SectionTitle>{d.skills}</SectionTitle>
              <div className="space-y-3">
                {skillGroups.map((g) => (
                  <div key={g.title.es}>
                    <p className="text-[12px] font-bold text-zinc-950">{g.title[lang]}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {g.items.map((item) => (
                        <span key={item} className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle>{d.web}</SectionTitle>
              <a href={personalInfo.siteUrl} className="font-mono text-[12px] text-violet-700">
                {stripProtocol(personalInfo.siteUrl)}
              </a>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
