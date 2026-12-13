import { useLocalSearchParams } from 'expo-router';

import { DetailPage } from '@/components/DetailPage';

export default function BusinessUnitDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <DetailPage slug={slug} />;
}
