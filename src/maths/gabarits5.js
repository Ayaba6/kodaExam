// Questions d'examen à paramètres : ce qu'il fallait en plus pour reprendre les vrais nombres des sujets (suite de gabarits4.js).
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { deux, renommer } from './gabarits.js';
import { fr, sansPoints, vec } from './gabarits2.js';
import { aChoix as C, ecrireDroite, parts, question as Q } from './gabarits3.js';
import { f, n, net, pa, point, propre, rt, somme } from './outils.js';

const NEG = 'Si un nombre est négatif, écris le signe − dans la case.', FRAC = 'Tu peux écrire une fraction, par exemple −2/3.', SONT = ['sont', 'ne sont pas'];
const fig = (svg) => svg.replace('fig e-dessin', 'fig');
// Un terme de plus, après une expression : « − 5x + 3 ».
const suite = (t) => (t.startsWith('−') ? ` − ${t.slice(1)}` : ` + ${t}`);

/* Calcul */
// a < x < b et c < y < d : encadrer la somme ou le produit.
export function choisirEncadrer(op, [a, b], [c, d], s, [x, y]) {
  const p = op === '×', t = p ? x + y : `${x} + ${y}`, k = (u, v) => net(p ? u * v : u + v), h = s.replace('<', '&lt;'), l = (u, z, v, g) => `${f(u)} ${g} ${z} ${g} ${f(v)}`, fait = p ? 'Multiplie' : 'Additionne';
  return C('encadrements', 1, 1, `On donne ${l(a, x, b, h)} et ${l(c, y, d, h)}. Quel est l'encadrement de ${t} ?`, [l(k(a, c), t, k(b, d), h)], [
    p ? E('Vérifie que tout est positif', [l(a, x, b, s), l(c, y, d, s)], 'Les quatre nombres sont positifs : on peut multiplier.') : E('Écris les deux encadrements', [l(a, x, b, s), l(c, y, d, s)], 'L\'un sous l\'autre, bien alignés.'),
    E(`${fait} à gauche`, `${f(a)} ${p ? '×' : '+'} ${f(c)} = ${f(k(a, c))}`, 'Les deux plus petits nombres.'), E(`${fait} à droite`, `${f(b)} ${p ? '×' : '+'} ${f(d)} = ${f(k(b, d))}`, 'Les deux plus grands nombres.'), E('Écris la réponse', l(k(a, c), t, k(b, d), s), 'Le plus petit est à gauche.')]);
}
// |px + q| + cx + d. txt : l'intérieur, comme il est écrit sur la feuille.
function morceaux([p, q], [c, d], txt) {
  const r = -q / p, plus = p < 0, I = txt ?? deux(p, q), O = deux(-p, -q), S = c || d ? suite(deux(c, d)) : '', L = plus ? [p + c, q + d] : [c - p, d - q], R = plus ? [c - p, d - q] : [p + c, q + d];
  return { r, R: fr(-q, p), plus, I, O, S, L, D: R };
}
export function sansBarresReste(inter, reste, points = 1, txt) {
  const m = morceaux(inter, reste, txt), cote = (avant, v) => { const pos = avant === m.plus, dedans = pos ? m.I : m.O; return E(`${avant ? 'Avant' : 'Après'} ce nombre : ${pos ? 'positif' : 'négatif'}`, [`Si x ${avant ? '≤' : '≥'} ${m.R} : f(x) = ${dedans}${m.S}`, ...(`${dedans}${m.S}` === deux(...v) ? [] : [`f(x) = ${deux(...v)}`])], pos ? 'On enlève les barres, sans rien changer.' : 'On change tous les signes de l\'intérieur.'); };
  return Q('sans-barres', points, `f(x) = |${m.I}|${m.S}. Écris f(x) sans les barres de valeur absolue, selon les valeurs de x.`, 'Si x ≤ {0} : f(x) = {1}x + {2}<br>Si x ≥ ce nombre : f(x) = {3}x + {4}', [m.r, ...m.L, ...m.D], [
    E('Cherche où l\'intérieur vaut 0', `${m.I} = 0 donne x = ${m.R}`, 'C\'est là que le signe change.', dessin.signes(m.r, !m.plus)), cote(true, m.L), cote(false, m.D)], { note: `${NEG} ${FRAC}`, bareme: [[3, points / 2], [2, points / 2]] });
}
export function sensSansBarres(inter, reste, points, txt) {
  const m = morceaux(inter, reste, txt), V = ['croissante', 'décroissante', 'constante'], s = [m.L, m.D].map(([a]) => (a > 0 ? V[0] : V[1])); return Q('affines-intervalles', points, `f(x) = |${m.I}|${m.S}. Donne le sens de variation de f pour x ≤ ${m.R}, puis pour x ≥ ${m.R}.`, `x ≤ ${m.R} : f est {0}<br>x ≥ ${m.R} : f est {1}`, s, [
    E('Écris le premier morceau', `Si x ≤ ${m.R} : f(x) = ${deux(...m.L)}`), E('Écris le deuxième morceau', `Si x ≥ ${m.R} : f(x) = ${deux(...m.D)}`), E('Regarde le nombre devant x', [m.L, m.D].map(([a]) => `${n(a)} est ${a > 0 ? 'positif' : 'négatif'}`), 'Son signe donne le sens.'), E('Conclus', [`${s[0]}, puis ${s[1]}`])], { sel: { 0: V, 1: V }, bareme: parts(2, points / 2) });
}
// La distance de deux nombres sur une droite graduée.
export const choisirEcart = (a, b) => C('sans-barres', 1, 1, `Sur une droite graduée, A a pour abscisse ${n(a)} et B a pour abscisse ${n(b)}. Quelle est la distance AB ?`, [String(Math.abs(a - b))], [E('Écris la distance avec des barres', `AB = |${n(a)} − ${pa(b)}|`, 'La distance de deux réels a et b est |a − b|.'), E('Calcule entre les barres', `${n(a)} − ${pa(b)} = ${n(a - b)}`), E('Enlève les barres', `AB = |${n(a - b)}| = ${Math.abs(a - b)}`, 'Une distance n\'est jamais négative.')]);
// Deux droites tracées : lire le couple solution. eq = les équations, comme sur la feuille.
export function lireSysteme(eq, [[a, b, c], [d, e, g]], points) {
  const D = a * e - b * d, x = (b * g - e * c) / D, y = (d * c - a * g) / D, l = [[-a / b, -c / b], [-d / e, -g / e, 'var(--ink)']], dr = [[[-a, b], [-c, b]], [[-d, e], [-g, e]]].map(([m, k]) => ecrireDroite(m, k)), g0 = () => dessin.repere({ M: [x, y] }, [], l);
  return Q('systemes-graphique', points, `On veut résoudre ce système par un graphique :<br>${eq[0]}<br>${eq[1]}<br>Les deux droites sont tracées. Un carreau mesure 1. Lis le couple solution.${sansPoints(g0())}`, 'x = {0}<br>y = {1}', [x, y], [
    E('Écris y = ax + b pour chaque droite', dr, 'Chaque équation est une droite.'), E('Cherche le point commun', 'Les deux droites se coupent en M', 'Lui seul est sur les deux droites.', g0()), E('Lis ses coordonnées', `M${point(x, y)}`, 'D\'abord x, puis y.'),
    E('Vérifie par le calcul', [[a, b, c], [d, e, g]].map(([p, q, r]) => `${n(p)} × ${pa(x)}${suite(`${n(q)} × ${pa(y)}`)}${suite(n(r))} = 0`), 'Les deux équations sont vérifiées.')], { note: NEG, bareme: parts(2, points / 2) });
}

