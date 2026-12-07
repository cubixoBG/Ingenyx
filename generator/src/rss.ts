import { XMLParser } from 'fast-xml-parser';

export type Article = { flux: string; titre: string; lien: string; resume: string; date: Date | null };

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' });

// Texte brut à partir d'un champ RSS/Atom (chaîne, objet avec #text, ou HTML).
function texte(v: unknown): string {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (typeof v === 'object' && '#text' in v) return texte((v as { '#text': unknown })['#text']);
  return '';
}

function lien(v: unknown): string {
  if (typeof v === 'string') return v.trim();
  const liens = Array.isArray(v) ? v : [v];
  for (const l of liens) if (l && typeof l === 'object' && 'href' in l && (!('rel' in l) || l.rel === 'alternate')) return String(l.href);
  return '';
}

// Lit un flux RSS 2.0 ou Atom.
export function lireFlux(xml: string, flux: string): Article[] {
  const doc = parser.parse(xml);
  const items = doc?.rss?.channel?.item ?? doc?.feed?.entry ?? doc?.['rdf:RDF']?.item ?? [];
  return (Array.isArray(items) ? items : [items]).map((it: Record<string, unknown>) => {
    const brute = texte(it.pubDate ?? it.published ?? it.updated ?? it['dc:date']);
    const date = brute ? new Date(brute) : null;
    return {
      flux,
      titre: texte(it.title),
      lien: lien(it.link) || texte(it.guid),
      // shortcut: résumé coupé à 1500 caractères (assez pour une carte), à revoir si les cartes manquent de matière.
      resume: texte(it.description ?? it.summary ?? it.content).slice(0, 1500),
      date: date && !Number.isNaN(date.getTime()) ? date : null,
    };
  }).filter((a) => a.titre && a.lien.startsWith('http'));
}

export async function recupererFlux(nom: string, url: string): Promise<Article[]> {
  const res = await fetch(url, { headers: { 'User-Agent': 'IngenyxBot/1.0 (lecteur RSS personnel)' }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${nom} : HTTP ${res.status}`);
  return lireFlux(await res.text(), nom);
}
