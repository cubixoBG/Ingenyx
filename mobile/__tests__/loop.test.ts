import { describe, expect, it } from '@jest/globals';
import { buildLoop, cartesPassees, initialIndex, recenter } from '../src/feed/loop';

const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

describe('flux en boucle', () => {
  it('répète la liste 3 fois avec des clés uniques', () => {
    const loop = buildLoop(items);
    expect(loop).toHaveLength(9);
    expect(new Set(loop.map((l) => l.key)).size).toBe(9);
    expect(loop[3].item.id).toBe('a');
  });

  it('démarre sur la première carte de la copie du milieu', () => {
    expect(initialIndex(3)).toBe(3);
  });

  it('ne bouge pas dans la copie du milieu', () => {
    expect(recenter(3, 3)).toBeNull();
    expect(recenter(5, 3)).toBeNull();
  });

  it('ramène au milieu depuis la dernière copie, sur la même carte', () => {
    expect(recenter(6, 3)).toBe(3);
    expect(recenter(8, 3)).toBe(5);
  });

  it('ramène au milieu depuis la première copie, sur la même carte', () => {
    expect(recenter(2, 3)).toBe(5);
    expect(recenter(0, 3)).toBe(3);
  });

  it('repère les cartes quittées en avançant, pas en reculant ni en changeant de copie', () => {
    expect(cartesPassees(3, 4, 3, true)).toEqual([0]);
    expect(cartesPassees(5, 6, 3, true)).toEqual([2]);
    expect(cartesPassees(4, 3, 3, true)).toEqual([]);
    expect(cartesPassees(2, 5, 3, true)).toEqual([]);
    expect(cartesPassees(0, 3, 3, false)).toEqual([0, 1, 2]);
  });

  it('gère une liste vide', () => {
    expect(recenter(0, 0)).toBeNull();
  });
});
