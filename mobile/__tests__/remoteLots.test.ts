import { describe, expect, it, jest } from '@jest/globals';
import { lotsAGarder } from '../src/cards/remoteLots';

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
    expect(lotsAGarder(null)).toEqual([]);
    expect(lotsAGarder({ lots: 'non' })).toEqual([]);
  });
});
