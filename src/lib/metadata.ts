import type { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import { Lang, alternates, t } from '@/lib/i18n';

/** Metadata base de cada layout raíz (uno por idioma). */
export function baseMetadata(lang: Lang): Metadata {
  const title = `${personalInfo.name} - ${personalInfo.title[lang]}`;
  const description = personalInfo.description[lang];

  return {
    metadataBase: new URL(personalInfo.siteUrl),
    title: { default: title, template: `%s | ${personalInfo.name}` },
    description,
    keywords: [
      'Sarai Soto',
      lang === 'es' ? 'desarrolladora de software' : 'software developer',
      'full stack',
      'android',
      'kotlin',
      'jetpack compose',
      'react',
      'next.js',
      'spring boot',
      lang === 'es' ? 'portafolio' : 'portfolio',
      'Lima',
      lang === 'es' ? 'Perú' : 'Peru',
    ],
    authors: [{ name: personalInfo.fullName, url: personalInfo.github }],
    creator: personalInfo.fullName,
    alternates: alternates(lang, '/'),
    openGraph: {
      type: 'website',
      locale: t(lang).locale,
      alternateLocale: lang === 'es' ? 'en_US' : 'es_PE',
      url: alternates(lang, '/').canonical,
      title,
      description,
      siteName: personalInfo.name,
    },
    twitter: { card: 'summary_large_image', title, description },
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
  };
}
