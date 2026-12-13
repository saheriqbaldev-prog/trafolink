import { PageHeader } from '@/components/PageHeader';
import { PortfolioPresence } from '@/components/Sections';
import { Screen } from '@/components/Screen';

export default function Presence() {
  return (
    <Screen>
      <PageHeader title="Our Presence" />
      <PortfolioPresence title={null} />
    </Screen>
  );
}
