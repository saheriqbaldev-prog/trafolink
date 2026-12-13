import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Href, router } from 'expo-router';
import { ReactNode, useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';

import { AutoImage } from '@/components/AutoImage';
import { applications, CardItem, images } from '@/data/catalog';
import { company } from '@/data/company';
import { Container, Grid, useLayout } from '@/lib/layout';
import { colors, fonts, space, type } from '@/theme';

/* ---------- Section title: "display-6 text-uppercase" centred ---------- */
export function SectionTitle({ children, light }: { children: string; light?: boolean }) {
  const { isLg } = useLayout();
  return (
    <Text
      role="heading"
      aria-level={2}
      style={[
        type.display6,
        styles.sectionTitle,
        isLg && { fontSize: 40, lineHeight: 48 },
        light && { color: colors.white },
      ]}
    >
      {children}
    </Text>
  );
}

/* ---------- Home hero slider (2 banners, 5s auto-play, round arrows) ---------- */
export function HeroSlider() {
  const { width, isLg } = useLayout();
  const height = (width * 761) / 1600;
  const [index, setIndex] = useState(0);
  const [fade] = useState(() => new Animated.Value(1));
  const slides = images.slides;

  const show = (i: number) => {
    setIndex((i + slides.length) % slides.length);
    fade.setValue(0.4);
    Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  };

  useEffect(() => {
    const t = setInterval(() => show(index + 1), 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const arrow = isLg ? { width: 45, height: 45, borderRadius: 23, marginTop: -22 } : null;
  return (
    <View style={{ width: '100%', height, overflow: 'hidden' }}>
      <Animated.View style={{ flex: 1, opacity: fade }}>
        <Image
          source={slides[index]}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          accessibilityLabel="Trafo Link (Pvt) Ltd - Manufacturer of distribution and power transformers, MV/LV switchgear"
        />
      </Animated.View>
      <Pressable style={[styles.arrow, arrow, { left: 15 }]} onPress={() => show(index - 1)} accessibilityLabel="Previous slide">
        <Text style={[styles.arrowText, isLg && { fontSize: 20 }]}>❮</Text>
      </Pressable>
      <Pressable style={[styles.arrow, arrow, { right: 15 }]} onPress={() => show(index + 1)} accessibilityLabel="Next slide">
        <Text style={[styles.arrowText, isLg && { fontSize: 20 }]}>❯</Text>
      </Pressable>
    </View>
  );
}

/* ---------- "+22 Years / Global Pakistani Company / features" card ---------- */
export function Highlights() {
  const { isMd } = useLayout();
  return (
    <Container style={{ marginVertical: 48 }}>
      <View style={[styles.hlCard, isMd && { padding: 40 }]}>
        <AutoImage source={images.highlightsBanner} style={{ marginBottom: 48 }} />

        <View style={isMd ? styles.hlRow : null}>
          <View style={[styles.hlCenter, isMd && styles.hlCol]}>
            <View style={styles.circle}>
              <Text style={styles.circleText}>+22 Years</Text>
            </View>
            <Text style={styles.infoText}>
              Of Excellence{'\n'}in Delivering <Text style={styles.highlight}>T&D Products</Text>
            </Text>
          </View>

          <View style={[styles.hlCenter, isMd ? [styles.hlCol, styles.hlDividerV] : styles.hlDivider]}>
            <Image
              source={images.globe}
              style={{ width: 150, height: 150 }}
              contentFit="contain"
              accessibilityLabel="Globe showing Pakistan"
            />
            <Text style={[styles.infoText, { marginTop: 16 }]}>
              Global <Text style={styles.highlight}>Pakistani</Text> Company
            </Text>
          </View>

          <View style={[{ alignSelf: 'center' }, isMd && styles.hlCol, isMd && { alignItems: 'flex-start', paddingLeft: 24 }]}>
            <Feature icon={images.oneStop} label="One Stop Solution" text="for T&D Equipment" />
            <Feature icon={images.reliable} label="Reliable" text="Products" />
            <Feature icon={images.installations} label="+100,000" text="Installations" last />
          </View>
        </View>
      </View>
    </Container>
  );
}

function Feature({ icon, label, text, last }: { icon: number; label: string; text: string; last?: boolean }) {
  return (
    <View style={[styles.feature, last && { marginBottom: 0 }]}>
      <Image source={icon} style={{ width: 80, height: 80, marginRight: 16 }} contentFit="contain" />
      <View style={{ paddingTop: 8, flexShrink: 1 }}>
        <Text style={styles.featureLabel}>{label}</Text>
        <Text style={styles.featureText}>{text}</Text>
      </View>
    </View>
  );
}

/* ---------- About block with the animated teal frame behind the photo ---------- */
export function AboutBlock({
  kicker,
  title,
  paragraphs,
}: {
  kicker?: string;
  title: string;
  paragraphs: string[];
}) {
  const { isLg } = useLayout();
  const [bob] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob]);
  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [-25, -45] });

  const display = isLg ? { fontSize: 40, lineHeight: 48 } : null;
  return (
    <Container style={[{ paddingTop: space.section, paddingBottom: 48 }, isLg && styles.aboutRow]}>
      <View style={[styles.aboutImg, isLg && { flex: 1 }]}>
        <Animated.View style={[styles.frame, { transform: [{ translateY }] }]} />
        <AutoImage source={images.about} />
      </View>
      <View style={isLg ? { flex: 1, marginTop: 45 } : { marginTop: 48 }}>
        {kicker ? <Text style={[type.display6, display, { marginBottom: 24 }]}>{kicker}</Text> : null}
        <Text
          role="heading"
          aria-level={2}
          style={[kicker ? type.h1 : [type.display6, display], { marginBottom: kicker ? 8 : 24 }]}
        >
          {title}
        </Text>
        {paragraphs.map((p, i) => (
          <Text key={i} style={[type.p, { marginBottom: 16 }]}>
            {p}
          </Text>
        ))}
        <View style={styles.groupBox}>
          <Text style={[type.h4, { textTransform: 'uppercase', lineHeight: 32 }]}>Group Of Companies</Text>
          <View style={{ marginTop: 12 }}>
            {company.groupOfCompanies.map((c) => (
              <Bullet key={c}>{c}</Bullet>
            ))}
          </View>
        </View>
      </View>
    </Container>
  );
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={[type.p, styles.bulletDot]}>•</Text>
      <Text style={[type.p, { flex: 1 }]}>{children}</Text>
    </View>
  );
}

