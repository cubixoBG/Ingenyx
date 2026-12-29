import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { SliderCard } from '../cards/schema';
import { caler, estJuste, nombre } from '../games';
import { colors } from '../theme';
import { Consigne, Retour } from './Jeu';

// Curseur : on règle une valeur, puis on valide pour voir si l'estimation est bonne.
export function SliderCardView({ card }: { card: SliderCard }) {
  const [valeur, setValeur] = useState(card.min);
  const [valide, setValide] = useState(false);
  const [largeur, setLargeur] = useState(0);
  const depart = useRef({ x: 0, page: 0 });
  const bon = estJuste(valeur, card.answer, card.tolerance);
  const position = (v: number) => ((v - card.min) / (card.max - card.min)) * largeur;

  const bouger = (x: number) => {
    if (largeur) setValeur(caler(card.min + (x / largeur) * (card.max - card.min), card));
  };
  const cran = (sens: 1 | -1) => setValeur(caler(valeur + sens * card.step, card));

  return (
    <View style={styles.wrap}>
      <Consigne card={card} />
      <Text style={[styles.valeur, valide && { color: bon ? colors.lime : colors.danger }]}>{nombre(valeur)} {card.unit}</Text>
      <View style={styles.ligne}>
        <Pressable accessibilityRole="button" accessibilityLabel="Moins" disabled={valide} onPress={() => cran(-1)} style={styles.cran}><Text style={styles.cranTexte}>−</Text></Pressable>
        <View
          style={styles.zone}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={card.question}
          accessibilityValue={{ text: `${nombre(valeur)} ${card.unit}` }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => !valide && cran(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
          onLayout={(e) => setLargeur(e.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => !valide}
          // Le flux ne reprend pas le geste au milieu d'un réglage.
          onResponderTerminationRequest={() => false}
          onResponderGrant={(e) => {
            depart.current = { x: e.nativeEvent.locationX, page: e.nativeEvent.pageX };
            bouger(e.nativeEvent.locationX);
          }}
          onResponderMove={(e) => bouger(depart.current.x + e.nativeEvent.pageX - depart.current.page)}
        >
          <View pointerEvents="none" style={styles.piste}>
            <View style={[styles.rempli, { width: position(valeur) }]} />
          </View>
          {valide ? <View pointerEvents="none" style={[styles.repere, { left: position(card.answer) - 2 }]} /> : null}
          <View pointerEvents="none" style={[styles.pouce, { left: position(valeur) - 14 }]} />
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Plus" disabled={valide} onPress={() => cran(1)} style={styles.cran}><Text style={styles.cranTexte}>+</Text></Pressable>
      </View>
      {valide ? (
        <Retour bon={bon} titre={bon ? 'Bien joué !' : `La réponse : ${nombre(card.answer)} ${card.unit}`} texte={card.explanation} />
      ) : (
        <Pressable accessibilityRole="button" onPress={() => setValide(true)} style={styles.valider}><Text style={styles.validerTexte}>Valider</Text></Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 16 },
  valeur: { color: colors.text, fontSize: 40, fontWeight: '700', textAlign: 'center' },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  cran: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  cranTexte: { color: colors.text, fontSize: 22, fontWeight: '700' },
  zone: { flex: 1, height: 48, justifyContent: 'center' },
  piste: { height: 10, borderRadius: 5, backgroundColor: colors.borderStrong, overflow: 'hidden' },
  rempli: { height: 10, backgroundColor: colors.violet },
  pouce: { position: 'absolute', top: 10, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.lime },
  repere: { position: 'absolute', top: 4, width: 4, height: 40, borderRadius: 2, backgroundColor: colors.text },
  valider: { minHeight: 50, borderRadius: 16, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
  validerTexte: { color: colors.ink, fontSize: 16, fontWeight: '700' },
});
