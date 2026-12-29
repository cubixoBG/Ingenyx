import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { SortCard } from '../cards/schema';
import { colors } from '../theme';
import { Consigne, Retour } from './Jeu';

// Tri rapide : un élément à la fois, à ranger dans une des deux catégories.
export function SortCardView({ card }: { card: SortCard }) {
  const [reponses, setReponses] = useState<number[]>([]);
  const n = card.items.length;
  const bonnes = reponses.filter((r, i) => r === card.items[i].categorie).length;
  const fini = reponses.length === n;
  const precedent = reponses.length ? card.items[reponses.length - 1] : null;
  const precedentBon = precedent !== null && reponses[reponses.length - 1] === precedent.categorie;

  return (
    <View style={styles.wrap}>
      <Consigne card={card} />
      {fini ? null : (
        <>
          <View style={styles.item}>
            <Text style={styles.compteur}>{reponses.length + 1} / {n}</Text>
            <Text style={styles.itemTexte}>{card.items[reponses.length].label}</Text>
          </View>
          <View style={styles.categories}>
            {card.categories.map((c, i) => (
              <Pressable key={c} accessibilityRole="button" onPress={() => setReponses([...reponses, i])} style={[styles.categorie, { borderColor: i === 0 ? colors.lime : colors.violet }]}>
                <Text style={styles.categorieTexte}>{c}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
      {precedent ? (
        <Retour bon={precedentBon} titre={`${precedentBon ? 'Oui' : 'Non'} : ${precedent.label} → ${card.categories[precedent.categorie]}`} texte={precedent.pourquoi} />
      ) : null}
      {fini ? <Retour bon={bonnes === n} titre={`${bonnes} sur ${n}`} texte={card.explanation} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  item: { minHeight: 96, borderRadius: 20, padding: 16, gap: 6, backgroundColor: colors.raised, alignItems: 'center', justifyContent: 'center' },
  compteur: { color: colors.muted, fontSize: 12 },
  itemTexte: { color: colors.text, fontSize: 18, fontWeight: '700', lineHeight: 24, textAlign: 'center' },
  categories: { flexDirection: 'row', gap: 10 },
  categorie: { flex: 1, minHeight: 56, borderRadius: 16, borderWidth: 1.5, padding: 10, alignItems: 'center', justifyContent: 'center' },
  categorieTexte: { color: colors.text, fontSize: 15, fontWeight: '600', textAlign: 'center' },
});
