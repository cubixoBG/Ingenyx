import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Theme } from '../../mobile/src/cards/schema.ts';

export type Historique = { titres: Partial<Record<Theme, string[]>>; liens: string[] };
export type EntreeIndex = { date: string; fichier: string; cartes: number; manquantes: number; themesIncomplets: Theme[] };
export type Index = { lots: EntreeIndex[] };

export async function lireJson<T>(fichier: string, defaut: T): Promise<T> {
  try {
    return JSON.parse(await readFile(fichier, 'utf8')) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return defaut;
    throw e; // fichier abîmé : on s'arrête plutôt que d'écraser l'historique
  }
}

export async function ecrireJson(fichier: string, valeur: unknown) {
  await mkdir(path.dirname(fichier), { recursive: true });
  await writeFile(fichier, JSON.stringify(valeur, null, 2) + '\n');
}

export const lireHistorique = (lots: string) => lireJson<Historique>(path.join(lots, 'historique.json'), { titres: {}, liens: [] });
