import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

// Haut d'un mini-jeu : la situation, puis ce qu'il faut faire.
export function Consigne({ card }: { card: { contexte?: string; question: string } }) {
  return (
    <View style={styles.consigne}>
      {card.contexte ? <Text style={styles.contexte}>{card.contexte}</Text> : null}
      <Text style={styles.question}>{card.question}</Text>
    </View>
  );
}

// Bas d'un mini-jeu terminé : le résultat et l'explication.
export function Retour({ bon, titre, texte }: { bon: boolean; titre?: string; texte: string }) {
  return (
    <View style={styles.retour} accessibilityLiveRegion="polite">
      <Text style={[styles.retourTitre, { color: bon ? colors.lime : colors.danger }]}>{titre ?? (bon ? 'Bien joué !' : 'Pas tout à fait.')}</Text>
      <Text style={styles.retourTexte}>{texte}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  consigne: { gap: 10 },
  contexte: { color: colors.textSoft, fontSize: 15, lineHeight: 22 },
  question: { color: colors.text, fontSize: 20, fontWeight: '700', lineHeight: 26 },
  retour: { backgroundColor: colors.ink, borderRadius: 16, padding: 14, gap: 4 },
  retourTitre: { fontSize: 15, fontWeight: '700' },
  retourTexte: { color: colors.textSoft, fontSize: 14, lineHeight: 20 },
});
