'use client';

import { useEffect, useRef } from 'react';

// Luz que sigue al mouse por toda la página
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty('--x', `${e.clientX}px`);
      ref.current?.style.setProperty('--y', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 hidden md:block print:hidden"
      style={{
        background:
          'radial-gradient(650px circle at var(--x, 70%) var(--y, 20%), rgba(139, 92, 246, 0.16), transparent 45%)',
      }}
    />
  );
}