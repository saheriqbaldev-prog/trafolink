import { Asset } from 'expo-asset';
import { Image, ImageContentFit } from 'expo-image';
import { useState } from 'react';
import { StyleProp, ImageStyle } from 'react-native';

function initialRatio(source: number) {
  try {
    const a = Asset.fromModule(source);
    if (a.width && a.height) return a.width / a.height;
  } catch {
    // fall through to the onLoad measurement
  }
  return undefined;
}

// A full-width image that keeps its own shape, like Bootstrap's "img-fluid w-100"
export function AutoImage({
  source,
  style,
  contentFit = 'contain',
  accessibilityLabel,
}: {
  source: number;
  style?: StyleProp<ImageStyle>;
  contentFit?: ImageContentFit;
  accessibilityLabel?: string;
}) {
  const [ratio, setRatio] = useState(() => initialRatio(source));
  return (
    <Image
      source={source}
      style={[{ width: '100%', aspectRatio: ratio ?? 1.5 }, style]}
      contentFit={contentFit}
      accessibilityLabel={accessibilityLabel}
      transition={250}
      onLoad={(e) => {
        const { width, height } = e.source;
        if (!ratio && width && height) setRatio(width / height);
      }}
    />
  );
}
