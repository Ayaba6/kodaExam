import { nombre } from './generateurs.js';

// Majuscules, apostrophes, espaces et point final ne comptent pas. Les accents comptent.
export const normaliser = (s) => String(s).normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[«»"]/g, '').replace(/\s+/g, ' ').replace(/[\s.!]+$/, '').trim();
const sansAccent = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Une réponse comme elle s'écrit : 0,75 ou −2/3 quand le nombre à virgule ne s'arrête pas.
export function ecrite(v) {
  if (typeof v !== 'number') return v;
  if (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9) return Math.round(v * 100) / 100;
  for (let q = 2; q < 1000; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-9) return `${Math.round(v * q)}/${q}`;
  return v;
}

// Compare les réponses tapées aux réponses attendues.
export function verifier(ex, saisies) {
  const vals = ex.v.map((_, i) => String(saisies[i] ?? '').trim());
  if (vals.some((v) => !v)) return { etat: 'incomplet', message: ex.qcm ? 'Choisis une réponse.' : 'Remplis toutes les cases.' };
  if (ex.txt) {
    const v = normaliser(vals[0]), bons = ex.txt[0].map(normaliser);
    if (bons.includes(v)) return { etat: 'juste', message: 'Juste !' };
    return { etat: 'faux', message: bons.some((b) => sansAccent(b) === sansAccent(v)) ? 'Presque. Vérifie les accents.' : 'Pas encore. Relis la phrase ou regarde une étape.' };
  }
  const lues = vals.map((v, i) => (ex.sel?.[i] ? v : nombre(v)));
  if (lues.some((v) => typeof v === 'number' && Number.isNaN(v))) return { etat: 'illisible', message: 'Écris un nombre, par exemple −3, 12,5 ou 3/4.' };
  const juste = lues.every((v, i) => (typeof v === 'string' ? v === ex.v[i] : Math.abs(v - ex.v[i]) < 1e-9));
  if (juste) return { etat: 'juste', message: 'Juste !' };
  return { etat: 'faux', message: ex.near?.(lues) || 'Pas encore. Reprends ton calcul ou regarde une étape.' };
}
