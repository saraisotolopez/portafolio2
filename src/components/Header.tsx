'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Lang, basePath, href, switchPath, t } from '@/lib/i18n';

function LangSwitch({ lang, pathname, className = '' }: { lang: Lang; pathname: string; className?: string }) {
  const other: Lang = lang === 'es' ? 'en' : 'es';
  return (
    // <a> y no <Link>: cada idioma tiene su propio layout raíz, así que la navegación es completa.
    <a
      href={switchPath(pathname, other)}
      hrefLang={other}
      aria-label={t(lang).nav.switchTo}
      title={t(lang).nav.switchTo}
      className={`flex items-center rounded-xl border border-white/10 p-1 font-mono text-xs font-semibold ${className}`}
    >
      {(['es', 'en'] as Lang[]).map((l) => (
        <span
          key={l}
          className={`rounded-lg px-2 py-1 uppercase transition ${
            l === lang ? 'bg-white text-ink-950' : 'text-zinc-400 hover:text-white'
          }`}
        >
          {l}
        </span>
      ))}
    </a>
  );
}

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const d = t(lang).nav;

  const links = [
    { path: '/', label: d.home },
    { path: '/projects', label: d.projects },
    { path: '/about', label: d.about },
    { path: '/cv', label: d.cv },
    { path: '/contact', label: d.contact },
  ];

  const current = basePath(pathname);
  const isActive = (path: string) => (path === '/' ? current === '/' : current.startsWith(path));

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 print:hidden">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-5 py-3 shadow-[0_10px_40px_-10px_rgba(139,92,246,0.35)]">
        <Link href={href(lang, '/')} className="group font-mono text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="text-zinc-500 transition group-hover:text-pink">&lt;</span>
          <span className="text-gradient">sarai</span>
          <span className="text-zinc-500 transition group-hover:text-cyan"> /&gt;</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                href={href(lang, link.path)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive(link.path) ? 'bg-white/10 text-white' : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute inset-x-4 -bottom-px h-px bg-linear-to-r from-pink via-violet to-cyan" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch lang={lang} pathname={pathname} />
          <Link href={href(lang, '/contact')} className="rounded-xl bg-linear-to-r from-pink via-violet to-cyan p-px">
            <span className="block rounded-[11px] bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-transparent hover:text-ink-950">
              {d.cta}
            </span>
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch lang={lang} pathname={pathname} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/5"
            aria-label={d.openMenu}
            aria-expanded={open}
          >
            <span className={`h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 animate-fade-up lg:hidden">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                href={href(lang, link.path)}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-medium ${
                  isActive(link.path) ? 'bg-white/10 text-white' : 'text-zinc-400'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
