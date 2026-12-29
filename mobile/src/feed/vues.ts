import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Card } from '../cards/schema';

// Cartes déjà vues (ADR 0017) : leurs ids, de la plus anciennement vue à la plus récente.
const KEY = 'ingenyx.vues';
const MAX = 3000; // bien plus que les 30 lots gardés

export type Onglet = 'pour-toi' | 'reviser';

// Une carte revue repasse en dernier.
export const marquer = (vues: string[], id: string): string[] => [...vues.filter((v) => v !== id), id].slice(-MAX);

// « Pour toi » : les cartes jamais vues. « Réviser » : les autres, en commençant par celles vues il y a le plus longtemps.
export function cartesDeLOnglet(cards: Card[], vues: string[], onglet: Onglet): Card[] {
  const rang = new Map(vues.map((id, i) => [id, i]));
  if (onglet === 'pour-toi') return cards.filter((c) => !rang.has(c.id));
  return cards.filter((c) => rang.has(c.id)).sort((a, b) => rang.get(a.id)! - rang.get(b.id)!);
}

export async function lireVues(): Promise<string[]> {
  try {
    const v: unknown = JSON.parse((await AsyncStorage.getItem(KEY)) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export async function enregistrerVues(vues: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(vues));
  } catch {
    // Pas grave : la carte restera simplement dans « Pour toi ».
  }
}
