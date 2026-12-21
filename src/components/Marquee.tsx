/** Cinta infinita de tecnologías; se detiene al pasar el mouse. */
export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="group overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee items-center gap-8 group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className={i % 2 ? 'serif-accent text-4xl text-muted md:text-5xl' : 'display text-4xl md:text-5xl'}>
              {item}
            </span>
            <span className="text-2xl text-accent" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
