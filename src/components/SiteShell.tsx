import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import '@/app/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CommandMenu from '@/components/CommandMenu';
import { ScrollProgress } from '@/components/Interactive';
import { personalInfo } from '@/lib/data';
import { Lang } from '@/lib/i18n';
import { themeInitScript } from '@/lib/theme-script';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-geist-mono' });
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument',
});

/** <html> y <body> compartidos por los layouts raíz de cada idioma. */
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  // Datos estructurados (JSON-LD) para que Google entienda quién eres
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.fullName,
    jobTitle: personalInfo.title[lang],
    url: personalInfo.siteUrl,
    email: `mailto:${personalInfo.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressCountry: 'PE' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'Tecsup' },
    sameAs: [personalInfo.github, personalInfo.linkedin],
  };

  return (
    <html
      lang={lang}
      id="top"
      // La clase .dark la pone el script de tema antes de hidratar
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      {/* En el App Router el <head> del layout raíz es válido; la regla es del router antiguo */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative flex min-h-screen flex-col overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {/* Textura de papel muy sutil */}
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.035] mix-blend-multiply dark:mix-blend-screen print:hidden" />

        <ScrollProgress />
        <Header lang={lang} />
        <main className="grow">{children}</main>
        <Footer lang={lang} />
        <CommandMenu lang={lang} />
      </body>
    </html>
  );
}
