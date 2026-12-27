// Programme de 3e, 2e trimestre : polynômes, Thalès, repère, droites, angles, trigonométrie, fonctions rationnelles, systèmes.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé. Textes et méthodes dans textes.js.
// Contenu à faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { choix, co, f, melanger, n, net, nonNul, pa, point, rt, sg, somme } from './outils.js';
import { cm, FRACTION, fr, html, mult, NEGATIF, pgcd, TRIPLETS, V } from './aides.js';

const bin = (a, b) => somme([a, 'x'], [b, '']), parenthese = (a, b) => `(${bin(a, b)})`;
const deuxDecimales = (x) => Math.round(x * 100) / 100, rad = (a) => a * Math.PI / 180;
const cos = (a) => deuxDecimales(Math.cos(rad(a))), sin = (a) => deuxDecimales(Math.sin(rad(a))), tan = (a) => deuxDecimales(Math.tan(rad(a)));
const calculAxB = (a, x, b) => `${mult(a, x)}${b ? ` ${sg(b)}` : ''} = ${n(a * x + b)}`;
const vecteur = (nom, a, b) => [`x : ${n(b[0])} − ${pa(a[0])} = ${n(b[0] - a[0])}`, `y : ${n(b[1])} − ${pa(a[1])} = ${n(b[1] - a[1])}`, `${V(nom)}${point(b[0] - a[0], b[1] - a[1])}`];
const petit = (R, m = 5) => { let x, y; do { x = R(-m, m); y = R(-m, m); } while (!x || !y); return [x, y]; };

