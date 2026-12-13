import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';
import { clientLogos } from '@/data/clients';
import { Container, Grid, useLayout } from '@/lib/layout';

// All 149 client logos from trafolink.pk/our-clients, as thumbnails in a grid
export default function Clients() {
  const { isLg, isMd } = useLayout();
  const cols = isLg ? 6 : isMd ? 4 : 3;
  return (
    <Screen>
      <Seo path="/clients" />
      <PageHeader title="Our Clients" />
      <Container style={{ paddingTop: 16, paddingBottom: 64 }}>
        <Grid
          items={clientLogos}
          cols={cols}
          gap={12}
          render={(src) => (
            <View style={styles.thumb}>
              <Image source={src} style={{ flex: 1 }} contentFit="contain" transition={200} accessibilityLabel="Client logo" />
            </View>
          )}
        />
      </Container>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Bootstrap .img-thumbnail
  thumb: {
    aspectRatio: 1,
    padding: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 6,
  },
});
