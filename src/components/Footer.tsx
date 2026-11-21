import Link from 'next/link';
import { personalInfo } from '@/lib/data';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/components/Icons';

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-sm text-zinc-500">{'// gracias por pasar'}</p>
            <p className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Hagamos algo <span className="text-gradient">increíble</span>.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block font-mono text-sm text-cyan hover:underline"
            >
              → {personalInfo.email}
            </Link>
          </div>

          <div className="flex gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass rounded-xl p-3 text-zinc-400 transition hover:-translate-y-1 hover:text-white"
            >
              <GithubIcon />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass rounded-xl p-3 text-zinc-400 transition hover:-translate-y-1 hover:text-white"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="glass rounded-xl p-3 text-zinc-400 transition hover:-translate-y-1 hover:text-white"
            >
              <MailIcon />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 text-sm text-zinc-500 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {personalInfo.fullName}. Todos los derechos reservados.
          </p>
          <p className="font-mono">Hecho con Next.js · Tailwind · SEO optimizado</p>
        </div>
      </div>
    </footer>
  );
}