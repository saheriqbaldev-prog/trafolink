import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { ReactNode, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { Button } from '@/components/Button';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { DarkSection } from '@/components/Sections';
import { Seo } from '@/components/Seo';
import { company, telUrl } from '@/data/company';
import { useLayout } from '@/lib/layout';
import { openMap, openUrl } from '@/lib/links';
import { colors, fonts, type } from '@/theme';

export default function Contact() {
  const { isLg } = useLayout();
  const [form, setForm] = useState({ name: '', email: '', mobile: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  // The website's form has no server behind it, so the app opens the phone's email app
  // with everything filled in, addressed to info@trafolink.pk.
  const submit = () => {
    if (!form.name.trim() || !form.message.trim() || (!form.email.trim() && !form.mobile.trim())) {
      setError('Please enter your name, your email or mobile, and a message.');
      return;
    }
    setError('');
    const body = [
      form.message.trim(),
      '',
      `Name: ${form.name.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      form.mobile.trim() ? `Mobile: ${form.mobile.trim()}` : '',
    ]
      .filter((l, i) => l || i === 1)
      .join('\n');
    const subject = form.subject.trim() || 'Enquiry from the Trafo Link app';
    openUrl(`mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <Screen>
      <Seo path="/contact" />
      <PageHeader title="Contact" />
      <View style={{ paddingTop: 16, paddingBottom: 112 }}>
        <DarkSection>
          <View style={isLg ? styles.row : null}>
          <View style={isLg ? { flex: 1, paddingRight: 48, paddingBottom: 48 } : null}>
          <Text style={[type.display6, { color: colors.white, marginBottom: 24 }, isLg && { fontSize: 36, lineHeight: 44 }]}>
            Have Any Query? Feel Free To Contact Us
          </Text>

          <InfoRow icon={<MaterialCommunityIcons name="email-outline" size={26} color={colors.dark} />} title="Mail Us">
            <Link text={company.email} onPress={() => openUrl('mailto:' + company.email)} />
          </InfoRow>
          <Hr />
          <InfoRow icon={<Feather name="phone" size={22} color={colors.dark} />} title="Call Us">
            {company.phones.map((p) => (
              <Link key={p} text={p} onPress={() => openUrl(telUrl(p))} />
            ))}
          </InfoRow>
          <Hr />
          <InfoRow icon={<Feather name="map" size={22} color={colors.dark} />} title="Pakistan Address">
            <Link text={company.pakistanAddress} onPress={() => openMap(company.pakistanAddress)} />
          </InfoRow>
          <Hr />
          <InfoRow icon={<Feather name="map" size={22} color={colors.dark} />} title="Oman Address">
            <Link text={company.omanAddress} onPress={() => openMap(company.omanAddress)} />
          </InfoRow>
          <Hr />
          <InfoRow icon={<Feather name="phone" size={22} color={colors.dark} />} title="Call Us">
            <Link text={company.omanPhone.replace(/\s/g, '')} onPress={() => openUrl(telUrl(company.omanPhone))} />
          </InfoRow>
          </View>

          {/* White form card that overlaps the bottom of the dark section (mb-n5) */}
          <View style={[styles.formCard, isLg && styles.formCardLg]}>
            <Text style={[type.h2, { textTransform: 'uppercase', marginBottom: 24 }]}>Contact Us</Text>
            <FloatingInput label="Your Name" value={form.name} onChangeText={set('name')} autoComplete="name" />
            <FloatingInput
              label="Your Email"
              value={form.email}
              onChangeText={set('email')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <FloatingInput
              label="Your Mobile"
              value={form.mobile}
              onChangeText={set('mobile')}
              keyboardType="phone-pad"
              autoComplete="tel"
            />
            <FloatingInput label="Subject" value={form.subject} onChangeText={set('subject')} />
            <FloatingInput label="Message" value={form.message} onChangeText={set('message')} multiline />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Button label="Submit Now" big onPress={submit} />
          </View>
          </View>
        </DarkSection>
      </View>
    </Screen>
  );
}

function InfoRow({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.iconBox}>{icon}</View>
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={[type.h6, { color: colors.white, textTransform: 'uppercase', marginBottom: 6 }]}>{title}</Text>
        {children}
      </View>
    </View>
  );
}

function Link({ text, onPress }: { text: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <Text style={[type.p, { color: colors.white }]}>{text}</Text>
    </Pressable>
  );
}

function Hr() {
  return <View style={styles.hr} />;
}

// Bootstrap "form-floating": the label sits inside the box and shrinks to the top once you type
function FloatingInput({ label, value, multiline, ...rest }: TextInputProps & { label: string }) {
  const [focused, setFocused] = useState(false);
  const up = useState(() => new Animated.Value(value ? 1 : 0))[0];
  const raise = (to: number) => Animated.timing(up, { toValue: to, duration: 150, useNativeDriver: false }).start();

  return (
    <View style={[styles.field, multiline && { height: 130 }]}>
      <Animated.Text
        pointerEvents="none"
        style={[
          styles.floatLabel,
          {
            top: up.interpolate({ inputRange: [0, 1], outputRange: [17, 7] }),
            fontSize: up.interpolate({ inputRange: [0, 1], outputRange: [16, 13] }),
          },
        ]}
      >
        {label}
      </Animated.Text>
      <TextInput
        {...rest}
        value={value}
        multiline={multiline}
        onFocus={() => {
          setFocused(true);
          raise(1);
        }}
        onBlur={() => {
          setFocused(false);
          if (!value) raise(0);
        }}
        style={[styles.input, multiline && { height: 130, textAlignVertical: 'top' }, focused && styles.inputFocus]}
        placeholderTextColor="transparent"
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  infoRow: { flexDirection: 'row', alignItems: 'flex-start' },
  iconBox: { width: 48, height: 48, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  hr: { height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 16 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  formCard: { backgroundColor: colors.white, padding: 24, marginTop: 48, marginBottom: -96 },
  formCardLg: { flex: 1, padding: 48, marginTop: 0 },
  field: { height: 58, backgroundColor: colors.light, marginBottom: 16 },
  floatLabel: {
    position: 'absolute',
    left: 12,
    fontFamily: fonts.body,
    color: 'rgba(121,118,114,0.75)',
    zIndex: 1,
  },
  input: {
    height: 58,
    paddingTop: 24,
    paddingBottom: 6,
    paddingHorizontal: 12,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.dark,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputFocus: { borderColor: '#88bac3' },
  error: { fontFamily: fonts.body, color: '#c0392b', marginBottom: 12 },
});
