import ProjectDetailView, { projectMetadata, projectParams } from '@/views/ProjectDetailView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projectParams();
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata('es', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectDetailView lang="es" slug={(await params).slug} />;
}
