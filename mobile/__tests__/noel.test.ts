import { expect, test } from '@jest/globals';
import { periodeDesFetes } from '../src/components/Noel';

test('le décor des fêtes va du 1er décembre au 6 janvier', () => {
  expect(periodeDesFetes(new Date(2026, 11, 1))).toBe(true);
  expect(periodeDesFetes(new Date(2027, 0, 6))).toBe(true);
  expect(periodeDesFetes(new Date(2027, 0, 7))).toBe(false);
  expect(periodeDesFetes(new Date(2026, 10, 30))).toBe(false);
});