/* Applications */
// f affine, avec f(x0) = y0 et f(x1) = y1. Un des deux x vaut 0.
export function affineDeux(nom, y0, [x1, y1], points) {
  const a = fr(y1 - y0, x1); return Q('affines', points, `${nom} est une application affine telle que ${nom}(0) = ${n(y0)} et ${nom}(${n(x1)}) = ${n(y1)}. Trouve a et b tels que ${nom}(x) = ax + b.`, 'a = {0}<br>b = {1}', [(y1 - y0) / x1, y0], [
    E(`Écris la forme de ${nom}(x)`, `${nom}(x) = ax + b`), E('Remplace par la valeur connue', [`${nom}(0) = b, donc b = ${n(y0)}`, `${nom}(${n(x1)}) = ${n(x1)}a + ${pa(y0)} = ${n(y1)}`], 'On commence par 0 : c\'est le plus facile.'), E('Divise pour trouver a', [`${n(x1)}a = ${n(y1 - y0)}`, `a = ${a}`]), E('Écris la réponse', `${nom}(x) = ${ecrireDroite([y1 - y0, x1], [y0, 1]).slice(4)}`)], { note: `${NEG} ${FRAC}`, bareme: parts(2, points / 2) });
}

/* Géométrie */
// L'angle uSv est inscrit, l'angle au centre uOv est donné.
export const choisirInscrit = (nom, centre) => { const [u, S, v] = nom, c = `${u}O${v}`, L = { A: u, M: S, B: v, O: 'O' }, svg = (t) => renommer(dessin.cercle('deux', t), L); return C('angles', 1, 1, `${[...nom].sort().join(', ').replace(/, (.)$/, ' et $1')} sont sur un cercle de centre O. L'angle au centre ${c} mesure ${centre}°. L'angle ${nom} intercepte le même arc ${u}${v}. Quelle est la mesure de l'angle ${nom} ?${fig(svg({ centre: `${centre}°`, inscrit: '?' }))}`, [`${f(centre / 2)}°`], [
  E('Écris la règle', 'Angle inscrit = angle au centre / 2', 'Ils interceptent le même arc (en vert).', svg({ centre: `${centre}°`, inscrit: '?' })), E('Calcule', `${nom} = ${centre} / 2 = ${f(centre / 2)}°`, 'L\'angle inscrit est le plus petit.')]); };
