import { FontAwesome } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { go } from '@/components/Navbar';
import { images } from '@/data/catalog';
import { company, telUrl } from '@/data/company';
import { Container, useLayout } from '@/lib/layout';
import { openMap, openUrl } from '@/lib/links';
import { colors, type } from '@/theme';

const QUICK: { label: string; href: Href }[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products & Services', href: '/products' },
  { label: 'Business Units', href: '/business-units' },
];
const USEFUL: { label: string; href: Href }[] = [
  { label: 'Our Presence', href: '/presence' },
  { label: 'Our Clients', href: '/clients' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  const { isLg, isMd } = useLayout();
  // 4 columns on laptops, 2 on tablets, stacked on phones (website: col-lg-3 col-md-6)
  const col = { width: isLg ? '22%' : isMd ? '46%' : '100%' } as const;
  return (
    <View>
      <View style={styles.footer}>
        <Container style={[styles.footerInner, isMd && styles.footerRow]}>
        <View style={col}>
          <Image source={images.footerLogo} style={styles.logo} contentFit="contain" />
          <Text style={[type.p, { color: colors.white, marginTop: 16 }]}>{company.footerText}</Text>
        </View>

        <View style={col}>
          <Text style={styles.heading}>Quick Links</Text>
          {QUICK.map((l) => (
            <FooterLink key={l.label} label={l.label} onPress={() => go(l.href)} />
          ))}
        </View>

        <View style={col}>
          <Text style={styles.heading}>Useful Links</Text>
          {USEFUL.map((l) => (
            <FooterLink key={l.label} label={l.label} onPress={() => go(l.href)} />
          ))}
        </View>

        <View style={col}>
          <Text style={styles.heading}>Pakistan Office</Text>
          <Info icon="map-marker" text={company.pakistanAddress} onPress={() => openMap(company.pakistanAddress)} />
          {company.phones.map((p) => (
            <Info key={p} icon="phone" text={p} onPress={() => openUrl(telUrl(p))} />
          ))}
          <Info icon="envelope" text={company.email} onPress={() => openUrl('mailto:' + company.email)} />

          <Text style={[styles.heading, { marginTop: 8 }]}>Oman Office</Text>
          <Info icon="map-marker" text={company.omanAddress} onPress={() => openMap(company.omanAddress)} />
          <Info icon="phone" text={company.omanPhone} onPress={() => openUrl(telUrl(company.omanPhone))} />

          <View style={styles.social}>
            {(['twitter', 'facebook', 'youtube-play', 'linkedin'] as const).map((s) => {
              const key = s === 'youtube-play' ? 'youtube' : s;
              return (
                <Pressable key={s} style={styles.socialBtn} onPress={() => openUrl(company.social[key])}>
                  <FontAwesome name={s} size={16} color={colors.dark} />
                </Pressable>
              );
            })}
          </View>
        </View>
        </Container>
      </View>

      <View style={styles.copyright}>
        <Text style={[type.p, styles.copyText]}>
          Copyright © {new Date().getFullYear()} {company.name}, All Right Reserved.
        </Text>
      </View>
    </View>
  );
}

function FooterLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.link}>
      {({ pressed }) => (
        <>
          <FontAwesome name="angle-right" size={16} color={colors.primary} style={{ width: 18 }} />
          <Text style={[type.p, { color: pressed ? colors.primary : colors.body, letterSpacing: pressed ? 1 : 0 }]}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

function Info({
  icon,
  text,
  onPress,
}: {
  icon: 'map-marker' | 'phone' | 'envelope';
  text: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.info}>
      <View style={{ width: 30, paddingTop: 4 }}>
        <FontAwesome name={icon} size={15} color={colors.primary} />
      </View>
      <Text style={[type.p, { flex: 1 }]}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.dark, paddingVertical: 64 },
  footerInner: { paddingHorizontal: 24, gap: 40 },
  footerRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 40 },
  logo: { width: 186, height: 70 },
  heading: {
    ...type.h5,
    color: colors.white,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  link: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  info: { flexDirection: 'row', marginBottom: 8 },
  social: { flexDirection: 'row', gap: 8, paddingTop: 16 },
  socialBtn: {
    width: 38,
    height: 38,
    backgroundColor: colors.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyright: { backgroundColor: colors.copyright, paddingVertical: 24, paddingHorizontal: 16 },
  copyText: { textAlign: 'center', fontSize: 15 },
});
