'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { openCommandMenu, toggleTheme } from '@/lib/client';
import { MoonIcon, SearchIcon, SunIcon } from '@/components/Icons';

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

/* ---------------- ¿Despierta o de noche en Lima? ---------------- */
const limaHourFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Lima', hour: 'numeric', hour12: false });
const limaHour = () => Number(limaHourFmt.format(new Date())) % 24;
function subscribeHalfMinute(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}

export function LimaStatus({ awake, asleep }: { awake: string; asleep: string }) {
  // En el servidor no se sabe la hora del visitante: -1 = todavía sin dato
  const hour = useSyncExternalStore(subscribeHalfMinute, limaHour, () => -1);
  if (hour < 0) return <p className="h-5" aria-hidden />;

  const isAwake = hour >= 7 && hour < 23;
  return (
    <p className="flex items-center gap-2 text-sm text-muted">
      <span className="relative flex h-2.5 w-2.5">
        {isAwake && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />}
        <span className={`relative h-2.5 w-2.5 rounded-full ${isAwake ? 'bg-emerald-500' : 'bg-indigo-400'}`} />
      </span>
      {isAwake ? awake : asleep}
    </p>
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
