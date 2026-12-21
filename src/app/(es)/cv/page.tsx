import CvView, { cvMetadata } from '@/views/CvView';

export const metadata = cvMetadata('es');

export default function Page() {
  return <CvView lang="es" />;
}
