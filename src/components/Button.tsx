import { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, fonts } from '@/theme';

// Bootstrap .btn from the website: square corners, uppercase, semibold
export function Button({
  label,
  onPress,
  variant = 'primary',
  style,
  big,
  icon,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'light';
  style?: StyleProp<ViewStyle>;
  big?: boolean;
  icon?: ReactNode;
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: primary ? colors.primary : colors.light },
        big && styles.big,
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      <Text style={[styles.label, { color: primary ? colors.light : '#000' }]}>{label}</Text>
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 0,
  },
  big: { paddingVertical: 16 },
  label: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    lineHeight: 24,
    textTransform: 'uppercase',
  },
});
