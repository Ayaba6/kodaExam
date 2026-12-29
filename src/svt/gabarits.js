// Les modèles de questions des examens de SVT. En SVT, tout se corrige par des mots : l'élève choisit dans une liste.
// Une question : { chapitre, points, q, a, v, sel, bareme, s }. Voir pc/gabarits.js pour les mêmes noms en physique-chimie.
import { E } from '../matieres/outils.js';
import { legende, noms, numeros } from './figures.js';

const question = (chapitre, points, reste) => ({ chapitre: `svt-${chapitre}`, points, ...reste });
const LETTRES = 'abcdefghij', ordre = (l) => [...new Set(l)].sort((a, b) => a.localeCompare(b, 'fr'));
const cases = (n, p) => Array.from({ length: n }, () => [1, p]);
export const cours = (lecon, reponse, pourquoi, dessin) => [E('Rappelle-toi la leçon', undefined, lecon, dessin), E('Donne la réponse', reponse, pourquoi)];

// Quatre réponses, la bonne en premier : fabrique.js la place.
export const choisir = (chapitre, points, q, choix, lecon, pourquoi, dessin) => question(chapitre, points, { q, a: '{0}', qcm: true, sel: { 0: choix }, v: [choix[0]], s: cours(lecon, choix[0], pourquoi, dessin) });
// Les choix du vrai sujet, dans leur ordre. bonne : la lettre de la bonne réponse, « a » à « d ».
export const lettres = (chapitre, points, q, bonne, choix, lecon, pourquoi, dessin) => ({ ...choisir(chapitre, points, q, [choix['abcd'.indexOf(bonne)]], lecon, pourquoi, dessin), sel: { 0: choix }, ordre: true });
// Des lignes, et le même choix de mots pour toutes. Une ligne : [phrase, mot, pourquoi]. p = points d'une ligne.
export const classer = (chapitre, p, q, choix, lignes, dessin) => question(chapitre, p * lignes.length, {
  q, a: lignes.map(([t], i) => `${LETTRES[i]}) ${t} : {${i}}`).join('<br>'), v: lignes.map((l) => l[1]), sel: Object.fromEntries(lignes.map((_, i) => [i, choix])), bareme: cases(lignes.length, p),
  s: lignes.map(([, mot, pourquoi], i) => E(`Ligne ${LETTRES[i]}`, mot, pourquoi, i ? undefined : dessin)),
});
// « Qui suis-je ? » et mots à relier : la liste contient les bonnes réponses et des mots en trop.
export const relier = (chapitre, p, lignes, enTrop = [], q = 'Qui suis-je ? Choisis le bon mot pour chaque phrase.', dessin) => classer(chapitre, p, q, ordre([...lignes.map((l) => l[1]), ...enTrop]), lignes, dessin);
export const vraiFaux = (chapitre, p, lignes, q = 'Vrai ou faux ?') => classer(chapitre, p, q, ['Vrai', 'Faux'], lignes.map(([t, v, r]) => [t, v ? 'Vrai' : 'Faux', r]));
// Un texte à trous : [[mot]]. L'élève choisit chaque mot dans la même liste.
export function trous(chapitre, p, texte, enTrop, pourquoi, dessin) {
  const mots = [...texte.matchAll(/\[\[(.*?)\]\]/g)].map((m) => m[1]); let i = 0;
  const a = texte.replace(/\[\[.*?\]\]/g, () => `(${i + 1}) {${i++}}`), choix = ordre([...mots, ...enTrop]);
  return question(chapitre, p * mots.length, { q: 'Complète le texte avec les mots de la liste. Il y a des mots en trop.', a, v: mots, sel: Object.fromEntries(mots.map((_, k) => [k, choix])), bareme: cases(mots.length, p),
    s: [E('Lis d\'abord tout le texte', undefined, pourquoi, dessin), E('Écris les mots', mots.map((m, k) => `${k + 1} : ${m}`))] });
}
// Un dessin à annoter. titre : [le bon titre, des faux].
export function annoter(chapitre, p, fig, quels, enTrop = [], titre) {
  const l = noms(fig, quels), choix = ordre([...l, ...enTrop]), n = l.length;
  return question(chapitre, p * (n + (titre ? 1 : 0)), { q: `${titre ? 'Annote ce dessin et donne-lui un titre.' : 'Annote ce dessin.'}${numeros(fig, quels)}`,
    a: [...l.map((_, i) => `${i + 1} : {${i}}`), ...(titre ? [`Titre : {${n}}`] : [])].join('<br>'), v: [...l, ...(titre ? [titre[0]] : [])], sel: { ...Object.fromEntries(l.map((_, i) => [i, choix])), ...(titre ? { [n]: ordre(titre) } : {}) }, bareme: cases(n + (titre ? 1 : 0), p),
    s: [E('Regarde bien le dessin', titre ? titre[0] : undefined, 'Commence par ce que tu reconnais tout de suite.', legende(fig, quels)), E('Écris les noms', l.map((m, i) => `${i + 1} : ${m}`))] });
}
// Un dessin à faire sur sa feuille, puis à comparer.
export const dessiner = (chapitre, points, q, conseils, dessin, liste) => question(chapitre, points, { q: `${q} Fais-le au crayon, sur ta feuille, avec un titre et des noms.`, trace: true, s: [E('Fais le dessin', conseils, 'Un dessin de SVT est simple, propre et assez grand.'), E('Compare avec ta feuille', liste, 'Compte un point perdu pour chaque nom oublié. Le titre compte aussi.', dessin)] });
export const dessinerFig = (chapitre, points, q, conseils, fig, quels) => dessiner(chapitre, points, q, conseils, legende(fig, quels), undefined);
// Un calcul. a, v, s comme partout.
export const calculer = (chapitre, points, q, a, v, s, plus = {}) => question(chapitre, points, { q, a: [].concat(a).join('<br>'), v, s, ...plus });

// La situation d'intégration : une histoire et deux consignes. L'élève rédige sur sa feuille, puis choisit les idées de sa réponse.
const REDIGE = 'Rédige d\'abord ta réponse sur ta feuille, avec des phrases complètes.';
const phrases = (s, redaction) => ({ note: REDIGE, redaction, s });
// idees : [début de phrase, bonne suite, fausses suites, pourquoi]. p = points d'une idée.
export const consigne = (chapitre, p, q, idees, redaction, dessin) => question(chapitre, p * idees.length, { q, a: idees.map(([t], i) => `${LETTRES[i]}) ${t} : {${i}}`).join('<br>'), v: idees.map((x) => x[1]), sel: Object.fromEntries(idees.map((x, i) => [i, ordre([x[1], ...x[2]])])), bareme: cases(idees.length, p), ...phrases(idees.map(([, bon, , pourquoi], i) => E(`Idée ${LETTRES[i]}`, bon, pourquoi, i ? undefined : dessin)), redaction) });
// Des conseils à trier.
export const conseils = (chapitre, p, q, lignes, redaction) => ({ ...classer(chapitre, p, q, ['Bon conseil', 'Mauvais conseil'], lignes.map(([t, bon, r]) => [t, bon ? 'Bon conseil' : 'Mauvais conseil', r])), note: REDIGE, redaction });
