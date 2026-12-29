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

  const jeu = { ...quiz, contexte: 'c' };

  it('accepte une lecture sans schéma et les anciens défis sans contexte', () => {
    const { question, choices, answer, explanation, ...base } = quiz;
    expect(loadCards([{ ...base, kind: 'lecture', body: 'b' }, { ...quiz, id: 'q2' }]).cards).toHaveLength(2);
  });

  it('rejette un curseur déjà juste au départ, hors bornes ou inatteignable', () => {
    const curseur = { ...jeu, kind: 'curseur', min: 0, max: 10, step: 1, unit: 'V', answer: 5, tolerance: 1 };
    expect(loadCards([curseur]).cards).toHaveLength(1);
    for (const faux of [{ answer: 1 }, { answer: 12 }, { answer: 5, step: 4, tolerance: 0 }]) expect(loadCards([{ ...curseur, ...faux }]).cards).toHaveLength(0);
  });

  it('rejette des étapes ou des définitions en double', () => {
    expect(loadCards([{ ...jeu, kind: 'ordre', steps: ['a', 'b', 'a'] }]).cards).toHaveLength(0);
    const pairs = ['x', 'y', 'z'].map((terme) => ({ terme, definition: 'même' }));
    expect(loadCards([{ ...jeu, kind: 'paires', pairs }]).cards).toHaveLength(0);
  });

  it('ignore une entrée qui n\'est pas une liste', () => {
    expect(loadCards({}).cards).toEqual([]);
  });
});
