import { FontAwesome, Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Href, router, useNavigation, usePathname, useRoute } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { images } from '@/data/catalog';
import { company, telUrl } from '@/data/company';
import { Container, useLayout } from '@/lib/layout';
import { openProfile, openUrl } from '@/lib/links';
import { colors, fonts } from '@/theme';

type NavItem = { label: string; href?: Href; match?: string; action?: () => void };

// Same menu as the website navbar
const NAV: NavItem[] = [
  { label: 'Home', href: '/', match: '/' },
  { label: 'About', href: '/about', match: '/about' },
  { label: 'Products & Services', href: '/products', match: '/products' },
  { label: 'Business Units', href: '/business-units', match: '/business-units' },
  { label: 'Clients', href: '/clients', match: '/clients' },
  { label: 'Trafo Link Profile', action: openProfile },
];

export function go(href: Href) {
  if (href === '/') router.dismissTo('/');
  else router.navigate(href);
}

const SOCIAL = ['facebook', 'twitter', 'linkedin'] as const;

export function Navbar() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const { isLg } = useLayout();
  const [open, setOpen] = useState(false);
  const navigation = useNavigation();
  const route = useRoute();
  // Show the back arrow only on screens that have a screen under them in the stack
  const canGoBack = (navigation.getState()?.routes.findIndex((r) => r.key === route.key) ?? 0) > 0;

  const isActive = (item: NavItem) =>
    !!item.match && (item.match === '/' ? pathname === '/' : pathname.startsWith(item.match));

  const choose = (item: NavItem) => {
    setOpen(false);
    if (item.action) item.action();
    else if (item.href && pathname !== item.match) go(item.href);
  };

  const logo = (
    <Pressable
      style={isLg ? styles.brandLg : styles.brand}
      onPress={() => {
        setOpen(false);
        if (pathname !== '/') go('/');
      }}
      accessibilityRole="link"
      accessibilityLabel="Trafo Link home"
    >
      <Image source={images.logo} style={isLg ? styles.logoLg : styles.logo} contentFit="contain" />
    </Pressable>
  );

  /* ---------- Laptop / desktop: teal top bar + one-line menu, exactly like the website ---------- */
  if (isLg) {
    return (
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={{ backgroundColor: colors.primary }}>
          <Container style={styles.topbarLg}>
            <TopbarItem icon="map-marker" text={company.pakistanAddress} />
            <TopbarItem icon="envelope" text={company.email} onPress={() => openUrl('mailto:' + company.email)} />
            {company.phones.map((p) => (
              <TopbarItem key={p} icon="phone" text={p} onPress={() => openUrl(telUrl(p))} />
            ))}
            <View style={{ flexDirection: 'row', gap: 8, marginLeft: 16 }}>
              {SOCIAL.map((s) => (
                <Pressable key={s} style={styles.socialBtn} onPress={() => openUrl(company.social[s])}>
                  <FontAwesome name={s} size={14} color={colors.primary} />
                </Pressable>
              ))}
            </View>
          </Container>
        </View>
        <Container style={styles.rowLg}>
          {logo}
          <View style={styles.linksLg}>
            {NAV.map((item) => (
              <DesktopLink key={item.label} label={item.label} active={isActive(item)} onPress={() => choose(item)} />
            ))}
          </View>
          <Button label="Contact Us" onPress={() => choose({ label: 'Contact', href: '/contact', match: '/contact' })} />
        </Container>
      </View>
    );
  }

  /* ---------- Phone: logo + hamburger, menu opens over the page ---------- */
  const bar = (
    <View style={styles.row}>
      {canGoBack && !open ? (
        <Pressable onPress={() => router.back()} hitSlop={10} style={styles.back} accessibilityLabel="Back">
          <Feather name="chevron-left" size={26} color={colors.dark} />
        </Pressable>
      ) : null}
      {logo}
      <Pressable
        style={styles.toggler}
        onPress={() => setOpen((o) => !o)}
        accessibilityLabel={open ? 'Close menu' : 'Open menu'}
      >
        {open ? (
          <Feather name="x" size={24} color="rgba(0,0,0,0.55)" />
        ) : (
          <View style={{ gap: 5 }}>
            <View style={styles.bar} />
            <View style={styles.bar} />
            <View style={styles.bar} />
          </View>
        )}
      </Pressable>
    </View>
  );

  return (
    <>
      <View style={[styles.header, { paddingTop: insets.top }]}>{bar}</View>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={[styles.menu, { paddingTop: insets.top }]} onPress={() => {}}>
            {bar}
            <ScrollView bounces={false} style={styles.links}>
              {NAV.map((item) => (
                <Pressable key={item.label} onPress={() => choose(item)} style={styles.link}>
                  {({ pressed }) => (
                    <Text style={[styles.linkText, (isActive(item) || pressed) && { color: colors.primary }]}>
                      {item.label}
                    </Text>
                  )}
                </Pressable>
              ))}
              <Button
                label="Contact Us"
                style={{ alignSelf: 'flex-start', marginTop: 8, marginBottom: 16 }}
                onPress={() => choose({ label: 'Contact', href: '/contact', match: '/contact' })}
              />
            </ScrollView>
            {/* The website's teal top bar (address, email, phones, social) */}
            <View style={styles.topbar}>
              <TopbarLine icon="map-marker" text={company.pakistanAddress} />
              <TopbarLine icon="envelope" text={company.email} onPress={() => openUrl('mailto:' + company.email)} />
              {company.phones.map((p) => (
                <TopbarLine key={p} icon="phone" text={p} onPress={() => openUrl(telUrl(p))} />
              ))}
              <View style={styles.social}>
                {SOCIAL.map((s) => (
                  <Pressable key={s} style={styles.socialBtn} onPress={() => openUrl(company.social[s])}>
                    <FontAwesome name={s} size={14} color={colors.primary} />
                  </Pressable>
                ))}
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function DesktopLink({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHover(true)}
      onHoverOut={() => setHover(false)}
      accessibilityRole="link"
    >
      <Text style={[styles.linkText, styles.linkTextLg, (active || hover) && { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

type TopIcon = 'map-marker' | 'envelope' | 'phone';

function TopbarLine({ icon, text, onPress }: { icon: TopIcon; text: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.topLine} disabled={!onPress}>
      <View style={{ width: 28 }}>
        <FontAwesome name={icon} size={14} color={colors.white} />
      </View>
      <Text style={styles.topText}>{text}</Text>
    </Pressable>
  );
}

function TopbarItem({ icon, text, onPress }: { icon: TopIcon; text: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={styles.topItem}>
      <FontAwesome name={icon} size={13} color={colors.white} style={{ marginRight: 12 }} />
      <Text style={styles.topTextLg} numberOfLines={1}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.white,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    zIndex: 10,
  },
  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: colors.white,
  },
  back: { paddingRight: 6, paddingVertical: 6 },
  brand: { flex: 1, height: '100%', justifyContent: 'center' },
  logo: { width: '100%', maxWidth: 260, height: 52 },
  brandLg: { justifyContent: 'center', marginRight: 24 },
  logoLg: { width: 300, height: 65 },
  rowLg: { flexDirection: 'row', alignItems: 'center', minHeight: 80 },
  linksLg: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', marginRight: 16 },
  linkTextLg: { marginLeft: 28, paddingVertical: 28 },
  topbarLg: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', paddingVertical: 12 },
  topItem: { flexDirection: 'row', alignItems: 'center', marginLeft: 24, flexShrink: 0 },
  topTextLg: { fontFamily: fonts.body, fontSize: 13, color: colors.white },
  toggler: {
    width: 54,
    height: 40,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: { width: 24, height: 2, backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 1 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  menu: { backgroundColor: colors.white, maxHeight: '92%' },
  links: {
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 12,
    paddingTop: 6,
  },
  link: { paddingVertical: 10 },
  linkText: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    lineHeight: 20,
    color: colors.dark,
    textTransform: 'uppercase',
  },
  topbar: { backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 14, gap: 8 },
  topLine: { flexDirection: 'row', alignItems: 'center' },
  topText: { fontFamily: fonts.body, fontSize: 13, color: colors.white, flex: 1 },
  social: { flexDirection: 'row', gap: 8, marginTop: 4 },
  socialBtn: {
    width: 32,
    height: 32,
    backgroundColor: colors.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
