import type { Metadata } from 'next';
import Link from 'next/link';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const grotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-grotesk' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jetbrains' });

export const metadata: Metadata = {
  title: '404 | Sarai Soto',
  description: 'Página no encontrada · Page not found',
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen items-center justify-center px-6">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-violet/25 blur-[120px]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        </div>
        <main className="text-center">
          <p className="font-mono text-sm text-pink">{'// error 404'}</p>
          <h1 className="text-gradient mt-3 text-8xl font-bold tracking-tighter md:text-9xl">404</h1>
          <p className="mt-4 text-xl text-white">Esta página no existe.</p>
          <p className="text-zinc-500">This page doesn&apos;t exist.</p>
          <div className="mt-10 flex justify-center gap-3">
            <Link href="/" className="rounded-2xl bg-white px-6 py-3 font-semibold text-ink-950 transition hover:scale-105">
              ← Inicio
            </Link>
            <Link href="/en" className="glass rounded-2xl px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              ← Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
