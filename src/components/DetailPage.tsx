import { Text, View } from 'react-native';

import { AutoImage } from '@/components/AutoImage';
import { Button } from '@/components/Button';
import { go } from '@/components/Navbar';
import { PageHeader } from '@/components/PageHeader';
import { Block, RichContent } from '@/components/RichContent';
import { Screen } from '@/components/Screen';
import { Seo } from '@/components/Seo';
import { businessUnits, products } from '@/data/catalog';
import { pageImages } from '@/data/pageImages';
import pages from '@/data/pages.json';
import { Container, useLayout } from '@/lib/layout';
import { type } from '@/theme';

type Page = { title: string; img: string; blocks: Block[] };
const allPages = pages as unknown as Record<string, Page>;

// Fixes for page-header titles that are wrong on the website itself
const TITLE_FIX: Record<string, string> = {
  'ev-chargers': 'EV Chargers',
  'low-voltage-switchgears': 'Low Voltage Switchgear',
};

export const productSlugs = products.map((p) => p.slug);
export const unitSlugs = businessUnits.map((u) => u.slug);

// A product or business-unit page: photo banner, product image, then the full page text
export function DetailPage({ slug, base }: { slug?: string; base: '/products' | '/business-units' }) {
  const { isLg } = useLayout();
  const page = slug ? allPages[slug] : undefined;

  if (!page || !slug) {
    return (
      <Screen>
        <Seo path={base} />
        <PageHeader title="Page Not Found" />
        <View style={{ padding: 24, paddingBottom: 64, alignItems: 'center' }}>
          <Text style={[type.p, { marginBottom: 24, textAlign: 'center' }]}>We could not find this page.</Text>
          <Button label="Go Back To Home" onPress={() => go('/')} />
        </View>
      </Screen>
    );
  }

  const title = TITLE_FIX[slug] || page.title.trim();
  const image = pageImages[page.img];
  return (
    <Screen>
      <Seo path={`${base}/${slug}`} />
      <PageHeader title={title} />
      <Container style={{ paddingTop: 16, paddingBottom: 64 }}>
        <View style={isLg ? { flexDirection: 'row', gap: 48, alignItems: 'flex-start' } : null}>
          {image ? (
            <View
              style={
                isLg
                  ? { width: '33%' }
                  : { marginBottom: 40, alignSelf: 'center', width: '100%', maxWidth: 420 }
              }
            >
              <AutoImage source={image} accessibilityLabel={title} />
            </View>
          ) : null}
          <View style={isLg ? { flex: 1 } : null}>
            <RichContent blocks={page.blocks} />
            <Button
              label="Contact Us"
              big
              style={[{ marginTop: 24 }, isLg && { alignSelf: 'flex-start', paddingHorizontal: 48 }]}
              onPress={() => go('/contact')}
            />
          </View>
        </View>
      </Container>
    </Screen>
  );
}
