'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { copyText, openCommandMenu, toggleTheme } from '@/lib/client';
import { CheckIcon, CopyIcon, MoonIcon, SearchIcon, SunIcon } from '@/components/Icons';

/* ---------------- Tema ---------------- */
export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-surface text-ink transition hover:border-ink"
    >
      {/* El icono depende solo de la clase .dark: no hay desajuste al hidratar */}
      <SunIcon className="h-4 w-4 transition duration-500 dark:-translate-y-8 dark:rotate-90" />
      <MoonIcon className="absolute h-4 w-4 translate-y-8 transition duration-500 dark:translate-y-0" />
    </button>
  );
}

/* ---------------- Atajo ⌘K / Ctrl K ---------------- */
const noSubscribe = () => () => {};

/** En el servidor se asume "no Mac"; en el navegador se detecta sin parpadeos de hidratación. */
function useIsMac() {
  return useSyncExternalStore(
    noSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex min-w-5 items-center justify-center rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted shadow-[0_1px_0_var(--line)]">
      {children}
    </kbd>
  );
}

export function ShortcutKeys() {
  const mac = useIsMac();
  return (
    <span className="inline-flex gap-1">
      <Kbd>{mac ? '⌘' : 'Ctrl'}</Kbd>
      <Kbd>K</Kbd>
    </span>
  );
}

export function SearchButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      className="group flex h-10 items-center gap-2.5 rounded-full border border-line bg-surface pl-3.5 pr-2 text-sm text-muted transition hover:border-ink hover:text-ink"
    >
      <SearchIcon />
      <span className="hidden xl:inline">{label}</span>
      <ShortcutKeys />
    </button>
  );
}

/* ---------------- Reloj de Lima en vivo ---------------- */
export function LimaClock({ withSeconds = false }: { withSeconds?: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      hour: '2-digit',
      minute: '2-digit',
      second: withSeconds ? '2-digit' : undefined,
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [withSeconds]);

  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {time ?? (withSeconds ? '--:--:--' : '--:--')}
    </time>
  );
}

/* ---------------- Copiar al portapapeles ---------------- */
export function CopyButton({
  text,
  label,
  copiedLabel,
  className = '',
}: {
  text: string;
  label: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onClick() {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-live="polite"
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
        copied ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-ink hover:border-ink'
      } ${className}`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? copiedLabel : label}
    </button>
  );
}

/* ---------------- Contador animado ---------------- */
export function Counter({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {match ? n : ''}
      {suffix}
    </span>
  );
}

/* ---------------- Palabra que va cambiando ---------------- */
export function WordRotator({ words, interval = 2000 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <span key={i} className="inline-block animate-word text-ink">
        {words[i]}
      </span>
    </span>
  );
}

/* ---------------- Barra de progreso de lectura ---------------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-accent print:hidden"
    />
  );
}
