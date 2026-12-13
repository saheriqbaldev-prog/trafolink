import { Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { go } from '@/components/Navbar';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { type } from '@/theme';

export default function NotFound() {
  return (
    <Screen>
      <PageHeader title="Page Not Found" />
      <View style={{ padding: 24, paddingBottom: 64, alignItems: 'center' }}>
        <Text style={[type.p, { marginBottom: 24, textAlign: 'center' }]}>
          Sorry, this page does not exist. It may have moved.
        </Text>
        <Button label="Go Back To Home" onPress={() => go('/')} />
      </View>
    </Screen>
  );
}
