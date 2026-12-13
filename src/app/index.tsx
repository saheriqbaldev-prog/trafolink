import { AboutBlock, Applications, ClientMarquee, Highlights, HeroSlider, PortfolioPresence, ServiceGrid } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { homeBusinessUnits, homeProducts } from '@/data/catalog';
import { homeClientLogos } from '@/data/clients';
import { aboutParagraphs } from '@/data/company';

// Home page: same sections, same order as trafolink.pk
export default function Home() {
  return (
    <Screen>
      <HeroSlider />
      <Highlights />
      <AboutBlock kicker="About" title="Trafo Link (Pvt) Ltd" paragraphs={aboutParagraphs} />
      <ServiceGrid title="Our Products & Services" items={homeProducts} base="/products" />
      <PortfolioPresence />
      <Applications />
      <ServiceGrid title="Company Business Units" items={homeBusinessUnits} base="/business-units" />
      <ClientMarquee logos={homeClientLogos} />
    </Screen>
  );
}
