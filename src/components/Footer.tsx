import Link from 'next/link';
import { personalInfo } from '@/lib/data';
import { Lang, href, t } from '@/lib/i18n';
import { ArrowIcon, GithubIcon, LinkedinIcon } from '@/components/Icons';
import { CopyButton, LimaClock } from '@/components/Interactive';
import Magnetic from '@/components/Magnetic';

export default function Footer({ lang }: { lang: Lang }) {
  const d = t(lang).footer;
  const nav = t(lang).nav;

  const socials = [
    { label: 'GitHub', href: personalInfo.github, icon: <GithubIcon className="h-4 w-4" /> },
    { label: 'LinkedIn', href: personalInfo.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
  ];

  return (
    <footer className="mt-32 bg-ink text-bg print:hidden">
      <div className="container-page pb-10 pt-20 md:pt-28">
        <p className="eyebrow !text-bg/60">{d.eyebrow}</p>
        <h2 className="display mt-5 text-[clamp(2.8rem,8vw,7.5rem)]">
          {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
        </h2>

        <div className="mt-12 flex flex-col gap-6 border-y border-bg/15 py-8 md:flex-row md:items-center md:justify-between">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group inline-flex items-center gap-4 text-2xl font-medium tracking-tight md:text-4xl"
          >
            <span className="link-underline">{personalInfo.email}</span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:rotate-45">
              <ArrowIcon className="h-5 w-5" />
            </span>
          </a>
          <CopyButton
            text={personalInfo.email}
            label={d.copy}
            copiedLabel={d.copied}
            className="!border-bg/20 !bg-transparent !text-bg hover:!border-bg"
          />
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div>
            <p className="eyebrow !text-bg/50">Menu</p>
            <ul className="mt-4 space-y-2">
              {[
                ['/', nav.home],
                ['/projects', nav.projects],
                ['/about', nav.about],
                ['/cv', nav.cv],
                ['/contact', nav.contact],
              ].map(([path, label]) => (
                <li key={path}>
                  <Link href={href(lang, path)} className="link-underline text-bg/80 hover:text-bg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-bg/50">Social</p>
            <div className="mt-4 flex gap-3">
              {socials.map((s) => (
                <Magnetic key={s.label} strength={0.4}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center gap-2 rounded-full border border-bg/20 px-4 py-2.5 text-sm transition hover:border-bg hover:bg-bg hover:text-ink"
                  >
                    {s.icon} {s.label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
          <div className="md:text-right">
            <p className="eyebrow !text-bg/50">{d.localTime}</p>
            <p className="display mt-3 text-5xl">
              <LimaClock />
            </p>
            <p className="mt-1 font-mono text-xs text-bg/50">GMT−5 · {personalInfo.location[lang]}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-sm text-bg/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {personalInfo.fullName}. {d.rights}
          </p>
          <p>{d.made}</p>
          <a href="#top" className="group inline-flex items-center gap-2 text-bg/80 hover:text-bg">
            {d.backTop}
            <span className="transition group-hover:-translate-y-1">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
