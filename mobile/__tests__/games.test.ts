import { describe, expect, it } from '@jest/globals';
import { caler, estJuste, melanger } from '../src/games';

describe('mini-jeux', () => {
  it('mélange toutes les étapes sans jamais les laisser dans le bon ordre', () => {
    for (let i = 0; i < 200; i++) {
      const m = melanger(3);
      expect([...m].sort()).toEqual([0, 1, 2]);
      expect(m).not.toEqual([0, 1, 2]);
    }
  });

  it('cale le curseur sur un cran, dans les bornes', () => {
    const e = { min: 0, max: 1, step: 0.1 };
    expect(caler(0.31, e)).toBe(0.3);
    expect(caler(-5, e)).toBe(0);
    expect(caler(5, e)).toBe(1);
    expect(caler(10, { min: 0, max: 10, step: 4 })).toBe(8);
  });

  it('accepte une réponse dans la tolérance', () => {
    expect(estJuste(0.3, 0.2, 0.1)).toBe(true);
    expect(estJuste(5, 3, 1)).toBe(false);
  });
});