// Diagonale d'un carré.
export const choisirDiagonale = (c) => C('pythagore-reciproque', 1, 1, `ABCD est un carré de ${c} cm de côté. Combien mesure AC ?`, [`${c}${rt(2)} cm`], [
  E('Trouve le triangle rectangle', 'ABC est rectangle en B', 'La diagonale est son hypoténuse.', dessin.rectangle({ noms: ['B', 'A', 'C'], vif: ['AC'], cotes: { AB: `${c} cm`, BC: `${c} cm`, AC: '?' } })), E('Écris le théorème de Pythagore', 'AC² = AB² + BC²'), E('Remplace par les nombres', [`AC² = ${c}² + ${c}²`, `AC² = ${c * c} + ${c * c} = ${2 * c * c}`]), E('Simplifie la racine', `AC = ${rt(2 * c * c)} = ${rt(c * c)} × ${rt(2)} = ${c}${rt(2)} cm`, `À retenir : diagonale = côté × ${rt(2)}.`)]);
// sin, cos ou tan de l'angle S du triangle rectangle en D. l : les longueurs en texte. calcul : les dernières lignes.
const ROLES = { sin: ['opposé', 'hypoténuse', 'Sinus = opposé / hypoténuse.'], cos: ['adjacent', 'hypoténuse', 'Cosinus = adjacent / hypoténuse.'], tan: ['opposé', 'adjacent', 'Tangente = opposé / adjacent.'] };
export function rapportTrigo(fn, [D, S, Z], l, calcul, { choix, a = '{0}', v, points = 1 }) {
  const cote = { opposé: D + Z, adjacent: D + S, hypoténuse: S + Z }, [r1, r2, phrase] = ROLES[fn], u = cote[r1], w = cote[r2], nom = [D, S, Z].sort().join(''), maj = (t) => t[0].toUpperCase() + t.slice(1);
  const q = `${nom} est un triangle rectangle en ${D}. ${Object.entries(l).map(([k, t]) => `${k} = ${t}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.`, s = [
    E('Repère les trois côtés', [[r1, u], [r2, w]].map(([r, c]) => `${maj(r)}${r === 'hypoténuse' ? '' : ` à ${S}`} : ${c}`), `On regarde depuis l'angle ${S}.`, dessin.rectangle({ noms: [D, Z, S], angle: S, vif: [u, w], cotes: { [u]: r1, [w]: r2 } })), E('Écris la formule', `${fn} ${S} = ${u} / ${w}`, phrase), E('Calcule et réponds', calcul)];
  return choix ? C('trigo', points, 1, `${q} Combien vaut ${fn} ${S} ?`, [choix], s) : Q('trigo', points, `${q} Calcule ${fn} ${S}.`, `${fn} ${S} = ${a}`, v, s);
}
// La réciproque de Thalès, en figure croisée (papillon) ou emboîtée. Lettres du modèle : A le sommet, M et B, puis N et C.
export function reciproqueThales(papillon, [AM, AB, AN, AC], lettres, points = 1) {
  const r = fr(Math.round(AM * 100), Math.round(AB * 100)), svg = papillon ? dessin.papillon() : dessin.thales(); return renommer(Q('thales-reciproque', points, `${papillon ? 'Les droites (BM) et (CN) se coupent en A.' : 'M est sur [AB] et N est sur [AC].'} AM = ${f(AM)}, AB = ${f(AB)}, AN = ${f(AN)} et AC = ${f(AC)}. Les droites (MN) et (BC) sont-elles parallèles ?${fig(svg)}`, 'AM / AB = {0}<br>AN / AC = {1}<br>(MN) et (BC) {2} parallèles', [AM / AB, AN / AC, 'sont'], [
    E('Vérifie l\'ordre des points', papillon ? 'A est entre B et M, et entre C et N' : ['A, M, B dans cet ordre', 'A, N, C dans cet ordre'], 'Les points sont placés dans le même ordre.', svg), E('Calcule le premier rapport', `AM / AB = ${f(AM)} / ${f(AB)} = ${f(AM / AB)} = ${r}`), E('Calcule le deuxième rapport', `AN / AC = ${f(AN)} / ${f(AC)} = ${f(AN / AC)} = ${r}`),
    E('Compare, puis conclus', [`${r} = ${r}`, '(MN) est parallèle à (BC)'], 'C\'est la réciproque du théorème de Thalès.')], { sel: { 2: SONT }, bareme: [[1, points / 4], [1, points / 4], [1, points / 2]] }), lettres);
}
// Thalès, figure croisée : (BM) et (CN) se coupent en A, (MN) et (BC) parallèles. AB, AM et AN connus, on cherche AC.
export function papillonThales(AB, AM, AN, plus, lettres) {
  const AC = AN * AB / AM, L = { AB: f(AB), AM: f(AM), AN: f(AN), AC: '?' }; return renommer(Q('thales-papillon', 1, `Les droites (BM) et (CN) se coupent en A, et (MN) est parallèle à (BC). AB = ${f(AB)}, AM = ${f(AM)}, AN = ${f(AN)} et ${plus}. Calcule AC.${fig(dessin.papillon(L))}`, 'AC = {0}', [AC], [
    E('Vérifie les conditions', ['(BM) et (CN) se coupent en A', '(MN) est parallèle à (BC)'], 'Écris-les toujours sur ta copie.'), E('Écris les trois rapports égaux', 'AC / AN = AB / AM = BC / MN', 'Le grand triangle en haut, le petit en bas.', dessin.papillon(L)), E('Garde les deux rapports utiles', `AC / ${f(AN)} = ${f(AB)} / ${f(AM)}`, `${plus.replace(/ =.*/, '')} ne sert pas ici.`), E('Fais le produit en croix', `AC = ${f(AN)} × ${f(AB)} / ${f(AM)}`), E('Calcule et réponds', `AC = ${f(AN * AB)} / ${f(AM)} = ${f(AC)}`)]), lettres);
}
// Thalès dans un triangle : AM, AB et BC connus, on cherche MN.
export const petitThales = (AM, AB, BC, lettres) => { const MN = AM * BC / AB, L = { MN: '?', BC: String(BC) }; return renommer(Q('thales', 1, `M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC). AM = ${AM}, AB = ${AB} et BC = ${BC}. Calcule MN.${fig(dessin.thales(L))}`, 'MN = {0}', [MN], [
  E('Vérifie les conditions', ['M est sur [AB] et N est sur [AC]', '(MN) est parallèle à (BC)'], 'Écris-les toujours sur ta copie.'), E('Écris les trois rapports égaux', 'AM / AB = AN / AC = MN / BC', 'Petit triangle en haut, grand en bas.', dessin.thales(L)), E('Garde les deux rapports utiles', `${AM} / ${AB} = MN / ${BC}`, 'AN et AC ne servent pas ici.'), E('Fais le produit en croix', `MN = ${AM} × ${BC} / ${AB}`), E('Calcule et réponds', `MN = ${AM * BC} / ${AB} = ${f(MN)}`)]), lettres); };

