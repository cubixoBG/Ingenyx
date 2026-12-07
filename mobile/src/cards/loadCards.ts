import { cardSchema, type Card } from './schema';

export type LoadResult = { cards: Card[]; rejected: { index: number; reason: string }[] };

// Valide chaque carte : une carte invalide est écartée, jamais corrigée en silence.
export function loadCards(raw: unknown): LoadResult {
  const list = Array.isArray(raw) ? raw : [];
  const cards: Card[] = [];
  const rejected: LoadResult['rejected'] = [];
  const seen = new Set<string>();
  list.forEach((item, index) => {
    const parsed = cardSchema.safeParse(item);
    if (!parsed.success) {
      rejected.push({ index, reason: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') });
    } else if (seen.has(parsed.data.id)) {
      rejected.push({ index, reason: `id en double : ${parsed.data.id}` });
    } else {
      seen.add(parsed.data.id);
      cards.push(parsed.data);
    }
  });
  return { cards, rejected };
}
