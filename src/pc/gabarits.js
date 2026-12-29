// Les modèles de questions des examens de physique-chimie (annales.js).
// points = barème de la question. bareme = [nombre de cases, points] pour chaque morceau noté à part. trace = à faire sur papier.
import { E } from '../matieres/outils.js';

const question = (chapitre, points, reste) => ({ chapitre: `pc-${chapitre}`, points, ...reste });
const PETITS = '₀₁₂₃₄₅₆₇₈₉';
const chiffre = (s) => +[...s].map((c) => PETITS.indexOf(c)).join('');

// Les étapes d'une question de cours, et celles d'un calcul.
export const cours = (lecon, reponse, pourquoi, dessin) => [E('Rappelle-toi la leçon', undefined, lecon, dessin), E('Donne la réponse', reponse, pourquoi)];
export const calcul = (donnees, formule, lignes, pourquoi, dessin) => [E('Relève les données', donnees, undefined, dessin), E('Choisis la formule', formule), E('Calcule', lignes, pourquoi)];

// Une réponse à choisir. La bonne est toujours la première : sujets.js la place.
export const choisir = (chapitre, points, q, choix, s) => question(chapitre, points, { q, a: '{0}', qcm: true, sel: { 0: choix }, v: [choix[0]], s });
// Les choix du vrai sujet, dans leur ordre. no : le numéro de la question sur la vraie feuille.
export const lettres = (x, ...choix) => ({ ...x, sel: { 0: choix }, ordre: true });
export const no = (place, x) => ({ ...x, place });
// Des cases à remplir. sel : { rang: [choix] } pour les cases à choisir.
export const remplir = (chapitre, points, q, a, v, s, plus = {}) => question(chapitre, points, { q, a: [].concat(a).join('<br>'), v, s, ...plus });
export const tracer = (chapitre, points, q, s) => question(chapitre, points, { q, trace: true, s });
// Vrai ou faux : [phrase, vrai ou faux, raison]. p = points de chaque phrase.
export function vraiFaux(chapitre, p, phrases, q = 'Vrai ou faux ?') {
  const v = phrases.map((x) => (x[1] ? 'Vrai' : 'Faux'));
  return question(chapitre, p * phrases.length, { q, a: phrases.map(([t], i) => `${'abcd'[i]}) ${t} : {${i}}`).join('<br>'), v, sel: Object.fromEntries(v.map((_, i) => [i, ['Vrai', 'Faux']])), bareme: v.map(() => [1, p]), s: phrases.map(([, , raison], i) => E(`Phrase ${'abcd'[i]}`, v[i], raison)) });
}

// Les atomes et la charge d'une formule : « 2 Fe₂O₃ », « Cu²⁺ », « e⁻ ».
export const atomes = (f) => { const r = {}; if (f !== 'e⁻') for (const [, e, k] of f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) r[e] = (r[e] ?? 0) + (k ? chiffre(k) : 1); return r; };
export const charge = (f) => { const m = f.match(/([²³]?)([⁺⁻])$/); return m ? ({ '²': 2, '³': 3 }[m[1]] ?? 1) * (m[2] === '⁺' ? 1 : -1) : 0; };
const total = (cote, lire) => cote.reduce((t, [k, f]) => t + k * lire(f), 0);
export const ecrireEquation = (gauche, droite) => [gauche, droite].map((c) => c.map(([k, f]) => (k > 1 ? `${k} ${f}` : f)).join(' + ')).join(' → ');
const UN = 'Écris 1 quand il n\'y a rien à mettre devant.';

// Une équation à équilibrer. gauche et droite : [nombre, formule]. lignes : comment on trouve les nombres.
// suite : des cases de plus, { a, v, sel, s, bareme }.
export function equation(chapitre, points, q, gauche, droite, lignes, suite) {
  const tout = [...gauche, ...droite], ecrit = ecrireEquation(gauche, droite), elements = [...new Set(tout.flatMap(([, f]) => Object.keys(atomes(f))))], ions = tout.some(([, f]) => charge(f));
  const faux = elements.filter((e) => total(gauche, (f) => atomes(f)[e] ?? 0) !== total(droite, (f) => atomes(f)[e] ?? 0));
  if (faux.length || total(gauche, charge) !== total(droite, charge)) throw new Error(`Équation fausse : ${ecrit}`);
  let i = 0;
  const cote = (c) => c.map(([, f]) => `{${i++}} ${f}`).join(' + '), a = `${cote(gauche)} → ${cote(droite)}`;
  const signe = (x) => (x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0');
  const s = [E('Équilibre les atomes', lignes), E('Écris l\'équation équilibrée', ecrit, 'On change les nombres devant, jamais les petits nombres.'),
    ions ? E('Vérifie les charges', [`À gauche : ${signe(total(gauche, charge))}`, `À droite : ${signe(total(droite, charge))}`], 'Le total des charges est le même des deux côtés.')
      : E('Vérifie les atomes', elements.map((e) => `${e} : ${total(gauche, (f) => atomes(f)[e] ?? 0)} à gauche, ${total(droite, (f) => atomes(f)[e] ?? 0)} à droite`))];
  const v = tout.map(([k]) => k);
  if (!suite) return question(chapitre, points, { q, a, v, note: UN, s });
  return question(chapitre, points, { q, a: `${a}<br>${suite.a.replace(/\{(\d)\}/g, (_, k) => `{${+k + v.length}}`)}`, v: [...v, ...suite.v], sel: Object.fromEntries(Object.entries(suite.sel ?? {}).map(([k, l]) => [+k + v.length, l])), bareme: [[v.length, points - suite.bareme.reduce((t, b) => t + b[1], 0)], ...suite.bareme], note: UN, s: [...s, ...suite.s] });
}

const de = (nom) => (/^[aeiouyh]/i.test(nom) ? `d'${nom}` : `de ${nom}`);
// Des masses en proportion. ligne : les masses de l'énoncé, connue et cherchee : [nom, masse de l'énoncé]. m : la masse utilisée.
export const proportion = (chapitre, points, q, a, [nomA, a1], [nomB, b1], m, dessin) => {
  const x = (m * b1) / a1, f = (y) => String(+y.toFixed(3)).replace('.', ',');
  return remplir(chapitre, points, q, a, [x], [
    E('Relève les données', [`${f(a1)} g ${de(nomA)} pour ${f(b1)} g ${de(nomB)}`, `${f(m)} g ${de(nomA)} pour x`], undefined, dessin),
    E('Fais un produit en croix', `x = ${f(m)} × ${f(b1)} / ${f(a1)}`, 'On multiplie en diagonale, puis on divise.'),
    E('Calcule', `x = ${f(m)} × ${f(b1)} / ${f(a1)} = ${f(x)} g`, `C'est la masse ${de(nomB)}.`)]);
};
