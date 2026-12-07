import { StyleSheet, Text, View } from 'react-native';
import type { ReadCard } from '../cards/schema';
import { colors } from '../theme';
import { Diagram } from './diagrams/Diagram';

export function ReadCardView({ card }: { card: ReadCard }) {
  return (
    <View style={styles.wrap}>
      <Diagram spec={card.diagram} />
      <Text style={styles.body}>{card.body}</Text>
      {card.analogy ? (
        <View style={styles.analogy}>
          <Text style={styles.analogyText}>{card.analogy}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  body: { color: '#E2E4EA', fontSize: 16, lineHeight: 24 },
  analogy: { backgroundColor: colors.ink, borderRadius: 16, padding: 14 },
  analogyText: { color: colors.textSoft, fontSize: 14, lineHeight: 21 },
});
