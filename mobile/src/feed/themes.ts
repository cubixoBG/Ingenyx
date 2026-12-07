import type { Card, Theme } from '../cards/schema';
import { themeSchema } from '../cards/schema';

export const ALL_THEMES: Theme[] = [...themeSchema.options];

export function filterByThemes(cards: Card[], selected: Theme[]): Card[] {
  return cards.filter((c) => selected.includes(c.theme));
}

// Active ou désactive un thème. Il en reste toujours au moins un, sinon le flux serait vide.
export function toggleTheme(selected: Theme[], theme: Theme): Theme[] {
  if (selected.includes(theme)) {
    return selected.length > 1 ? selected.filter((t) => t !== theme) : selected;
  }
  return ALL_THEMES.filter((t) => t === theme || selected.includes(t));
}

// Relit une sélection enregistrée ; ignore les thèmes inconnus et retombe sur « tous » si rien d'utilisable.
export function parseSelection(raw: string | null): Theme[] {
  if (!raw) return ALL_THEMES;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return ALL_THEMES;
    const valid = ALL_THEMES.filter((t) => value.includes(t));
    return valid.length ? valid : ALL_THEMES;
  } catch {
    return ALL_THEMES;
  }
}
