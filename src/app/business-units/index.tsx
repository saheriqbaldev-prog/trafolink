import { PageHeader } from '@/components/PageHeader';
import { ServiceGrid } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';
import { businessUnits } from '@/data/catalog';

export default function BusinessUnits() {
  return (
    <Screen>
      <Seo path="/business-units" />
      <PageHeader title="Company Business Units" />
      <ServiceGrid items={businessUnits} base="/business-units" lgCols={3} />
    </Screen>
  );
}