/* ---------- Product / business unit card with the teal fill effect ---------- */
export function ServiceCard({ item, href }: { item: CardItem; href: Href }) {
  const [fill] = useState(() => new Animated.Value(0));
  const [active, setActive] = useState(false);
  const animate = (to: number) => {
    setActive(to === 1);
    Animated.timing(fill, { toValue: to, duration: 400, useNativeDriver: false }).start();
  };
  const height = fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  const btnPad = fill.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });

  return (
    <Pressable
      style={styles.serviceItem}
      onPressIn={() => animate(1)}
      onPressOut={() => animate(0)}
      onHoverIn={() => animate(1)}
      onHoverOut={() => animate(0)}
      onPress={() => router.push(href)}
      accessibilityRole="link"
      accessibilityLabel={item.title}
    >
      <View style={styles.serviceInner}>
        <Animated.View style={[styles.serviceFill, { height }]} />
        <View style={styles.serviceImg}>
          <Image source={item.image} style={styles.serviceImgPic} contentFit="contain" transition={250} accessibilityLabel={item.title} />
        </View>
        <View style={styles.serviceText}>
          <Text style={[type.h5, styles.upper, { marginBottom: 8 }, active && { color: colors.white }]}>
            {item.title}
          </Text>
          <Text style={[type.p, { marginBottom: 16 }, active && { color: colors.white }]}>{item.text}</Text>
        </View>
        <Animated.View style={{ paddingLeft: btnPad, alignSelf: 'flex-start' }}>
          <View style={styles.readMore}>
            <Text style={styles.readMoreText}>Read More</Text>
            <MaterialCommunityIcons name="chevron-double-right" size={18} color="#000" style={{ marginLeft: 4 }} />
          </View>
        </Animated.View>
      </View>
    </Pressable>
  );
}

