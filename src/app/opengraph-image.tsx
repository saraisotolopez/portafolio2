import { ImageResponse } from 'next/og';
import { personalInfo } from '@/lib/data';

export const alt = `${personalInfo.name} - ${personalInfo.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Imagen Open Graph generada con código (la que se ve al compartir el link en LinkedIn/WhatsApp)
export default function Image() {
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
        <div style={{ display: 'flex', fontSize: 30, color: '#a1a1aa' }}>
          {'<sarai />'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{personalInfo.name}</div>
          <div style={{ fontSize: 40, color: '#22d3ee', marginTop: 12 }}>{personalInfo.title}</div>
          <div style={{ fontSize: 30, color: '#a1a1aa', marginTop: 24 }}>{personalInfo.tagline}</div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 24 }}>
          {['Kotlin', 'React', 'Next.js', 'Spring Boot', 'Go'].map((t) => (
            <div
              key={t}
              style={{
                display: 'flex',
                padding: '8px 22px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.06)',
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}