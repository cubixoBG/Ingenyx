// Génère le lot de cartes du jour (ADR 0008). Usage : tsx src/generer.ts [--brouillon] [--themes=ia,physique] [--cartes=5]
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { z } from 'zod';
import type { Card, Theme } from '../../mobile/src/cards/schema.ts';
import { ARTICLES_PAR_FLUX, CARTES_PAR_THEME, FLUX_VEILLE, MODELE, PARCOURS, PRIX_ENTREE, PRIX_SORTIE } from './config.ts';
import { choisirArticles, entrelacer, sortieFondamentaux, sortieVeille, validerFondamentaux, validerVeille, type Resultat } from './lot.ts';
import { recupererFlux, type Article } from './rss.ts';

const args = process.argv.slice(2);
const option = (nom: string) => args.find((a) => a.startsWith(`--${nom}=`))?.split('=')[1];
const BROUILLON = args.includes('--brouillon');
const NB = Number(option('cartes') ?? CARTES_PAR_THEME);
const THEMES = (option('themes')?.split(',') ?? [...Object.keys(PARCOURS), 'nouvelles-techno']) as Theme[];
const PLAFOND_USD = Number(process.env.PLAFOND_MENSUEL_USD ?? 10);

const DATA = process.env.DATA_DIR ?? path.resolve('data');
const PUBLIC = path.join(DATA, 'public'); // servi en HTTPS par nginx
const PRIVE = path.join(DATA, 'prive'); // historique et dépenses, jamais servis
const aujourdhui = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }); // AAAA-MM-JJ
const mois = aujourdhui.slice(0, 7);

type Historique = { titres: Partial<Record<Theme, string[]>>; liens: string[] };
type Depenses = { mois: string; usd: number };
type Index = { lots: { date: string; fichier: string; cartes: number }[] };

async function lireJson<T>(fichier: string, defaut: T): Promise<T> {
  try {
    return JSON.parse(await readFile(fichier, 'utf8')) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return defaut;
    throw e; // fichier abîmé : on s'arrête plutôt que d'écraser l'historique
  }
}

async function ecrireJson(fichier: string, valeur: unknown) {
  await mkdir(path.dirname(fichier), { recursive: true });
  await writeFile(fichier, JSON.stringify(valeur, null, 2) + '\n');
}

const SYSTEME = `Tu écris des cartes pour Ingenyx, une appli personnelle pour apprendre l'ingénierie en swipant un flux de cartes courtes (format TikTok, pédagogie Brilliant). Le lecteur est un étudiant curieux.

Règles :
- Français. Un terme technique anglais est donné entre parenthèses à sa première apparition, par exemple « taux d'apprentissage (learning rate) ».
- Cartes courtes : un titre de quelques mots, un texte de 2 ou 3 phrases (280 caractères environ).
- Deux types :
  - "lecture" : body, diagram (type "barres" avec 2 à 6 items de valeur 0 à 100, ou type "formule" avec une expression et 1 à 5 symboles expliqués), analogy facultative. Si les chiffres des barres sont illustratifs, dis-le dans caption.
  - "defi" : QCM de 2 à 4 choix, answer = index du bon choix en partant de 0, explanation qui dit pourquoi.
- Moitié lectures, moitié défis, jamais plus de deux lectures d'affilée. Un défi porte sur une notion qu'une lecture précédente a posée.
- level : "debutant", "intermediaire" ou "avance". notion : identifiant court en kebab-case (ex. "loi-ohm").
- id : écris "x", il sera remplacé.
- N'invente aucun fait, chiffre ou référence. En cas de doute, n'écris pas la carte.`;

const client = new Anthropic();
const depenses: Depenses = { mois, usd: 0 };

async function appeler<S extends z.ZodType>(consigne: string, format: S): Promise<unknown> {
  if (depenses.usd >= PLAFOND_USD) throw new Error(`plafond mensuel atteint (${depenses.usd.toFixed(2)} $ / ${PLAFOND_USD} $)`);
  const message = await client.messages
    .stream({
      model: MODELE,
      max_tokens: 64000,
      system: SYSTEME,
      messages: [{ role: 'user', content: consigne }],
      output_config: { effort: 'medium', format: zodOutputFormat(format) },
    })
    .finalMessage();
  depenses.usd += (message.usage.input_tokens * PRIX_ENTREE + message.usage.output_tokens * PRIX_SORTIE) / 1e6;
  if (message.stop_reason !== 'end_turn') throw new Error(`réponse incomplète (stop_reason : ${message.stop_reason})`);
  const texte = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
  return JSON.parse(texte);
}

