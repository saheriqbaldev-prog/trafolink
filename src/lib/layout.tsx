import { ReactNode, useSyncExternalStore } from 'react';
import { Platform, StyleProp, useWindowDimensions, View, ViewStyle } from 'react-native';

// Bootstrap breakpoints used by trafolink.pk
export const BP = { md: 768, lg: 992, xl: 1200 };
export const CONTAINER_MAX = 1200;

const noSubscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

// Reveals the page once the app has started in the browser (see the #root style in +html.tsx)
export function markAppStarted() {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.classList.add('tl-ready');
  }
}

export function useLayout() {
  const dims = useWindowDimensions();
  // The website's HTML is rendered ahead of time without knowing the screen size (width 0).
  // While React takes over that HTML it must render the same thing, so it sees width 0 first and
  // the real width right after. Screens opened later get the real width at once.
  const hydrated = useSyncExternalStore(noSubscribe, isClient, isServer);
  const width = hydrated ? dims.width : 0;
  const isMd = width >= BP.md;
  const isLg = width >= BP.lg;
  const container = Math.min(width, CONTAINER_MAX);
  return { width, isMd, isLg, container };
}

// Centred page container (Bootstrap .container): full width on phones, max 1200px on laptops
export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ width: '100%', maxWidth: CONTAINER_MAX, alignSelf: 'center', paddingHorizontal: 12 }, style]}>
      {children}
    </View>
  );
}

// Splits items into rows of `cols` columns with a gutter, like Bootstrap's row/col grid
export function Grid<T>({
  items,
  cols,
  gap = 24,
  rowGap,
  render,
}: {
  items: T[];
  cols: number;
  gap?: number;
  rowGap?: number;
  render: (item: T, index: number) => ReactNode;
}) {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  return (
    <View style={{ gap: rowGap ?? gap }}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', gap }}>
          {row.map((item, i) => (
            <View key={i} style={{ flex: 1, minWidth: 0 }}>
              {render(item, r * cols + i)}
            </View>
          ))}
          {Array.from({ length: cols - row.length }).map((_, i) => (
            <View key={'pad' + i} style={{ flex: 1 }} />
          ))}
        </View>
      ))}
    </View>
  );
}
