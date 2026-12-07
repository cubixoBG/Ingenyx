import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { Card } from '../cards/schema';
import { colors, themeStyles } from '../theme';
import { QuizCardView } from './QuizCardView';
import { ReadCardView } from './ReadCardView';

type Props = { card: Card; height: number; topInset: number; onNext: () => void };

// Une carte plein écran façon TikTok : contenu au centre, légende en bas à gauche, rail à droite (ADR 0011).
export function CardPage({ card, height, topInset, onNext }: Props) {
  const t = themeStyles[card.theme];
  return (
    <View style={[styles.page, { height, backgroundColor: t.cardBg, paddingTop: topInset + 64 }]}>
      <View style={styles.content}>
        {card.kind === 'lecture' ? <ReadCardView card={card} /> : <QuizCardView card={card} />}
      </View>

      <View style={styles.caption}>
        <View style={styles.tags}>
          <Text style={[styles.tag, { backgroundColor: t.bg, color: t.fg }]}>{t.label}</Text>
          <Text style={[styles.tag, styles.kindTag]}>{card.kind === 'lecture' ? 'À lire' : 'Défi'}</Text>
        </View>
        <Text style={styles.title}>{card.title}</Text>
        <Text style={styles.source} numberOfLines={2}>Source : {card.source}</Text>
      </View>

      <View style={styles.rail}>
        <Pressable accessibilityRole="button" accessibilityLabel="J'ai compris, carte suivante" onPress={onNext} style={styles.railButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <Path d="M5 12.5l4.5 4.5L19 7" />
          </Svg>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { paddingHorizontal: 20, paddingBottom: 24 },
  content: { flex: 1, justifyContent: 'center', paddingBottom: 120 },
  caption: { position: 'absolute', left: 20, right: 84, bottom: 24, gap: 6 },
  tags: { flexDirection: 'row', gap: 6 },
  tag: { paddingVertical: 4, paddingHorizontal: 9, borderRadius: 999, overflow: 'hidden', fontSize: 12, fontWeight: '600' },
  kindTag: { backgroundColor: colors.border, color: colors.textSoft },
  title: { color: colors.text, fontSize: 22, fontWeight: '700', lineHeight: 26 },
  source: { color: colors.faint, fontSize: 12 },
  rail: { position: 'absolute', right: 14, bottom: 28 },
  railButton: { width: 52, height: 52, borderRadius: 18, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
});
