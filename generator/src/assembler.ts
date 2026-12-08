// Vérifie les cartes écrites par la tâche de nuit et publie le lot du jour (ADR 0013).
// Usage : tsx generator/src/assembler.ts <dossier-lots> <dossier-brut>
// <dossier-brut> contient <thème>.json (un par thème écrit) et articles.json (sortie de articles.ts).
import path from 'node:path';
import type { Theme } from '../../mobile/src/cards/schema.ts';
import { ALL_THEMES } from '../../mobile/src/feed/themes.ts';
import { CARTES_PAR_THEME, PARCOURS } from './config.ts';
import { ecrireJson, lireHistorique, lireJson, type Index } from './fichiers.ts';
import { assemblerLot } from './lot.ts';
import type { Article } from './rss.ts';

const [lots, brut] = process.argv.slice(2);
if (!lots || !brut) throw new Error('Usage : assembler.ts <dossier-lots> <dossier-brut>');
const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }); // AAAA-MM-JJ

const bruts: Partial<Record<Theme, unknown>> = {};
for (const t of ALL_THEMES) {
  const v = await lireJson<unknown>(path.join(brut, `${t}.json`), undefined);
  if (v !== undefined) bruts[t] = v;
}
const articles = await lireJson<Article[]>(path.join(brut, 'articles.json'), []);
const sources = (t: Theme) => (t === 'nouvelles-techno' ? [] : PARCOURS[t].sources);
const bilan = assemblerLot(bruts, ALL_THEMES, sources, articles, date, CARTES_PAR_THEME);

for (const t of ALL_THEMES) {
  const rejets = bilan.rejets[t] ?? [];
  console.log(`${t} : ${bilan.titres[t]?.length ?? 0}/${CARTES_PAR_THEME} cartes${rejets.length ? `, ${rejets.length} rejetées` : ''}`);
  for (const r of rejets) console.log(`  rejet : ${r.raison}`);
}

if (bilan.lot.length) await ecrireJson(path.join(lots, 'lots', `${date}.json`), bilan.lot);
// L'entrée du jour est écrite même sans carte : l'appli affiche alors ce qui manque.
const index = await lireJson<Index>(path.join(lots, 'index.json'), { lots: [] });
index.lots = [
  { date, fichier: `lots/${date}.json`, cartes: bilan.lot.length, manquantes: bilan.manquantes, themesIncomplets: bilan.themesIncomplets },
  ...index.lots.filter((l) => l.date !== date),
];
await ecrireJson(path.join(lots, 'index.json'), index);

const historique = await lireHistorique(lots);
for (const t of ALL_THEMES) historique.titres[t] = [...new Set([...(historique.titres[t] ?? []), ...(bilan.titres[t] ?? [])])];
historique.liens = [...new Set([...historique.liens, ...bilan.liens])];
await ecrireJson(path.join(lots, 'historique.json'), historique);

console.log(`Lot ${date} : ${bilan.lot.length} cartes, ${bilan.manquantes} manquantes.`);
