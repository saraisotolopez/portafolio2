import { ImageResponse } from 'next/og';
import { projects, personalInfo } from '@/lib/data';
import { Lang } from '@/lib/i18n';

const size = { width: 1200, height: 630 };

/** Imagen Open Graph de un proyecto: una distinta por proyecto e idioma. */
export function projectOgImage(lang: Lang, slug: string) {
  const project = projects.find((p) => p.slug === slug);
  const [from, to] = project?.accent ?? ['#8b5cf6', '#22d3ee'];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: `radial-gradient(circle at 12% 15%, ${from}99, transparent 50%), radial-gradient(circle at 88% 85%, ${to}99, transparent 50%), #07060b`,
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#d4d4d8' }}>
          <div style={{ display: 'flex' }}>{`~/${lang === 'es' ? 'proyectos' : 'projects'}/${slug}`}</div>
          <div style={{ display: 'flex' }}>{project?.category ?? ''}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>{project?.title ?? 'Proyecto'}</div>
          <div style={{ fontSize: 32, color: '#d4d4d8', marginTop: 18, maxWidth: 1000 }}>
            {project?.description[lang] ?? ''}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 14, fontSize: 24 }}>
            {(project?.technologies ?? []).slice(0, 4).map((tech) => (
              <div
                key={tech}
                style={{
                  display: 'flex',
                  padding: '8px 20px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: 'rgba(255,255,255,0.08)',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#a1a1aa' }}>{personalInfo.name}</div>
        </div>
      </div>
    ),
    size
  );
}

/** Imagen Open Graph de la portada (la que se ve al compartir el link en LinkedIn/WhatsApp). */
export function homeOgImage(lang: Lang) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background:
            'radial-gradient(circle at 10% 10%, rgba(139,92,246,0.55), transparent 50%), radial-gradient(circle at 90% 90%, rgba(255,79,216,0.45), transparent 50%), #07060b',
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, color: '#a1a1aa' }}>{'<sarai />'}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{personalInfo.name}</div>
          <div style={{ fontSize: 40, color: '#22d3ee', marginTop: 12 }}>{personalInfo.title[lang]}</div>
          <div style={{ fontSize: 30, color: '#a1a1aa', marginTop: 24 }}>{personalInfo.tagline[lang]}</div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 24 }}>
          {['Kotlin', 'React', 'Next.js', 'Spring Boot', 'Go'].map((tech) => (
            <div
              key={tech}
              style={{
                display: 'flex',
                padding: '8px 22px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.06)',
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
