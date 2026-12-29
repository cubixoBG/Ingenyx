import AsyncStorage from '@react-native-async-storage/async-storage';

// Lots générés chaque nuit sur le VPS (ADR 0008), gardés sur le téléphone pour marcher hors ligne.
export const LOTS_URL = 'https://ingenyx.morgan-bonne.fr';
// On télécharge les 7 derniers lots, et on garde 30 jours ceux déjà là pour l'onglet « Réviser » (ADR 0017).
export const LOTS_TELECHARGES = 7;
export const LOTS_GARDES = 30;
const PREFIX = 'ingenyx.lot.';

type Index = { lots: { date: string; fichier: string; cartes?: number; manquantes?: number }[] };

// Les lots à garder, du plus récent au plus ancien.
export function lotsAGarder(index: unknown, n: number): Index['lots'] {
  const lots = (index as Index)?.lots;
  if (!Array.isArray(lots)) return [];
  return lots
    .filter((l) => typeof l?.date === 'string' && typeof l?.fichier === 'string')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}

const jour = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Message à afficher si le lot de la nuit manque ou est incomplet (quota de l'abonnement Claude dépassé, ADR 0013).
// Le lot est écrit vers 3h : avant 7h, on juge encore celui de la veille.
export function alerteLots(index: unknown, maintenant: Date): string | null {
  const [dernier] = lotsAGarder(index, 1);
  if (!dernier) return null;
  const attendu = new Date(maintenant);
  if (maintenant.getHours() < 7) attendu.setDate(attendu.getDate() - 1);
  if (dernier.date < jour(attendu)) return 'Pas de nouvelles cartes cette nuit : le quota Claude était sans doute dépassé.';
  const n = dernier.manquantes ?? 0;
  if (n > 0) return `${n} carte${n > 1 ? 's' : ''} n'${n > 1 ? 'ont' : 'a'} pas pu être faite${n > 1 ? 's' : ''} cette nuit (pas assez d'articles à raconter, ou quota Claude dépassé).`;
  return null;
}

// Un lot en cache est à jour s'il a autant de cartes que l'index l'annonce (un second passage du jour le complète).
export function lotAJour(cache: string | null, cartes?: number): boolean {
  if (cache === null) return false;
  if (typeof cartes !== 'number') return true;
  try {
    const lot: unknown = JSON.parse(cache);
    return Array.isArray(lot) && lot.length === cartes;
  } catch {
    return false;
  }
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

// Télécharge les nouveaux lots et oublie les trop vieux. Renvoie si le cache a changé, et l'alerte éventuelle.
export async function synchroniserLots(): Promise<{ change: boolean; alerte: string | null }> {
  let change = false;
  try {
    const res = await fetch(`${LOTS_URL}/index.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return { change, alerte: null };
    const index: unknown = await res.json();
    const alerte = alerteLots(index, new Date());
    const garder = lotsAGarder(index, LOTS_GARDES);
    if (!garder.length) return { change, alerte };
    const cles = garder.map((l) => PREFIX + l.date);
    const existantes = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PREFIX));
    for (const lot of garder.slice(0, LOTS_TELECHARGES)) {
      if (lotAJour(await AsyncStorage.getItem(PREFIX + lot.date), lot.cartes)) continue;
      // Le cache HTTP d'Android ignore `cache: 'no-store'` : le nombre de cartes dans l'adresse force la nouvelle version.
      const r = await fetch(`${LOTS_URL}/${lot.fichier}?v=${lot.cartes ?? ''}`, { cache: 'no-store' });
      if (!r.ok) continue;
      await AsyncStorage.setItem(PREFIX + lot.date, await r.text());
      change = true;
    }
    const perimes = existantes.filter((k) => !cles.includes(k));
    if (perimes.length) {
      await AsyncStorage.multiRemove(perimes);
      change = true;
    }
    return { change, alerte };
  } catch {
    return { change, alerte: null }; // hors ligne : on garde ce qu'on a
  }
}
