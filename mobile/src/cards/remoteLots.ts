import AsyncStorage from '@react-native-async-storage/async-storage';

// Lots générés chaque nuit sur le VPS (ADR 0008), gardés sur le téléphone pour marcher hors ligne.
export const LOTS_URL = 'https://ingenyx.morgan-bonne.fr';
// shortcut: on ne garde que les 7 derniers lots (~1 000 cartes) faute de suivi des cartes vues ; à revoir en phase 3.
export const LOTS_GARDES = 7;
const PREFIX = 'ingenyx.lot.';

type Index = { lots: { date: string; fichier: string }[] };

// Les lots à garder, du plus récent au plus ancien.
export function lotsAGarder(index: unknown, n = LOTS_GARDES): Index['lots'] {
  const lots = (index as Index)?.lots;
  if (!Array.isArray(lots)) return [];
  return lots
    .filter((l) => typeof l?.date === 'string' && typeof l?.fichier === 'string')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}

// Cartes brutes des lots déjà téléchargés, les plus récentes d'abord (validées ensuite par loadCards).
export async function lotsEnCache(): Promise<unknown[]> {
  try {
    const cles = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PREFIX)).sort().reverse();
    const paires = await AsyncStorage.multiGet(cles);
    return paires.flatMap(([, v]) => {
      try {
        const lot: unknown = JSON.parse(v ?? '[]');
        return Array.isArray(lot) ? lot : [];
      } catch {
        return [];
      }
    });
  } catch {
    return [];
  }
}

// Télécharge les nouveaux lots et oublie les trop vieux. Renvoie true si le cache a changé.
export async function synchroniserLots(): Promise<boolean> {
  try {
    const res = await fetch(`${LOTS_URL}/index.json`, { cache: 'no-store' });
    if (!res.ok) return false;
    const garder = lotsAGarder(await res.json());
    if (!garder.length) return false;
    const cles = garder.map((l) => PREFIX + l.date);
    const existantes = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PREFIX));
    let change = false;
    for (const lot of garder) {
      if (existantes.includes(PREFIX + lot.date)) continue;
      const r = await fetch(`${LOTS_URL}/${lot.fichier}`);
      if (!r.ok) continue;
      await AsyncStorage.setItem(PREFIX + lot.date, await r.text());
      change = true;
    }
    const perimes = existantes.filter((k) => !cles.includes(k));
    if (perimes.length) {
      await AsyncStorage.multiRemove(perimes);
      change = true;
    }
    return change;
  } catch {
    return false; // hors ligne : on garde ce qu'on a
  }
}
