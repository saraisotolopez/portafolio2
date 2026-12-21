'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Lang, basePath, href, switchPath, t } from '@/lib/i18n';
import { openCommandMenu } from '@/lib/client';
import { LimaClock, SearchButton, ThemeToggle } from '@/components/Interactive';
import { SearchIcon } from '@/components/Icons';

function LangSwitch({ lang, pathname }: { lang: Lang; pathname: string }) {
  const other: Lang = lang === 'es' ? 'en' : 'es';
  return (
    // <a> y no <Link>: cada idioma tiene su propio layout raíz, así que la navegación es completa.
    <a
      href={switchPath(pathname, other)}
      hrefLang={other}
      aria-label={t(lang).nav.switchTo}
      title={t(lang).nav.switchTo}
      className="flex h-10 items-center rounded-full border border-line bg-surface p-1 font-mono text-[11px] font-medium transition hover:border-ink"
    >
      {(['es', 'en'] as Lang[]).map((l) => (
        <span
          key={l}
          className={`grid h-8 w-8 place-items-center rounded-full uppercase transition ${
            l === lang ? 'bg-ink text-bg' : 'text-muted'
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
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquear el scroll de la página mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className="sticky top-0 z-50 print:hidden">
      <div
        className={`border-b transition-[background-color,border-color] duration-300 ${
          scrolled || open ? 'border-line bg-bg/80 backdrop-blur-xl' : 'border-transparent'
        }`}
      >
        <nav className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <Link href={href(lang, '/')} className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] font-semibold tracking-tight">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            Sarai Soto
            <span className="serif-accent hidden text-[17px] text-muted transition group-hover:text-accent sm:inline">— dev</span>
          </Link>

          {/* Escritorio */}
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  href={href(lang, link.path)}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`group relative flex items-center gap-1.5 text-sm transition-colors ${
                    isActive(link.path) ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 ${
                      isActive(link.path) ? 'scale-100' : 'scale-0 group-hover:scale-100'
                    }`}
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <SearchButton label={d.search} />
            </div>
            <button
              type="button"
              onClick={openCommandMenu}
              aria-label={d.search}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface sm:hidden"
            >
              <SearchIcon />
            </button>
            <LangSwitch lang={lang} pathname={pathname} />
            <ThemeToggle label={d.theme} />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-bg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? d.close : d.menu}
            </button>
          </div>
        </nav>
      </div>

      {/* Menú móvil a pantalla completa */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-bg lg:hidden">
          <ul className="container-page flex flex-1 flex-col justify-center gap-1">
            {links.map((link, i) => (
              <li key={link.path} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <Link
                  href={href(lang, link.path)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-line py-4"
                  aria-current={isActive(link.path) ? 'page' : undefined}
                >
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <span className={`display text-5xl ${isActive(link.path) ? 'text-accent' : 'text-ink'}`}>
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="container-page flex justify-between pb-8 font-mono text-xs text-muted">
            <span>Lima, Perú</span>
            <LimaClock />
          </p>
        </div>
      )}
    </header>
  );
}
