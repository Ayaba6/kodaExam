// Outils pour écrire les exercices des matières.
import { METHODES } from './methodes.js';

// Q : question à choix. La bonne réponse est TOUJOURS la première ; l'ordre est mélangé à l'affichage.
export const Q = (q, choix, s) => ({ q, choix, s });
// T : réponse à écrire. reponses = toutes les formes acceptées, la plus attendue en premier.
export const T = (q, reponses, s, a = '{0}') => ({ q, reponses, s, a });
// C : question de cours, avec les mots importants de l'énoncé et un dessin facultatif.
export const C = (mots, q, choix, s, dessin) => ({ q, choix, s, mots, dessin });
// Cette question suit la deuxième méthode du chapitre.
export const autre = (item) => ({ ...item, m: 1 });

function preparer(id, item, R, mots = item.mots) {
  const { etapes } = METHODES[id][item.m ?? 0], reponse = item.reponses?.[0] ?? item.choix[0], fin = item.s.at(-1);
  // « mots » : question de cours. L'élève part des mots de l'énoncé, puis de la leçon.
  const textes = mots ? [E(etapes[0], `« ${mots} »`, 'Souligne-les dans la question.'), E(etapes[1], undefined, item.s.slice(0, -1).join('<br>'), item.dessin)] : item.s.slice(0, -1).map((t, i) => E(etapes[i], undefined, t, i ? item.dessin : undefined));
  const pareil = (t) => t.replace(/[.!?\s]+$/, '');
  const s = [...textes, E(etapes[textes.length], reponse, pareil(fin) === pareil(reponse) ? undefined : fin)];
  if (item.reponses) return { q: item.q, a: item.a, txt: { 0: item.reponses }, v: [item.reponses[0]], s };
  const choix = [...item.choix];
  for (let i = choix.length - 1; i > 0; i--) { const j = R(0, i); [choix[i], choix[j]] = [choix[j], choix[i]]; }
  return { q: item.q, a: '{0}', qcm: true, sel: { 0: choix }, v: [item.choix[0]], s };
}

// Tire une question au hasard dans une liste. mots = les mots importants de chaque question, dans le même ordre.
export const banque = (id, liste, mots) => (R) => { const i = R(0, liste.length - 1); return preparer(id, liste[i], R, mots?.[i]); };

// Nombre écrit à la française, sans les erreurs d'arrondi de l'ordinateur.
export const f = (x) => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
// Même chose, avec un espace entre les milliers.
export const grand = (x) => f(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const net = (x) => +x.toFixed(6);

// Une étape de correction : ce qu'on fait, le calcul (une ligne ou plusieurs), pourquoi en une phrase courte, et un dessin.
export const E = (faire, calcul, pourquoi, dessin) => ({ faire, calcul: [].concat(calcul ?? []), pourquoi, dessin });

// Un calcul avec une formule, toujours en quatre étapes. Chaque partie : [lignes, pourquoi, dessin].
export const calculer = (connais, formule, isole, resultat) => [E('Note ce que tu connais', ...connais), E('Écris la formule', ...formule), E('Isole ce que tu cherches', ...isole), E('Remplace et calcule', ...resultat)];
// Rien à isoler : ce qu'on cherche est déjà seul dans la formule.
export const seul = (x) => [`La formule donne déjà ${x}`, 'Rien à changer.'];
