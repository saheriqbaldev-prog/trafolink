import { useLocalSearchParams } from 'expo-router';

import { DetailPage, unitSlugs } from '@/components/DetailPage';

// Builds one web page per business unit when the website is exported
export function generateStaticParams() {
  return unitSlugs.map((slug) => ({ slug }));
}

export default function BusinessUnitDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <DetailPage slug={slug} base="/business-units" />;
}