// Website grid: col-lg-3 (4 per row) for products, col-lg-4 (3 per row) for business units, col-md-6 on tablets
export function ServiceGrid({
  title,
  items,
  base,
  lgCols = 4,
}: {
  title?: string;
  items: CardItem[];
  base: '/products' | '/business-units';
  lgCols?: number;
}) {
  const { isLg, isMd } = useLayout();
  const cols = isLg ? lgCols : isMd ? 2 : 1;
  return (
    <Container style={{ paddingTop: title ? space.section : 0, paddingBottom: space.section }}>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      <Grid
        items={items}
        cols={cols}
        gap={24}
        rowGap={0}
        render={(item) => <ServiceCard item={item} href={`${base}/${item.slug}` as Href} />}
      />
    </Container>
  );
}

/* ---------- Dark photo section ("appoinment" on the website) ---------- */
export function DarkSection({ children, style }: { children: ReactNode; style?: object }) {
  return (
    <View style={[styles.dark, style]}>
      <Image source={images.darkSectionBg} style={StyleSheet.absoluteFill} contentFit="cover" />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
      <Container style={{ paddingTop: 48 }}>{children}</Container>
    </View>
  );
}

export function PortfolioPresence({ title = 'Product Portfolio Presence' }: { title?: string | null }) {
  return (
    <DarkSection style={{ marginVertical: 64 }}>
      {title ? <SectionTitle light>{title}</SectionTitle> : null}
      <AutoImage
        source={images.presence}
        accessibilityLabel="Trafo Link product portfolio across renewable, power generation, transmission and distribution"
      />
    </DarkSection>
  );
}

/* ---------- Applications grid (teal icon boxes) ---------- */
export function Applications() {
  const { isLg } = useLayout();
  const perRow = isLg ? 4 : 2;
  const rows: (typeof applications)[] = [];
  for (let i = 0; i < applications.length; i += perRow) rows.push(applications.slice(i, i + perRow));
  return (
    <Container style={{ paddingTop: space.section }}>
      <SectionTitle>Applications</SectionTitle>
      {rows.map((row, r) => (
        <View key={r} style={[styles.featureRow, r > 0 && { marginTop: 48 }]}>
          {row.map((a) => (
            <ApplicationItem key={a.title} title={a.title} image={a.image} big={isLg} />
          ))}
        </View>
      ))}
    </Container>
  );
}

function ApplicationItem({ title, image, big }: { title: string; image: number; big: boolean }) {
  const [shift] = useState(() => new Animated.Value(0));
  const to = (v: number) => Animated.timing(shift, { toValue: v, duration: 400, useNativeDriver: true }).start();
  return (
    <Pressable
      style={styles.appItem}
      onPressIn={() => to(36)}
      onPressOut={() => to(0)}
      onHoverIn={() => to(48)}
      onHoverOut={() => to(0)}
    >
      <Animated.View style={[styles.appIcon, { transform: [{ translateX: shift }] }]}>
        <Image source={image} style={{ width: 75, height: 75 }} contentFit="contain" accessibilityLabel={title} />
      </Animated.View>
      <Text style={[type.h5, styles.upper, styles.appTitle, big && { paddingHorizontal: 32, paddingBottom: 40, fontSize: 18 }]}>
        {title}
      </Text>
    </Pressable>
  );
}

