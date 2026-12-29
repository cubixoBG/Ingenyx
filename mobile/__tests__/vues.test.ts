import { describe, expect, it, jest } from '@jest/globals';
import type { Card } from '../src/cards/schema';
import { cartesDeLOnglet, enregistrerVues, lireVues, marquer } from '../src/feed/vues';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const cartes = ['a', 'b', 'c'].map((id) => ({ id }) as Card);
const ids = (c: Card[]) => c.map((x) => x.id);

describe('cartes vues', () => {
  it('passent de « Pour toi » à « Réviser », la plus anciennement vue d\'abord', () => {
    const vues = marquer(marquer([], 'c'), 'a');
    expect(ids(cartesDeLOnglet(cartes, vues, 'pour-toi'))).toEqual(['b']);
    expect(ids(cartesDeLOnglet(cartes, vues, 'reviser'))).toEqual(['c', 'a']);
  });

  it('une carte revue repasse en dernier, sans doublon', () => {
    expect(marquer(['a', 'b'], 'a')).toEqual(['b', 'a']);
  });

  it('survivent à un redémarrage', async () => {
    expect(await lireVues()).toEqual([]);
    await enregistrerVues(['a']);
    expect(await lireVues()).toEqual(['a']);
  });
});
