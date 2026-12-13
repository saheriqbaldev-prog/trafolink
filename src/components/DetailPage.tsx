import { Text, View } from 'react-native';

import { AutoImage } from '@/components/AutoImage';
import { Button } from '@/components/Button';
import { go } from '@/components/Navbar';
import { PageHeader } from '@/components/PageHeader';
import { Block, RichContent } from '@/components/RichContent';
import { Screen } from '@/components/Screen';
import { pageImages } from '@/data/pageImages';
import pages from '@/data/pages.json';
import { type } from '@/theme';

type Page = { title: string; img: string; blocks: Block[] };

// Fixes for page-header titles that are wrong on the website itself
const TITLE_FIX: Record<string, string> = {
  'ev-chargers': 'EV Chargers',
  'low-voltage-switchgears': 'Low Voltage Switchgear',
};

// A product or business-unit page: photo banner, product image, then the full page text
export function DetailPage({ slug }: { slug?: string }) {
  const page = slug ? (pages as unknown as Record<string, Page>)[slug] : undefined;

  if (!page) {
    return (
      <Screen>
        <PageHeader title="Page Not Found" />
        <View style={{ padding: 24, paddingBottom: 64, alignItems: 'center' }}>
          <Text style={[type.p, { marginBottom: 24, textAlign: 'center' }]}>
            We could not find this page.
          </Text>
          <Button label="Go Back To Home" onPress={() => go('/')} />
        </View>
      </Screen>
    );
  }

  const title = (slug && TITLE_FIX[slug]) || page.title.trim();
  return (
    <Screen>
      <PageHeader title={title} />
      <View style={{ paddingHorizontal: 12, paddingTop: 16, paddingBottom: 64 }}>
        {pageImages[page.img] ? (
          <View style={{ marginBottom: 40, alignSelf: 'center', width: '100%', maxWidth: 420 }}>
            <AutoImage source={pageImages[page.img]} />
          </View>
        ) : null}
        <RichContent blocks={page.blocks} />
        <Button
          label="Contact Us"
          big
          style={{ marginTop: 24 }}
          onPress={() => go('/contact')}
        />
      </View>
    </Screen>
  );
}
