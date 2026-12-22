'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Project } from '@/types';
import { Lang, href } from '@/lib/i18n';
import { ArrowIcon } from '@/components/Icons';

/**
 * Lista editorial de proyectos. En escritorio, al pasar el mouse por una fila
 * aparece la imagen del proyecto siguiendo al cursor.
 */
export default function ProjectList({ items, lang }: { items: Project[]; lang: Lang }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse' || !previewRef.current || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    previewRef.current.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0)`;
  }

  return (
    <div ref={wrapRef} className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
      <ul className="border-t border-line">
        {items.map((p, i) => (
          <li key={p.slug} onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}>
            <Link
              href={href(lang, `/projects/${p.slug}`)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-6 transition-colors md:grid-cols-[3rem_1.4fr_1fr_auto] md:gap-8 md:py-8"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="display block truncate text-3xl transition duration-500 group-hover:translate-x-2 group-hover:text-accent md:text-5xl">
                  {p.title}
                </span>
                <span className="mt-2 block text-sm text-muted md:hidden">{p.category}</span>
              </span>
              <span className="hidden min-w-0 md:block">
                <span className="block text-sm text-ink">{p.category}</span>
                <span className="mt-1 block truncate font-mono text-xs text-muted">
                  {p.technologies.slice(0, 3).join(' · ')}
                </span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <ArrowIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Vista previa flotante (solo escritorio con mouse) */}
      <div
        ref={previewRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 hidden transition-transform duration-200 ease-out lg:block"
      >
        <div
          className={`relative ml-10 -mt-24 h-50 w-80 overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] transition duration-300 ${
            hovered === null ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          {items.map((p, i) => (
            <Image
              key={p.slug}
              src={p.image}
              alt=""
              fill
              sizes="320px"
              className={`object-cover object-top transition-opacity duration-300 ${hovered === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
