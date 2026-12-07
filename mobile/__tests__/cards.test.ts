import { describe, expect, it } from '@jest/globals';
import { loadCards } from '../src/cards/loadCards';
import starter from '../src/cards/starter.json';

describe('cartes de départ', () => {
  it('sont toutes valides', () => {
    const { cards, rejected } = loadCards(starter);
    expect(rejected).toEqual([]);
    expect(cards.length).toBe(starter.length);
  });

  it('alternent lecture et défi pour chaque notion', () => {
    const { cards } = loadCards(starter);
    expect(cards.filter((c) => c.kind === 'lecture').length).toBeGreaterThan(0);
    expect(cards.filter((c) => c.kind === 'defi').length).toBeGreaterThan(0);
  });
});

describe('validation', () => {
  const quiz = {
    id: 'q', kind: 'defi', theme: 'ia', level: 'debutant', notion: 'n', title: 't', source: 's',
    question: 'Q ?', choices: ['a', 'b'], answer: 0, explanation: 'e',
  };

  it('accepte un défi correct', () => {
    expect(loadCards([quiz]).cards).toHaveLength(1);
  });

  it('rejette une réponse hors des choix', () => {
    const { cards, rejected } = loadCards([{ ...quiz, answer: 2 }]);
    expect(cards).toHaveLength(0);
    expect(rejected[0].reason).toContain('answer');
  });

  it('rejette une carte sans source', () => {
    expect(loadCards([{ ...quiz, source: '' }]).cards).toHaveLength(0);
  });

  it('rejette un thème inconnu', () => {
    expect(loadCards([{ ...quiz, theme: 'cuisine' }]).cards).toHaveLength(0);
  });

  it('rejette les id en double', () => {
    const { cards, rejected } = loadCards([quiz, quiz]);
    expect(cards).toHaveLength(1);
    expect(rejected[0].reason).toContain('double');
  });

  it('ignore une entrée qui n\'est pas une liste', () => {
    expect(loadCards({}).cards).toEqual([]);
  });
});
