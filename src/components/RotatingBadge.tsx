import Link from 'next/link';
import { ArrowIcon } from '@/components/Icons';

/** Sello circular con texto que gira; al pasar el mouse gira la flecha central. */
export default function RotatingBadge({ text, href, className = '' }: { text: string; href: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={text.replace(/ · $/, '')}
      className={`group grid h-32 w-32 place-items-center rounded-full bg-bg p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] ${className}`}
    >
      <span className="relative grid h-full w-full place-items-center rounded-full bg-ink text-bg">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
          <defs>
            <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
          </defs>
          {/* textLength reparte el texto justo en toda la circunferencia (2·π·37 ≈ 232) */}
          <text className="fill-current font-mono text-[7.4px] uppercase">
            <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </svg>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:rotate-45 group-hover:scale-110">
          <ArrowIcon className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}
