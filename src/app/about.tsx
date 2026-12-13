import { PageHeader } from '@/components/PageHeader';
import { AboutBlock, Highlights } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { aboutPageParagraphs } from '@/data/company';

export default function About() {
  return (
    <Screen>
      <PageHeader title="About Us" />
      <Highlights />
      <AboutBlock title="About Trafo Link (Pvt) Ltd" paragraphs={aboutPageParagraphs} />
    </Screen>
  );
}
