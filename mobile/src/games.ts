// Petites fonctions des mini-jeux (ADR 0016), séparées de l'affichage pour être testées.

// Indices 0..n-1 mélangés, jamais dans l'ordre de départ (sinon le jeu est déjà résolu).
export function melanger(n: number, hasard: () => number = Math.random): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return n > 1 && out.every((v, i) => v === i) ? [...out.slice(1), out[0]] : out;
}

type Echelle = { min: number; max: number; step: number };

// Valeur du curseur la plus proche de `brute`, sur un cran et dans les bornes.
export function caler(brute: number, { min, max, step }: Echelle): number {
  const crans = Math.min(Math.floor((max - min) / step + 1e-9), Math.max(0, Math.round((brute - min) / step)));
  return Number((min + crans * step).toFixed(6)); // évite 0,30000000000000004
}

export const estJuste = (valeur: number, reponse: number, tolerance: number) => Math.abs(valeur - reponse) <= tolerance + 1e-9;

export const nombre = (v: number) => String(v).replace('.', ',');
