import Image from 'next/image';
import Link from 'next/link';
import { allTech, personalInfo, projects } from '@/lib/data';
import { Lang, href, t } from '@/lib/i18n';
import Button from '@/components/Button';
import GithubStats from '@/components/GithubStats';
import Marquee from '@/components/Marquee';
import ProjectList from '@/components/ProjectList';
import Reveal from '@/components/Reveal';
import RotatingBadge from '@/components/RotatingBadge';
import ServicesList from '@/components/ServicesList';
import { Counter, LimaClock, ShortcutKeys, WordRotator } from '@/components/Interactive';
import { ArrowRightIcon, DownloadIcon } from '@/components/Icons';

const statValues = [`${projects.length}+`, '1', '4', `${allTech.length}+`];
const building = ['Kotlin', 'React', 'Next.js', 'Spring Boot', 'Docker', 'Go'];

function SectionHead({ eyebrow, title, titleB, aside }: { eyebrow: string; title: string; titleB: string; aside?: React.ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)]">
          {title} <span className="serif-accent text-accent">{titleB}</span>
        </h2>
      </div>
      {aside}
    </Reveal>
  );
}

export default function HomeView({ lang }: { lang: Lang }) {
  const d = t(lang).home;
  const g = t(lang).github;
  // Destacados primero y luego el resto, hasta 6
  const selected = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, 6);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="container-page pb-16 pt-8 md:pt-14">
        <div className="grid items-end gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personalInfo.availability[lang]}
            </p>

            <h1 className="display mt-8 text-[clamp(2.7rem,6.4vw,5.9rem)]">
              <span className="block animate-fade-up [animation-delay:80ms]">{d.hiA}</span>
              <span className="block animate-fade-up text-muted [animation-delay:160ms]">{d.hiB}</span>
              <span className="serif-accent block animate-fade-up text-accent [animation-delay:240ms]">{d.hiC}</span>
            </h1>

            <p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:320ms]">
              {d.intro}
            </p>

            <p className="mt-5 animate-fade-up font-mono text-sm text-muted [animation-delay:360ms]">
              {d.worksWith} <WordRotator words={building} />
            </p>

            <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:420ms]">
              <Button href={href(lang, '/projects')}>{d.seeProjects}</Button>
              <Button href={href(lang, '/cv')} variant="ghost" icon={<DownloadIcon />}>
                {d.downloadCv}
              </Button>
            </div>

            <p className="mt-6 hidden animate-fade-up items-center gap-2 text-sm text-muted [animation-delay:480ms] md:flex">
              {d.orPress} <ShortcutKeys /> {d.toExplore}
            </p>
          </div>

          {/* Foto */}
          <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:200ms] lg:max-w-none">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-soft">
              <Image
                src={personalInfo.avatar}
                alt={`${d.photoAlt} ${personalInfo.fullName}`}
                fill
                priority
                className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 90vw, 440px"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/45 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-bg/85 px-4 py-3 text-sm backdrop-blur-md">
                <span className="flex items-center gap-2 font-medium">
                  <span className="inline-flex h-3 w-[18px] overflow-hidden rounded-[2px] ring-1 ring-black/10">
                    <span className="w-1/3 bg-[#d91023]" />
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#d91023]" />
                  </span>
                  {personalInfo.location[lang]}
                </span>
                <span className="font-mono text-xs text-muted">
                  <LimaClock /> {d.localTime}
                </span>
              </div>
            </div>
            <RotatingBadge text={d.badge} href={href(lang, '/contact')} className="absolute -left-6 -top-6 md:-left-10 md:-top-10" />
          </div>
        </div>

        {/* Cifras */}
        <Reveal className="mt-20 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-4">
          {statValues.map((value, i) => (
            <div key={d.stats[i]} className="bg-bg px-1 py-7 md:px-6 md:first:pl-0">
              <p className="display text-5xl md:text-6xl">
                <Counter value={value} />
              </p>
              <p className="mt-2 text-sm text-muted">{d.stats[i]}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <Marquee items={allTech} />

      {/* ================= LO QUE HAGO ================= */}
      <section className="container-page py-28">
        <SectionHead eyebrow={d.s1} title={d.s1Title} titleB={d.s1TitleB} />
        <ServicesList services={d.services} />
      </section>

      {/* ================= TRABAJO SELECCIONADO ================= */}
      <section className="container-page pb-28">
        <SectionHead
          eyebrow={d.s2}
          title={d.s2Title}
          titleB={d.s2TitleB}
          aside={
            <Link
              href={href(lang, '/projects')}
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink"
            >
              <span className="link-underline">{d.seeAll(projects.length)}</span>
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          }
        />
        <ProjectList items={selected} lang={lang} />
      </section>

      {/* ================= GITHUB ================= */}
      <section className="container-page">
        <SectionHead eyebrow={d.s3} title={g.title} titleB={g.titleB} aside={<p className="max-w-xs text-muted">{g.text}</p>} />
        <GithubStats lang={lang} />
      </section>
    </>
  );
}
