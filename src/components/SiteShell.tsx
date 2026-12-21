import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import '@/app/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Spotlight from '@/components/Spotlight';
import { personalInfo } from '@/lib/data';
import { Lang } from '@/lib/i18n';

const grotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-grotesk' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jetbrains' });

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
    <html lang={lang} className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className="relative flex min-h-screen flex-col overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

        {/* Fondo aurora + grilla */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
          <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-violet/25 blur-[120px] animate-aurora" />
          <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-pink/20 blur-[120px] animate-aurora [animation-delay:-6s]" />
          <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan/15 blur-[120px] animate-aurora [animation-delay:-12s]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="absolute inset-0 noise opacity-[0.035] mix-blend-overlay" />
        </div>
        <Spotlight />

        <Header lang={lang} />
        <main className="grow">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
