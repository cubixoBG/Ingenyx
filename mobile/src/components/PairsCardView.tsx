import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PairsCard } from '../cards/schema';
import { melanger } from '../games';
import { colors } from '../theme';
import { Consigne, Retour } from './Jeu';

// Paires : toucher un terme à gauche, puis sa définition à droite.
export function PairsCardView({ card }: { card: PairsCard }) {
  const [droite] = useState(() => melanger(card.pairs.length));
  const [choisi, setChoisi] = useState<number | null>(null);
  const [trouvees, setTrouvees] = useState<number[]>([]);
  const [erreur, setErreur] = useState<number | null>(null);
  const [erreurs, setErreurs] = useState(0);
  const fini = trouvees.length === card.pairs.length;

  const associer = (definition: number) => {
    if (choisi === null) return;
    if (definition === choisi) {
      setTrouvees([...trouvees, definition]);
      setChoisi(null);
      setErreur(null);
    } else {
      setErreur(definition);
      setErreurs(erreurs + 1);
    }
  };
  const aide = choisi === null ? 'Touche un mot à gauche.' : erreur !== null ? 'Ce n\'est pas ça. Essaie une autre définition.' : 'Touche maintenant sa définition à droite.';

  return (
    <View style={styles.wrap}>
      <Consigne card={card} />
      <View style={styles.colonnes}>
        <View style={styles.gauche}>
          {card.pairs.map((p, i) => {
            const ok = trouvees.includes(i);
            return (
              <Pressable key={i} accessibilityRole="button" accessibilityState={{ disabled: ok, selected: choisi === i }} disabled={ok} onPress={() => { setChoisi(i); setErreur(null); }} style={[styles.case, choisi === i && styles.choisi, ok && styles.bonne]}>
                <Text style={styles.terme}>{ok ? `${trouvees.indexOf(i) + 1}. ` : ''}{p.terme}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.droite}>
          {droite.map((i) => {
            const ok = trouvees.includes(i);
            return (
              <Pressable key={i} accessibilityRole="button" accessibilityState={{ disabled: ok }} disabled={ok} onPress={() => associer(i)} style={[styles.case, ok && styles.bonne, erreur === i && styles.mauvaise]}>
                <Text style={styles.definition}>{ok ? `${trouvees.indexOf(i) + 1}. ` : ''}{card.pairs[i].definition}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      {fini ? (
        <Retour bon={erreurs === 0} titre={erreurs === 0 ? 'Bien joué !' : `Trouvé, avec ${erreurs} erreur${erreurs > 1 ? 's' : ''}.`} texte={card.explanation} />
      ) : (
        <Text style={styles.aide}>{aide}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  colonnes: { flexDirection: 'row', gap: 10 },
  gauche: { flex: 2, gap: 8 },
  droite: { flex: 3, gap: 8 },
  case: { flex: 1, minHeight: 60, justifyContent: 'center', padding: 10, borderRadius: 14, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.raised },
  choisi: { borderColor: colors.violet, backgroundColor: '#2E1A4F' },
  bonne: { borderColor: colors.lime, backgroundColor: '#232A10' },
  mauvaise: { borderColor: colors.danger, backgroundColor: '#2E1A14' },
  terme: { color: colors.text, fontSize: 14, fontWeight: '700' },
  definition: { color: colors.text, fontSize: 13, lineHeight: 18 },
  aide: { color: colors.muted, fontSize: 14 },
});
