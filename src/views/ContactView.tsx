import { Metadata } from 'next';
import Image from 'next/image';
import { githubUser, personalInfo } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import Magnetic from '@/components/Magnetic';
import Reveal from '@/components/Reveal';
import SpotlightLink from '@/components/SpotlightLink';
import { GithubMini } from '@/components/GithubStats';
import { LimaClock, LimaStatus } from '@/components/Interactive';
import { ArrowIcon, GithubIcon, LinkedinIcon } from '@/components/Icons';

export function contactMetadata(lang: Lang): Metadata {
  const d = t(lang).contact;
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: alternates(lang, '/contact'),
    openGraph: { title: `${d.metaTitle} - ${personalInfo.name}`, description: d.metaDesc },
  };
}

function ClockIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  );
}

export default function ContactView({ lang }: { lang: Lang }) {
  const d = t(lang).contact;

  return (
    <div className="container-page pt-10 md:pt-16">
      {/* Encabezado */}
      <p className="eyebrow animate-fade-up">{d.eyebrow}</p>
      <h1 className="display mt-5 max-w-5xl animate-fade-up text-[clamp(3rem,8vw,7rem)] [animation-delay:80ms]">
        {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
      </h1>
      <div className="mt-8 flex animate-fade-up flex-col gap-5 [animation-delay:160ms] md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-muted">{d.text}</p>
        <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          {personalInfo.availability[lang]}
        </p>
      </div>

      {/* Bento */}
      <div className="mt-14 grid animate-fade-up gap-4 [animation-delay:220ms] lg:grid-cols-12">
        {/* LinkedIn: el canal principal */}
        <SpotlightLink
          href={personalInfo.linkedin}
          className="group relative isolate flex min-h-[30rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#f45d2e_0%,#dc4114_55%,#b9300b_100%)] p-7 text-white shadow-[0_30px_80px_-30px_rgba(220,65,20,0.6)] md:p-10 lg:col-span-7 lg:row-span-2"
        >
          {/* Anillos decorativos */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -bottom-28 -right-28 -z-10 h-[26rem] w-[26rem] animate-spin-slow text-white/20 md:h-[32rem] md:w-[32rem]"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="100" cy="100" r="98" strokeDasharray="2 6" />
            <circle cx="100" cy="100" r="74" />
            <circle cx="100" cy="100" r="50" strokeDasharray="1 4" />
            <circle cx="100" cy="100" r="26" />
          </svg>

          {/* Arriba: etiqueta + flecha */}
          <span className="flex items-start justify-between gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] backdrop-blur">
              <LinkedinIcon className="h-3.5 w-3.5" />
              {d.mainChannel}
            </span>
            <Magnetic strength={0.35}>
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#dc4114] shadow-lg transition duration-500 group-hover:rotate-45 group-hover:scale-110">
                <ArrowIcon className="h-6 w-6" />
              </span>
            </Magnetic>
          </span>

          {/* Mini perfil */}
          <span className="flex max-w-xl items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-3.5 pr-4 backdrop-blur-md transition duration-500 group-hover:-translate-y-1 group-hover:bg-white/15">
            <span className="relative shrink-0">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-white/70"
              />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-[#dc4114]" />
            </span>
            <span className="min-w-0 grow">
              <span className="block truncate font-semibold">{personalInfo.name}</span>
              <span className="block truncate text-sm text-white/80">
                {personalInfo.title[lang]} · {personalInfo.location[lang]}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-[#c2380f] sm:inline-flex">
              <span className="text-base leading-none">+</span> {d.connect}
            </span>
          </span>

          {/* Abajo: llamada principal */}
          <span className="block">
            <span className="display block text-[clamp(2.4rem,5vw,4.25rem)]">{d.linkedinCta}</span>
            <span className="mt-4 block max-w-md leading-relaxed text-white/85">{d.linkedinText}</span>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-black/15 px-3.5 py-1.5 text-sm">
              <ClockIcon />
              {d.reply}
            </span>
          </span>
        </SpotlightLink>

        {/* GitHub con datos en vivo */}
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="card group flex flex-col justify-between p-7 transition duration-500 hover:-translate-y-1 hover:border-ink lg:col-span-5"
        >
          <span className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-soft transition group-hover:bg-ink group-hover:text-bg">
              <GithubIcon className="h-5 w-5" />
            </span>
            <span className="flex items-center gap-2 font-mono text-xs text-muted">
              @{githubUser}
              <ArrowIcon className="h-5 w-5 transition duration-500 group-hover:rotate-45 group-hover:text-accent" />
            </span>
          </span>
          <span className="mt-6 block">
            <span className="block text-xl font-semibold tracking-tight">{d.githubCta}</span>
            <span className="mt-1 block text-sm text-muted">{d.githubText}</span>
          </span>
          <GithubMini lang={lang} />
        </a>

        {/* Lima: hora, estado y disponibilidad */}
        <div className="card relative overflow-hidden p-7 lg:col-span-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">{d.basedIn}</p>
              <p className="mt-2 text-xl font-semibold tracking-tight">{personalInfo.location[lang]}</p>
              <p className="mt-1 font-mono text-[11px] text-muted">{d.timezone}</p>
            </div>
            <p className="display text-4xl md:text-5xl">
              <LimaClock />
            </p>
          </div>
          <div className="mt-4">
            <LimaStatus awake={d.awake} asleep={d.asleep} />
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <p className="eyebrow">{d.open}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {d.openTo.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-bg px-3 py-1 text-sm transition hover:border-accent hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cómo trabajamos */}
      <section className="mt-28 md:mt-36">
        <Reveal>
          <p className="eyebrow">{d.stepsEyebrow}</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">
            {d.stepsTitle} <span className="serif-accent text-accent">{d.stepsTitleB}</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {d.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 90} className="h-full">
              <div className="card group relative h-full overflow-hidden p-7 transition duration-500 hover:-translate-y-1 hover:border-accent">
                <span className="serif-accent block text-6xl text-accent transition duration-500 group-hover:-translate-y-1">
                  0{i + 1}
                </span>
                <span className="mt-8 block text-xl font-semibold tracking-tight">{step.title}</span>
                <span className="mt-2 block leading-relaxed text-muted">{step.text}</span>
                {i < d.steps.length - 1 && (
                  <ArrowIcon className="absolute right-6 top-8 hidden h-5 w-5 rotate-45 text-line transition group-hover:text-accent md:block" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