async function fondamentaux(theme: Exclude<Theme, 'nouvelles-techno'>, historique: Historique): Promise<Resultat> {
  const p = PARCOURS[theme];
  const deja = (historique.titres[theme] ?? []).slice(-150);
  const consigne = `Thème : ${p.nom}.
Progression du parcours : ${p.progression}.
Cartes déjà écrites (ne les refais pas, poursuis la progression et varie les angles) :
${deja.length ? deja.map((t) => `- ${t}`).join('\n') : '(aucune)'}

Sources autorisées : le champ source doit commencer exactement par l'une de ces références, éventuellement suivie d'un chapitre ou d'une page :
${p.sources.map((s) => `- ${s}`).join('\n')}

Écris ${NB} nouvelles cartes.`;
  return validerFondamentaux(await appeler(consigne, sortieFondamentaux), theme, p.sources, `${aujourdhui}-${theme}`);
}

async function veille(historique: Historique): Promise<Resultat> {
  const resultats = await Promise.allSettled(FLUX_VEILLE.map((f) => recupererFlux(f.nom, f.url)));
  const tous: Article[] = [];
  resultats.forEach((r, i) => (r.status === 'fulfilled' ? tous.push(...r.value) : console.warn(`Flux ignoré : ${FLUX_VEILLE[i].nom} (${r.reason})`)));
  const depuis = new Date(Date.now() - 3 * 24 * 3600 * 1000);
  const articles = choisirArticles(tous, new Set(historique.liens), depuis, ARTICLES_PAR_FLUX);
  console.log(`Veille : ${articles.length} articles candidats sur ${tous.length} lus.`);
  if (!articles.length) return { cartes: [], rejets: [] };
  const consigne = `Voici des articles récents, numérotés :

${articles.map((a, i) => `[${i}] ${a.flux} · ${a.titre}\n${a.resume}`).join('\n\n')}

Choisis jusqu'à ${NB} articles qui présentent une vraie nouveauté technique ou scientifique intéressante pour un étudiant ingénieur (pas de marketing, pas d'annonce commerciale ou financière). Pour chacun, écris une carte (lecture ou défi) qui explique la nouveauté simplement et la relie à une notion de base.
- article : le numéro de l'article.
- preuve : une phrase copiée mot pour mot du titre ou du résumé de l'article, qui appuie l'idée principale de la carte.
- carte.theme : "nouvelles-techno". carte.source : écris "x", elle sera remplie automatiquement.
- La carte ne dit rien qui ne soit pas dans le titre ou le résumé.`;
  const res = validerVeille(await appeler(consigne, sortieVeille), articles, `${aujourdhui}-techno`);
  historique.liens.push(...res.cartes.map((c) => articles.find((a) => c.source.includes(a.lien))!.lien));
  return res;
}

async function main() {
  const dossierLot = BROUILLON ? path.join(PRIVE, 'brouillons') : path.join(PUBLIC, 'lots');
  const fichierLot = path.join(dossierLot, `${aujourdhui}.json`);
  if (existsSync(fichierLot)) return console.log(`Le lot ${aujourdhui} existe déjà : rien à faire.`);

  const historique = await lireJson<Historique>(path.join(PRIVE, 'historique.json'), { titres: {}, liens: [] });
  const sauve = await lireJson<Depenses>(path.join(PRIVE, 'depenses.json'), depenses);
  if (sauve.mois === mois) depenses.usd = sauve.usd;

  const groupes: Card[][] = [];
  let echecs = 0;
  for (const theme of THEMES) {
    try {
      const res = theme === 'nouvelles-techno' ? await veille(historique) : await fondamentaux(theme, historique);
      console.log(`${theme} : ${res.cartes.length} cartes, ${res.rejets.length} rejetées.`);
      for (const r of res.rejets) console.log(`  rejet : ${r.raison}`);
      groupes.push(res.cartes);
      historique.titres[theme] = [...(historique.titres[theme] ?? []), ...res.cartes.map((c) => c.title)];
    } catch (e) {
      echecs++;
      console.error(`${theme} : échec, ${e instanceof Error ? e.message : e}`);
    }
  }

  const lot = entrelacer(groupes);
  if (lot.length) {
    await ecrireJson(fichierLot, lot);
    if (!BROUILLON) {
      const index = await lireJson<Index>(path.join(PUBLIC, 'index.json'), { lots: [] });
      index.lots = [{ date: aujourdhui, fichier: `lots/${aujourdhui}.json`, cartes: lot.length }, ...index.lots.filter((l) => l.date !== aujourdhui)];
      await ecrireJson(path.join(PUBLIC, 'index.json'), index);
      await ecrireJson(path.join(PRIVE, 'historique.json'), historique);
    }
  }
  await ecrireJson(path.join(PRIVE, 'depenses.json'), depenses);
  console.log(`Lot ${aujourdhui} : ${lot.length} cartes${BROUILLON ? ' (brouillon)' : ''}. Dépense du mois : ${depenses.usd.toFixed(3)} $ / ${PLAFOND_USD} $.`);
  if (!lot.length || echecs) process.exitCode = 1; // visible dans le log du cron
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
