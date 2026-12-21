import CvView, { cvMetadata } from '@/views/CvView';

export const metadata = cvMetadata('en');

export default function Page() {
  return <CvView lang="en" />;
}
