import { Image } from 'expo-image';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { clientLogos } from '@/data/clients';

// All 149 client logos from trafolink.pk/our-clients, as thumbnails in a grid
export default function Clients() {
  const { width } = useWindowDimensions();
  const cols = width >= 700 ? 4 : 3;
  const gap = 12;
  const size = (width - 24 - gap * (cols - 1)) / cols;
  return (
    <Screen>
      <PageHeader title="Our Clients" />
      <View style={styles.grid}>
        {clientLogos.map((src, i) => (
          <View key={i} style={[styles.thumb, { width: size, height: size }]}>
            <Image source={src} style={{ flex: 1 }} contentFit="contain" transition={200} />
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 64,
  },
  // Bootstrap .img-thumbnail
  thumb: {
    padding: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 6,
  },
});
