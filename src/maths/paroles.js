// Ce que le prof dit à chaque étape. Les phrases de chaque matière arrivent avec son lot : voir matieres/lots.js.
import { COMMUN, PAROLES, RETIENS } from '../matieres/lots.js';
import { matiereDe } from '../matieres/liste.js';

export function finDe(id, titres, texte = '') {
  const maths = matiereDe(id)?.id === 'maths' || !matiereDe(id), regles = RETIENS[id];
  const lu = !maths && regles?.find(([motif]) => motif.test(`${titres.join(' ')} ${texte}`))?.[1];
  const libre = titres.includes('Trouve ce qu\'il faut calculer') && 'on cherche d\'abord ce qu\'il faut calculer, et on finit par une phrase';
  const mot = lu || libre || (maths && regles?.find(([motif]) => titres.some((t) => motif.test(t)))?.[1]);
  return `C'est fini.${mot ? ` Retiens bien : ${mot}.` : ''} Maintenant, refais-le seul sur ta feuille.`;
}

// « 6 × 4 = 24 » se dit « 6 fois 4, ça fait 24 » : seulement quand un vrai calcul donne un nombre.
export function parler(ligne) {
  const m = ligne.split(' = '), avant = m.at(-2)?.replace(/^.* : /, '').replace(/⟦|⟧/g, '');
  if (m.length < 2 || !/^−?\d[\d ]*(,\d+)?( ?(cm|m)[²³]?| F|°| ?%| unités| minutes| (?:N|k?g|k?J|k?W|kWh|V|A|Ω|δ|L|°C|m\/s|s|h))?\.?$/.test(m.at(-1)) || !/^[^\p{L}]*$/u.test(avant) || !/ [+−×/] |√/.test(avant)) return ligne;
  return `${m.slice(0, -1).join(' = ')}, ça fait ${m.at(-1)}`;
}

export const cleDe = (titre) => titre.replace(/point [A-Z]$/, 'point @').replace(/\d+/g, '#');
export function paroleDe(id, titre) {
  const matiere = matiereDe(id)?.id ?? 'maths', commun = COMMUN[matiere], cle = cleDe(titre);
  if (matiere === 'francais' && titre.startsWith('«')) return commun['«'];
  const p = PAROLES[id]?.[cle] ?? commun[cle];
  return typeof p === 'string' ? [p] : p;
}

// Les phrases d'une étape : { avant, lignes, apres }. Sans parole écrite, on garde les mots de la correction.
// « libre » : une correction écrite par un professeur, sans nos phrases toutes prêtes.
export function parolesEtape(id, titre, l, p, d, libre) {
  const [avant = `${titre}.`, lignes = [], apres] = (libre ? null : paroleDe(id, titre)) ?? [], c = { l, p, d, t: titre }, dire = (x) => (typeof x === 'function' ? x(c) : x);
  const phrase = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);
  return { avant: dire(avant), lignes: l.map((x, k) => phrase(typeof lignes[k] === 'function' ? lignes[k](x) : (lignes[k] ?? '$').replace(/\.$/, '').replace('$', () => parler(x)))), apres: apres === undefined ? p : dire(apres) };
}
