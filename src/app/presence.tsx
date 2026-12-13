import { PageHeader } from '@/components/PageHeader';
import { PortfolioPresence } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';

export default function Presence() {
  return (
    <Screen>
      <Seo path="/presence" />
      <PageHeader title="Our Presence" />
      <PortfolioPresence title={null} />
    </Screen>
  );
}
