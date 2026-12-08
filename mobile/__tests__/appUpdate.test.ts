import { describe, expect, it, jest } from '@jest/globals';
import { comparerVersions, miseAJourDisponible } from '../src/appUpdate';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

describe("mises à jour de l'APK", () => {
  it('compare les versions partie par partie', () => {
    expect(comparerVersions('1.2.10', '1.2.9')).toBeGreaterThan(0);
    expect(comparerVersions('1.0', '1.0.0')).toBe(0);
    expect(comparerVersions('0.9.9', '1.0.0')).toBeLessThan(0);
  });

  it("ne propose qu'une version plus récente, avec un APK sur notre serveur", () => {
    const apk = 'https://ingenyx.morgan-bonne.fr/ingenyx.apk';
    expect(miseAJourDisponible({ version: '1.1.0', apk, notes: 'Mini-jeux' }, '1.0.0')).toEqual({ version: '1.1.0', apk, notes: 'Mini-jeux' });
    expect(miseAJourDisponible({ version: '1.0.0', apk }, '1.0.0')).toBeNull();
    expect(miseAJourDisponible({ version: '2.0.0', apk: 'https://ailleurs.example/x.apk' }, '1.0.0')).toBeNull();
    expect(miseAJourDisponible({ version: 'deux', apk }, '1.0.0')).toBeNull();
    expect(miseAJourDisponible(null, '1.0.0')).toBeNull();
  });
});
