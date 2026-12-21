import { Metadata } from 'next';
import { githubUser, personalInfo } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import ContactForm from '@/components/ContactForm';
import { CopyButton, LimaClock } from '@/components/Interactive';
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

  const channels = [
    { label: 'LinkedIn', value: 'Sarai Sthefanie Soto López', href: personalInfo.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
    { label: 'GitHub', value: `@${githubUser}`, href: personalInfo.github, icon: <GithubIcon className="h-4 w-4" /> },
  ];

  return (
    <div className="container-page pt-10 md:pt-16">
      <p className="eyebrow animate-fade-up">{d.eyebrow}</p>
      <h1 className="display mt-5 max-w-5xl animate-fade-up text-[clamp(3rem,8vw,7rem)] [animation-delay:80ms]">
        {d.title} <span className="serif-accent text-accent">{d.titleB}</span>
      </h1>
      <p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:160ms]">{d.text}</p>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="animate-fade-up [animation-delay:220ms]">
          {/* Email grande con botón de copiar */}
          <div className="card p-7 md:p-9">
            <p className="eyebrow">{d.emailLabel}</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-4 block break-words text-xl font-medium tracking-tight transition hover:text-accent sm:text-2xl"
            >
              {personalInfo.email}
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CopyButton text={personalInfo.email} label={d.copy} copiedLabel={d.copied} />
              <span className="font-mono text-xs text-muted">
                Lima · <LimaClock />
              </span>
            </div>
          </div>

          <p className="eyebrow mt-12">{d.elsewhere}</p>
          <ul className="mt-4 border-t border-line">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-soft transition group-hover:bg-ink group-hover:text-bg">
                    {c.icon}
                  </span>
                  <span>
                    <span className="block text-lg font-medium">{c.label}</span>
                    <span className="block text-sm text-muted">{c.value}</span>
                  </span>
                  <ArrowIcon className="h-5 w-5 text-muted transition duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:300ms]">
          <h2 className="text-2xl font-semibold tracking-tight">{d.formTitle}</h2>
          <p className="mb-8 mt-2 text-muted">{d.formText}</p>
          <ContactForm lang={lang} />
        </div>
      </div>
    </div>
  );
}
