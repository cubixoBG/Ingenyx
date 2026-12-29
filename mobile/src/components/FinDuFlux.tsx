import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Onglet } from '../feed/vues';
import { colors } from '../theme';

type Props = { onglet: Onglet; aReviser: boolean; onChanger: (o: Onglet) => void };

// Écran affiché quand un onglet n'a plus (ou pas encore) de cartes.
export function FinDuFlux({ onglet, aReviser, onChanger }: Props) {
  const pourToi = onglet === 'pour-toi';
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{pourToi ? 'Tu as tout vu !' : 'Rien à réviser pour l\'instant'}</Text>
      <Text style={styles.texte}>
        {pourToi ? 'De nouvelles cartes arrivent chaque nuit. Vérifie aussi que tous tes thèmes sont activés.' : 'Les cartes que tu as vues dans « Pour toi » arrivent ici.'}
      </Text>
      {!pourToi || aReviser ? (
        <Pressable accessibilityRole="button" onPress={() => onChanger(pourToi ? 'reviser' : 'pour-toi')} style={styles.bouton}>
          <Text style={styles.boutonTexte}>{pourToi ? 'Réviser les cartes vues' : 'Voir les nouvelles cartes'}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 14 },
  titre: { color: colors.text, fontSize: 24, fontWeight: '700', textAlign: 'center' },
  texte: { color: colors.textSoft, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  bouton: { minHeight: 50, borderRadius: 16, paddingHorizontal: 20, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  boutonTexte: { color: colors.ink, fontSize: 16, fontWeight: '700' },
});
