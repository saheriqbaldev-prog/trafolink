import { Feather } from '@expo/vector-icons';
import { ReactNode, useRef, useState } from 'react';
import { Pressable, ScrollView, ScrollViewInstance, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { colors } from '@/theme';

// Every page: sticky navbar on top, content, the website footer, and the back-to-top button
export function Screen({ children }: { children: ReactNode }) {
  const ref = useRef<ScrollViewInstance>(null);
  const [showTop, setShowTop] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <Navbar />
      <ScrollView
        ref={ref}
        style={styles.root}
        scrollEventThrottle={100}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        onScroll={(e) => setShowTop(e.nativeEvent.contentOffset.y > 300)}
      >
        {children}
        <Footer />
        <View style={{ height: insets.bottom, backgroundColor: colors.copyright }} />
      </ScrollView>
      {showTop ? (
        <Pressable
          style={[styles.top, { bottom: 30 + insets.bottom }]}
          onPress={() => ref.current?.scrollTo({ y: 0, animated: true })}
          accessibilityLabel="Back to top"
        >
          <Feather name="arrow-up" size={22} color={colors.white} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  top: {
    position: 'absolute',
    right: 24,
    width: 48,
    height: 48,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
