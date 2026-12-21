'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { personalInfo, projects } from '@/lib/data';
import { Lang, href, switchPath, t } from '@/lib/i18n';
import { copyText, toggleTheme } from '@/lib/client';
import {
  ArrowIcon,
  ArrowRightIcon,
  CopyIcon,
  FileIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MoonIcon,
  SearchIcon,
} from '@/components/Icons';
import { Kbd } from '@/components/Interactive';

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void | Promise<void>;
};

/** Quita tildes y pasa a minúsculas para que "cv" encuentre "Currículum", etc. */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export default function CommandMenu({ lang }: { lang: Lang }) {
  const d = t(lang);
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Cada vez que se abre o se cierra, empieza con la búsqueda vacía
  function setMenu(next: boolean | ((o: boolean) => boolean)) {
    setOpen(next);
    setQuery('');
    setActive(0);
  }

  // Abrir con ⌘K / Ctrl K, o desde los botones (evento "open-command-menu")
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenu((o) => !o);
      }
    };
    const onOpen = () => setMenu(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-menu', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-menu', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = '';
    };
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (path: string) => () => router.push(href(lang, path));
    const ext = (url: string) => () => {
      window.open(url, '_blank', 'noopener,noreferrer');
    };
    const page = (id: string, label: string, path: string): Item => ({
      id,
      group: d.command.pages,
      label,
      hint: href(lang, path),
      icon: <ArrowRightIcon />,
      run: go(path),
    });

    return [
      page('home', d.nav.home, '/'),
      page('projects', d.nav.projects, '/projects'),
      page('about', d.nav.about, '/about'),
      page('cv', d.nav.cv, '/cv'),
      page('contact', d.nav.contact, '/contact'),
      ...projects.map<Item>((p) => ({
        id: `p-${p.slug}`,
        group: d.command.projects,
        label: p.title,
        hint: p.category,
        icon: <ArrowIcon />,
        run: go(`/projects/${p.slug}`),
      })),
      { id: 'theme', group: d.command.actions, label: d.command.theme, icon: <MoonIcon />, run: toggleTheme },
      {
        id: 'lang',
        group: d.command.actions,
        label: d.command.lang,
        hint: lang === 'es' ? 'EN' : 'ES',
        icon: <GlobeIcon />,
        // Cada idioma tiene su propio layout raíz: navegación completa
        run: () => window.location.assign(switchPath(pathname, lang === 'es' ? 'en' : 'es')),
      },
      {
        id: 'copy',
        group: d.command.actions,
        label: d.command.copy,
        hint: personalInfo.email,
        icon: <CopyIcon />,
        run: async () => {
          if (await copyText(personalInfo.email)) setToast(d.command.copied);
        },
      },
      { id: 'resume', group: d.command.actions, label: d.command.cv, icon: <FileIcon />, run: go('/cv') },
      { id: 'github', group: d.command.actions, label: d.command.github, icon: <GithubIcon className="h-4 w-4" />, run: ext(personalInfo.github) },
      { id: 'linkedin', group: d.command.actions, label: d.command.linkedin, icon: <LinkedinIcon className="h-4 w-4" />, run: ext(personalInfo.linkedin) },
    ];
  }, [d, lang, pathname, router]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items;
    return items.filter((i) => normalize(`${i.label} ${i.hint ?? ''} ${i.group}`).includes(q));
  }, [items, query]);

  async function runItem(item: Item) {
    await item.run();
    if (item.id === 'copy') {
      setTimeout(() => {
        setToast(null);
        setMenu(false);
      }, 900);
    } else {
      setMenu(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') setMenu(false);
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter' && filtered[active]) {
      e.preventDefault();
      runItem(filtered[active]);
    }
  }

  // Mantener visible el elemento activo al moverse con las flechas
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  let lastGroup = '';

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh] print:hidden" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-label={d.nav.close}
        className="absolute inset-0 bg-ink/30 backdrop-blur-sm animate-fade-up [animation-duration:0.2s]"
        onClick={() => setMenu(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={d.nav.search}
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.55)] animate-pop"
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <SearchIcon className="h-4 w-4 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={d.command.placeholder}
            className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
          />
          <Kbd>Esc</Kbd>
        </div>

        <ul id="command-list" ref={listRef} role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-4 py-10 text-center text-sm text-muted">
              {d.command.empty} “{query}”
            </li>
          )}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id}>
                {header && <p className="eyebrow px-3 pb-1.5 pt-3 !text-[10.5px]">{header}</p>}
                <button
                  type="button"
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => runItem(item)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors ${
                    i === active ? 'bg-ink text-bg' : 'text-ink'
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                      i === active ? 'bg-accent text-white' : 'bg-soft text-muted'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="flex-1 truncate font-medium">{item.label}</span>
                  {item.hint && (
                    <span className={`truncate font-mono text-[11px] ${i === active ? 'text-bg/60' : 'text-muted'}`}>
                      {item.id === 'copy' && toast ? toast : item.hint}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-line px-5 py-3 text-[11px] text-muted">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> {d.command.move}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>↵</Kbd> {d.command.open}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>Esc</Kbd> {d.command.esc}
          </span>
          {toast && <span className="ml-auto font-medium text-accent">✓ {toast}</span>}
        </div>
      </div>
    </div>
  );
}
