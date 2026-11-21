import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Spotlight from '@/components/Spotlight';
import { personalInfo } from '@/lib/data';

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-grotesk',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: {
    default: `${personalInfo.name} - ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.description,
  keywords: [
    'Sarai Soto',
    'desarrolladora de software',
    'full stack',
    'android',
    'kotlin',
    'jetpack compose',
    'react',
    'next.js',
    'spring boot',
    'portafolio',
    'Lima',
    'Perú',
  ],
  authors: [{ name: personalInfo.fullName, url: personalInfo.github }],
  creator: personalInfo.fullName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: personalInfo.siteUrl,
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.description,
    siteName: personalInfo.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'tu-codigo-de-verificacion',
  },
};

// Datos estructurados (JSON-LD) para que Google entienda quién eres
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.fullName,
  jobTitle: personalInfo.title,
  url: personalInfo.siteUrl,
  email: `mailto:${personalInfo.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressCountry: 'PE' },
  alumniOf: { '@type': 'EducationalOrganization', name: 'Tecsup' },
  sameAs: [personalInfo.github, personalInfo.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className="relative flex min-h-screen flex-col overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* Fondo aurora + grilla */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-violet/25 blur-[120px] animate-aurora" />
          <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-pink/20 blur-[120px] animate-aurora [animation-delay:-6s]" />
          <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan/15 blur-[120px] animate-aurora [animation-delay:-12s]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="absolute inset-0 noise opacity-[0.035] mix-blend-overlay" />
        </div>
        <Spotlight />

        <Header />
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}