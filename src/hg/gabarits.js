// Les modèles de questions des examens d'histoire-géographie : ceux de SVT, avec le préfixe hg-, plus l'histogramme et la réponse à expliquer.
import * as svt from '../svt/gabarits.js';
import { E, grand as ecrire } from '../matieres/outils.js';
import { INK, LINE, svg, texte, trait } from '../matieres/dessins.js';

// 100 000 ne doit pas se couper en fin de ligne.
export const grand = (n) => ecrire(n).replace(/\s/g, '\u00a0');
const hg = (creer) => (...a) => { const x = creer(...a); return { ...x, chapitre: x.chapitre.replace(/^svt-/, 'hg-') }; };
export const choisir = hg(svt.choisir), lettres = hg(svt.lettres), classer = hg(svt.classer), relier = hg(svt.relier), vraiFaux = hg(svt.vraiFaux), calculer = hg(svt.calculer);
// « Explique… », « Montre… » : l'élève rédige, puis choisit les idées de sa réponse.
// idees : [début de phrase, bonne suite, fausses suites, pourquoi]. p = points d'une idée. redaction : un modèle de réponse, en phrases.
export const expliquer = hg(svt.consigne);
export { tableau } from '../svt/figures.js';

// Les barres d'un histogramme : [nom, valeur]. parCm : ce que représente 1 cm.
const hauteur = (v, parCm) => Math.round((v / parCm) * 10) / 10;
export function barres(titre, lignes, parCm, unite) {
  const max = Math.max(...lignes.map(([, v]) => v / parCm)), n = Math.ceil(max), pas = 150 / n, l = 268 / lignes.length, bas = 190;
  return svg(320, 226, `${titre} : ${lignes.map(([nom, v]) => `${nom} ${grand(v)} ${unite}`).join(', ')}`, texte(160, 18, titre, { s: 14, gras: true })
    + Array.from({ length: n + 1 }, (_, i) => trait(44, bas - i * pas, 312, bas - i * pas, LINE, 1) + (n <= 8 || i % 2 === 0 ? texte(38, bas - i * pas + 5, grand(i * parCm), { a: 'end', s: n * parCm >= 1000 ? 10 : 12 }) : '')).join('')
    + lignes.map(([nom, v], i) => `<rect x="${44 + l * i + l * 0.2}" y="${bas - (v / parCm) * pas}" width="${l * 0.6}" height="${(v / parCm) * pas}" fill="#c9781a" stroke="${INK}" stroke-width="1.5"/>` + texte(44 + l * (i + 0.5), 208, nom, { s: 12 })).join('')
    + trait(44, bas, 312, bas, INK, 2) + trait(44, 34, 44, bas, INK, 2));
}
// L'élève trace sur sa feuille, compare et se note.
export const histogramme = (chapitre, points, q, titre, lignes, parCm, unite) => ({ chapitre: `hg-${chapitre}`, points, trace: true, q: `${q} Échelle : 1 cm pour ${grand(parCm)} ${unite}.`,
  s: [E('Calcule chaque hauteur', lignes.map(([nom, v]) => `${nom} : ${grand(v)} / ${grand(parCm)} ${Math.abs(hauteur(v, parCm) - v / parCm) < 1e-9 ? '=' : '≈'} ${grand(hauteur(v, parCm))} cm`), 'On divise chaque nombre par ce que représente 1 cm.'),
    E('Trace les barres', undefined, 'Toutes les barres ont la même largeur. N\'oublie ni le titre, ni l\'échelle, ni les noms.', barres(titre, lignes, parCm, unite))] });
