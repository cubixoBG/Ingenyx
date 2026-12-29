import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { Card } from '../cards/schema';
import { colors, themeStyles } from '../theme';
import { OrderCardView } from './OrderCardView';
import { PairsCardView } from './PairsCardView';
import { QuizCardView } from './QuizCardView';
import { ReadCardView } from './ReadCardView';
import { SliderCardView } from './SliderCardView';
import { SortCardView } from './SortCardView';

const KIND_LABELS: Record<Card['kind'], string> = { lecture: 'À lire', defi: 'Quiz', tri: 'Tri rapide', ordre: 'Dans l\'ordre', curseur: 'À toi de régler', paires: 'Paires' };

function Contenu({ card }: { card: Card }) {
  switch (card.kind) {
    case 'lecture': return <ReadCardView card={card} />;
    case 'defi': return <QuizCardView card={card} />;
    case 'tri': return <SortCardView card={card} />;
    case 'ordre': return <OrderCardView card={card} />;
    case 'curseur': return <SliderCardView card={card} />;
    case 'paires': return <PairsCardView card={card} />;
  }
}

type Props = { card: Card; height: number; topInset: number; onNext: () => void };

// Une carte plein écran façon TikTok : contenu au centre, légende en bas à gauche, rail à droite (ADR 0011).
export function CardPage({ card, height, topInset, onNext }: Props) {
  const t = themeStyles[card.theme];
  const [zone, setZone] = useState(0);
  const [contenu, setContenu] = useState(0);
  const deborde = zone > 0 && contenu > zone + 1;
  return (
    <View style={[styles.page, { height, backgroundColor: t.cardBg, paddingTop: topInset + 64 }]}>
      {/* Une carte trop haute pour l'écran défile à l'intérieur ; sinon le geste reste au flux. */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentInner}
        nestedScrollEnabled
        scrollEnabled={deborde}
        persistentScrollbar={deborde}
        onLayout={(e) => setZone(e.nativeEvent.layout.height)}
        onContentSizeChange={(_, h) => setContenu(h)}
      >
        <Contenu card={card} />
      </ScrollView>

      <View style={styles.caption}>
        <View style={styles.tags}>
          <Text style={[styles.tag, { backgroundColor: t.bg, color: t.fg }]}>{t.label}</Text>
          <Text style={[styles.tag, styles.kindTag]}>{KIND_LABELS[card.kind]}</Text>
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
  content: { flex: 1 },
  contentInner: { flexGrow: 1, justifyContent: 'center' },
  caption: { marginTop: 14, marginRight: 64, gap: 6 },
  tags: { flexDirection: 'row', gap: 6 },
  tag: { paddingVertical: 4, paddingHorizontal: 9, borderRadius: 999, overflow: 'hidden', fontSize: 12, fontWeight: '600' },
  kindTag: { backgroundColor: colors.border, color: colors.textSoft },
  title: { color: colors.text, fontSize: 20, fontWeight: '700', lineHeight: 24 },
  source: { color: colors.faint, fontSize: 12 },
  rail: { position: 'absolute', right: 14, bottom: 28 },
  railButton: { width: 52, height: 52, borderRadius: 18, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
});
