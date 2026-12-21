import SiteShell from '@/components/SiteShell';
import { baseMetadata } from '@/lib/metadata';

export const metadata = baseMetadata('es');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="es">{children}</SiteShell>;
}
