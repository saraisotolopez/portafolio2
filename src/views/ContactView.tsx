import { Metadata } from 'next';
import { githubUser, personalInfo } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';
import ContactForm from '@/components/ContactForm';
import { GithubIcon, LinkedinIcon, MailIcon, PinIcon } from '@/components/Icons';

export function contactMetadata(lang: Lang): Metadata {
  const d = t(lang).contact;
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: alternates(lang, '/contact'),
    openGraph: { title: `${d.metaTitle} - ${personalInfo.name}`, description: d.metaDesc },
  };
}

const channels = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: MailIcon,
    color: 'from-pink to-violet',
  },
  {
    label: 'LinkedIn',
    value: 'Sarai Sthefanie Soto López',
    href: personalInfo.linkedin,
    icon: LinkedinIcon,
    color: 'from-violet to-cyan',
  },
  {
    label: 'GitHub',
    value: `@${githubUser}`,
    href: personalInfo.github,
    icon: GithubIcon,
    color: 'from-cyan to-lime',
  },
];

export default function ContactView({ lang }: { lang: Lang }) {
  const d = t(lang).contact;
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="animate-fade-up">
          <p className="font-mono text-sm text-pink">{d.tag}</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight text-white md:text-7xl">
            {d.title}<span className="text-gradient">.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
            {d.text}
          </p>

          <div className="mt-10 space-y-4">
            {channels.map(({ label, value, href, icon: Icon, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-1 hover:bg-white/5"
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${color} text-white`}>
                  <Icon />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-widest text-zinc-500">
                    {label}
                  </span>
                  <span className="block truncate font-medium text-white">{value}</span>
                </span>
                <span className="ml-auto text-zinc-500 transition group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
              </a>
            ))}

            <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/10 p-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-zinc-300">
                <PinIcon />
              </span>
              <span>
                <span className="block font-mono text-xs uppercase tracking-widest text-zinc-500">
                  {d.location}
                </span>
                <span className="block font-medium text-white">{personalInfo.location[lang]} · {d.remote}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="animate-fade-up rounded-[2rem] border-gradient p-7 [animation-delay:150ms] md:p-10">
          <h2 className="text-2xl font-bold text-white">{d.formTitle}</h2>
          <p className="mb-8 mt-2 text-zinc-400">{d.formText}</p>
          <ContactForm lang={lang} />
        </div>
      </div>
    </div>
  );
}