import Link from 'next/link';
import Magnetic from '@/components/Magnetic';
import { ArrowRightIcon } from '@/components/Icons';

type Variant = 'primary' | 'ghost';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: React.ReactNode;
  external?: boolean;
  className?: string;
};

/** Contenido común: el icono vive en un círculo que se desliza al pasar el mouse. */
function Inner({ children, variant, icon }: { children: React.ReactNode; variant: Variant; icon: React.ReactNode }) {
  if (variant === 'ghost') {
    return (
      <>
        <span>{children}</span>
        <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
          <span className="transition duration-300 group-hover:translate-x-[150%]">{icon}</span>
          <span className="absolute -translate-x-[150%] transition duration-300 group-hover:translate-x-0">{icon}</span>
        </span>
      </>
    );
  }
  return (
    <>
      <span className="pl-2 transition-transform duration-300 group-hover:translate-x-1">{children}</span>
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-accent text-white transition-transform duration-300 group-hover:scale-110">
        <span className="transition duration-300 group-hover:translate-x-[180%]">{icon}</span>
        <span className="absolute -translate-x-[180%] transition duration-300 group-hover:translate-x-0">{icon}</span>
      </span>
    </>
  );
}

export const buttonClass: Record<Variant, string> = {
  primary:
    'group inline-flex items-center gap-4 rounded-full bg-ink py-1.5 pl-5 pr-1.5 font-medium text-bg shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] transition-colors hover:bg-ink/90',
  ghost:
    'group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-3.5 font-medium text-ink transition-colors hover:border-ink',
};

export default function Button({ href, children, variant = 'primary', icon, external, className = '' }: Props) {
  const content = <Inner variant={variant} icon={icon ?? <ArrowRightIcon />}>{children}</Inner>;
  const cls = `${buttonClass[variant]} ${className}`;

  return (
    <Magnetic>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {content}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {content}
        </Link>
      )}
    </Magnetic>
  );
}
