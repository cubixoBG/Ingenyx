// Liste les articles récents des flux de veille pour la tâche de nuit (ADR 0013).
// Usage : tsx generator/src/articles.ts <dossier-lots> <dossier-brut>  →  écrit <dossier-brut>/articles.json
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ARTICLES_PAR_FLUX, FLUX_VEILLE } from './config.ts';
import { lireHistorique } from './fichiers.ts';
import { choisirArticles } from './lot.ts';
import { recupererFlux, type Article } from './rss.ts';

const [lots, brut] = process.argv.slice(2);
if (!lots || !brut) throw new Error('Usage : articles.ts <dossier-lots> <dossier-brut>');

const historique = await lireHistorique(lots);
const resultats = await Promise.allSettled(FLUX_VEILLE.map((f) => recupererFlux(f.nom, f.url)));
const tous: Article[] = [];
resultats.forEach((r, i) => (r.status === 'fulfilled' ? tous.push(...r.value) : console.warn(`Flux ignoré : ${FLUX_VEILLE[i].nom} (${r.reason})`)));
const articles = choisirArticles(tous, new Set(historique.liens), new Date(Date.now() - 3 * 24 * 3600 * 1000), ARTICLES_PAR_FLUX);

await mkdir(brut, { recursive: true });
await writeFile(path.join(brut, 'articles.json'), JSON.stringify(articles.map((a, numero) => ({ numero, ...a })), null, 2) + '\n');
console.log(`${articles.length} articles candidats (sur ${tous.length} lus) dans ${path.join(brut, 'articles.json')}.`);
