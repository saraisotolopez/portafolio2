import { ImageResponse } from 'next/og';
import { projects, personalInfo } from '@/lib/data';

export const alt = 'Proyecto de Sarai Soto';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Imagen Open Graph dinámica: una distinta por cada proyecto
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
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
          <div style={{ display: 'flex' }}>{`~/proyectos/${slug}`}</div>
          <div style={{ display: 'flex' }}>{project?.category ?? ''}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>
            {project?.title ?? 'Proyecto'}
          </div>
          <div style={{ fontSize: 32, color: '#d4d4d8', marginTop: 18, maxWidth: 1000 }}>
            {project?.description ?? ''}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 14, fontSize: 24 }}>
            {(project?.technologies ?? []).slice(0, 4).map((t) => (
              <div
                key={t}
                style={{
                  display: 'flex',
                  padding: '8px 20px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: 'rgba(255,255,255,0.08)',
                }}
              >
                {t}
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