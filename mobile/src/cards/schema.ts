import { z } from 'zod';

// Format unique d'une carte : voir Documents/ADR/0005, 0011 et 0016.

export const themeSchema = z.enum(['ia', 'robotique', 'electronique', 'physique', 'informatique', 'aeronautique', 'nouvelles-techno']);
export const levelSchema = z.enum(['debutant', 'intermediaire', 'avance']);

const barsDiagram = z.object({
  type: z.literal('barres'),
  intro: z.string().optional(),
  items: z.array(z.object({ label: z.string().min(1), value: z.number().min(0).max(100) })).min(2).max(6),
  unit: z.string().optional(), // « % » par défaut
  caption: z.string().optional(),
});

const formulaDiagram = z.object({
  type: z.literal('formule'),
  expression: z.string().min(1),
  legend: z.array(z.object({ symbol: z.string().min(1), meaning: z.string().min(1) })).min(1).max(5),
});

// Blocs reliés par des flèches ; `boucle` : la dernière étape ramène à la première.
const stepsDiagram = z.object({
  type: z.literal('etapes'),
  steps: z.array(z.string().min(1)).min(2).max(5),
  boucle: z.boolean().optional(),
});

const comparisonDiagram = z.object({
  type: z.literal('comparaison'),
  columns: z.array(z.object({ title: z.string().min(1), points: z.array(z.string().min(1)).min(1).max(4) })).length(2),
});

export const diagramSchema = z.discriminatedUnion('type', [barsDiagram, formulaDiagram, stepsDiagram, comparisonDiagram]);

const base = {
  id: z.string().min(1),
  theme: themeSchema,
  level: levelSchema,
  notion: z.string().min(1),
  title: z.string().min(1),
  source: z.string().min(1),
};

export const readCardSchema = z.object({
  ...base,
  kind: z.literal('lecture'),
  body: z.string().min(1),
  diagram: diagramSchema.optional(),
  exemple: z.string().optional(), // où on rencontre la notion dans la vraie vie
  analogy: z.string().optional(),
});

// Champs communs aux mini-jeux. `contexte` : facultatif ici pour les anciens lots, exigé par le générateur.
const jeu = {
  ...base,
  contexte: z.string().min(1).optional(),
  question: z.string().min(1),
  explanation: z.string().min(1),
};

export const quizCardSchema = z
  .object({
    ...jeu,
    kind: z.literal('defi'),
    choices: z.array(z.string().min(1)).min(2).max(4),
    answer: z.number().int().min(0),
  })
  .refine((c) => c.answer < c.choices.length, { message: 'answer doit désigner un des choix', path: ['answer'] });

// Tri rapide : chaque élément va dans l'une des deux catégories (aussi pour des vrai / faux).
export const sortCardSchema = z.object({
  ...jeu,
  kind: z.literal('tri'),
  categories: z.array(z.string().min(1)).length(2),
  items: z.array(z.object({ label: z.string().min(1), categorie: z.number().int().min(0).max(1), pourquoi: z.string().min(1) })).min(3).max(6),
});

// Remettre dans l'ordre : `steps` est écrit dans le bon ordre, l'appli mélange.
export const orderCardSchema = z.object({
  ...jeu,
  kind: z.literal('ordre'),
  steps: z.array(z.string().min(1)).min(3).max(5).refine((s) => new Set(s).size === s.length, { message: 'étapes en double' }),
});

// Curseur : estimer une valeur, juste à `tolerance` près.
export const sliderCardSchema = z
  .object({
    ...jeu,
    kind: z.literal('curseur'),
    min: z.number(),
    max: z.number(),
    step: z.number().positive(),
    unit: z.string(),
    answer: z.number(),
    tolerance: z.number().min(0),
  })
  // Le curseur part de min : la réponse ne doit pas déjà y être.
  .refine((c) => c.answer - c.tolerance > c.min && c.answer <= c.max, { message: 'answer doit être entre min et max, et min ne doit pas être une bonne réponse', path: ['answer'] })
  .refine((c) => Math.abs(c.min + Math.round((c.answer - c.min) / c.step) * c.step - c.answer) <= c.tolerance + 1e-9, { message: 'answer inatteignable avec ce step', path: ['step'] });

// Paires : associer chaque terme à sa définition.
export const pairsCardSchema = z.object({
  ...jeu,
  kind: z.literal('paires'),
  pairs: z
    .array(z.object({ terme: z.string().min(1), definition: z.string().min(1) }))
    .min(3)
    .max(4)
    .refine((p) => new Set(p.map((x) => x.terme)).size === p.length && new Set(p.map((x) => x.definition)).size === p.length, { message: 'termes ou définitions en double' }),
});

export const cardSchema = z.discriminatedUnion('kind', [readCardSchema, quizCardSchema, sortCardSchema, orderCardSchema, sliderCardSchema, pairsCardSchema]);

export type Card = z.infer<typeof cardSchema>;
export type ReadCard = z.infer<typeof readCardSchema>;
export type QuizCard = z.infer<typeof quizCardSchema>;
export type SortCard = z.infer<typeof sortCardSchema>;
export type OrderCard = z.infer<typeof orderCardSchema>;
export type SliderCard = z.infer<typeof sliderCardSchema>;
export type PairsCard = z.infer<typeof pairsCardSchema>;
export type Diagram = z.infer<typeof diagramSchema>;
export type Theme = z.infer<typeof themeSchema>;
