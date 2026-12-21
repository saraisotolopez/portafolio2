import type { Metadata } from 'next';
import Link from 'next/link';
import { Geist, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { themeInitScript } from '@/lib/theme-script';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  title: '404 | Sarai Soto',
  description: 'Página no encontrada · Page not found',
};

export default function GlobalNotFound() {
  return (
    <html lang="es" suppressHydrationWarning className={`${geist.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[clamp(6rem,22vw,16rem)]">
          4<span className="serif-accent text-accent">0</span>4
        </h1>
        <p className="mt-2 text-2xl">Esta página no existe.</p>
        <p className="text-muted">This page doesn’t exist.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-ink px-6 py-3.5 font-medium text-bg transition hover:bg-ink/90">
            ← Volver al inicio
          </Link>
          <Link href="/en" className="rounded-full border border-line bg-surface px-6 py-3.5 font-medium transition hover:border-ink">
            ← Back home
          </Link>
        </div>
      </body>
    </html>
  );
}
