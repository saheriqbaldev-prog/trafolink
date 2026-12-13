import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { go } from '@/components/Navbar';
import { images } from '@/data/catalog';
import { colors, type } from '@/theme';

// The dark photo banner with a white title box at the top of every inner page
export function PageHeader({ title }: { title: string }) {
  return (
    <View style={styles.wrap}>
      <Image source={images.pageHeaderBg} style={StyleSheet.absoluteFill} contentFit="cover" />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
      <View style={styles.box}>
        <Text style={[type.display6, styles.title]}>{title}</Text>
        <Text style={[type.p, { textAlign: 'center' }]}>
          <Text style={{ color: colors.primary }} onPress={() => go('/')}>
            Home
          </Text>
          <Text style={{ color: colors.breadcrumb }}>{'  /  '}</Text>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 96, paddingHorizontal: 24, marginBottom: 48 },
  box: { backgroundColor: colors.white, paddingHorizontal: 28, paddingVertical: 40 },
  title: { textAlign: 'center', marginBottom: 16 },
  crumbs: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
});