export const PROGRAMME_2 = [
  { id: 'reduire-ordonner', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      let t, A, B, C; do { t = [[nonNul(R, -6, 6), 'x²'], [nonNul(R, -6, 6), 'x²'], [nonNul(R, -9, 9), 'x'], [nonNul(R, -9, 9), 'x'], [nonNul(R, -9, 9), ''], [nonNul(R, -9, 9), '']]; [A, B, C] = ['x²', 'x', ''].map((k) => t.filter((z) => z[1] === k).reduce((s, z) => s + z[0], 0)); } while (!A || !B || !C);
      const e = melanger(R, t), garde = (k) => e.filter((z) => z[1] === k), groupe = (k) => `${somme(...garde(k))} = ${somme([garde(k)[0][0] + garde(k)[1][0], k])}`;
      return { q: `Réduis et ordonne P(x) = ${somme(...e)}. Commence par la plus grande puissance de x.`, a: 'P(x) = {0} x² + {1} x + {2}', note: NEGATIF, v: [A, B, C], s: [
        E('Regroupe les x²', groupe('x²'), 'Garde bien le signe devant chaque terme.'), E('Regroupe les x', groupe('x'), 'Un x² et un x ne s\'additionnent pas.'), E('Regroupe les nombres', groupe('')),
        E('Écris dans l\'ordre', `P(x) = ${somme([A, 'x²'], [B, 'x'], [C, ''])}`, 'D\'abord x², puis x, puis le nombre.')] };
    }
    if (cas === 1) {
      let a, b, c, d; do { a = R(1, 5); b = nonNul(R, -7, 7); c = R(1, 5); d = nonNul(R, -7, 7); } while (!(a * d + b * c) || (a === c && Math.abs(b) === Math.abs(d)));
      const X = (k) => somme([k, 'x']);
      return { q: `Développe, réduis et ordonne ${parenthese(a, b)}${parenthese(c, d)}.`, a: '{0} x² + {1} x + {2}', note: NEGATIF, v: [a * c, a * d + b * c, b * d], near: (v) => (v[0] === a * c && v[2] === b * d ? 'Le début et la fin sont bons. Recalcule les deux termes en x.' : ''), s: [
        E('Fais les quatre produits', [`${X(a)} × ${X(c)} = ${somme([a * c, 'x²'])}`, `${X(a)} × ${pa(d)} = ${X(a * d)}`, `${n(b)} × ${X(c)} = ${X(b * c)}`, `${mult(b, d)} = ${n(b * d)}`], 'Une case du tableau pour chaque produit.', dessin.produit([X(a), sg(b)], [X(c), sg(d)], [somme([a * c, 'x²']), X(b * c), X(a * d), n(b * d)])),
        E('Regroupe les x', `${somme([a * d, 'x'], [b * c, 'x'])} = ${X(a * d + b * c)}`, 'Ces deux cases se ressemblent.'),
        E('Écris dans l\'ordre', somme([a * c, 'x²'], [a * d + b * c, 'x'], [b * d, '']), 'D\'abord x², puis x, puis le nombre.')] };
    }
    const a = nonNul(R, -4, 4), b = nonNul(R, -6, 6), c = nonNul(R, -9, 9), k = nonNul(R, -4, 4), r = a * k * k + b * k + c;
    return { q: `P(x) = ${somme([a, 'x²'], [b, 'x'], [c, ''])}. Calcule P(${n(k)}).`, a: `P(${n(k)}) = {0}`, note: NEGATIF, v: [r], near: (v) => (k < 0 && v[0] === -a * k * k + b * k + c ? `Attention : (${n(k)})² est positif.` : ''), s: [
      E('Remplace x par le nombre', `P(${n(k)}) = ${n(a)} × ${pa(k)}² ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${pa(k)} ${sg(c)}`, k < 0 ? 'Un nombre négatif se met entre parenthèses.' : 'Devant x, il y a une multiplication cachée.'),
      E('Calcule le carré', `${pa(k)}² = ${k * k}`, 'Le carré passe avant la multiplication.'),
      E('Calcule les produits', [`${mult(a, k * k)} = ${n(a * k * k)}`, `${mult(b, k)} = ${n(b * k)}`]),
      E('Additionne et réponds', `P(${n(k)}) = ${n(a * k * k)} ${sg(b * k)} ${sg(c)} = ${n(r)}`)] };
  } },
  { id: 'factoriser', g(R, P) {
    const cas = R(0, 3);
    if (cas === 0) {
      let a, b, c, d, e, g, s; do { a = R(1, 4); b = nonNul(R, -7, 7); c = R(1, 5); d = nonNul(R, -7, 7); e = R(1, 5); g = nonNul(R, -7, 7); s = P([1, -1]); } while (!(c + s * e) || !(d + s * g) || pgcd(a, b) > 1 || pgcd(c + s * e, d + s * g) > 1 || (c === a && d === b) || (e === a && g === b) || c + s * e === 1);
      const F = parenthese(a, b), u = c + s * e, w = d + s * g, op = s > 0 ? '+' : '−';
      return { q: `Factorise ${F}${parenthese(c, d)} ${op} ${F}${parenthese(e, g)}.`, a: `${F} ( {0} x + {1} )`, note: NEGATIF, v: [u, w], near: (v) => (s < 0 && v[0] === u && v[1] === d + g ? 'Attention : le signe − change tous les signes de la parenthèse.' : ''), s: [
        E('Trouve le facteur commun', `${F} est dans les deux termes`, 'C\'est la parenthèse qui se répète.'),
        E('Mets-le devant', `${F}[${parenthese(c, d)} ${op} ${parenthese(e, g)}]`, 'Dans le crochet, on met ce qui reste.'),
        E('Réduis le crochet', [somme([c, 'x'], [d, ''], [s * e, 'x'], [s * g, '']), `Il reste ${bin(u, w)}`], s < 0 ? 'Le signe − change tous les signes de la parenthèse.' : 'Les x avec les x, les nombres avec les nombres.'),
        E('Écris la réponse', `${F}${parenthese(u, w)}`, 'C\'est un produit : c\'est bien factorisé.')] };
    }
    if (cas === 1) {
      const a = R(1, 6), b = R(1, 9), s = P([1, -1]), e = `${somme([a * a, 'x²'], [2 * a * b * s, 'x'], [b * b, ''])}`;
      return { q: `Factorise ${e}.`, a: '( {0} x + {1} )²', note: NEGATIF, v: [a, s * b], near: (v) => (v[0] === a && v[1] === -s * b ? 'Regarde le signe du terme en x.' : ''), s: [
        E('Reconnais la forme', s > 0 ? 'A² + 2AB + B² = (A + B)²' : 'A² − 2AB + B² = (A − B)²', 'Trois termes, avec un carré à chaque bout.'),
        E('Trouve A et B', [`${somme([a * a, 'x²'])} = (${co(a)}x)², donc A = ${co(a)}x`, `${b * b} = ${b}², donc B = ${b}`]),
        E('Vérifie 2AB', `2 × ${co(a)}x × ${b} = ${2 * a * b}x`, 'C\'est bien le terme du milieu.'),
        E('Écris la réponse', `${e} = (${co(a)}x ${sg(s * b)})²`, 'Vérifie avec le tableau.', dessin.produit([`${co(a)}x`, sg(s * b)], [`${co(a)}x`, sg(s * b)], [`${co(a * a)}x²`, somme([s * a * b, 'x']), somme([s * a * b, 'x']), b * b]))] };
    }
    if (cas === 2) {
      let c, k; do { c = nonNul(R, -9, 9); k = R(1, 9); } while (Math.abs(c) === k);
      return { q: `Factorise (x ${sg(c)})² − ${k * k}. Écris le plus petit nombre dans la première case.`, a: '(x + {0})(x + {1})', note: NEGATIF, v: [c - k, c + k], near: (v) => (v[0] === c + k && v[1] === c - k ? 'C\'est juste. Écris le plus petit nombre d\'abord.' : ''), s: [
        E('Reconnais la forme', 'A² − B² = (A − B)(A + B)', 'Un carré moins un carré.'),
        E('Trouve A et B', [`A = x ${sg(c)}`, `${k * k} = ${k}², donc B = ${k}`]),
        E('Remplace A et B', `(x ${sg(c)} − ${k})(x ${sg(c)} + ${k})`),
        E('Écris la réponse', [`${n(c)} − ${k} = ${n(c - k)}`, `${n(c)} + ${k} = ${n(c + k)}`, `(x ${sg(c - k)})(x ${sg(c + k)})`], 'On réduit chaque parenthèse.')] };
    }
    let k, a, b; do { k = R(2, 6); a = R(1, 5); b = nonNul(R, -7, 7); } while (pgcd(a, b) > 1);
    return { q: `Factorise le plus possible ${somme([k * a, 'x²'], [k * b, 'x'])}.`, a: '{0} x ( {1} x + {2} )', note: NEGATIF, v: [k, a, b], near: (v) => (v[0] * v[1] === k * a && v[0] * v[2] === k * b ? 'C\'est juste, mais on peut sortir un nombre plus grand.' : ''), s: [
      E('Trouve le facteur commun', [`${k * a} = ${k} × ${a} et ${Math.abs(k * b)} = ${k} × ${Math.abs(b)}`, `Facteur commun : ${k}x`], 'Le plus grand nombre qui divise les deux, et un x.'),
      E('Mets-le devant', `${k}x × ${co(a)}x ${b < 0 ? '−' : '+'} ${k}x × ${Math.abs(b)}`, 'On écrit chaque terme avec ce facteur.'),
      E('Écris la réponse', `${k}x${parenthese(a, b)}`, 'Développe dans ta tête pour vérifier.')] };
  } },

  { id: 'thales-papillon', g(R, P) {
    const [m, N] = P([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), k = R(2, 4), t = R(2, 5), AM = k * m, AB = k * N, cote = P(['MN', 'BC', 'AN', 'AC']);
    const MN = m * t, BC = N * t, base = cote.length && ['MN', 'BC'].includes(cote), [haut, bas] = base ? ['MN', 'BC'] : ['AN', 'AC'], petitCote = cote === haut, x = petitCote ? MN : BC, connu = petitCote ? BC : MN, nomConnu = petitCote ? bas : haut;
    const L = { AM: cm(AM), AB: cm(AB), [cote]: '?', [nomConnu]: cm(connu) }, inutile = base ? 'AN et AC' : 'MN et BC';
    return { q: `Les droites (BM) et (CN) se coupent en A, et (MN) est parallèle à (BC). AM = ${AM} cm, AB = ${AB} cm et ${nomConnu} = ${connu} cm. Calcule ${cote}.${dessin.papillon(L)}`, a: `${cote} = {0} cm`, v: [x], s: [
      E('Vérifie les conditions', ['(BM) et (CN) se coupent en A', '(MN) est parallèle à (BC)'], 'Écris-les toujours sur ta copie.'),
      E('Écris les trois rapports égaux', 'AM / AB = AN / AC = MN / BC', 'Le triangle rouge en haut, le grand en bas.', dessin.papillon(L)),
      E('Garde les deux rapports utiles', petitCote ? `${AM} / ${AB} = ${haut} / ${connu}` : `${AM} / ${AB} = ${connu} / ${bas}`, `${inutile} ne servent pas ici.`),
      E('Fais le produit en croix', petitCote ? `${cote} = ${AM} × ${connu} / ${AB}` : `${cote} = ${AB} × ${connu} / ${AM}`, 'On multiplie en diagonale, puis on divise.'),
      E('Calcule et réponds', petitCote ? `${cote} = ${AM * connu} / ${AB} = ${x} cm` : `${cote} = ${AB * connu} / ${AM} = ${x} cm`)] };
  } },
  { id: 'thales-reciproque', g(R, P) {
    const [p, q] = P([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 4]]); let i, j; do { i = R(1, 5); j = R(1, 5); } while (i === j);
    const oui = !!R(0, 1), AM = p * i, AB = q * i, AC = q * j, AN = p * j + (oui ? 0 : p * j + 1 < AC ? 1 : -1), dedans = R(0, 1);
    if (!AN) return this.g(R, P);
    const L = { AM: cm(AM), AB: cm(AB), AN: cm(AN), AC: cm(AC) };
    return { q: `${dedans ? 'M est sur [AB] et N est sur [AC].' : 'Les droites (BM) et (CN) se coupent en A. A est entre B et M, et entre C et N.'} AM = ${AM} cm, AB = ${AB} cm, AN = ${AN} cm et AC = ${AC} cm. Les droites (MN) et (BC) sont-elles parallèles ?`, a: 'AM / AB = {0}<br>AN / AC = {1}<br>(MN) et (BC) {2} parallèles', sel: { 2: ['sont', 'ne sont pas'] }, note: FRACTION, v: [AM / AB, AN / AC, oui ? 'sont' : 'ne sont pas'], s: [
      E('Vérifie l\'ordre des points', dedans ? 'M est sur [AB] et N est sur [AC]' : 'A est entre B et M, et entre C et N', 'Les points sont placés dans le même ordre.', dedans ? dessin.thales() : dessin.papillon(L)),
      E('Calcule le premier rapport', `AM / AB = ${AM} / ${AB} = ${fr(AM, AB)}`, 'Simplifie la fraction.'),
      E('Calcule le deuxième rapport', `AN / AC = ${AN} / ${AC} = ${fr(AN, AC)}`, 'Petit côté en haut, grand côté en bas.'),
      E('Compare, puis conclus', [`${fr(AM, AB)} ${oui ? '=' : '≠'} ${fr(AN, AC)}`, `(MN) ${oui ? 'est' : 'n\'est pas'} parallèle à (BC)`], oui ? 'C\'est la réciproque du théorème de Thalès.' : 'Les rapports sont différents.')] };
  } },
  { id: 'partage-segment', g(R, P) {
    let p, q; do { q = R(3, 7); p = R(1, q - 1); } while (pgcd(p, q) > 1);
    const u = R(1, 6), L = q * u, inverse = R(0, 2) === 0;
    if (inverse) return { q: `M est un point de [AB]. On sait que AM = ${p}/${q} de AB, et que AM = ${p * u} cm. Calcule AB, puis MB.`, a: 'AB = {0} cm<br>MB = {1} cm', v: [L, L - p * u], s: [
      E('Partage le segment', `[AB] a ${q} parts égales`, `Le bas de la fraction : ${q}.`, dessin.partage(q, p)),
      E('Place le point M', `AM prend ${p} part${p > 1 ? 's' : ''}`, `Le haut de la fraction : ${p}.`),
      E('Calcule une part', `${p * u} / ${p} = ${u} cm`, 'On connaît AM : on divise par ses parts.'),
      E('Calcule et réponds', [`AB = ${q} × ${u} = ${L} cm`, `MB = ${L} − ${p * u} = ${L - p * u} cm`])] };
    return { q: `[AB] mesure ${L} cm. On place le point M sur [AB] tel que AM = ${p}/${q} de AB. Calcule AM, puis MB.`, a: 'AM = {0} cm<br>MB = {1} cm', v: [p * u, L - p * u], s: [
      E('Partage le segment', `[AB] a ${q} parts égales`, 'Avec le compas, on reporte la même longueur.', dessin.partage(q, p)),
      E('Place le point M', `AM prend ${p} part${p > 1 ? 's' : ''}`, 'Les droites parallèles partagent [AB] : c\'est Thalès.'),
      E('Calcule une part', `${L} / ${q} = ${u} cm`),
      E('Calcule et réponds', [`AM = ${p} × ${u} = ${p * u} cm`, `MB = ${L} − ${p * u} = ${L - p * u} cm`])] };
  } },

  { id: 'orthogonaux', g(R, P) {
    const cas = R(0, 2), oui = !!R(0, 1);
    const lignes = (u, v) => [`${mult(u[0], v[0])} = ${n(u[0] * v[0])}`, `${mult(u[1], v[1])} = ${n(u[1] * v[1])}`];
    if (cas === 1) {
      let a, b, c, m; do { [a, b] = petit(R); c = nonNul(R, -9, 9); m = -a * c / b; } while (!Number.isInteger(m) || Math.abs(m) > 12 || Math.abs(b) < 2);
      return { q: `On donne ${V('u')}${point(a, b)} et ${V('v')}(${n(c)} ; m). Trouve m pour que ${V('u')} et ${V('v')} soient orthogonaux.`, a: 'm = {0}', note: NEGATIF, v: [m], near: (v) => (v[0] === -m ? 'Regarde le signe.' : ''), s: [
        E('Écris la condition', `${mult(a, c)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} × m = 0`, 'x × x\' + y × y\' = 0'),
        E('Range et réduis', `${n(b)}m = ${n(-a * c)}`, `${mult(a, c)} = ${n(a * c)}. Il change de côté.`),
        E('Divise pour trouver m', `m = ${n(-a * c)} / ${pa(b)} = ${n(m)}`)] };
    }
    if (cas === 0) {
      let u, v, d; do { u = petit(R); const k = P([1, 2, -1, -2]); v = [-u[1] * k, u[0] * k]; if (!oui) v[R(0, 1)] += P([1, -1, 2]); d = u[0] * v[0] + u[1] * v[1]; } while (!v[0] || !v[1] || (d === 0) !== oui);
      return { q: `Dans un repère orthonormé, on donne ${V('u')}${point(...u)} et ${V('v')}${point(...v)}. Ces vecteurs sont-ils orthogonaux ?`, a: 'x × x\' + y × y\' = {0}<br>Les vecteurs {1} orthogonaux', sel: { 1: ['sont', 'ne sont pas'] }, note: NEGATIF, v: [d, oui ? 'sont' : 'ne sont pas'], s: [
        E('Multiplie les x, puis les y', lignes(u, v), 'Les x ensemble, les y ensemble.'), E('Additionne les deux produits', `${n(u[0] * v[0])} ${sg(u[1] * v[1])} = ${n(d)}`),
        E('Conclus', `${V('u')} et ${V('v')} ${oui ? 'sont' : 'ne sont pas'} orthogonaux`, oui ? 'La somme est 0 : ils forment un angle droit.' : 'La somme n\'est pas 0.')] };
    }
    let A, B, C, ab, ac, d; do { A = [R(-3, 3), R(-3, 3)]; ab = petit(R, 4); const k = P([1, -1]); ac = [-ab[1] * k, ab[0] * k]; if (!oui) ac[R(0, 1)] += P([1, -1]); B = [A[0] + ab[0], A[1] + ab[1]]; C = [A[0] + ac[0], A[1] + ac[1]]; d = ab[0] * ac[0] + ab[1] * ac[1]; } while (!ac[0] || !ac[1] || (d === 0) !== oui);
    return { q: `Dans un repère orthonormé, on donne A${point(...A)}, B${point(...B)} et C${point(...C)}. Les droites (AB) et (AC) sont-elles perpendiculaires ?`, a: `${V('AB')} ( {0} ; {1} )<br>${V('AC')} ( {2} ; {3} )<br>(AB) et (AC) {4} perpendiculaires`, sel: { 4: ['sont', 'ne sont pas'] }, note: NEGATIF, v: [...ab, ...ac, oui ? 'sont' : 'ne sont pas'], s: [
      E('Calcule les coordonnées de AB', vecteur('AB', A, B), 'Arrivée moins départ.'), E('Calcule les coordonnées de AC', vecteur('AC', A, C)),
      E('Multiplie les x, puis les y', lignes(ab, ac), 'Les x ensemble, les y ensemble.'), E('Additionne les deux produits', `${n(ab[0] * ac[0])} ${sg(ab[1] * ac[1])} = ${n(d)}`),
      E('Conclus', oui ? '(AB) et (AC) sont perpendiculaires' : '(AB) et (AC) ne sont pas perpendiculaires', oui ? 'La somme est 0 : l\'angle en A est droit.' : 'La somme n\'est pas 0.', dessin.repere({ A, B, C }, [['A', 'B', 'var(--red)'], ['A', 'C']]))] };
  } },
  { id: 'quadrilatere', g(R, P) {
    const cas = R(0, 2), A = [R(-4, 4), R(-4, 4)];
    if (cas === 0) {
      let B; do B = [R(-8, 8), R(-8, 8)]; while (A[0] === B[0] || A[1] === B[1]);
      const I = [0, 1].map((i) => (A[i] + B[i]) / 2), l = (i) => `(${n(A[i])} ${sg(B[i])}) / 2 = ${n(A[i] + B[i])} / 2 = ${f(I[i])}`;
      return { q: `On donne A${point(...A)} et B${point(...B)}. Calcule les coordonnées du milieu I de [AB].`, a: 'I ( {0} ; {1} )', note: NEGATIF, v: I, near: (v) => (v[0] === (B[0] - A[0]) / 2 ? 'Pour un milieu, on additionne. On ne soustrait pas.' : ''), s: [
        E('Calcule le x du milieu', l(0), 'C\'est la moyenne des deux x.'), E('Calcule le y du milieu', l(1), 'C\'est la moyenne des deux y.'), E('Écris la réponse', `I${point(...I)}`, 'I est juste entre A et B.', dessin.repere({ A, B, I }, [['A', 'B']]))] };
    }
    const base = () => { let u; do u = petit(R, 4); while (Math.abs(u[0]) === Math.abs(u[1])); return u; };
    if (cas === 1) {
      let u, w; do { u = petit(R, 4); w = petit(R, 4); } while (!(u[0] * w[1] - u[1] * w[0]));
      const B = [A[0] + u[0], A[1] + u[1]], D = [A[0] + w[0], A[1] + w[1]], C = [B[0] + w[0], B[1] + w[1]];
      return { q: `On donne A${point(...A)}, B${point(...B)} et C${point(...C)}. Trouve le point D tel que ABCD soit un parallélogramme.`, a: 'D ( {0} ; {1} )', note: NEGATIF, v: D, near: (v) => (v[0] === C[0] + u[0] && v[1] === C[1] + u[1] ? 'C\'est le vecteur DC qui est égal à AB, pas CD.' : ''), s: [
        E('Traduis avec des vecteurs', `${V('AB')} = ${V('DC')}`, 'Attention à l\'ordre : DC, et pas CD.'),
        E('Calcule les coordonnées de AB', vecteur('AB', A, B), 'Arrivée moins départ.'),
        E('Trouve les coordonnées de D', [`x : ${n(C[0])} − ${pa(u[0])} = ${n(D[0])}`, `y : ${n(C[1])} − ${pa(u[1])} = ${n(D[1])}`], `D, c'est C moins le vecteur ${V('AB')}.`),
        E('Écris la réponse', `D${point(...D)}`, 'On vérifie sur la figure.', dessin.repere({ A, B, C, D }, [['A', 'B', 'var(--red)'], ['D', 'C', 'var(--red)'], ['B', 'C'], ['A', 'D']]))] };
    }
    const nature = R(0, 3), u = base(), z = P([1, -1]); let w;
    if (nature === 0) w = [-u[1] * z, u[0] * z]; else if (nature === 1) { const g = pgcd(u[0], u[1]); w = [-u[1] / g * z, u[0] / g * z]; if (g === 1) w = w.map((x) => 2 * x); } else if (nature === 2) w = [u[1] * z, u[0] * z]; else do w = petit(R, 4); while (!(u[0] * w[1] - u[1] * w[0]) || u[0] * w[0] + u[1] * w[1] === 0 || u[0] ** 2 + u[1] ** 2 === w[0] ** 2 + w[1] ** 2);
    const B = [A[0] + u[0], A[1] + u[1]], D = [A[0] + w[0], A[1] + w[1]], C = [B[0] + w[0], B[1] + w[1]], AB2 = u[0] ** 2 + u[1] ** 2, AD2 = w[0] ** 2 + w[1] ** 2, ps = u[0] * w[0] + u[1] * w[1];
    const noms = ['un carré', 'un rectangle', 'un losange', 'un parallélogramme, sans plus'];
    return choix(R, `Dans un repère orthonormé, on donne A${point(...A)}, B${point(...B)}, C${point(...C)} et D${point(...D)}. ABCD est un parallélogramme. Quelle est sa nature exacte ?`, [noms[nature], ...noms.filter((_, i) => i !== nature)], [
      E('Compare deux côtés qui se suivent', [`AB² = ${pa(u[0])}² + ${pa(u[1])}² = ${AB2}`, `AD² = ${pa(w[0])}² + ${pa(w[1])}² = ${AD2}`], AB2 === AD2 ? 'AB = AD : les quatre côtés sont égaux.' : 'AB et AD sont différents.', dessin.repere({ A, B, C, D }, [['A', 'B', 'var(--red)'], ['A', 'D', 'var(--red)'], ['B', 'C'], ['C', 'D']])),
      E('Cherche un angle droit', [`${mult(u[0], w[0])} = ${n(u[0] * w[0])} et ${mult(u[1], w[1])} = ${n(u[1] * w[1])}`, `${n(u[0] * w[0])} ${sg(u[1] * w[1])} = ${n(ps)}`], ps ? 'Ce n\'est pas 0 : pas d\'angle droit en A.' : 'C\'est 0 : l\'angle en A est droit.'),
      E('Conclus', `ABCD est ${noms[nature]}`, ['Côtés égaux et angle droit : un carré.', 'Un angle droit : un rectangle.', 'Côtés égaux, sans angle droit : un losange.', 'Ni côtés égaux, ni angle droit.'][nature])]);
  } },

  { id: 'droites-points', g(R, P) {
    const cas = R(0, 2), a = nonNul(R, -4, 4), b = nonNul(R, -7, 7);
    if (cas === 0) {
      const oui = !!R(0, 1), x = nonNul(R, -4, 4), v = a * x + b, y = oui ? v : v + P([1, -1, 2, -2]);
      return { q: `La droite (D) a pour équation y = ${bin(a, b)}. Le point A${point(x, y)} est-il sur (D) ?`, a: `Pour x = ${n(x)}, y = {0}<br>Le point A {1} sur (D)`, sel: { 1: ['est', 'n\'est pas'] }, note: NEGATIF, v: [v, oui ? 'est' : 'n\'est pas'], s: [
        E('Prends le x du point', `Pour A, x = ${n(x)}`, 'Le premier nombre entre parenthèses.'), E('Calcule y avec l\'équation', `y = ${calculAxB(a, x, b)}`),
        E('Compare avec le y du point', `${n(v)} ${oui ? '=' : '≠'} ${n(y)}`, `Pour A, y = ${n(y)}.`), E('Conclus', `A ${oui ? 'est' : 'n\'est pas'} sur (D)`, oui ? 'Ses coordonnées vérifient l\'équation.' : 'La droite passe ailleurs.', dessin.repere({ A: [x, y] }, [], [[a, b]]))] };
    }
    if (cas === 1) {
      const k = P([1, 2, 3]), s = P([1, -1]), A = -a * k * s, B = k * s, C = nonNul(R, -9, 9);
      return { q: `La droite (D) a pour équation ${somme([A, 'x'], [B, 'y'], [C, ''])} = 0. Le vecteur ${V('u')}(1 ; m) est un vecteur directeur de (D). Trouve m.`, a: 'm = {0}', note: NEGATIF, v: [a], near: (v) => (v[0] === -a ? 'Regarde le signe.' : ''), s: [
        E('Lis les deux nombres', [`Devant x : ${n(A)}`, `Devant y : ${n(B)}`], 'Le troisième nombre ne sert pas ici.'),
        E('Écris un vecteur directeur', `${V('v')}${point(-B, A)}`, 'Pour ax + by + c = 0, c\'est (−b ; a).'),
        E('Ramène x à 1', [`${n(-B)} / ${pa(-B)} = 1`, `m = ${n(A)} / ${pa(-B)} = ${n(a)}`], 'On divise les deux coordonnées par le même nombre.')] };
    }
    let p, q, x, y; do { p = P([1, 2, 3, -1, -2]); q = a * p; x = nonNul(R, -4, 4); y = a * x + b; } while (Math.abs(y) > 12);
    return { q: `La droite (D) passe par A${point(x, y)}, et ${V('u')}${point(p, q)} est un vecteur directeur de (D). Trouve son équation y = ax + b.`, a: 'y = {0} x + {1}', note: NEGATIF, v: [a, b], s: [
      E('Calcule le coefficient directeur', `a = ${n(q)} / ${pa(p)} = ${n(a)}`, 'Le y du vecteur divisé par son x.'),
      E('Trouve b avec le point A', [`${mult(a, x)} + b = ${n(y)}`, `b = ${n(y)} − ${pa(a * x)} = ${n(b)}`], 'La droite passe par A.'),
      E('Écris la réponse', `y = ${bin(a, b)}`, undefined, dessin.repere({ A: [x, y] }, [], [[a, b]]))] };
  } },
  { id: 'droites-tracer', g(R, P) {
    const a = P([1, 2, 3, -1, -2, -3]), b = nonNul(R, -4, 4);
    if (R(0, 1)) {
      const x = P([1, 2, -1, -2]), y = a * x + b;
      return { q: `Pour tracer la droite (D) d'équation y = ${bin(a, b)}, il faut deux points. Complète.`, a: `Pour x = 0, y = {0}<br>Pour x = ${n(x)}, y = {1}`, note: NEGATIF, v: [b, y], s: [
        E('Calcule un premier point', `x = 0 donne y = ${n(b)}`, 'Avec x = 0, c\'est toujours b.'), E('Calcule un deuxième point', `x = ${n(x)} donne y = ${calculAxB(a, x, b)}`, 'Choisis un x facile, assez loin de 0.'),
        E('Place les deux points', [`A${point(0, b)}`, `B${point(x, y)}`], 'D\'abord x, sur l\'axe horizontal. Ensuite y.'), E('Trace la droite', '(D) passe par A et B', 'Prends ta règle, et dépasse les deux points.', dessin.repere({ A: [0, b], B: [x, y] }, [], [[a, b]]))] };
    }
    const g = dessin.repere({ A: [0, b], B: [1, a + b] }, [], [[a, b]]);
    return { q: `Voici la droite (D). Un carreau mesure 1. Lis son équation y = ax + b sur le dessin.${g}`, a: 'y = {0} x + {1}', note: NEGATIF, v: [a, b], near: (v) => (v[0] === b && v[1] === a ? 'Tu as échangé a et b. a est devant x.' : ''), s: [
      E('Lis b sur l\'axe vertical', `A(0 ; ${n(b)}), donc b = ${n(b)}`, 'C\'est là que la droite coupe l\'axe des y.'),
      E('Avance d\'un carreau à droite', `De A à B : x augmente de 1`, 'Regarde le pointillé vert.', dessin.repere({ A: [0, b], B: [1, a + b] }, [], [[a, b]], { marches: ['A', 'B'] })),
      E('Compte de combien on monte', `a = ${n(a + b)} − ${pa(b)} = ${n(a)}`, a > 0 ? 'La droite monte : a est positif.' : 'La droite descend : a est négatif.'), E('Écris la réponse', `y = ${bin(a, b)}`)] };
  } },

  { id: 'angles-figures', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      const b = R(50, 130), d = 180 - b;
      return { q: `A, B, C et D sont quatre points d'un cercle, dans cet ordre. L'angle ABC mesure ${b}°. Calcule l'angle ADC.${dessin.inscrit4(`${b}°`, '?')}`, a: 'ADC = {0}°', v: [d], near: (v) => (v[0] === b ? 'B et D sont face à face : ils n\'interceptent pas le même arc.' : ''), s: [
        E('Regarde les deux angles', 'B et D sont face à face', 'Le quadrilatère a ses quatre sommets sur le cercle.', dessin.inscrit4(`${b}°`, '?')), E('Écris la règle', 'ABC + ADC = 180°', 'Deux angles opposés font 180° à eux deux.'), E('Calcule', `ADC = 180 − ${b} = ${d}°`)] };
    }
    if (cas === 1) {
      const a = R(15, 75), o = 180 - 2 * a;
      return { q: `A et B sont deux points d'un cercle de centre O. L'angle AOB mesure ${o}°. Calcule l'angle OAB.${dessin.deuxRayons(`${o}°`, '?')}`, a: 'OAB = {0}°', v: [a], s: [
        E('Regarde les deux rayons', 'OA = OB', 'Le triangle OAB est isocèle en O.', dessin.deuxRayons(`${o}°`, '?')), E('Additionne les trois angles', `OAB + OBA = 180 − ${o} = ${180 - o}°`, 'Dans un triangle, les angles font 180°.'), E('Divise par 2', `OAB = ${180 - o} / 2 = ${a}°`, 'Les deux angles sont égaux.')] };
    }
    let a, b, m; do { a = R(35, 80); b = R(35, 80); m = 180 - a - b; } while (m < 25 || m > 85);
    return { q: `A, B et M sont sur un cercle de centre O. Dans le triangle ABM, l'angle MAB mesure ${a}° et l'angle MBA mesure ${b}°. Calcule l'angle AMB, puis l'angle au centre AOB.`, a: 'AMB = {0}°<br>AOB = {1}°', v: [m, 2 * m], s: [
      E('Additionne les trois angles', `${a} + ${b} + AMB = 180`, 'Dans un triangle, les angles font 180°.'), E('Calcule l\'angle inscrit', `AMB = 180 − ${a} − ${b} = ${m}°`), E('Écris la règle', 'AOB = 2 × AMB', 'Même arc AB : l\'angle au centre est le double.', dessin.cercle('deux', { inscrit: `${m}°`, centre: '?' })), E('Calcule', `AOB = 2 × ${m} = ${2 * m}°`)] };
  } },

  { id: 'trigo-cotes', g(R, P) {
    const cas = R(0, 3), a = P([20, 25, 30, 35, 40, 50, 55, 60, 65]);
    if (cas === 3) {
      const [x, y] = P([[3, 4], [4, 5], [2, 5], [1, 2], [7, 10], [9, 10], [6, 5], [3, 2], [5, 4], [8, 5]]), k = R(1, 4), AC = x * k, AB = y * k, c = { AB: cm(AB), AC: cm(AC) };
      return { q: `ABC est un triangle rectangle en A. AB = ${AB} cm et AC = ${AC} cm. Calcule tan B.${dessin.rectangle({ cotes: c })}`, a: 'tan B = {0}', note: 'Tu peux répondre par une fraction ou un nombre à virgule.', v: [AC / AB], near: (v) => (Math.abs(v[0] - AB / AC) < 1e-9 ? 'C\'est l\'inverse : l\'opposé va en haut.' : ''), s: [
        E('Repère les trois côtés', ['Opposé à B : AC', 'Adjacent à B : AB'], 'On regarde depuis l\'angle B.', dessin.rectangle({ vif: ['AC'], cotes: c, angle: 'B' })), E('Écris la formule', 'tan B = AC / AB', 'Tangente = opposé / adjacent.'), E('Isole ce que tu cherches', 'tan B est déjà seul', 'Rien à changer.'), E('Remplace et calcule', `tan B = ${AC} / ${AB} = ${f(AC / AB)}`)] };
    }
    if (cas === 0) {
      const s = P(['cos', 'sin']), t = s === 'cos' ? cos(a) : sin(a), BC = P([10, 20, 25, 50, 100]), x = net(t * BC), nom = s === 'cos' ? 'AB' : 'AC', c = { [nom]: cm(x), BC: '?' };
      return { q: `ABC est un triangle rectangle en A. L'angle B mesure ${a}° et ${nom} = ${f(x)} cm. Calcule BC. On prendra ${s} ${a}° = ${f(t)}.${dessin.rectangle({ cotes: c, angle: 'B' })}`, a: 'BC = {0} cm', v: [BC], s: [
        E('Repère les trois côtés', [`${s === 'cos' ? 'Adjacent' : 'Opposé'} à B : ${nom}`, 'Hypoténuse : BC'], 'On cherche l\'hypoténuse.', dessin.rectangle({ vif: ['BC'], cotes: c, angle: 'B' })), E('Écris la formule', `${s} B = ${nom} / BC`, s === 'cos' ? 'Cosinus = adjacent / hypoténuse.' : 'Sinus = opposé / hypoténuse.'),
        E('Isole ce que tu cherches', `BC = ${nom} / ${s} B`, 'BC est en bas : il échange sa place.'), E('Remplace et calcule', `BC = ${f(x)} / ${f(t)} = ${BC} cm`, 'L\'hypoténuse est bien le plus long côté.')] };
    }
    const t = tan(a), AB = P([5, 10, 20, 50, 100]), AC = net(t * AB), direct = cas === 1, c = direct ? { AB: cm(AB), AC: '?' } : { AC: cm(AC), AB: '?' };
    return { q: `ABC est un triangle rectangle en A. L'angle B mesure ${a}° et ${direct ? `AB = ${AB}` : `AC = ${f(AC)}`} cm. Calcule ${direct ? 'AC' : 'AB'}. On prendra tan ${a}° = ${f(t)}.${dessin.rectangle({ cotes: c, angle: 'B' })}`, a: `${direct ? 'AC' : 'AB'} = {0} cm`, v: [direct ? AC : AB], s: [
      E('Repère les trois côtés', ['Opposé à B : AC', 'Adjacent à B : AB'], 'L\'hypoténuse ne sert pas : on prend la tangente.', dessin.rectangle({ vif: [direct ? 'AC' : 'AB'], cotes: c, angle: 'B' })), E('Écris la formule', 'tan B = AC / AB', 'Tangente = opposé / adjacent.'),
      E('Isole ce que tu cherches', direct ? 'AC = AB × tan B' : 'AB = AC / tan B', direct ? 'On multiplie par AB.' : 'AB est en bas : il échange sa place.'), E('Remplace et calcule', direct ? `AC = ${AB} × ${f(t)} = ${f(AC)} cm` : `AB = ${f(AC)} / ${f(t)} = ${AB} cm`)] };
  } },
  { id: 'trigo-angle', g(R, P) {
    const s = P(['cos', 'sin']), F = s === 'cos' ? Math.cos : Math.sin, v = (a, d) => +F(rad(a)).toFixed(d);
    if (R(0, 1)) {
      const angles = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70], i = R(0, angles.length - 4), t = angles.slice(i, i + 4), a = P(t), BC = P([10, 20, 50, 100]), x = net(v(a, 2) * BC), nom = s === 'cos' ? 'AB' : 'AC', c = { [nom]: cm(x), BC: cm(BC) };
      return { q: `ABC est un triangle rectangle en A. ${nom} = ${f(x)} cm et BC = ${BC} cm. Trouve l'angle B avec cette table :<br>${t.map((z) => `${s} ${z}° = ${f(v(z, 2))}`).join('<br>')}`, a: 'B = {0}°', v: [a], s: [
        E('Repère les trois côtés', [`${s === 'cos' ? 'Adjacent' : 'Opposé'} à B : ${nom}`, 'Hypoténuse : BC'], 'On regarde depuis l\'angle B.', dessin.rectangle({ vif: [nom], cotes: c, angle: 'B' })), E('Écris la formule', `${s} B = ${nom} / BC`, s === 'cos' ? 'Cosinus = adjacent / hypoténuse.' : 'Sinus = opposé / hypoténuse.'),
        E('Calcule le rapport', `${s} B = ${f(x)} / ${BC} = ${f(v(a, 2))}`), E('Cherche l\'angle dans la table', `${s} ${a}° = ${f(v(a, 2))}, donc B = ${a}°`)] };
    }
    const a = R(20, 68), u = v(a, 3), w = v(a + 1, 3), m = Math.round((u + w) * 500) / 1000 + (Math.abs(u - w) > 0.0045 ? P([0, 0.001, -0.001]) : 0), x = +m.toFixed(3), autour = [a - 1, a, a + 1, a + 2];
    if (!(Math.min(u, w) < x && x < Math.max(u, w))) return this.g(R, P);
    return { q: `B est un angle aigu et ${s} B = ${f(x)}. Encadre B entre deux degrés qui se suivent, avec cette table :<br>${autour.map((z) => `${s} ${z}° = ${f(v(z, 3))}`).join('<br>')}`, a: '{0}° &lt; B &lt; {1}°', v: [a, a + 1], near: (z) => (z[0] === a + 1 && z[1] === a ? 'Ce sont les bons angles. Écris le plus petit à gauche.' : ''), s: [
      E('Cherche les deux valeurs voisines', [`${s} ${a}° = ${f(u)}`, `${s} ${a + 1}° = ${f(w)}`], `${f(x)} est entre ces deux nombres.`, dessin.axe([[Math.min(u, w), 'plein'], [Math.max(u, w), 'plein']], [Math.min(u, w), Math.max(u, w)])),
      E('Range les trois valeurs', `${f(Math.min(u, w))} &lt; ${f(x)} &lt; ${f(Math.max(u, w))}`, s === 'cos' ? 'Quand l\'angle grandit, le cosinus diminue.' : 'Quand l\'angle grandit, le sinus grandit aussi.'),
      E('Écris l\'encadrement', `${a}° &lt; B &lt; ${a + 1}°`, 'Le plus petit angle est à gauche.')] };
  } },
  { id: 'trigo-exactes', g(R, P) {
    const cas = R(0, 3), frac = (m) => `${rt(m)}/2`;
    if (cas <= 1) {
      const k = R(2, 10), type = R(0, 2);
      if (type === 2) { // tan 60° = √3
        const c = { AB: cm(k), AC: '?' };
        return { q: `ABC est un triangle rectangle en A. L'angle B mesure 60° et AB = ${k} cm. Calcule la valeur exacte de AC, sous la forme a${rt('b')}.`, a: 'AC = {0} √{1} cm', v: [k, 3], s: [
          E('Repère les trois côtés', ['Opposé à B : AC', 'Adjacent à B : AB'], 'On prend la tangente.', dessin.rectangle({ vif: ['AC'], cotes: c, angle: 'B' })), E('Écris la formule', ['tan B = AC / AB', 'AC = AB × tan B'], 'Tangente = opposé / adjacent.'), E('Lis la valeur exacte', `tan 60° = ${rt(3)}`, 'À apprendre par cœur.'), E('Calcule et réponds', `AC = ${k} × ${rt(3)} = ${k}${rt(3)} cm`)] };
      }
      const [s, a, m] = type ? P([['cos', 30, 3], ['sin', 60, 3]]) : P([['cos', 45, 2], ['sin', 45, 2]]), nom = s === 'cos' ? 'AB' : 'AC', c = { BC: cm(2 * k), [nom]: '?' };
      return { q: `ABC est un triangle rectangle en A. L'angle B mesure ${a}° et BC = ${2 * k} cm. Calcule la valeur exacte de ${nom}, sous la forme a${rt('b')}.`, a: `${nom} = {0} √{1} cm`, v: [k, m], s: [
        E('Repère les trois côtés', [`${s === 'cos' ? 'Adjacent' : 'Opposé'} à B : ${nom}`, 'Hypoténuse : BC'], 'On regarde depuis l\'angle B.', dessin.rectangle({ vif: [nom], cotes: { BC: cm(2 * k) }, angle: 'B' })), E('Écris la formule', [`${s} B = ${nom} / BC`, `${nom} = BC × ${s} B`], s === 'cos' ? 'Cosinus = adjacent / hypoténuse.' : 'Sinus = opposé / hypoténuse.'),
        E('Lis la valeur exacte', `${s} ${a}° = ${rt(m)} / 2`, 'À apprendre par cœur.'), E('Calcule et réponds', `${nom} = ${2 * k} × ${rt(m)} / 2 = ${k}${rt(m)} cm`, `${2 * k} / 2 = ${k}`)] };
    }
    if (cas === 2) {
      const a = R(10, 80), s = P(['cos', 'sin']), o = s === 'cos' ? 'sin' : 'cos', t = s === 'cos' ? cos(a) : sin(a), b = 90 - a; if (a === 45) return this.g(R, P);
      return { q: `On sait que ${s} ${a}° = ${f(t)}. Donne ${o} ${b}°, sans calculatrice.`, a: `${o} ${b}° = {0}`, v: [t], s: [
        E('Additionne les deux angles', `${a} + ${b} = 90`, 'Les deux angles sont complémentaires.', dessin.rectangle({ vif: ['BC'] })), E('Utilise la règle', `${o} ${b}° = ${s} ${a}°`, 'L\'opposé pour l\'un est l\'adjacent pour l\'autre.'), E('Écris la réponse', `${o} ${b}° = ${f(t)}`)] };
    }
    const [x, y] = P([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]]), p = Math.round(x * 100), q = Math.round(y * 100);
    return { q: `B est un angle aigu. sin B = ${f(x)} et cos B = ${f(y)}. Calcule tan B. Écris une fraction simplifiée.`, a: 'tan B = {0}', note: FRACTION, v: [x / y], near: (v) => (Math.abs(v[0] - y / x) < 1e-9 ? 'C\'est l\'inverse : le sinus va en haut.' : ''), s: [
      E('Écris la formule', 'tan B = sin B / cos B', 'Le sinus en haut, le cosinus en bas.'), E('Remplace par les nombres', `tan B = ${f(x)} / ${f(y)} = ${p} / ${q}`, 'On multiplie en haut et en bas par 100.'), E('Simplifie et réponds', `tan B = ${p} / ${q} = ${fr(p, q)}`, `On divise en haut et en bas par ${pgcd(p, q)}.`)] };
  } },

  { id: 'rationnelles-images', g(R, P) {
    let a, b, c, d; do { a = R(1, 5); b = nonNul(R, -9, 9); c = R(1, 3); d = nonNul(R, -9, 9); } while (a * d === b * c || d % c);
    const F = `f(x) = ${parenthese(a, b)} / ${parenthese(c, d)}`, bad = -d / c;
    if (R(0, 1)) {
      let k; do k = R(-5, 5); while (c * k + d === 0 || a * k + b === 0 || !k); const h = a * k + b, l = c * k + d;
      return { q: `${F}, pour x différent de ${n(bad)}. Calcule l'image de ${n(k)} par f.`, a: `f(${n(k)}) = {0}`, note: FRACTION, v: [h / l], s: [
        E('Remplace x par le nombre', `f(${n(k)}) = (${mult(a, k)} ${sg(b)}) / (${mult(c, k)} ${sg(d)})`, 'En haut, et aussi en bas.'), E('Calcule le haut', calculAxB(a, k, b)), E('Calcule le bas', calculAxB(c, k, d), 'Ce n\'est pas 0 : l\'image existe.'), E('Simplifie et réponds', `f(${n(k)}) = ${n(h)} / ${pa(l)} = ${fr(h, l)}`)] };
    }
    let m, x, i = 0; do { m = R(-4, 6); x = (m * d - b) / (a - m * c); i++; } while (i < 200 && (a - m * c === 0 || !Number.isInteger(x) || x === bad || !m || Math.abs(x) > 15));
    if (i === 200) return this.g(R, P);
    return { q: `${F}, pour x différent de ${n(bad)}. Trouve l'antécédent de ${n(m)} par f.`, a: 'x = {0}', v: [x], near: (v) => (Math.abs(v[0] - (a * m + b) / (c * m + d)) < 1e-9 ? 'Tu as calculé une image. Ici, on cherche x.' : ''), s: [
      E('Écris l\'équation', `${parenthese(a, b)} / ${parenthese(c, d)} = ${n(m)}`, 'Un antécédent, c\'est un x qui donne ce nombre.'),
      E('Fais le produit en croix', [`${bin(a, b)} = ${m === 1 ? '' : m === -1 ? '−' : n(m)}${parenthese(c, d)}`, `${bin(a, b)} = ${bin(m * c, m * d)}`], 'Le bas passe de l\'autre côté, en multipliant.'),
      E('Range et réduis', [`${somme([a, 'x'], [-m * c, 'x'])} = ${n(m * d)} ${sg(-b)}`, `${co(a - m * c)}x = ${n(m * d - b)}`], 'Les x à gauche, les nombres à droite.'),
      E('Divise et vérifie', `x = ${n(m * d - b)} / ${pa(a - m * c)} = ${n(x)}`, `Ce n'est pas ${n(bad)}, la valeur interdite.`, dessin.axe([[bad, 'interdit'], [x, 'plein']]))] };
  } },

  { id: 'systemes-directs', g(R, P) {
    const cas = R(0, 2), x = nonNul(R, -6, 6), y = nonNul(R, -6, 6), eq = (a, b, e) => `${somme([a, 'x'], [b, 'y'])} = ${n(e)}`;
    if (cas === 1) {
      const oui = !!R(0, 1); let a, b, c, d; do { a = nonNul(R, -5, 5); b = nonNul(R, -5, 5); c = nonNul(R, -5, 5); d = nonNul(R, -5, 5); } while (a * d === b * c);
      const e = a * x + b * y, g = c * x + d * y, g2 = oui ? g : g + P([1, -1, 2, -2]);
      return { q: `On donne le système :<br>${eq(a, b, e)}<br>${eq(c, d, g2)}<br>Le couple ${point(x, y)} est-il solution ?`, a: 'Première équation, à gauche : {0}<br>Deuxième équation, à gauche : {1}<br>Le couple {2} solution', sel: { 2: ['est', 'n\'est pas'] }, note: NEGATIF, v: [e, g, oui ? 'est' : 'n\'est pas'], s: [
        E('Remplace dans la première équation', `${mult(a, x)} ${b < 0 ? '−' : '+'} ${mult(Math.abs(b), y)} = ${n(e)}`, `C'est le bon résultat : ${n(e)}.`), E('Remplace dans la deuxième équation', `${mult(c, x)} ${d < 0 ? '−' : '+'} ${mult(Math.abs(d), y)} = ${n(g)}`, oui ? `C'est le bon résultat : ${n(g2)}.` : `Il fallait trouver ${n(g2)}.`),
        E('Conclus', `Le couple ${point(x, y)} ${oui ? 'est' : 'n\'est pas'} solution`, oui ? 'Les deux équations sont vraies.' : 'Il faut que les deux équations soient vraies.')] };
    }
    if (cas === 2) { // substitution : y = ax + b
      let a, b, c, d; do { a = nonNul(R, -3, 3); b = y - a * x; c = nonNul(R, -5, 5); d = nonNul(R, -4, 4); } while (!b || c + a * d === 0 || Math.abs(b) > 12);
      const e = c * x + d * y, k = c + a * d, dx = `${d === 1 ? '+ ' : d === -1 ? '− ' : sg(d)}${parenthese(a, b)}`;
      return { q: `Résous le système :<br>y = ${bin(a, b)}<br>${eq(c, d, e)}`, a: 'x = {0}<br>y = {1}', v: [x, y], near: (v) => (v[0] === y && v[1] === x ? 'Tu as échangé x et y.' : ''), s: [
        E('Remplace y par son expression', `${co(c)}x ${dx} = ${n(e)}`, 'Dans la deuxième équation, y devient une parenthèse.'), E('Développe et réduis', [`${somme([c, 'x'], [a * d, 'x'], [b * d, ''])} = ${n(e)}`, `${co(k)}x = ${n(e)} ${sg(-b * d)} = ${n(e - b * d)}`], 'Il ne reste que des x.'),
        E('Trouve x', `x = ${n(e - b * d)} / ${pa(k)} = ${n(x)}`), E('Remplace x pour trouver y', `y = ${calculAxB(a, x, b)}`, 'On prend la première équation, plus simple.'),
        E('Écris le couple solution', `S = {${point(x, y)}}`, 'D\'abord x, ensuite y.', Math.abs(b) <= 12 && Math.abs(e / d) <= 12 ? dessin.repere({ M: [x, y] }, [], [[a, b], [-c / d, e / d, 'var(--ink)']]) : undefined)] };
    }
    let a, b, c, d; do { a = nonNul(R, -5, 5); b = nonNul(R, -5, 5); c = nonNul(R, -5, 5); d = nonNul(R, -5, 5); } while (a * d === b * c || Math.abs(b) === Math.abs(d));
    const e = a * x + b * y, g = c * x + d * y, z = pgcd(b, d), m1 = Math.abs(d) / z, m2 = Math.abs(b) / z, memes = b * d > 0, s = memes ? -1 : 1, A = a * m1 + s * c * m2, T = e * m1 + s * g * m2;
    const fois = (k, i, l) => (k === 1 ? `${i} équation : ${l}` : `${i} équation × ${k} : ${l}`);
    return { q: `Résous le système :<br>${eq(a, b, e)}<br>${eq(c, d, g)}`, a: 'x = {0}<br>y = {1}', v: [x, y], near: (v) => (v[0] === y && v[1] === x ? 'Tu as échangé x et y.' : ''), s: [
      E('Fabrique le même nombre de y', [fois(m1, 'Première', eq(a * m1, b * m1, e * m1)), fois(m2, 'Deuxième', eq(c * m2, d * m2, g * m2))], 'On multiplie toute la ligne.'),
      E(memes ? 'Soustrais les deux équations' : 'Additionne les deux équations', [`${somme([a * m1, 'x'], [s * c * m2, 'x'])} = ${n(e * m1)} ${sg(s * g * m2)}`, `${co(A)}x = ${n(T)}`], memes ? 'Les y ont le même signe : ils disparaissent.' : 'Les y sont opposés : ils disparaissent.'),
      E('Trouve x', `x = ${n(T)} / ${pa(A)} = ${n(x)}`), E('Remplace x pour trouver y', [`${mult(a, x)} ${b < 0 ? '−' : '+'} ${co(Math.abs(b))}y = ${n(e)}`, `${co(b)}y = ${n(e)} ${sg(-a * x)} = ${n(e - a * x)}`, `y = ${n(e - a * x)} / ${pa(b)} = ${n(y)}`], 'On prend la première équation.'),
      E('Écris le couple solution', `S = {${point(x, y)}}`, 'D\'abord x, ensuite y.')] };
  } },
  { id: 'systemes-graphique', g(R, P) {
    if (R(0, 1)) {
      let x, y, a, c, b, d; do { x = R(-3, 3); y = R(-3, 3); a = P([1, 2, -1, -2]); c = P([1, 2, -1, -2]); b = y - a * x; d = y - c * x; } while (a === c || Math.abs(b) > 5 || Math.abs(d) > 5);
      const plein = dessin.repere({ M: [x, y] }, [], [[a, b], [c, d, 'var(--ink)']]);
      const eq = (k, l) => `${somme([-k, 'x'], [1, 'y'])} = ${n(l)}`;
      return { q: `On veut résoudre ce système par un graphique :<br>${eq(a, b)}<br>${eq(c, d)}<br>Les deux droites sont tracées. Un carreau mesure 1. Lis le couple solution.${plein}`, a: 'x = {0}<br>y = {1}', note: NEGATIF, v: [x, y], near: (v) => (v[0] === y && v[1] === x ? 'Tu as échangé x et y.' : ''), s: [
        E('Écris y = ax + b pour chaque droite', [`y = ${bin(a, b)}`, `y = ${bin(c, d)}`], 'Chaque équation est une droite.'), E('Cherche le point commun', 'Les deux droites se coupent en M', 'Lui seul est sur les deux droites.', plein),
        E('Lis ses coordonnées', `M${point(x, y)}`, 'D\'abord x, puis y.'), E('Vérifie par le calcul', [calculAxB(a, x, b), calculAxB(c, x, d)], 'On trouve le même y : c\'est juste.')] };
    }
    const a = nonNul(R, -4, 4), b = nonNul(R, -5, 5), cas = R(0, 2); let c, d; do { c = cas === 0 ? nonNul(R, -4, 4) : a; d = cas === 2 ? b : nonNul(R, -5, 5); } while ((cas === 0 && c === a) || (cas === 1 && d === b));
    const k = P([2, 3]), noms = ['Un seul couple solution', 'Aucune solution', 'Une infinité de solutions'];
    return choix(R, `Combien de couples solutions a ce système ?<br>y = ${bin(a, b)}<br>${k}y = ${bin(k * c, k * d)}`, [noms[cas], ...noms.filter((_, i) => i !== cas)], [
      E('Écris y = ax + b pour chaque droite', [`y = ${bin(a, b)}`, `y = ${bin(c, d)}`], `On divise la deuxième équation par ${k}.`), E('Compare les coefficients directeurs', `${n(a)} ${a === c ? '=' : '≠'} ${n(c)}`, a === c ? 'Même nombre devant x : même direction.' : 'Les droites se coupent.', dessin.positions(a === c ? 0 : 2)),
      E('Conclus', noms[cas], ['Deux droites sécantes ont un seul point commun.', 'Droites parallèles et différentes : pas de point commun.', 'Même droite : tous ses points sont solutions.'][cas])]);
  } },
];