/* ---------- Our Clients logo marquee ---------- */
export function ClientMarquee({ logos }: { logos: number[] }) {
  const { container, isLg, isMd } = useLayout();
  const perView = isLg ? 5 : isMd ? 3 : 2;
  const slideW = (container - 24) / perView;
  const [x] = useState(() => new Animated.Value(0));
  const total = slideW * logos.length;

  useEffect(() => {
    x.setValue(0);
    const loop = Animated.loop(
      Animated.timing(x, { toValue: -total, duration: logos.length * 4000, easing: Easing.linear, useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [x, total, logos.length]);

  return (
    <Container style={{ paddingTop: space.section, paddingBottom: 64 }}>
      <SectionTitle>Our Clients</SectionTitle>
      <View style={styles.marquee}>
        <Animated.View style={{ flexDirection: 'row', transform: [{ translateX: x }] }}>
          {[...logos, ...logos].map((src, i) => (
            <View key={i} style={[styles.marqueeSlide, { width: slideW }]}>
              <Image source={src} style={[styles.marqueeLogo, isLg && { height: 90 }]} contentFit="contain" accessibilityLabel="Client logo" />
            </View>
          ))}
        </Animated.View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { textAlign: 'center', marginBottom: 48, paddingHorizontal: 12, maxWidth: 640, alignSelf: 'center' },
  upper: { textTransform: 'uppercase' },

  arrow: {
    position: 'absolute',
    top: '50%',
    marginTop: -17,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { color: colors.white, fontSize: 16 },

  hlCard: {
    backgroundColor: colors.white,
    padding: 24,
    borderRadius: 6,
    boxShadow: '0 2px 4px rgba(0,0,0,0.075)',
  },
  hlRow: { flexDirection: 'row', alignItems: 'center' },
  hlCol: { flex: 1, marginBottom: 0 },
  hlCenter: { alignItems: 'center', marginBottom: 24 },
  hlDivider: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#ddd', paddingVertical: 24 },
  hlDividerV: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#ddd', paddingVertical: 8 },
  circle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 10,
    borderColor: colors.circle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  circleText: { fontFamily: 'Poppins_700Bold', fontSize: 28, color: colors.navy },
  infoText: { fontFamily: fonts.body, fontSize: 20, lineHeight: 30, color: colors.muted, textAlign: 'center' },
  highlight: { fontFamily: fonts.bodySemi, color: colors.navy },
  feature: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 24 },
  featureLabel: { fontFamily: fonts.bodySemi, fontSize: 18, lineHeight: 26, color: colors.navy, marginBottom: 4 },
  featureText: { fontFamily: fonts.body, fontSize: 18, lineHeight: 26, color: colors.muted },

  aboutRow: { flexDirection: 'row', gap: 48, alignItems: 'flex-start' },
  aboutImg: { paddingLeft: 45, marginTop: 45 },
  frame: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 200,
    height: 300,
    borderWidth: 5,
    borderColor: colors.primary,
  },
  groupBox: { borderWidth: 5, borderColor: colors.primary, padding: 24, marginTop: 24 },
  bulletRow: { flexDirection: 'row', paddingLeft: 12, marginBottom: 4 },
  bulletDot: { width: 20 },

  serviceItem: { marginTop: 45, flex: 1 },
  serviceInner: {
    flex: 1,
    marginTop: 45,
    backgroundColor: colors.white,
    paddingBottom: 48,
    boxShadow: '0 0 45px rgba(0,0,0,0.08)',
  },
  serviceFill: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.primary },
  serviceImg: { marginTop: -45, paddingLeft: 45 },
  // same picture box on every card so the titles line up
  serviceImgPic: { width: '100%', aspectRatio: 1.35 },
  serviceText: { flex: 1, paddingHorizontal: 32, paddingTop: 24 },
  readMore: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.light,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  readMoreText: { fontFamily: fonts.bodySemi, fontSize: 16, color: '#000', textTransform: 'uppercase' },

  dark: { paddingVertical: 48 },

  featureRow: { flexDirection: 'row', boxShadow: '0 0 45px rgba(0,0,0,0.08)', backgroundColor: colors.white },
  appItem: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)' },
  appIcon: {
    width: 75,
    height: 75,
    backgroundColor: colors.primary,
    marginTop: -24,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appTitle: { paddingHorizontal: 16, paddingBottom: 28, fontSize: 15, lineHeight: 20 },

  marquee: {
    overflow: 'hidden',
    backgroundColor: colors.white,
    paddingVertical: 20,
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  marqueeSlide: { alignItems: 'center', justifyContent: 'center', padding: 10 },
  marqueeLogo: { width: '100%', height: 60, filter: 'grayscale(1)' },
});
