import { z } from 'zod';
import { cardSchema, type Card, type Theme } from '../../mobile/src/cards/schema.ts';
import type { Article } from './rss.ts';

// Formats demandés au modèle (sortie structurée). Chaque carte est revalidée une par une ensuite.
export const sortieFondamentaux = z.object({ cartes: z.array(cardSchema) });
export const sortieVeille = z.object({
  cartes: z.array(z.object({ article: z.number().int(), preuve: z.string(), carte: cardSchema })),
});

export type Rejet = { raison: string; carte?: unknown };
export type Resultat = { cartes: Card[]; rejets: Rejet[] };

function liste(brut: unknown): unknown[] {
  const cartes = (brut as { cartes?: unknown })?.cartes;
  return Array.isArray(cartes) ? cartes : [];
}

function valider(carte: unknown, id: string, theme: Theme, source?: string): Card | Rejet {
  const avecIds = { ...(carte as object), id, theme, ...(source ? { source } : {}) };
  const r = cardSchema.safeParse(avecIds);
  if (!r.success) return { raison: r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '), carte };
  return r.data;
}

const estRejet = (x: Card | Rejet): x is Rejet => 'raison' in x;

// Cartes de cours : la source doit commencer par une référence de la liste blanche (Documents/sources.md).
export function validerFondamentaux(brut: unknown, theme: Theme, sources: string[], prefixeId: string): Resultat {
  const res: Resultat = { cartes: [], rejets: [] };
  liste(brut).forEach((carte, i) => {
    const v = valider(carte, `${prefixeId}-${i + 1}`, theme);
    if (estRejet(v)) return void res.rejets.push(v);
    if (!sources.some((s) => v.source.startsWith(s))) return void res.rejets.push({ raison: `source hors liste : ${v.source}`, carte });
    res.cartes.push(v);
  });
  return res;
}

const normaliser = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

// Cartes de veille : la source est remplie par le script, jamais par le modèle, et la « preuve »
// doit être une phrase copiée de l'article : sinon la carte affirme peut-être autre chose que la source.
export function validerVeille(brut: unknown, articles: Article[], prefixeId: string): Resultat {
  const res: Resultat = { cartes: [], rejets: [] };
  const utilises = new Set<number>();
  liste(brut).forEach((item, i) => {
    const { article, preuve, carte } = (item ?? {}) as { article?: unknown; preuve?: unknown; carte?: unknown };
    const a = typeof article === 'number' ? articles[article] : undefined;
    if (!a) return void res.rejets.push({ raison: `article inconnu : ${String(article)}`, carte });
    if (utilises.has(article as number)) return void res.rejets.push({ raison: `article déjà utilisé : ${a.titre}`, carte });
    const p = typeof preuve === 'string' ? normaliser(preuve) : '';
    if (p.length < 20 || !normaliser(`${a.titre} ${a.resume}`).includes(p)) {
      return void res.rejets.push({ raison: `preuve absente de l'article : ${String(preuve)}`, carte });
    }
    const arxiv = a.flux.startsWith('arXiv') ? ' · prépublication non relue par des pairs' : '';
    const v = valider(carte, `${prefixeId}-${i + 1}`, 'nouvelles-techno', `${a.flux}, « ${a.titre} » (${a.lien})${arxiv}`);
    if (estRejet(v)) return void res.rejets.push(v);
    utilises.add(article as number);
    res.cartes.push(v);
  });
  return res;
}

// Mélange les thèmes dans le lot : une carte de chaque thème à tour de rôle.
export function entrelacer(groupes: Card[][]): Card[] {
  const out: Card[] = [];
  const max = Math.max(0, ...groupes.map((g) => g.length));
  for (let i = 0; i < max; i++) for (const g of groupes) if (g[i]) out.push(g[i]);
  return out;
}

export type Bilan = { lot: Card[]; manquantes: number; themesIncomplets: Theme[]; rejets: Partial<Record<Theme, Rejet[]>>; titres: Partial<Record<Theme, string[]>>; liens: string[] };

// Valide les cartes écrites pour chaque thème (undefined : thème pas écrit, par exemple quota épuisé)
// et compte celles qui manquent pour atteindre `parTheme`.
export function assemblerLot(
  bruts: Partial<Record<Theme, unknown>>,
  themes: Theme[],
  sources: (t: Theme) => string[],
  articles: Article[],
  date: string,
  parTheme: number,
): Bilan {
  const bilan: Bilan = { lot: [], manquantes: 0, themesIncomplets: [], rejets: {}, titres: {}, liens: [] };
  const groupes: Card[][] = [];
  for (const theme of themes) {
    const brut = bruts[theme];
    const res: Resultat = brut === undefined ? { cartes: [], rejets: [] }
      : theme === 'nouvelles-techno' ? validerVeille(brut, articles, `${date}-techno`)
      : validerFondamentaux(brut, theme, sources(theme), `${date}-${theme}`);
    const cartes = res.cartes.slice(0, parTheme);
    groupes.push(cartes);
    if (res.rejets.length) bilan.rejets[theme] = res.rejets;
    bilan.titres[theme] = cartes.map((c) => c.title);
    if (theme === 'nouvelles-techno') bilan.liens = articles.filter((a) => cartes.some((c) => c.source.includes(a.lien))).map((a) => a.lien);
    if (cartes.length < parTheme) {
      bilan.manquantes += parTheme - cartes.length;
      bilan.themesIncomplets.push(theme);
    }
  }
  bilan.lot = entrelacer(groupes);
  return bilan;
}

// Garde les articles récents, pas encore utilisés, et au plus `parFlux` par flux.
export function choisirArticles(articles: Article[], dejaVus: Set<string>, depuis: Date, parFlux: number): Article[] {
  const compte = new Map<string, number>();
  return articles.filter((a) => {
    if (dejaVus.has(a.lien) || (a.date && a.date < depuis)) return false;
    const n = compte.get(a.flux) ?? 0;
    if (n >= parFlux) return false;
    compte.set(a.flux, n + 1);
    return true;
  });
}
