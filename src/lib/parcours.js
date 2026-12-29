// Le parcours d'une matière : des parties, des leçons, puis un défi à la fin de chaque partie.
// Le cours ouvre les exercices, 3 exercices justes ouvrent la leçon suivante, le défi ouvre la partie suivante.
import { ecrire, lire } from './journal.js';

export const JUSTES = 3; // exercices justes pour finir une leçon
export const DEFI = { questions: 5, justes: 3 };
export const SAUT = { questions: 8, justes: 6 }; // pour commencer plus loin, sans aide

/* Gardé sur le téléphone : { cours: leçons dont le cours est fini, defis: défis réussis, sauts: { matière: partie où l'élève a commencé } }.
   Une partie est repérée par une leçon (la dernière pour un défi, la première pour un saut) : on peut donc en ajouter sans rien casser. */
export const MEMO_VIDE = { cours: [], defis: [], sauts: {} };
const cle = (id) => `kodaexam-parcours-${id || 'invite'}`;
export const lireMemo = (id) => { const x = lire(cle(id), null); return Array.isArray(x?.cours) && Array.isArray(x.defis) && x.sauts ? x : MEMO_VIDE; };
export const ecrireMemo = (id, x) => ecrire(cle(id), x);
export const joindreMemos = (a, b) => ({ cours: [...new Set([...a.cours, ...b.cours])], defis: [...new Set([...a.defis, ...b.defis])], sauts: { ...a.sauts, ...b.sauts } });

const plans = new Map();
// Les parties d'une matière. En maths, ce sont les chapitres du programme ; ailleurs, m.parties : [titre, nombre de chapitres].
export function parties(m) {
  if (plans.has(m.id)) return plans.get(m.id);
  let i = 0;
  const l = m.programme ? m.programme.flatMap((x) => x.chapitres.map((c) => ({ t: c.t, periode: x.t, lecons: c.lecons }))) : m.parties.map(([t, n]) => ({ t, lecons: m.chapitres.slice(i, i += n) }));
  plans.set(m.id, l);
  return l;
}

/* Où en est l'élève. Rend { parties: [{ n, t, lecons, defi, ouverte, finie, premiere }], pas, ici, finis }.
   Un pas : { type: 'lecon' | 'defi', partie, etat: 'fini' | 'ici' | 'ouvert' | 'ferme' }. « ici » : le prochain pas à faire. */
export function parcours(m, journal, memo = MEMO_VIDE) {
  const bons = {}, cours = new Set(memo.cours), defis = new Set(memo.defis);
  const touchees = new Set();
  for (const r of journal) if (r.type !== 'examen') { touchees.add(r.chapitre); if (r.reussi) bons[r.chapitre] = (bons[r.chapitre] ?? 0) + 1; }
  const l = parties(m).map((p, n) => {
    const lecons = p.lecons.map((c, rang) => ({ type: 'lecon', id: c.id, t: c.t, partie: n, rang, bons: Math.min(JUSTES, bons[c.id] ?? 0), touchee: touchees.has(c.id), cours: cours.has(c.id) || touchees.has(c.id), fini: (bons[c.id] ?? 0) >= JUSTES }));
    return { ...p, n, lecons, defi: { type: 'defi', id: `defi-${m.id}-${n}`, t: 'Défi', partie: n, cle: lecons.at(-1).id, fini: defis.has(lecons.at(-1).id) }, premiere: lecons[0].id };
  });
  // Sur un nouveau téléphone, les défis réussis sont inconnus : une leçon finie plus loin prouve que le défi est passé.
  l.forEach((p, n) => { if (p.lecons.every((x) => x.fini) && l.slice(n + 1).some((q) => q.lecons.some((x) => x.fini))) p.defi.fini = true; });
  const depart = Math.max(0, l.findIndex((p) => p.premiere === memo.sauts[m.id])), pas = l.flatMap((p) => [...p.lecons, p.defi]);
  const ici = pas.find((x) => !x.fini && x.partie >= depart) ?? pas.find((x) => !x.fini) ?? null;
  for (const x of pas) x.etat = x.fini ? 'fini' : x === ici ? 'ici' : x.partie < depart || x.touchee || (x.type === 'defi' && l[x.partie].lecons.every((y) => y.fini)) ? 'ouvert' : 'ferme';
  for (const p of l) { p.finie = p.defi.fini; p.ouverte = [...p.lecons, p.defi].some((x) => x.etat !== 'ferme'); }
  return { parties: l, pas, ici, finis: pas.filter((x) => x.fini).length };
}

// Où mène un pas : le cours d'abord, puis les exercices.
export const versPas = (m, x) => (!x ? { to: `/matiere/${m.id}/examen` } : x.type === 'defi' ? { to: `/defi/${m.id}/${x.partie + 1}` } : { to: `/chapitre/${x.id}`, state: { exos: x.cours } });

const melanger = (l, hasard) => l.map((x) => [hasard(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
// Les leçons sur lesquelles porte une série de n questions : toutes les leçons avant d'en reprendre une, et réparties sur tout le chemin.
export function repartir(lecons, n, hasard = Math.random) {
  if (lecons.length > n) return Array.from({ length: n }, (_, i) => lecons[Math.floor(((i + hasard()) * lecons.length) / n)]);
  const tour = melanger(lecons, hasard);
  return Array.from({ length: n }, (_, i) => tour[i % tour.length]);
}
