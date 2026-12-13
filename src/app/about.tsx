import { PageHeader } from '@/components/PageHeader';
import { AboutBlock, Highlights } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';
import { aboutPageParagraphs } from '@/data/company';

export default function About() {
  return (
    <Screen>
      <Seo path="/about" />
      <PageHeader title="About Us" />
      <Highlights />
      <AboutBlock title="About Trafo Link (Pvt) Ltd" paragraphs={aboutPageParagraphs} />
    </Screen>
  );
}
