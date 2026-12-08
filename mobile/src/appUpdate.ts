import { expo } from '../app.json';
import { LOTS_URL } from './cards/remoteLots';

// Mises à jour de l'APK (ADR 0014) : le VPS publie version.json, l'appli propose de télécharger la nouvelle version.
export const VERSION = expo.version;

export type MiseAJour = { version: string; apk: string; notes?: string };

// Compare deux versions « 1.2.10 » partie par partie : négatif si a < b.
export function comparerVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

// La mise à jour proposée, si version.json annonce une version plus récente dont l'APK est sur notre serveur.
export function miseAJourDisponible(distant: unknown, locale = VERSION): MiseAJour | null {
  const m = distant as Partial<MiseAJour> | null;
  if (typeof m?.version !== 'string' || !/^\d+(\.\d+)*$/.test(m.version)) return null;
  if (typeof m.apk !== 'string' || !m.apk.startsWith(`${LOTS_URL}/`)) return null;
  if (comparerVersions(m.version, locale) <= 0) return null;
  return { version: m.version, apk: m.apk, notes: typeof m.notes === 'string' ? m.notes : undefined };
}

export type Verification = { maj: MiseAJour | null; erreur: boolean };

export async function verifierMiseAJour(): Promise<Verification> {
  try {
    const res = await fetch(`${LOTS_URL}/version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return { maj: null, erreur: true };
    return { maj: miseAJourDisponible(await res.json()), erreur: false };
  } catch {
    return { maj: null, erreur: true }; // hors ligne
  }
}
