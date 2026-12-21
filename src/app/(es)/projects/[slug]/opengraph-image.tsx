import { projectOgImage } from '@/lib/og-project';
import { projects } from '@/lib/data';

export const alt = 'Proyecto de Sarai Soto';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return projectOgImage('es', (await params).slug);
}
