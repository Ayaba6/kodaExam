// Les chapitres d'une matière pour le professeur, avec leurs leçons, même celles pas encore publiées. « cle » : la première leçon du chapitre.
import { DEBUTS, NOUVELLES, titreOrigine } from '../matieres/liste.js';

export const chapitresDe = (m) => m.groupes.map((g) => ({ t: g.c?.t ?? g.p[0], periode: m.programme?.[g.n].t, cle: g.cle, lecons: g.lecons, neuf: g.neuf }));
export const nouvelleLecon = (m) => `${DEBUTS[m.id]}-n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const propre = (t) => t.replace(/\s+/g, ' ').trim();

// Chaque changement rend une nouvelle fiche « titres-matière » ; l'ancienne n'est pas touchée.
export const ajouterLecon = (d, { id, t, dans }) => ({ ...d, ajouts: [...(d.ajouts ?? []), { id, t: propre(t), dans }] });
export const ajouterChapitre = (d, { id, t, chapitre, apres }) => ({ ...d, ajouts: [...(d.ajouts ?? []), { id, t: propre(t), chapitre: propre(chapitre), apres }] });
// Retirer la première leçon d'un nouveau chapitre : la suivante devient la première, et le chapitre reste.
export function retirer(d, id) {
  const l = d.ajouts, a = l.find((x) => x.id === id), suite = a.chapitre && l.find((x) => x.dans === id && !x.retire);
  if (!suite) return { ...d, ajouts: l.map((x) => (x === a ? { ...x, retire: true } : x)) };
  const { dans, ...tete } = suite;
  return { ...d, ajouts: l.filter((x) => x !== suite).flatMap((x) => (x === a ? [{ ...tete, chapitre: a.chapitre, apres: a.apres }, { id, t: a.t, dans: suite.id, retire: true }] : [x.dans === id ? { ...x, dans: suite.id } : x.apres === id ? { ...x, apres: suite.id } : x])) };
}
export const remettre = (d, id) => ({ ...d, ajouts: d.ajouts.map(({ retire, ...x }) => (x.id === id || !retire ? x : { ...x, retire })) });
// Un titre vide redevient le titre d'origine ; une leçon ou un chapitre ajouté garde alors le sien.
export function renommer(d, m, genre, cle, t) {
  const neuf = propre(t), champ = genre === 'lecons' ? 't' : 'chapitre';
  if (NOUVELLES[cle]) return neuf ? { ...d, ajouts: d.ajouts.map((x) => (x.id === cle ? { ...x, [champ]: neuf } : x)) } : d;
  const n = { ...d, [genre]: { ...d[genre] } };
  if (!neuf || neuf === titreOrigine(m.id, genre, cle)) delete n[genre][cle]; else n[genre][cle] = neuf;
  if (!Object.keys(n[genre]).length) delete n[genre];
  return n;
}
