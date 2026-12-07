// Flux en boucle (ADR 0011) : la liste est répétée 3 fois et on reste dans la copie du milieu.
export const COPIES = 3;

export type LoopItem<T> = { key: string; item: T };

export function buildLoop<T extends { id: string }>(items: T[]): LoopItem<T>[] {
  const out: LoopItem<T>[] = [];
  for (let copy = 0; copy < COPIES; copy++) {
    for (const item of items) out.push({ key: `${copy}-${item.id}`, item });
  }
  return out;
}

// Index de départ : première carte de la copie du milieu.
export function initialIndex(count: number): number {
  return count;
}

// Si on s'approche d'un bord, renvoie l'index équivalent dans la copie du milieu, sinon null.
export function recenter(index: number, count: number): number | null {
  if (count === 0) return null;
  if (index < count) return index + count;
  if (index >= count * 2) return index - count;
  return null;
}
