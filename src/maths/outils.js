// Écriture des nombres et des expressions, partagée par les nouveaux chapitres et l'examen type BEPC.
import { co, n, pa, rt, sg } from './generateurs.js';
import { f, net } from '../matieres/outils.js';
export { co, f, n, net, pa, rt, sg };

// Une somme bien écrite : somme([2, 'x'], [-1, 'y'], [0, '']) donne « 2x − y ».
export const somme = (...termes) => termes.filter(([c]) => c).map(([c, v], i) => {
  const signe = i ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : ''), abs = Math.abs(c);
  return signe + (abs === 1 && v ? '' : f(abs)) + v;
}).join('') || '0';
export const nonNul = (R, a, b) => { let x; do x = R(a, b); while (!x); return x; };
export const melanger = (R, liste) => { const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { const j = R(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Question à choix : la bonne réponse en premier, l'ordre est mélangé ici.
export const choix = (R, q, propositions, s) => ({ q, a: '{0}', qcm: true, sel: { 0: melanger(R, propositions) }, v: [propositions[0]], s });
// Un nombre à virgule s'il est court, une fraction sinon : 0,5 mais −2/3.
export const propre = (x) => { if (Math.abs(x * 1000 - Math.round(x * 1000)) > 1e-6) for (let q = 2; q < 100; q++) if (Math.abs(x * q - Math.round(x * q)) < 1e-9) return `${f(Math.round(x * q))}/${q}`; return f(x); };
export const point = (x, y) => `(${propre(x)} ; ${propre(y)})`;

// Trois points sur un cercle de rayon entier, deux d'entre eux formant un diamètre : ABC est rectangle au troisième.
// droit = sommet de l'angle droit, u et v = les deux autres, hyp = nom de l'hypoténuse, pts = coordonnées par nom.
const SUR_CERCLE = { 5: [[5, 0], [0, 5], [3, 4], [4, 3], [-3, 4], [-4, 3]], 10: [[10, 0], [0, 10], [6, 8], [8, 6], [-6, 8], [-8, 6]], 13: [[13, 0], [0, 13], [5, 12], [12, 5], [-5, 12], [-12, 5]] };
export function triangleRectangle(R, P) {
  const r = P([5, 5, 10, 13]), [w, z] = melanger(R, SUR_CERCLE[r]), s = P([1, -1]);
  const i = [R(-3, 4), R(-3, 4)], [droit, u, v] = melanger(R, ['A', 'B', 'C']);
  const pts = { [u]: [i[0] + w[0], i[1] + w[1]], [v]: [i[0] - w[0], i[1] - w[1]], [droit]: [i[0] + s * z[0], i[1] + s * z[1]] };
  const cote = (x, y) => [x, y].sort().join('');
  return { ...pts, pts, I: i, r, droit, hyp: cote(u, v), c1: cote(droit, u), c2: cote(droit, v) };
}
export const carre = (p, q) => (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2;
export const ligneCarre = (nom, p, q) => `${nom}² = (${n(q[0])} − ${pa(p[0])})² + (${n(q[1])} − ${pa(p[1])})² = ${(q[0] - p[0]) ** 2} + ${(q[1] - p[1]) ** 2} = ${carre(p, q)}`;
