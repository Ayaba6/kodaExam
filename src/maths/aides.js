// Petits outils des leçons du programme (trimestre1.js, trimestre2.js, trimestre3.js).
import { f, n } from './outils.js';

export const NEGATIF = 'Si un nombre est négatif, écris le signe − dans la case.';
export const FRACTION = 'Tu peux écrire une fraction, par exemple 3/4.';
// Un vecteur : la flèche au-dessus des lettres.
export const V = (x) => `<span class="vec">${x}</span>`;
export const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
export const ppcm = (a, b) => a * b / pgcd(a, b);
// p/q simplifié : « 3/4 », « −2 ».
export const fr = (p, q) => { const d = pgcd(p, q) * (q < 0 ? -1 : 1); return q / d === 1 ? n(p / d + 0) : `${n(p / d)}/${q / d}`; };
export const html = (s) => (s === '<' ? '&lt;' : s === '>' ? '&gt;' : s);
export const inverse = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
export const cm = (x) => `${f(x)} cm`;
// Les triplets de Pythagore, du plus petit côté à l'hypoténuse.
export const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]];
// Une parenthèse se ferme sur un signe : p(3, 5) donne « 3 × 5 », p(3, −5) donne « 3 × (−5) ».
export const mult = (a, b) => `${f(a)} × ${b < 0 ? `(${f(b)})` : f(b)}`;
