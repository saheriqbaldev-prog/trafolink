import { useLocalSearchParams } from 'expo-router';

import { DetailPage } from '@/components/DetailPage';

export default function ProductDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <DetailPage slug={slug} />;
}
