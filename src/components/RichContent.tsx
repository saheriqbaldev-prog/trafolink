import { Text, View } from 'react-native';

import { Bullet } from '@/components/Sections';
import { type } from '@/theme';

export type Block = { t: string; s: [string, boolean][] };

function Inline({ segs }: { segs: [string, boolean][] }) {
  return (
    <>
      {segs.map(([text, bold], i) =>
        bold ? (
          <Text key={i} style={type.bold}>
            {text}
          </Text>
        ) : (
          text
        ),
      )}
    </>
  );
}

// Renders the headings, paragraphs (with bold parts) and bullet lists copied from a website page
export function RichContent({ blocks }: { blocks: Block[] }) {
  return (
    <View>
      {blocks.map((b, i) => {
        const segs = <Inline segs={b.s} />;
        switch (b.t) {
          case 'h1':
            return (
              <Text key={i} style={[type.display6, { marginBottom: 24 }]}>
                {segs}
              </Text>
            );
          case 'h2':
            return (
              <Text key={i} style={[type.h2, { marginBottom: 8 }]}>
                {segs}
              </Text>
            );
          case 'h3':
            return (
              <Text key={i} style={[type.h3, { marginTop: 16, marginBottom: 8 }]}>
                {segs}
              </Text>
            );
          case 'h4':
          case 'h5':
          case 'h6':
            return (
              <Text key={i} style={[type.h4, { marginTop: 8, marginBottom: 8 }]}>
                {b.s.map((s) => s[0]).join('')}
              </Text>
            );
          case 'li':
            return <Bullet key={i}>{segs}</Bullet>;
          default:
            return (
              <Text key={i} style={[type.p, { marginBottom: 16 }]}>
                {segs}
              </Text>
            );
        }
      })}
    </View>
  );
}
