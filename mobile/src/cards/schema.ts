import { z } from 'zod';

// Format unique d'une carte : voir Documents/ADR/0005 et 0011.

export const themeSchema = z.enum(['ia', 'robotique', 'electronique', 'physique', 'informatique', 'aeronautique', 'nouvelles-techno']);
export const levelSchema = z.enum(['debutant', 'intermediaire', 'avance']);

const barsDiagram = z.object({
  type: z.literal('barres'),
  intro: z.string().optional(),
  items: z.array(z.object({ label: z.string().min(1), value: z.number().min(0).max(100) })).min(2).max(6),
  caption: z.string().optional(),
});

const formulaDiagram = z.object({
  type: z.literal('formule'),
  expression: z.string().min(1),
  legend: z.array(z.object({ symbol: z.string().min(1), meaning: z.string().min(1) })).min(1).max(5),
});

export const diagramSchema = z.discriminatedUnion('type', [barsDiagram, formulaDiagram]);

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
  diagram: diagramSchema,
  analogy: z.string().optional(),
});

export const quizCardSchema = z
  .object({
    ...base,
    kind: z.literal('defi'),
    question: z.string().min(1),
    choices: z.array(z.string().min(1)).min(2).max(4),
    answer: z.number().int().min(0),
    explanation: z.string().min(1),
  })
  .refine((c) => c.answer < c.choices.length, { message: 'answer doit désigner un des choix', path: ['answer'] });

export const cardSchema = z.union([readCardSchema, quizCardSchema]);

export type Card = z.infer<typeof cardSchema>;
export type ReadCard = z.infer<typeof readCardSchema>;
export type QuizCard = z.infer<typeof quizCardSchema>;
export type Diagram = z.infer<typeof diagramSchema>;
export type Theme = z.infer<typeof themeSchema>;
