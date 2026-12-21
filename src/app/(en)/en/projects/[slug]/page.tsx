import ProjectDetailView, { projectMetadata, projectParams } from '@/views/ProjectDetailView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projectParams();
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectDetailView lang="en" slug={(await params).slug} />;
}
