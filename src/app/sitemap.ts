import { MetadataRoute } from 'next';
import { projects, personalInfo } from '@/lib/data';
import { href } from '@/lib/i18n';

type Entry = { path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number };

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = personalInfo.siteUrl;

  const pages: Entry[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/cv', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];

  // Cada página en español y en inglés, enlazadas entre sí (hreflang)
  return pages.flatMap(({ path, changeFrequency, priority }) =>
    (['es', 'en'] as const).map((lang) => ({
      url: `${baseUrl}${href(lang, path)}`,
      lastModified: new Date(),
      changeFrequency,
      priority: lang === 'es' ? priority : Math.round(priority * 9) / 10,
      alternates: {
        languages: { es: `${baseUrl}${href('es', path)}`, en: `${baseUrl}${href('en', path)}` },
      },
    }))
  );
}
