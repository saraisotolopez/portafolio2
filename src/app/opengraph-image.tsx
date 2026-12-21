import { homeOgImage } from '@/lib/og-project';

export const alt = 'Sarai Soto - Desarrolladora de Software';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return homeOgImage('es');
}
