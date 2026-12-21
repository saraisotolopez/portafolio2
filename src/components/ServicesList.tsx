'use client';

import { useState } from 'react';

type Service = { title: string; text: string; tags: string[] };

/** Acordeón: la fila activa se abre al pasar el mouse o al tocarla. */
export default function ServicesList({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const on = active === i;
        return (
          <li key={s.title} className="border-b border-line" onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-expanded={on}
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[4rem_1fr_auto] md:py-8"
            >
              <span className={`font-mono text-xs transition-colors ${on ? 'text-accent' : 'text-muted'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`display text-3xl transition-colors duration-300 md:text-5xl ${on ? 'text-ink' : 'text-muted group-hover:text-ink'}`}
              >
                {s.title}
              </span>
              <span
                className={`grid h-10 w-10 place-items-center rounded-full border text-lg transition duration-300 ${
                  on ? 'rotate-45 border-accent bg-accent text-white' : 'border-line text-muted'
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            {/* Truco grid-rows 0fr -> 1fr para animar la altura */}
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-5 pb-8 md:grid-cols-[4rem_1fr_1fr] md:gap-4">
                  <span className="hidden md:block" />
                  <p className="max-w-lg text-[17px] leading-relaxed text-muted">{s.text}</p>
                  <div className="flex flex-wrap content-start gap-2 md:justify-end">
                    {s.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-soft px-3 py-1.5 font-mono text-xs text-ink">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
