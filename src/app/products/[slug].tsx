import { useLocalSearchParams } from 'expo-router';

import { DetailPage, productSlugs } from '@/components/DetailPage';

// Builds one web page per product when the website is exported
export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export default function ProductDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <DetailPage slug={slug} base="/products" />;
}
