import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { OrderCard } from '../cards/schema';
import { melanger } from '../games';
import { colors } from '../theme';
import { Consigne, Retour } from './Jeu';

// Remettre dans l'ordre : on touche les étapes de la première à la dernière.
export function OrderCardView({ card }: { card: OrderCard }) {
  const [affichage] = useState(() => melanger(card.steps.length));
  const [placees, setPlacees] = useState(0);
  const [erreur, setErreur] = useState<number | null>(null);
  const [erreurs, setErreurs] = useState(0);
  const fini = placees === card.steps.length;

  const toucher = (etape: number) => {
    if (etape === placees) {
      setPlacees(placees + 1);
      setErreur(null);
    } else {
      setErreur(etape);
      setErreurs(erreurs + 1);
    }
  };

  return (
    <View style={styles.wrap}>
      <Consigne card={card} />
      <View style={styles.liste}>
        {affichage.map((etape) => {
          const ok = etape < placees;
          return (
            <Pressable
              key={etape}
              accessibilityRole="button"
              accessibilityState={{ disabled: ok }}
              disabled={ok}
              onPress={() => toucher(etape)}
              style={[styles.etape, ok && styles.bonne, erreur === etape && styles.mauvaise]}
            >
              <View style={[styles.numero, ok && styles.numeroOk]}>
                <Text style={styles.numeroTexte}>{ok ? etape + 1 : ''}</Text>
              </View>
              <Text style={styles.texte}>{card.steps[etape]}</Text>
            </Pressable>
          );
        })}
      </View>
      {fini ? (
        <Retour bon={erreurs === 0} titre={erreurs === 0 ? 'Bien joué !' : `Trouvé, avec ${erreurs} erreur${erreurs > 1 ? 's' : ''}.`} texte={card.explanation} />
      ) : (
        <Text style={styles.aide}>{erreur === null ? `Touche l'étape n° ${placees + 1}.` : `Pas encore celle-là. Quelle est l'étape n° ${placees + 1} ?`}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  liste: { gap: 8 },
  etape: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.raised },
  bonne: { borderColor: colors.lime, backgroundColor: '#232A10' },
  mauvaise: { borderColor: colors.danger, backgroundColor: '#2E1A14' },
  numero: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  numeroOk: { backgroundColor: colors.lime, borderColor: colors.lime },
  numeroTexte: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  texte: { flex: 1, color: colors.text, fontSize: 15, lineHeight: 20 },
  aide: { color: colors.muted, fontSize: 14 },
});
