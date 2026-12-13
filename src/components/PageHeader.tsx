import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { go } from '@/components/Navbar';
import { images } from '@/data/catalog';
import { useLayout } from '@/lib/layout';
import { colors, type } from '@/theme';

// The dark photo banner with a white title box at the top of every inner page
export function PageHeader({ title }: { title: string }) {
  const { isLg } = useLayout();
  return (
    <View style={[styles.wrap, isLg && { paddingTop: 150, marginBottom: 72 }]}>
      <Image source={images.pageHeaderBg} style={StyleSheet.absoluteFill} contentFit="cover" />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
      <View style={[styles.box, isLg && { paddingHorizontal: 48, paddingVertical: 48 }]}>
        <Text role="heading" aria-level={1} style={[type.display6, styles.title, isLg && { fontSize: 40, lineHeight: 48 }]}>
          {title}
        </Text>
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
  box: {
    backgroundColor: colors.white,
    paddingHorizontal: 28,
    paddingVertical: 40,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
  },
  title: { textAlign: 'center', marginBottom: 16 },
});
