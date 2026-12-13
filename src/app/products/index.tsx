import { PageHeader } from '@/components/PageHeader';
import { ServiceGrid } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { products } from '@/data/catalog';

export default function Products() {
  return (
    <Screen>
      <PageHeader title="Products & Services" />
      <ServiceGrid items={products} base="/products" />
    </Screen>
  );
}
