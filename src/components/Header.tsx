'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/projects', label: 'Proyectos' },
  { href: '/about', label: 'Sobre Mí' },
  { href: '/contact', label: 'Contacto' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 shadow-[0_10px_40px_-10px_rgba(139,92,246,0.35)]">
        <Link href="/" className="group font-mono text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="text-zinc-500 transition group-hover:text-pink">&lt;</span>
          <span className="text-gradient">sarai</span>
          <span className="text-zinc-500 transition group-hover:text-cyan"> /&gt;</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive(link.href)
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-4 -bottom-px h-px bg-linear-to-r from-pink via-violet to-cyan" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-xl bg-linear-to-r from-pink via-violet to-cyan p-px md:block"
        >
          <span className="block rounded-[11px] bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-transparent hover:text-ink-950">
            Hablemos ✦
          </span>
        </Link>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/5 md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <span className={`h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 animate-fade-up md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-medium ${
                  isActive(link.href) ? 'bg-white/10 text-white' : 'text-zinc-400'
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