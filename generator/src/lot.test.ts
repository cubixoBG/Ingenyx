import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assemblerLot, choisirArticles, entrelacer, validerFondamentaux, validerVeille } from './lot.ts';
import { lireFlux, type Article } from './rss.ts';

const defi = (source: string) => ({
  id: 'x', kind: 'defi', theme: 'ia', level: 'debutant', notion: 'gradient', title: 'Le pas',
  question: 'Que règle le taux d\'apprentissage ?', choices: ['La taille du pas', 'Le nombre de couches'], answer: 0,
  explanation: 'Il fixe la taille de chaque pas de descente.', source,
});

test('fondamentaux : garde les cartes valides, rejette les sources hors liste et les réponses impossibles', () => {
  const brut = { cartes: [defi('Dive into Deep Learning (d2l.ai), chap. 3'), defi('Un blog au hasard'), { ...defi('Dive into Deep Learning (d2l.ai)'), answer: 5 }] };
  const res = validerFondamentaux(brut, 'ia', ['Dive into Deep Learning (d2l.ai)'], '2026-12-08-ia');
  assert.equal(res.cartes.length, 1);
  assert.equal(res.cartes[0].id, '2026-12-08-ia-1');
  assert.equal(res.rejets.length, 2);
});

test('fondamentaux : le thème et l\'id viennent du script, pas du modèle', () => {
  const res = validerFondamentaux({ cartes: [{ ...defi('MDN Web Docs'), theme: 'physique' }] }, 'informatique', ['MDN Web Docs'], 'p');
  assert.equal(res.cartes[0].theme, 'informatique');
});

const article: Article = { flux: 'arXiv cs.AI', titre: 'A new optimizer', lien: 'https://arxiv.org/abs/1', resume: 'We propose an optimizer that halves training time on ImageNet.', date: null };

test('veille : la preuve doit venir de l\'article, la source est remplie par le script', () => {
  const brut = {
    cartes: [
      { article: 0, preuve: 'We propose an optimizer that halves training time', carte: defi('x') },
      { article: 0, preuve: 'We propose an optimizer that halves training time', carte: defi('x') },
      { article: 1, preuve: 'n\'importe quoi de suffisamment long', carte: defi('x') },
    ],
  };
  const autre = { ...article, lien: 'https://arxiv.org/abs/2' };
  const res = validerVeille(brut, [article, autre], 't');
  assert.equal(res.cartes.length, 1);
  assert.equal(res.cartes[0].theme, 'nouvelles-techno');
  assert.match(res.cartes[0].source, /arxiv\.org\/abs\/1.*non relue/);
  assert.deepEqual(res.rejets.map((r) => r.raison.split(' :')[0]), ['article déjà utilisé', 'preuve absente de l\'article']);
});

test('entrelacer alterne les thèmes', () => {
  const c = (id: string) => ({ id }) as never;
  assert.deepEqual(entrelacer([[c('a1'), c('a2')], [c('b1')]]).map((x: { id: string }) => x.id), ['a1', 'b1', 'a2']);
});

test('choisirArticles écarte les vieux, les déjà vus et limite par flux', () => {
  const depuis = new Date('2026-12-01');
  const a = (lien: string, date: string | null, flux = 'F') => ({ ...article, flux, lien, date: date ? new Date(date) : null });
  const res = choisirArticles([a('1', '2026-12-05'), a('2', '2026-11-01'), a('3', null), a('4', '2026-12-05'), a('5', '2026-12-05', 'G')], new Set(['3']), depuis, 1);
  assert.deepEqual(res.map((x) => x.lien), ['1', '5']);
});

test('lireFlux lit le RSS et l\'Atom', () => {
  const rss = '<rss><channel><item><title>T1</title><link>https://a/1</link><description>&lt;p&gt;Résumé&lt;/p&gt;</description><pubDate>Mon, 07 Dec 2026 10:00:00 GMT</pubDate></item></channel></rss>';
  const atom = '<feed><entry><title>T2</title><link rel="alternate" href="https://b/2"/><summary>S</summary><updated>2026-12-07T10:00:00Z</updated></entry></feed>';
  const [r] = lireFlux(rss, 'R');
  assert.equal(r.lien, 'https://a/1');
  assert.equal(r.resume, 'Résumé');
  assert.ok(r.date);
  assert.equal(lireFlux(atom, 'A')[0].lien, 'https://b/2');
});

test('assemblerLot compte les cartes manquantes et les thèmes pas écrits', () => {
  const sources = () => ['MDN Web Docs'];
  const bruts = { ia: { cartes: [defi('MDN Web Docs'), defi('MDN Web Docs'), defi('MDN Web Docs')] }, informatique: { cartes: [defi('MDN Web Docs'), defi('MDN Web Docs')] } };
  const bilan = assemblerLot(bruts, ['ia', 'informatique', 'physique'], sources, [], '2026-12-08', 2);
  assert.equal(bilan.lot.length, 4); // 2 par thème au plus
  assert.equal(bilan.manquantes, 2); // physique pas écrit
  assert.deepEqual(bilan.themesIncomplets, ['physique']);
  assert.deepEqual(bilan.lot.map((c) => c.theme), ['ia', 'informatique', 'ia', 'informatique']);
});
