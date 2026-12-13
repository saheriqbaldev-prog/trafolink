import { PageHeader } from '@/components/PageHeader';
import { ServiceGrid } from '@/components/Sections';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';
import { products } from '@/data/catalog';

export default function Products() {
  return (
    <Screen>
      <Seo path="/products" />
      <PageHeader title="Products & Services" />
      <ServiceGrid items={products} base="/products" />
    </Screen>
  );
}
