import { PageHeader } from '@/components/PageHeader';
import { ServiceGrid } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { businessUnits } from '@/data/catalog';

export default function BusinessUnits() {
  return (
    <Screen>
      <PageHeader title="Company Business Units" />
      <ServiceGrid items={businessUnits} base="/business-units" />
    </Screen>
  );
}
