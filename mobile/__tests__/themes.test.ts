import { describe, expect, it } from '@jest/globals';
import { loadCards } from '../src/cards/loadCards';
import starter from '../src/cards/starter.json';
import { ALL_THEMES, filterByThemes, parseSelection, toggleTheme } from '../src/feed/themes';

describe('choix des thèmes', () => {
  it('connaît les 7 thèmes, dont les nouvelles techno', () => {
    expect(ALL_THEMES).toHaveLength(7);
    expect(ALL_THEMES).toContain('aeronautique');
    expect(ALL_THEMES).toContain('nouvelles-techno');
  });

  it('a des cartes de départ pour chaque thème', () => {
    const { cards } = loadCards(starter);
    for (const t of ALL_THEMES) expect(filterByThemes(cards, [t]).length).toBeGreaterThan(0);
  });

  it('ne garde que les cartes des thèmes choisis', () => {
    const { cards } = loadCards(starter);
    const only = filterByThemes(cards, ['aeronautique']);
    expect(only.every((c) => c.theme === 'aeronautique')).toBe(true);
  });

  it('désactive puis réactive un thème, dans l\'ordre habituel', () => {
    const off = toggleTheme(ALL_THEMES, 'ia');
    expect(off).not.toContain('ia');
    expect(toggleTheme(off, 'ia')).toEqual(ALL_THEMES);
  });

  it('garde toujours au moins un thème', () => {
    expect(toggleTheme(['robotique'], 'robotique')).toEqual(['robotique']);
  });

  it('relit une sélection enregistrée et ignore le reste', () => {
    expect(parseSelection('["robotique","cuisine"]')).toEqual(['robotique']);
    expect(parseSelection(null)).toEqual(ALL_THEMES);
    expect(parseSelection('pas du json')).toEqual(ALL_THEMES);
    expect(parseSelection('[]')).toEqual(ALL_THEMES);
  });
});
