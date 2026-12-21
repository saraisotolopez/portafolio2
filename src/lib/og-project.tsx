import { ImageResponse } from 'next/og';
import { projects, personalInfo } from '@/lib/data';
import { Lang } from '@/lib/i18n';

const size = { width: 1200, height: 630 };

/** Imagen Open Graph de un proyecto: una distinta por proyecto e idioma. */
export function projectOgImage(lang: Lang, slug: string) {
  const project = projects.find((p) => p.slug === slug);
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
          background: '#f3efe7',
          color: '#161513',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#6f6a62' }}>
          <div style={{ display: 'flex' }}>{`~/${lang === 'es' ? 'proyectos' : 'projects'}/${slug}`}</div>
          <div style={{ display: 'flex' }}>{project?.category ?? ''}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>{project?.title ?? 'Proyecto'}</div>
          <div style={{ fontSize: 32, color: '#6f6a62', marginTop: 18, maxWidth: 1000 }}>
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
                  border: '1px solid #ddd6c9',
                  background: '#fbf9f4',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#6f6a62' }}>{personalInfo.name}</div>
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
          background: '#f3efe7',
          color: '#161513',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30 }}><div style={{ width: 18, height: 18, borderRadius: 999, background: '#f24e1e' }} />Sarai Soto — dev</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{personalInfo.name}</div>
          <div style={{ fontSize: 40, color: '#f24e1e', marginTop: 12 }}>{personalInfo.title[lang]}</div>
          <div style={{ fontSize: 30, color: '#6f6a62', marginTop: 24 }}>{personalInfo.tagline[lang]}</div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 24 }}>
          {['Kotlin', 'React', 'Next.js', 'Spring Boot', 'Go'].map((tech) => (
            <div
              key={tech}
              style={{
                display: 'flex',
                padding: '8px 22px',
                borderRadius: 999,
                border: '1px solid #ddd6c9',
                background: '#fbf9f4',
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
