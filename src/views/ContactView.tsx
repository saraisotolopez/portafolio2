import { Metadata } from 'next';
import { githubUser, personalInfo } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import Magnetic from '@/components/Magnetic';
import { LimaClock } from '@/components/Interactive';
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

export default function ContactView({ lang }: { lang: Lang }) {
  const d = t(lang).contact;

  return (
    <div className="container-page pt-10 md:pt-16">
      <p className="eyebrow animate-fade-up">{d.eyebrow}</p>
      <h1 className="display mt-5 max-w-5xl animate-fade-up text-[clamp(3rem,8vw,7rem)] [animation-delay:80ms]">
        {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
      </h1>
      <p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:160ms]">{d.text}</p>

      <div className="mt-16 grid animate-fade-up gap-4 [animation-delay:220ms] lg:grid-cols-[1.6fr_1fr]">
        {/* LinkedIn: el canal principal */}
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex min-h-80 flex-col justify-between overflow-hidden always-dark rounded-[2rem] border border-line bg-surface p-8 text-ink md:p-10"
        >
          <span className="flex items-start justify-between gap-6">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink/10">
              <LinkedinIcon className="h-6 w-6" />
            </span>
            <Magnetic strength={0.35}>
              <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:rotate-45 group-hover:scale-110">
                <ArrowIcon className="h-6 w-6" />
              </span>
            </Magnetic>
          </span>
          <span className="mt-16 block">
            <span className="display block text-[clamp(2.2rem,4.5vw,3.75rem)]">{d.linkedinCta}</span>
            <span className="mt-4 block max-w-md text-ink/70">{d.linkedinText}</span>
            <span className="mt-6 block font-mono text-xs text-ink/50">{personalInfo.fullName}</span>
          </span>
        </a>

        <div className="grid gap-4">
          {/* GitHub */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex flex-col justify-between p-7 transition duration-500 hover:border-ink"
          >
            <span className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-soft transition group-hover:bg-ink group-hover:text-bg">
                <GithubIcon className="h-5 w-5" />
              </span>
              <ArrowIcon className="h-5 w-5 text-muted transition duration-500 group-hover:rotate-45 group-hover:text-accent" />
            </span>
            <span className="mt-8 block">
              <span className="block text-xl font-semibold tracking-tight">{d.githubCta}</span>
              <span className="mt-1 block text-sm text-muted">{d.githubText}</span>
              <span className="mt-3 block font-mono text-xs text-muted">@{githubUser}</span>
            </span>
          </a>

          {/* Ubicación y disponibilidad */}
          <div className="card p-7">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow">{d.basedIn}</p>
                <p className="mt-2 text-xl font-semibold tracking-tight">{personalInfo.location[lang]}</p>
              </div>
              <p className="display text-3xl">
                <LimaClock />
              </p>
            </div>
            <p className="eyebrow mt-7">{d.open}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {d.openTo.map((item) => (
                <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