/* Vecteurs et droites */
// Trois points alignés ? p, q et r = [nom, coordonnées].
export function alignes([p, P], [q, R], [s, S]) {
  const u = [R[0] - P[0], R[1] - P[1]], w = [S[0] - P[0], S[1] - P[1]], x = u[0] * w[1], y = u[1] * w[0]; return Q('colineaires', 1, `On donne ${p}${point(...P)}, ${q}${point(...R)} et ${s}${point(...S)}. Les points ${p}, ${q} et ${s} sont-ils alignés ?`, `${p}${q} ( {0} ; {1} )<br>${p}${s} ( {2} ; {3} )<br>Les points {4} alignés`, [...u, ...w, x === y ? 'sont' : 'ne sont pas'], [
    E('Calcule le premier vecteur', [`x : ${propre(R[0])} − ${pa(P[0])} = ${propre(u[0])}`, `y : ${propre(R[1])} − ${pa(P[1])} = ${propre(u[1])}`, `${vec(p + q)}${point(...u)}`], 'Arrivée moins départ.'), E('Calcule le deuxième vecteur', [`x : ${propre(S[0])} − ${pa(P[0])} = ${propre(w[0])}`, `y : ${propre(S[1])} − ${pa(P[1])} = ${propre(w[1])}`, `${vec(p + s)}${point(...w)}`], `On part encore de ${p}.`),
    E('Multiplie en croix', [`${propre(u[0])} × ${pa(w[1])} = ${propre(x)}`, `${propre(u[1])} × ${pa(w[0])} = ${propre(y)}`]), E('Compare les deux produits', `${propre(x)} = ${propre(y)}`, 'Les vecteurs sont colinéaires.'), E('Conclus', `${p}, ${q} et ${s} sont alignés`, `Même direction, et le point ${p} en commun.`, dessin.repere({ [p]: P, [q]: R, [s]: S }, [[p, q], [p, s]]))], { sel: { 4: SONT }, note: NEG, bareme: [[2, 0.25], [2, 0.25], [1, 0.5]] });
}
export const colineairesUV = (u, w) => { const x = u[0] * w[1], y = u[1] * w[0], ok = x === y; return Q('colineaires', 1, `On donne ${vec('u')}${point(...u)} et ${vec('v')}${point(...w)}. Ces vecteurs sont-ils colinéaires ?`, `${n(u[0])} × ${pa(w[1])} = {0}<br>${n(u[1])} × ${pa(w[0])} = {1}<br>Les vecteurs {2} colinéaires`, [x, y, ok ? 'sont' : 'ne sont pas'], [E('Multiplie en croix', [`${n(u[0])} × ${pa(w[1])} = ${n(x)}`, `${n(u[1])} × ${pa(w[0])} = ${n(y)}`]), E('Compare les deux produits', ok ? 'Ils sont égaux' : `${n(x)} et ${n(y)} sont différents`), E('Conclus', `Les vecteurs ${ok ? 'sont' : 'ne sont pas'} colinéaires`)], { sel: { 2: SONT }, note: NEG, bareme: [[1, 0.25], [1, 0.25], [1, 0.5]] }); };
export const orthogonauxUV = (u, w, points) => { const p = [u[0] * w[0], u[1] * w[1]], s = p[0] + p[1]; return Q('orthogonaux', points, `Dans un repère orthonormé, on donne ${vec('u')}${point(...u)} et ${vec('v')}${point(...w)}. Ces vecteurs sont-ils orthogonaux ?`, 'x × x\' + y × y\' = {0}<br>Les vecteurs {1} orthogonaux', [s, s ? 'ne sont pas' : 'sont'], [E('Multiplie les x, puis les y', [`${n(u[0])} × ${pa(w[0])} = ${n(p[0])}`, `${n(u[1])} × ${pa(w[1])} = ${n(p[1])}`], 'Les x ensemble, les y ensemble.'), E('Additionne les deux produits', `${n(p[0])} + ${pa(p[1])} = ${n(s)}`), E('Conclus', `Les vecteurs ${s ? 'ne sont pas' : 'sont'} orthogonaux`, 'Orthogonaux : la somme est 0.')], { sel: { 1: SONT }, bareme: parts(2, points / 2) }); };
// La droite qui passe par A et qui a u pour vecteur directeur. autre : la même équation, écrite autrement.
export function droiteVecteur(A, u, autre) {
  const m = fr(u[1], u[0]), b = [A[1] * u[0] - u[1] * A[0], u[0]]; return Q('droites-points', 1, `La droite (D) passe par A${point(...A)}, et ${vec('u')}${point(...u)} est un vecteur directeur de (D). Trouve son équation y = ax + b.`, 'y = {0} x + {1}', [u[1] / u[0], b[0] / b[1]], [
    E('Calcule le coefficient directeur', `a = ${m}`, 'Le y du vecteur divisé par son x.'), E('Trouve b avec le point A', [`${n(A[1])} = ${m} × ${pa(A[0])} + b`, `b = ${fr(...b)}`]), E('Écris la réponse', [ecrireDroite([u[1], u[0]], b), autre], 'C\'est la même équation, écrite de deux façons.', dessin.repere({ A }, [], [[u[1] / u[0], b[0] / b[1]]]))], { note: `${NEG} ${FRAC}`, bareme: parts(2, 0.5) });
}
// La droite (L), parallèle ou perpendiculaire à (D), qui passe par A. eq : l'équation de (D). [m, k] : la même droite, écrite y = mx + k.
export function droitePar(genre, eq, [m, k], A, points = 1) {
  const para = genre === 'parallèle', a = para ? m : -1 / m, b = A[1] - a * A[0]; return Q('droites', points, `Dans un repère orthonormé, (D) est la droite d'équation ${eq}. La droite (L) est ${genre} à (D) et passe par A${point(...A)}. Trouve l'équation y = ax + b de la droite (L).`, 'a = {0}<br>b = {1}', [a, b], [
    E('Garde les y à gauche', `y = ${deux(m, k)}`, 'On écrit y = ax + b pour (D).'), E('Trouve le coefficient directeur', [`Pour (D) : ${n(m)}`, `Pour (L) : a = ${n(a)}`], para ? 'Parallèles : même coefficient.' : 'Perpendiculaires : le produit fait −1.', dessin.positions(para ? 0 : 1)), E('Trouve b avec le point A', [`${n(A[1])} = ${n(a)} × ${pa(A[0])} + b`, `b = ${n(b)}`]), E('Écris la réponse', `y = ${deux(a, b)}`)], { note: NEG, bareme: parts(2, points / 2) });
}
