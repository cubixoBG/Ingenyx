import { StyleSheet, Text, View } from 'react-native';
import type { ReadCard } from '../cards/schema';
import { colors } from '../theme';
import { Diagram } from './diagrams/Diagram';

export function ReadCardView({ card }: { card: ReadCard }) {
  return (
    <View style={styles.wrap}>
      {card.diagram ? <Diagram spec={card.diagram} /> : null}
      <Text style={styles.body}>{card.body}</Text>
      {card.exemple ? (
        <View style={[styles.analogy, styles.exemple]}>
          <Text style={styles.exempleTitre}>Dans la vraie vie</Text>
          <Text style={styles.analogyText}>{card.exemple}</Text>
        </View>
      ) : null}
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
  body: { color: '#E2E4EA', fontSize: 15, lineHeight: 22 },
  analogy: { backgroundColor: colors.ink, borderRadius: 16, padding: 14 },
  exemple: { borderLeftWidth: 3, borderLeftColor: colors.violet, gap: 4 },
  exempleTitre: { color: colors.text, fontSize: 13, fontWeight: '700' },
  analogyText: { color: colors.textSoft, fontSize: 14, lineHeight: 21 },
});
