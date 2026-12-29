import { describe, expect, it, jest } from '@jest/globals';
import { alerteLots, lotAJour, lotsAGarder } from '../src/cards/remoteLots';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

describe('lots du VPS', () => {
  it('garde les plus récents, dans l\'ordre, et ignore les entrées abîmées', () => {
    const index = {
      lots: [
        { date: '2026-12-06', fichier: 'lots/2026-12-06.json' },
        { date: '2026-12-08', fichier: 'lots/2026-12-08.json' },
        { date: 42 },
        { date: '2026-12-07', fichier: 'lots/2026-12-07.json' },
      ],
    };
    expect(lotsAGarder(index, 2).map((l) => l.date)).toEqual(['2026-12-08', '2026-12-07']);
  });

  it('renvoie une liste vide pour un index illisible', () => {
    expect(lotsAGarder(null, 7)).toEqual([]);
    expect(lotsAGarder({ lots: 'non' }, 7)).toEqual([]);
  });

  it('prévient quand le lot de la nuit manque ou est incomplet', () => {
    const index = (date: string, manquantes: number) => ({ lots: [{ date, fichier: `lots/${date}.json`, manquantes }] });
    const matin = new Date(2026, 11, 8, 9, 0);
    expect(alerteLots(index('2026-12-08', 0), matin)).toBeNull();
    expect(alerteLots(index('2026-12-08', 5), matin)).toMatch(/^5 cartes n'ont pas pu/);
    expect(alerteLots(index('2026-12-07', 0), matin)).toMatch(/quota/);
    // À 5h, le lot de la veille est encore le dernier attendu.
    expect(alerteLots(index('2026-12-07', 0), new Date(2026, 11, 8, 5, 0))).toBeNull();
    expect(alerteLots({ lots: [] }, matin)).toBeNull();
  });

  it('retélécharge un lot du jour qui a grossi', () => {
    expect(lotAJour(null, 42)).toBe(false);
    expect(lotAJour('[1,2,3]', 3)).toBe(true);
    expect(lotAJour('[1,2,3]', 6)).toBe(false);
    expect(lotAJour('[1,2,3]', undefined)).toBe(true);
    expect(lotAJour('pas du json', 3)).toBe(false);
  });
});
