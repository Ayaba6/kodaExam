// Suite des questions d'examen à paramètres (voir gabarits.js). Elles servent aux sujets d'après les années passées.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { CHAPITRES, nombre, tirage } from './generateurs.js';
import { deux, tableau } from './gabarits.js';
import { choix, f, n, net, pa, point, rt, somme } from './outils.js';
import { RADICAUX } from './radicaux.js';
import { REELS } from './reels.js';
import { SUITE } from './suite.js';
import { PROGRAMME_1 } from './trimestre1.js';
import { PROGRAMME_2 } from './trimestre2.js';
import { PROGRAMME_3 } from './trimestre3.js';

export const vec = (x) => `<span class="vec">${x}</span>`;
const LECONS = Object.fromEntries([...CHAPITRES, ...SUITE, ...REELS, ...RADICAUX, ...PROGRAMME_1, ...PROGRAMME_2, ...PROGRAMME_3].map((c) => [c.id, c]));
const NEG = 'Si un nombre est négatif, écris le signe − dans la case.', FRAC = 'Tu peux écrire une fraction, par exemple −2/3.';
const fig = (svg) => svg.replace('fig e-dessin', 'fig');
// La même figure, sans ses points : l'élève doit les trouver.
const sansPoints = (svg) => fig(svg).replace(/<circle[^>]*>/g, '').replace(/<text[^>]*>[A-Z]<\/text>/g, '');
const Q = (chapitre, points, q, a, v, s, plus = {}) => ({ chapitre, points, q, a, v, s, ...plus });
const C = (chapitre, points, graine, q, props, s) => ({ chapitre, points, ...choix(tirage(graine)[0], q, props, s) });
const parts = (nb, chacune, cases = 1) => Array.from({ length: nb }, () => [cases, chacune]);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
// Une fraction simplifiée, écrite sur une ligne.
export const fr = (p, q = 1) => { const g = pgcd(p, q) * (q < 0 ? -1 : 1); p /= g; q /= g; return q === 1 ? n(p) : `${n(p)}/${q}`; };
const affine = ([p, q], [r, s]) => { const x = p % q ? `${fr(p, q)} x` : somme([p / q, 'x']); return `${x}${r ? ` ${r * s < 0 ? '−' : '+'} ${fr(Math.abs(r), Math.abs(s))}` : ''}`; };
const eq = (a, b, c) => `${somme([a, 'x'], [b, 'y'], [c, ''])} = 0`;
const plus = (x) => `${x < 0 ? '−' : '+'} ${f(Math.abs(x))}`;
const ou = (l) => l.join(', ').replace(/, ([^,]*)$/, ' et $1');

/* Un exercice des leçons, avec une graine fixe */
export const deja = (chapitre, graine, points = 1, plus = {}) => ({ chapitre, points, ...LECONS[chapitre].g(...tirage(graine)), ...plus });
// Le même, en question à choix. Les nombres de la bonne réponse doivent être ceux de l'exercice.
export function enChoix(chapitre, graine, rep, faux, points = 1) {
  const x = deja(chapitre, graine, points), lus = rep.replace(/<[^>]+>/g, '').replace(/−/g, '-').match(/-?\d+(?:,\d+)?(?:\/\d+)?/g).map(nombre);
  if (lus.length !== x.v.length || lus.some((y, i) => Math.abs(y - x.v[i]) > 1e-9)) throw new Error(`${chapitre} ${graine} : ${rep} au lieu de ${x.v}`);
  return C(chapitre, points, graine, x.q.replace(/ Écris-la sous la forme .*?possible\./, ''), [rep, ...faux], x.s);
}

/* Nombres, calcul littéral */
export const choisirDeveloppe = (a, b, c, d, faux, graine) => { const A = a * a, k = `${deux(a, b)}`, r = `${somme([A - c, 'x²'], [2 * a * b + c * d, 'x'], [b * b, ''])}`; return C('polynomes', 1, graine, `k(x) = (${k})² − ${c}x(${deux(1, -d)}). Quelle est sa forme développée, réduite et ordonnée ?`, [r, ...faux], [
  E('Développe le carré', `(${k})² = ${somme([A, 'x²'], [2 * a * b, 'x'], [b * b, ''])}`, '(A + B)² = A² + 2AB + B².'),
  E('Développe le deuxième terme', `−${c}x(${deux(1, -d)}) = ${somme([-c, 'x²'], [c * d, 'x'])}`, 'Moins par moins donne plus.'),
  E('Réduis et ordonne', [`${A}x² − ${c}x² = ${somme([A - c, 'x²'])}`, `${2 * a * b}x + ${c * d}x = ${2 * a * b + c * d}x`], 'Les x² ensemble, les x ensemble.'),
  E('Écris la réponse', `k(x) = ${r}`)]); };
// x² − k² + (p − qx)(rx + s)
export const developperProduit = (k, p, q, r, s, points = 1) => { const v = [1 - q * r, p * r - q * s, p * s - k * k]; return Q('reduire-ordonner', points, `P(x) = x² − ${k * k} + (${p} − ${q}x)(${deux(r, s)}). Développe, réduis et ordonne P(x) suivant les puissances décroissantes de x.`, 'P(x) = {0} x² + {1} x + {2}', v, [
  E('Développe le produit', [`(${p} − ${q}x)(${deux(r, s)})`, `= ${somme([p * r, 'x'], [p * s, ''], [-q * r, 'x²'], [-q * s, 'x'])}`], 'Il y a quatre produits à faire.'),
  E('Regroupe les x²', `x² − ${q * r}x² = ${somme([v[0], 'x²'])}`), E('Regroupe les x', `${p * r}x − ${somme([q * s, 'x'])} = ${somme([v[1], 'x'])}`), E('Regroupe les nombres', `−${k * k} + ${p * s} = ${n(v[2])}`),
  E('Écris dans l\'ordre', `P(x) = ${somme([v[0], 'x²'], [v[1], 'x'], [v[2], ''])}`, 'D\'abord x², puis x, puis le nombre.')], { note: NEG }); };
// Facteurs opposés : (x − p)(ax + b) − (x + c)(p − x)
export const factoriserOppose = (p, a, b, c) => Q('factoriser', 1, `Factorise t(x) = (x − ${p})(${deux(a, b)}) − (${deux(1, c)})(${p} − x).`, `t(x) = (x − ${p})({0}x + {1})`, [a + 1, b + c], [
  E('Cherche la même parenthèse', `${p} − x = −(x − ${p})`, 'On change les deux signes.'), E('Remplace dans l\'expression', `t(x) = (x − ${p})(${deux(a, b)}) + (${deux(1, c)})(x − ${p})`, 'Moins et moins donnent plus.'),
  E('Mets-le devant', `t(x) = (x − ${p})[(${deux(a, b)}) + (${deux(1, c)})]`, `(x − ${p}) est dans les deux termes.`), E('Écris la réponse', `t(x) = (x − ${p})(${deux(a + 1, b + c)})`)], { note: NEG });
// (x − p)² − k(p − x)
export const factoriserCarre = (p, k) => Q('factoriser', 1, `Factorise Q(x) = (x − ${p})² − ${k}(${p} − x).`, `Q(x) = (x − ${p})(x + {0})`, [k - p], [
  E('Cherche la même parenthèse', `${p} − x = −(x − ${p})`, 'On change les deux signes.'), E('Remplace dans l\'expression', `Q(x) = (x − ${p})² + ${k}(x − ${p})`, 'Moins et moins donnent plus.'),
  E('Mets-le devant', `Q(x) = (x − ${p})[(x − ${p}) + ${k}]`, `(x − ${p}) est dans les deux termes.`), E('Écris la réponse', `Q(x) = (x − ${p})(${deux(1, k - p)})`)], { note: NEG });
// (ax + b)(x + c) − dx(ax + b), le deuxième terme donné développé.
export const factoriserSuite = (a, b, c, d) => Q('factoriser', 1, `Écris Q(x) = (${deux(a, b)})(${deux(1, c)}) − ${a * d}x² − ${b * d}x sous la forme d'un produit de deux facteurs.`, `Q(x) = (${deux(a, b)})({0}x + {1})`, [1 - d, c], [
  E('Cherche la même parenthèse', `−${a * d}x² − ${b * d}x = −${d}x(${deux(a, b)})`, `On met −${d}x en facteur.`), E('Remplace dans l\'expression', `Q(x) = (${deux(a, b)})(${deux(1, c)}) − ${d}x(${deux(a, b)})`),
  E('Mets-le devant', `Q(x) = (${deux(a, b)})[(${deux(1, c)}) − ${d}x]`, `(${deux(a, b)}) est dans les deux termes.`), E('Écris la réponse', `Q(x) = (${deux(a, b)})(${deux(1 - d, c)})`)], { note: NEG });
// (x + p)² − (qx − r)²
export const differenceCarres = (p, q, r) => Q('factoriser', 1, `Factorise Q(x) = (x + ${p})² − (${q}x − ${r})² avec une identité remarquable.`, `Q(x) = ({0}x + {1})({2}x + {3})`, [1 - q, p + r, 1 + q, p - r], [
  E('Reconnais la forme', 'A² − B² = (A − B)(A + B)', 'Un carré moins un carré.'), E('Trouve A et B', [`A = x + ${p}`, `B = ${q}x − ${r}`]),
  E('Calcule A − B', [`(x + ${p}) − (${q}x − ${r})`, `= x + ${p} − ${q}x + ${r} = ${deux(1 - q, p + r)}`], 'Le moins change les deux signes de B.'), E('Calcule A + B', `(x + ${p}) + (${q}x − ${r}) = ${deux(1 + q, p - r)}`),
  E('Écris la réponse', `Q(x) = (${deux(1 - q, p + r)})(${deux(1 + q, p - r)})`)], { note: `${NEG} Commence par A − B.` });
export const carreParfait = (a, b) => Q('factoriser', 1, `Factorise P(x) = ${a * a}x² + ${2 * a * b}x + ${b * b} avec une identité remarquable.`, 'P(x) = ({0}x + {1})²', [a, b], [
  E('Reconnais la forme', 'A² + 2AB + B² = (A + B)²', 'Trois termes, avec deux carrés.'), E('Trouve A et B', [`${a * a}x² = (${a}x)², donc A = ${a}x`, `${b * b} = ${b}², donc B = ${b}`]), E('Vérifie 2AB', `2 × ${a}x × ${b} = ${2 * a * b}x`, 'C\'est bien le terme du milieu.'), E('Écris la réponse', `P(x) = (${a}x + ${b})²`)]);
export const choisirCarreRacine = (a, m, faux, graine) => C('factoriser', 1, graine, `Quelle est la forme factorisée de ${a * a}x² + ${2 * a}${rt(m)} x + ${m} ?`, [`(${a}x + ${rt(m)})²`, ...faux], [
  E('Reconnais la forme', 'A² + 2AB + B² = (A + B)²', 'Trois termes, avec deux carrés.'), E('Trouve A et B', [`${a * a}x² = (${a}x)², donc A = ${a}x`, `${m} = (${rt(m)})², donc B = ${rt(m)}`]), E('Vérifie 2AB', `2 × ${a}x × ${rt(m)} = ${2 * a}${rt(m)} x`, 'C\'est bien le terme du milieu.'), E('Écris la réponse', `(${a}x + ${rt(m)})²`)]);
// (k√m − x)²
export const carreRacineMoins = (k, m) => Q('developper-racines', 1, `Développe A = (${k}${rt(m)} − x)² avec l'identité remarquable qui convient.`, `A = {0} − {1}${rt(m)} x + x²`, [k * k * m, 2 * k], [
  E('Choisis la bonne identité', '(A − B)² = A² − 2AB + B²', `Ici A = ${k}${rt(m)} et B = x.`), E('Calcule A²', `(${k}${rt(m)})² = ${k * k} × ${m} = ${k * k * m}`, `Le ${k} aussi est au carré.`), E('Calcule 2AB', `2 × ${k}${rt(m)} × x = ${2 * k}${rt(m)} x`), E('Écris la réponse', `A = ${k * k * m} − ${2 * k}${rt(m)} x + x²`)]);
// (ax − √m)²
export const carreMoinsRacine = (a, m, points) => Q('developper-racines', points, `Développe (${a}x − ${rt(m)})² avec l'identité remarquable qui convient.`, `{0} x² − {1}${rt(m)} x + {2}`, [a * a, 2 * a, m], [
  E('Choisis la bonne identité', '(A − B)² = A² − 2AB + B²', `Ici A = ${a}x et B = ${rt(m)}.`), E('Calcule A²', `(${a}x)² = ${a * a}x²`, `Le ${a} aussi est au carré.`), E('Calcule 2AB', `2 × ${a}x × ${rt(m)} = ${2 * a}${rt(m)} x`), E('Écris la réponse', `${a * a}x² − ${2 * a}${rt(m)} x + ${m}`, `Le carré de ${rt(m)} est ${m}.`)]);
export const conjugueX = (m, k) => Q('developper-racines', 1, `Développe (x${rt(m)} − ${k})(x${rt(m)} + ${k}) avec l'identité remarquable qui convient.`, '{0} x² − {1}', [m, k * k], [
  E('Reconnais la forme', '(A − B)(A + B) = A² − B²', `Ici A = x${rt(m)} et B = ${k}.`), E('Calcule A²', `(x${rt(m)})² = ${m}x²`, `Le carré de ${rt(m)} est ${m}.`), E('Calcule B²', `${k}² = ${k * k}`), E('Écris la réponse', `${m}x² − ${k * k}`)]);
export const conjugueNombre = (k, a, points) => Q('polynomes', points, `Développe h(x) = (${k} + ${a}x)(${k} − ${a}x) avec l'identité remarquable qui convient.`, 'h(x) = {0} − {1} x²', [k * k, a * a], [
  E('Reconnais la forme', '(A + B)(A − B) = A² − B²', `Ici A = ${k} et B = ${a}x.`), E('Calcule A²', `${k}² = ${k * k}`), E('Calcule B²', `(${a}x)² = ${a * a}x²`, `Le ${a} aussi est au carré.`), E('Écris la réponse', `h(x) = ${k * k} − ${a * a}x²`)]);
// (1/2 x − p)² + (q − x)²
export const sommeCarres = (p, q) => Q('polynomes', 1, `Développe et réduis f(x) = (1/2 x − ${p})² + (${q} − x)².`, 'f(x) = {0} x² + {1} x + {2}', [1.25, -p - 2 * q, p * p + q * q], [
  E('Choisis la bonne identité', '(A − B)² = A² − 2AB + B²', 'On l\'utilise deux fois.'), E('Développe le premier carré', `(1/2 x − ${p})² = 1/4 x² − ${p}x + ${p * p}`, `2 × 1/2 x × ${p} = ${p}x.`), E('Développe le deuxième carré', `(${q} − x)² = ${q * q} − ${2 * q}x + x²`),
  E('Réduis et ordonne', ['1/4 x² + x² = 5/4 x²', `−${p}x − ${2 * q}x = −${p + 2 * q}x`, `${p * p} + ${q * q} = ${p * p + q * q}`], 'Les x² ensemble, les x ensemble.'), E('Écris la réponse', `f(x) = 5/4 x² − ${p + 2 * q}x + ${p * p + q * q}`)], { note: `${NEG} ${FRAC}` });
// Ranger un polynôme. termes = [coefficient, puissance]. sens = 'croissantes' ou 'décroissantes'.
const X = (k) => ['', 'x', 'x²', 'x³'][k], poly = (t) => somme(...t.map(([c, k]) => [c, X(k)]));
const rangement = (termes, sens) => { const ordre = sens === 'croissantes' ? [0, 1, 2, 3] : [3, 2, 1, 0], tot = ordre.map((k) => [termes.filter((t) => t[1] === k).reduce((s, t) => s + t[0], 0), k]).filter(([c]) => c);
  const multi = tot.filter(([, k]) => termes.filter((t) => t[1] === k).length > 1);
  return { tot, s: [...(multi.length ? [E('Regroupe les termes de même puissance', multi.map(([c, k]) => { const l = termes.filter((t) => t[1] === k); return `${poly(l)} = ${poly([[c, k]])}`; }), 'On additionne les nombres de devant.')] : []), E('Cherche la plus grande puissance', `C'est ${X(Math.max(...tot.map((t) => t[1])))}`, `Puissances ${sens} : ${sens === 'croissantes' ? 'on finit' : 'on commence'} par elle.`), E('Écris dans l\'ordre', `P(x) = ${poly(tot)}`, 'Chaque terme garde son signe.')] }; };
export const ordonner = (termes, sens, points) => { const { tot, s } = rangement(termes, sens), reduit = termes.length > tot.length; return Q('reduire-ordonner', points, `P(x) = ${poly(termes)}. ${reduit ? 'Réduis et ordonne' : 'Ordonne'} P(x) suivant les puissances ${sens} de x.`, `P(x) = ${tot.map(([, k], i) => `{${i}} ${X(k)}`.trim()).join(' + ')}`, tot.map((t) => t[0]), s, { note: NEG }); };
export const choisirOrdonne = (termes, sens, faux, graine) => { const { tot, s } = rangement(termes, sens); return C('reduire-ordonner', 1, graine, `P(x) = ${poly(termes)}. Quelle est la forme réduite et ordonnée de P(x) ?`, [poly(tot), ...faux], s); };
// termes = [[p, q], N] pour p/q √N, tous multiples de √m.
export function sommeRacines(termes, m, points = 1) {
  const k = termes.map(([[p, q], N]) => { const r = Math.sqrt(N / m); return { p, q, N, r, t: p * r / q }; }), T = k.reduce((s, x) => s + x.t, 0);
  const ecrit = ({ p, q, N }, i) => `${p < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${q > 1 ? `${Math.abs(p)}/${q} ` : Math.abs(p) === 1 ? '' : Math.abs(p)}${rt(N)}`;
  return Q('sommes-racines', points, `Écris A = ${k.map(ecrit).join('')} sous la forme a${rt(m)}, avec a un nombre entier.`, `A = {0}${rt(m)}`, [T], [
    E('Simplifie chaque racine', k.filter((x) => x.r > 1).map((x) => `${rt(x.N)} = ${rt(x.r * x.r)} × ${rt(m)} = ${x.r}${rt(m)}`), `Chaque racine contient ${rt(m)}.`),
    E('Multiplie par le nombre de devant', k.filter((x) => x.r > 1 && (Math.abs(x.p) > 1 || x.q > 1)).map((x) => `${x.q > 1 ? `${Math.abs(x.p)}/${x.q}` : Math.abs(x.p)} × ${x.r}${rt(m)} = ${Math.abs(x.t)}${rt(m)}`)),
    E('Additionne les racines identiques', `A = ${somme(...k.map((x) => [x.t, rt(m)]))}`), E('Écris la réponse', `A = ${n(T)}${rt(m)}`)], T < 0 ? { note: NEG } : {});
}
export const sansBarres = (a, b, points = 1) => { const r = b / a; return Q('sans-barres', points, `g(x) = |−${a}x + ${b}|. Écris g(x) sans les barres de valeur absolue, selon les valeurs de x.`, `Si x ≤ {0} : g(x) = {1}x + {2}<br>Si x ≥ ce nombre : g(x) = {3}x + {4}`, [r, -a, b, a, -b], [
  E('Cherche où l\'intérieur vaut 0', `−${a}x + ${b} = 0 donne x = ${r}`, 'C\'est là que le signe change.', dessin.signes(r, false)), E('Avant ce nombre : positif', `Si x ≤ ${r} : g(x) = −${a}x + ${b}`, 'On enlève les barres, sans rien changer.'), E('Après ce nombre : négatif', `Si x ≥ ${r} : g(x) = ${a}x − ${b}`, 'On change tous les signes.')], { note: NEG, bareme: [[3, points / 2], [2, points / 2]] }); };
// (ax + b) / p = (c − x) / q
export const equationFractions = (a, b, p, c, q) => { const x = (p * c - q * b) / (q * a + p); return Q('equations-fractions', 1, `Résous dans ℝ : (${deux(a, b)}) / ${p} = (${c} − x) / ${q}.`, 'x = {0}', [x], [
  E('Fais le produit en croix', `${q}(${deux(a, b)}) = ${p}(${c} − x)`, 'Les fractions disparaissent.'), E('Développe', `${deux(q * a, q * b)} = ${p * c} − ${p}x`), E('Range et réduis', [`${q * a}x + ${p}x = ${p * c} ${plus(-q * b)}`, `${q * a + p}x = ${p * c - q * b}`], 'Qui change de côté change de signe.'), E('Divise et réponds', `x = ${p * c - q * b} / ${q * a + p} = ${n(x)}`)], { note: NEG }); };
// −ax + b ≥ 0
export const choisirInequation = (a, b, graine) => { const r = fr(b, a); return C('equations', 1, graine, `Quel intervalle est l'ensemble des solutions de l'inéquation −${a}x + ${b} ≥ 0 ?`, [`]−∞ ; ${r}]`, `[${r} ; +∞[`, `]−∞ ; ${r}[`, `]−∞ ; −${r}]`], [
  E('Range et réduis', `−${a}x ≥ −${b}`, 'Le nombre change de côté, donc de signe.'), E('Divise par le nombre devant x', `x ≤ ${r}`, `−${a} est négatif : ≥ devient ≤.`), E('Écris l\'ensemble des solutions', `S = ]−∞ ; ${r}]`, `${r} est solution : le crochet le garde.`, dessin.axe([[b / a, 'plein']], [-Infinity, b / a]))]); };
export const choisirIntervalle = (p, q, graine) => { const r = fr(p, q); return C('intervalles', 1, graine, `E est l'ensemble des réels x tels que ${r} > x. Quelle égalité est vraie ?`, [`E = ]−∞ ; ${r}[`, `E = [${r} ; +∞[`, `E = ]${r} ; +∞[`, `E = ]−∞ ; ${r}]`], [
  E('Lis l\'inégalité dans l\'autre sens', `${r} > x veut dire x < ${r}`, `x est plus petit que ${r}.`), E('Choisis les crochets', `${r} n'est pas dans E`, 'Avec < ou >, le crochet s\'ouvre vers dehors.'), E('Écris la réponse', `E = ]−∞ ; ${r}[`, undefined, dessin.axe([[p / q, 'vide']], [-Infinity, p / q]))]); };
// Un ensemble à écrire en intervalle. g, d = [nombre, compris ?], g absent : −∞.
export const intervalle = (g, d, points) => { const [a, c] = g ?? [], [b, e] = d, S = `${g && c ? '[' : ']'}${g ? n(a) : '−∞'} ; ${n(b)}${e ? ']' : '['}`, h = `${g ? `${n(a)} ${c ? '≤' : '<'} ` : ''}x ${e ? '≤' : '<'} ${n(b)}`;
  return Q('intervalles', points, `Écris sous forme d'intervalle l'ensemble des réels x tels que ${h.replaceAll('<', '&lt;')}.`, g ? '{0} {1} ; {2} {3}' : ']−∞ ; {0} {1}', g ? [c ? '[' : ']', a, b, e ? ']' : '['] : [b, e ? ']' : '['], [
    E('Regarde les bouts', [...(g ? [`${n(a)} ${c ? 'est compris' : 'n\'est pas compris'}`] : ['Pas de limite à gauche : −∞']), `${n(b)} ${e ? 'est compris' : 'n\'est pas compris'}`], 'Le trait sous le signe veut dire : nombre compris.', dessin.axe([...(g ? [[a, c ? 'plein' : 'vide']] : []), [b, e ? 'plein' : 'vide']], [g ? a : -Infinity, b])), E('Écris la réponse', S, 'Du côté de l\'infini, le crochet est ouvert.')], { sel: g ? { 0: ['[', ']'], 3: ['[', ']'] } : { 1: ['[', ']'] }, note: NEG }); };
// Quelle inéquation (ou équation) est vérifiée ? essais = [proposition, calcul, vrai ?], la bonne en premier.
export const choisirEssai = (chapitre, points, q, essais, graine) => C(chapitre, points, graine, q, essais.map((e) => e[0].replaceAll('<', '&lt;')), [
  E('Remplace dans chaque proposition', essais.slice(1).map((e) => `${e[0]} : ${e[1]}`), 'Aucune de ces trois ne marche.'), E('Garde celle qui marche', `${essais[0][0]} : ${essais[0][1]}`), E('Écris la réponse', essais[0][0])]);

/* Systèmes et problèmes */
export function systeme([a, b, c], [d, e, g], points = 1, isole) {
  const D = a * e - b * d, x = net((c * e - b * g) / D), y = net((a * g - c * d) / D), L = (p, q, r) => `${somme([p, 'x'], [q, 'y'])} = ${n(r)}`, base = { note: NEG, bareme: [[1, points * (points === 1.25 ? 0.6 : 0.5)], [1, points * (points === 1.25 ? 0.4 : 0.5)]] };
  const q = `Résous ce système par ${isole ? 'substitution' : 'combinaison'} :<br>${L(a, b, c)}<br>${L(d, e, g)}`, A = 'x = {0}<br>y = {1}', couple = E('Écris le couple solution', point(x, y), 'D\'abord x, ensuite y.');
  if (isole) { // [ligne, inconnue] : le nombre devant l'inconnue vaut 1 ou −1.
    const [l, i] = isole, [p, q1, r] = l === 1 ? [a, b, c] : [d, e, g], [u, w, z] = l === 1 ? [d, e, g] : [a, b, c], enX = i === 'x', s = enX ? p : q1, autre = enX ? 'y' : 'x', m = -(enX ? q1 : p) / s, k = r / s, U = enX ? u : w, W = enX ? w : u, fort = somme([m, autre], [k, '']), v1 = enX ? y : x, v2 = enX ? x : y, reste = z - U * k;
    return Q('systemes-directs', points, q, A, [x, y], [E(`Exprime ${i} avec ${autre}`, `${i} = ${fort}`, `Il n'y a pas de nombre devant ${i} : c'est facile.`), E(`Remplace ${i} dans l'autre équation`, enX ? `${n(U)}(${fort}) ${W < 0 ? '−' : '+'} ${somme([Math.abs(W), autre])} = ${n(z)}` : `${somme([W, autre])} ${U < 0 ? '−' : '+'} ${Math.abs(U)}(${fort}) = ${n(z)}`, `Il ne reste que ${autre} à trouver.`),
      E('Développe et réduis', [`${enX ? `${somme([U * m, autre], [U * k, ''], [W, autre])}` : `${somme([W, autre], [U * m, autre], [U * k, ''])}`} = ${n(z)}`, `${somme([W + U * m, autre])} = ${n(reste)}`]), E(`Trouve ${autre}`, `${autre} = ${n(reste)} / ${pa(W + U * m)} = ${n(v1)}`), E(`Trouve ${i}`, `${i} = ${n(m)} × ${pa(v1)} ${plus(k)} = ${n(v2)}`), couple], base);
  }
  const h = pgcd(b, e), m1 = Math.abs(e) / h, m2 = Math.abs(b) / h, s = b * e < 0 ? 1 : -1, K = a * m1 + s * d * m2, R = c * m1 + s * g * m2;
  return Q('systemes-directs', points, q, A, [x, y], [
    E('Fabrique le même nombre de y', [[a, b, c, m1, 'Première'], [d, e, g, m2, 'Deuxième']].map(([p, q2, r, m, nom]) => `${nom}${m > 1 ? ` × ${m}` : ''} : ${L(p * m, q2 * m, r * m)}`), m1 === 1 && m2 === 1 ? 'Rien à changer ici.' : 'On multiplie toute la ligne.'),
    E(s > 0 ? 'Additionne les deux équations' : 'Soustrais les deux équations', [`${somme([a * m1, 'x'], [s * d * m2, 'x'])} = ${n(c * m1)} ${plus(s * g * m2)}`, `${somme([K, 'x'])} = ${n(R)}`], 'Les y s\'en vont.'), E('Trouve x', `x = ${n(R)}${K === 1 ? '' : ` / ${pa(K)} = ${n(x)}`}`),
    E('Remplace x pour trouver y', [`${somme([d * x, ''], [e, 'y'])} = ${n(g)}`, `${somme([e, 'y'])} = ${n(g - d * x)}`, `y = ${n(y)}`], 'On utilise la deuxième équation.'), couple], base);
}
export const choisirCouple = (q, essais, points, graine, chapitre = 'systemes-directs') => choisirEssai(chapitre, points, q, essais, graine);
export const ages = (pere, enfant, age, retraite, fois) => { const d = retraite - age, e = retraite / fois; return Q('problemes', 1, `${pere} a ${age} ans. Quand ${pere} aura ${retraite} ans, il aura ${fois} fois l'âge de sa fille ${enfant}. Quel âge a ${enfant} aujourd'hui ?`, `${enfant} a {0} ans`, [e - d], [
  E('Calcule le temps qui passe', `${retraite} − ${age} = ${d} ans`, 'Il passe pour tous les deux.'), E('Calcule l\'âge futur', `${retraite} / ${fois} = ${e} ans`, `Le père a ${fois} fois cet âge : on divise par ${fois}.`), E('Reviens à aujourd\'hui', `${e} − ${d} = ${e - d} ans`), E('Réponds par une phrase', `Aujourd'hui, ${enfant} a ${e - d} ans.`)]); };
// Exercice de 3 points : un terrain L sur l qu'on agrandit de x mètres.
export const exerciceTerrain = (L, l, max) => { const P = 2 * (L + l), x = (max - P) / 4; return { contexte: `Une cour rectangulaire mesure ${L} m de longueur et ${l} m de largeur. On augmente la longueur et la largeur de x mètres (x est positif).`, questions: [
  Q('problemes', 1, 'Écris le périmètre P de la nouvelle cour en fonction de x.', 'P = {0}x + {1}', [4, P], [E('Écris les nouvelles dimensions', [`Longueur : ${L} + x`, `Largeur : ${l} + x`]), E('Écris la formule', 'P = 2 × (longueur + largeur)'), E('Remplace et calcule', [`P = 2 × (${L} + x + ${l} + x)`, `P = 2 × (2x + ${L + l})`, `P = 4x + ${P}`], '2 multiplie les deux termes.')]),
  Q('problemes', 2, `Pour quelles valeurs de x le périmètre reste-t-il inférieur ou égal à ${max} m ?`, 'x est entre {0} et {1}', [0, x], [E('Traduis la phrase', `4x + ${P} ≤ ${max}`, 'Inférieur ou égal : ≤.'), E('Range et réduis', `4x ≤ ${max} − ${P} = ${max - P}`), E('Divise et réponds', `x ≤ ${max - P} / 4 = ${x}`, '4 est positif : le sens ne change pas.'), E('Réponds par une phrase', `x est entre 0 et ${x} mètres.`, 'x est positif.')], { bareme: [[1, 0.5], [1, 1.5]] }) ] }; };
export const encadrerSomme = (nom, a, b, min, max) => { const k = (a + b) / (a * b), [p, q] = fr(a + b, a * b).split('/'), g = (x) => f(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return Q('problemes', 3, `${nom} a x francs. La moitié sert au loyer et le quart sert à l'école des enfants. Ces dépenses sont supérieures ou égales à ${g(min)} F, et inférieures ou égales à ${g(max)} F. Trouve un encadrement de x.`, 'Dépenses = {0} x<br>{1} ≤ x ≤ {2}', [k, min / k, max / k], [
  E('Écris les dépenses', [`1/${a} x + 1/${b} x`, `= ${b / a}/${b} x + 1/${b} x = ${p}/${q} x`], 'On met au même dénominateur.'), E('Traduis la phrase', `${g(min)} ≤ ${p}/${q} x ≤ ${g(max)}`), E('Isole x', `On multiplie tout par ${q}/${p}`, `${q}/${p} est positif : le sens ne change pas.`), E('Remplace et calcule', [`${g(min)} × ${q}/${p} = ${g(min / k)}`, `${g(max)} × ${q}/${p} = ${g(max / k)}`]), E('Écris l\'encadrement', `${g(min / k)} ≤ x ≤ ${g(max / k)}`)], { bareme: [[1, 1], [2, 2]], note: FRAC }); };
// Exercice de 3 points : billets à deux prix. x à p francs, y à k × p francs.
export function exerciceBillets(x, y, p, k) {
  const T = x + y, S = p * x + k * p * y, R = S / p; return { contexte: `Pour la fête de l'école, l'entrée coûte ${p} F pour un enfant et ${k * p} F pour un adulte. On vend ${T} entrées et on reçoit ${S} F. x est le nombre d'enfants, y est le nombre d'adultes.`, questions: [
    Q('systemes', 0.5, 'Traduis cette histoire par un système d\'équations.', `x + y = {0}<br>${p}x + ${k * p}y = {1}`, [T, S], [E('Traduis en deux équations', [`x + y = ${T}`, `${p}x + ${k * p}y = ${S}`], 'D\'abord les entrées, puis l\'argent.')], { bareme: parts(2, 0.25) }),
    { ...systeme([1, 1, T], [1, k, R], 1.5) },
    Q('systemes', 1, 'Combien d\'enfants et combien d\'adultes sont venus ?', 'Enfants : {0}<br>Adultes : {1}', [x, y], [E('Utilise la question d\'avant', [`x = ${x}`, `y = ${y}`], `On a divisé la deuxième équation par ${p}.`), E('Vérifie par le calcul', `${p} × ${x} + ${k * p} × ${y} = ${S}`), E('Réponds par une phrase', `Il y a ${x} enfants et ${y} adultes.`)], { bareme: parts(2, 0.5) })] };
}
// Exercice de 2 points : x femmes, y hommes, x − y = d. Après l'arrivée de k et k : k2 fois plus de femmes.
export function exerciceReunion(x, y, k, fois) {
  const d = x - y, r = (fois - 1) * k; return { contexte: `Dans une réunion, il y a ${d} femmes de plus que d'hommes. ${k} femmes et ${k} hommes arrivent. Il y a alors ${fois} fois plus de femmes que d'hommes. Au départ, il y avait x femmes et y hommes.`, questions: [
    Q('systemes', 1, 'Écris le système que x et y vérifient.', `x − y = {0}<br>x − ${fois}y = {1}`, [d, r], [E('Traduis en deux équations', [`x − y = ${d}`, `x + ${k} = ${fois}(y + ${k})`], `Chaque groupe gagne ${k} personnes.`), E('Développe et réduis', [`x + ${k} = ${fois}y + ${fois * k}`, `x − ${fois}y = ${r}`])], { bareme: parts(2, 0.5) }),
    Q('systemes', 1, 'Combien y avait-il de femmes et d\'hommes au départ ?', 'Femmes : {0}<br>Hommes : {1}', [x, y], [E('Soustrais les deux équations', [`(x − y) − (x − ${fois}y) = ${d} − ${r}`, `${somme([fois - 1, 'y'])} = ${d - r}`], 'Les x s\'en vont.'), E('Calcule y, puis x', [...(fois > 2 ? [`y = ${d - r} / ${fois - 1} = ${y}`] : []), `x = ${d} + ${y} = ${x}`]), E('Réponds par une phrase', `Il y avait ${x} femmes et ${y} hommes.`)], { bareme: parts(2, 0.5) })] };
}

/* Applications et fonctions */
export const choisirExpression = (type, bonne, raison, faux, graine, points = 1) => C('affines-images', points, graine, `Laquelle de ces expressions est celle d'une application ${type} ?`, [bonne, ...faux], [
  E('Rappelle-toi la règle', type === 'linéaire' ? 'Linéaire : f(x) = ax' : 'Affine : f(x) = ax + b', 'a et b sont des nombres.'), E('Compare avec la règle', raison), E('Écris la réponse', bonne, 'Les autres n\'ont pas cette forme.')]);
export const sens = (expr, a, compare, monte, graine, points = 1) => { const props = ['croissante', 'décroissante', 'constante'], bon = monte ? 'croissante' : 'décroissante', s = [E('Regarde le nombre devant x', `a = ${a}`, 'Son signe donne le sens.'), E('Cherche son signe', [compare, `Donc ${a} est ${monte ? 'positif' : 'négatif'}`]), E('Conclus', `f est ${bon} sur ℝ`.replace(' sur ℝ', ''), 'Négatif : elle descend. Positif : elle monte.', dessin.pente(monte))];
  return graine ? C('affines-graphique', points, graine, `f est définie par f(x) = ${expr}. Quel est le sens de variation de f ?`, [`f est ${bon}`, `f est ${monte ? 'décroissante' : 'croissante'}`, 'f est constante', 'f n\'est ni croissante, ni décroissante'], s) : Q('affines-graphique', points, `f est définie par f(x) = ${expr}. Quel est le sens de variation de f ?`, `${a} est {0}<br>f est {1}`, [monte ? 'positif' : 'négatif', bon], s, { sel: { 0: ['positif', 'négatif'], 1: props }, bareme: parts(2, points / 2) }); };
export const choisirCroissante = (bonne, faux, raison, graine) => C('affines-graphique', 1, graine, 'f est une application affine croissante. Quelle affirmation est vraie ?', [bonne, ...faux].map((x) => x.replace('<', '&lt;')), [E('Rappelle-toi la règle', 'f est croissante : elle garde l\'ordre', 'Le plus petit nombre a la plus petite image.', dessin.pente(true)), E('Compare les deux nombres', raison), E('Écris la réponse', bonne)]);
// f linéaire, f(x0) = p/q.
const etapesLineaire = (x0, [p, q]) => [E('Écris la forme de f(x)', 'f(x) = ax'), E('Remplace par la valeur connue', `a × ${pa(x0)} = ${fr(p, q)}`), E('Divise pour trouver a', `a = ${fr(p, q)} / ${pa(x0)} = ${fr(p, q * x0)}`), E('Écris la réponse', `f(x) = ${affine([p, q * x0].map((v) => v * Math.sign(q * x0)), [0, 1])}`)];
export const lineaire = (x0, p, points) => Q('affines-images', points, `f est l'application linéaire telle que f(${n(x0)}) = ${n(p)}. Trouve f(x).`, 'f(x) = {0}x', [p / x0], etapesLineaire(x0, [p, 1]), { note: NEG });
export const choisirLineaire = (x0, v, faux, points, graine) => C('affines-images', points, graine, `f est une application linéaire telle que f(${n(x0)}) = ${fr(...v)}. Quelle est l'expression de f(x) ?`, [`${fr(v[0], v[1] * x0)} x`, ...faux], etapesLineaire(x0, v));
export const choisirLineaireRacine = (m, graine) => { const r = rt(m); return C('affines-images', 1, graine, `f est une application linéaire telle que f(${r}) = ${m}. Quelle est l'expression de f(x) ?`, [`${r} x`, `${m}x`, `${m}${r} x`, `${r} / ${m} x`], [E('Écris la forme de f(x)', 'f(x) = ax'), E('Remplace par la valeur connue', `a × ${r} = ${m}`), E('Divise pour trouver a', `a = ${m} / ${r} = ${r}`, `Car ${r} × ${r} = ${m}.`), E('Écris la réponse', `f(x) = ${r} x`)]); };
export const lireLineaire = (p, q) => { const pts = { A: [q, p] }, g = (c) => dessin.repere(pts, [], [[p / q, 0, 'var(--red)']], c); return Q('affines-graphique', 1, `La droite représente une application linéaire f. Un carreau mesure 1. Trouve f(x).${sansPoints(g())}`, 'f(x) = {0} x', [p / q], [
  E('Écris la forme de f(x)', 'f(x) = ax', 'La droite passe par l\'origine.'), E('Lis un point de la droite', `A${point(q, p)}, donc f(${q}) = ${p}`, 'On choisit un point sur le quadrillage.', g()), E('Divise pour trouver a', `a = ${p} / ${q}`), E('Écris la réponse', `f(x) = ${p}/${q} x`)], { note: FRAC }); };
// La droite y = ax + b passe par le point (x0 ; y0). Où f(x) dépasse-t-elle y0 ?
// La droite doit monter (a > 0) : la correction le dit.
export const choisirLecture = (a, b, x0, graine) => { if (a <= 0) throw new Error('choisirLecture : la droite doit monter'); const y0 = a * x0 + b, g = () => dessin.repere({ A: [x0, y0] }, [], [[a, b, 'var(--red)']]); return C('affines-graphique', 1, graine, `La droite représente une application affine f. Un carreau mesure 1. Quel est l'ensemble des solutions de f(x) > ${n(y0)} ?${sansPoints(g())}`, [`]${n(x0)} ; +∞[`, `[${n(x0)} ; +∞[`, `]−∞ ; ${n(x0)}[`, `]${n(y0)} ; +∞[`], [
  E('Cherche le point de hauteur ' + n(y0), `A${point(x0, y0)}, donc f(${n(x0)}) = ${n(y0)}`, undefined, g()), E('Regarde où la droite est plus haute', `C'est à droite de A : x > ${n(x0)}`, 'La droite monte.'), E('Écris l\'ensemble des solutions', `S = ]${n(x0)} ; +∞[`, `${n(x0)} n'est pas solution : f(x) doit dépasser ${n(y0)}.`)]); };
// Tracer une droite sur la feuille avec deux points.
export const tracer = (chapitre, points, q, lignes, pts, [a, b], pourquoi = 'Deux points suffisent.') => Q(chapitre, points, q, '', [], [E('Trouve deux points', lignes, pourquoi), E('Place les deux points', Object.entries(pts).map(([x, p]) => `${x}${point(...p)}`)), E('Trace la droite', 'Relie-les à la règle, et dépasse', 'Une droite ne s\'arrête pas aux points.', dessin.repere(pts, [], [[a, b]]))], { trace: true });
export const tracerAffine = (a, b, points) => tracer('droites-tracer', points, `f est l'application affine définie par f(x) = ${deux(a, b)}. Représente f dans un repère orthonormé, sur ta feuille (unité : 1 cm).`, [`f(0) = ${n(b)}`, `f(1) = ${n(a)} ${plus(b)} = ${n(a + b)}`], { A: [0, b], B: [1, a + b] }, [a, b], 'On prend des x faciles.');

const interdit = (bas) => bas.map(([a, b]) => `${deux(a, b)} = 0 donne x = ${fr(-b, a)}`);
// Ensemble de définition. bas = [a, b] pour chaque parenthèse ax + b ; interdits du plus petit au plus grand.
export const domaine = (def, bas, points, nom = 'f') => { const l = bas.map(([a, b]) => [-b, a]).sort((u, v) => u[0] / u[1] - v[0] / v[1]), D = bas.map(([a, b]) => `(${deux(a, b)})`).join(''); return Q('rationnelles', points, def, `${nom} n'est pas définie pour<br>${l.map((_, i) => `x = {${i}}`).join(' et ')}`, l.map(([a, b]) => a / b), [
  E('Rappelle-toi la règle', 'On ne peut pas diviser par 0', 'Seul le bas compte.'), E('Écris le dénominateur égal à 0', `${D} = 0`, bas.length > 1 ? 'Une des parenthèses vaut 0.' : undefined), E('Résous pour chaque parenthèse', interdit(bas)), E('Écris la réponse', `On enlève ${l.map((x) => fr(...x)).join(' et ')}`, `Pour les autres nombres, ${nom} est définie.`)], { note: `${bas.length > 1 ? 'Écris le plus petit d\'abord. ' : ''}${FRAC}`, ...(bas.length > 1 ? { bareme: parts(2, points / 2) } : {}) }); };
export const domaineFraction = (haut, p, q) => Q('rationnelles', 1, `g est la fonction rationnelle définie par g(x) = ${haut}x / (x + ${p}/${q}). Son ensemble de définition est ℝ sans un nombre. Lequel ?`, '{0}', [-p / q], [E('Rappelle-toi la règle', 'On ne peut pas diviser par 0', 'Seul le bas compte.'), E('Écris le dénominateur égal à 0', `x + ${p}/${q} = 0`), E('Range et réduis', `x = −${p}/${q}`, 'Le nombre change de côté, donc de signe.'), E('Écris la réponse', `On enlève −${p}/${q}`, 'Pour les autres nombres, g est définie.')], { note: FRAC });
export const choisirImageZero = (a, b, c, d, faux, graine) => C('rationnelles-images', 1, graine, `h est la fonction rationnelle définie par h(x) = (${deux(a, b)}) / (${deux(c, d)}). Quelle est l'image de 0 par h ?`, [fr(b, d), ...faux], [E('Remplace x par le nombre', `h(0) = (${n(a)} × 0 ${plus(b)}) / (${n(c)} × 0 ${plus(d)})`, 'Un nombre fois 0 donne 0.'), E('Calcule et réponds', `h(0) = ${n(b)} / ${n(d)}${b % d ? '' : ` = ${fr(b, d)}`}`)]);
// (p − x) / (ax + b) : l'image de x0, puis celle du nombre interdit.
export const imagesPossibles = (p, a, b, x0) => { const h = p - x0, d = a * x0 + b, i = -b / a; return Q('rationnelles-images', 1, `q est la fonction rationnelle définie par q(x) = (${p} − x) / (${deux(a, b)}). Calcule, si c'est possible, l'image de ${n(x0)}, puis celle de ${f(i)}.`, `q(${n(x0)}) = {0}<br>L'image de ${f(i)} {1}`, [h / d, 'n\'existe pas'], [
  E('Remplace x par le nombre', `q(${n(x0)}) = (${p} − ${pa(x0)}) / (${a} × ${pa(x0)} + ${b})`), E('Calcule et réponds', `q(${n(x0)}) = ${n(h)} / ${pa(d)} = ${fr(h, d)}`), E('Vérifie le dénominateur', `${a} × ${pa(i)} + ${b} = 0`, 'On ne peut pas diviser par 0.'), E('Conclus', `L'image de ${f(i)} n'existe pas`)], { sel: { 1: ['est 0', 'est 1', 'n\'existe pas'] }, bareme: parts(2, 0.5), note: NEG }); };

// Exercice : f(x) = a²x² − b² − k(ax + b), g(x) = (ax − b − k)(x + c), puis leur quotient. 4 points.
export function exercicePolynomes(a, b, k, c) {
  const F = deux(a, b), G = deux(a, -b - k), m = b + k, x1 = fr(m, a), x2 = fr(c - b, a - 1), h = `(${F}) / (x + ${c})`; return { contexte: `On donne f(x) = ${a * a}x² − ${b * b} − (${a * k}x + ${b * k}) et g(x) = (${G})(x + ${c}).`, questions: [
    Q('factoriser', 1, 'Factorise f(x).', `f(x) = (${F})({0}x + {1})`, [a, -m], [E('Factorise chaque partie', [`${a * a}x² − ${b * b} = (${deux(a, -b)})(${F})`, `${a * k}x + ${b * k} = ${k}(${F})`], 'A² − B² = (A − B)(A + B).'), E('Mets-le devant', `f(x) = (${F})[(${deux(a, -b)}) − ${k}]`, `(${F}) est dans les deux termes.`), E('Écris la réponse', `f(x) = (${F})(${G})`)], { note: NEG }),
    Q('equations-produit', 1, 'Résous dans ℝ l\'équation f(x) = g(x).', 'x = {0} ou x = {1}', [m / a, (c - b) / (a - 1)].sort((u, v) => u - v), [E('Passe tout du même côté', `(${F})(${G}) − (${G})(x + ${c}) = 0`), E('Mets-le devant', [`(${G})[(${F}) − (x + ${c})] = 0`, `(${G})(${deux(a - 1, b - c)}) = 0`], `(${G}) est dans les deux termes.`), E('Résous pour chaque parenthèse', interdit([[a, -m], [a - 1, b - c]])), E('Écris les solutions', `x = ${x1} ou x = ${x2}`)], { note: `Écris la plus petite solution d'abord. ${FRAC}`, bareme: parts(2, 0.5) }),
    domaine(`On pose h(x) = (${F})(${G}) / [(${G})(x + ${c})]. Trouve les nombres pour lesquels h n'est pas définie.`, [[a, -m], [1, c]], 0.5, 'h'),
    Q('rationnelles', 0.5, 'Simplifie h(x), quand h est définie.', 'h(x) = ({0}x + {1}) / (x + {2})', [a, b, c], [E('Barre la parenthèse commune', `(${G}) est en haut et en bas`, 'Un facteur, pas un terme.'), E('Écris la réponse', `h(x) = ${h}`)]),
    Q('rationnelles-images', 0.5, 'Calcule l\'image de 1 par h.', 'h(1) = {0}', [(a + b) / (1 + c)], [E('Remplace x par le nombre', `h(1) = (${a} × 1 + ${b}) / (1 + ${c})`, 'On prend l\'expression simplifiée.'), E('Calcule et réponds', `h(1) = ${a + b}/${1 + c}${pgcd(a + b, 1 + c) > 1 ? ` = ${fr(a + b, 1 + c)}` : ''}`)], { note: FRAC }),
    Q('rationnelles-images', 0.5, 'Trouve l\'antécédent de 1 par h.', 'x = {0}', [(c - b) / (a - 1)], [E('Écris l\'équation', `${h} = 1`), E('Fais le produit en croix', `${F} = x + ${c}`), E('Range et réduis', `${somme([a - 1, 'x'])} = ${c - b}`), E('Divise et vérifie', `x = ${x2}`, `h est bien définie pour ${x2}.`)], { note: FRAC })] };
}
// Exercice de 4 points : Q(x) = (1 − ax)(p − x) / [(c + x)(2ax − 2)], puis Q(√m).
export function exerciceQuotient(a, p, c, m, [bas, haut], [mini, maxi]) {
  const r = rt(m), k = p + c, t = m + p * c, D = c * c - m, B = 2 * D; return { contexte: `On considère la fonction rationnelle Q définie par Q(x) = (1 − ${a}x)(${p} − x) / [(${c} + x)(${2 * a}x − 2)].`, questions: [
    domaine('Trouve les nombres pour lesquels Q n\'est pas définie.', [[1, c], [2 * a, -2]], 1, 'Q'),
    Q('rationnelles', 1, 'Simplifie Q(x), quand Q est définie.', 'Q(x) = (x − {0}) / [{1}(x + {2})]', [p, 2, c], [E('Cherche la même parenthèse', [`1 − ${a}x = −(${a}x − 1)`, `${2 * a}x − 2 = 2(${a}x − 1)`]), E('Barre la parenthèse commune', `Q(x) = −(${p} − x) / [2(x + ${c})]`, `(${a}x − 1) est en haut et en bas.`), E('Écris la réponse', `Q(x) = (x − ${p}) / [2(x + ${c})]`, `−(${p} − x) = x − ${p}.`)]),
    Q('denominateur', 1, `Calcule Q(${r}), sans racine carrée au dénominateur.`, `Q(${r}) = ({0}${r} − {1}) / {2}`, [k, t, B], [E('Remplace x', `Q(${r}) = (${r} − ${p}) / [2(${r} + ${c})]`), E('Trouve l\'expression conjuguée', `${c} − ${r}`, 'On change le signe du milieu.'), E('Calcule le haut', [`(${r} − ${p})(${c} − ${r})`, `= ${c}${r} − ${m} − ${p * c} + ${p}${r} = ${k}${r} − ${t}`]), E('Calcule le bas', `2(${c}² − ${m}) = ${B}`, '(A + B)(A − B) = A² − B².'), E('Écris la réponse', `Q(${r}) = (${k}${r} − ${t}) / ${B}`)]),
    Q('denominateur', 1, `On donne ${f(bas)} &lt; ${r} &lt; ${f(haut)}. Donne un encadrement de Q(${r}) à 0,01 près.`, `{0} &lt; Q(${r}) &lt; {1}`, [mini, maxi], [E(`Multiplie par ${k}`, `${f(net(k * bas))} < ${k}${r} < ${f(net(k * haut))}`), E(`Soustrais ${t}`, `${f(net(k * bas - t))} < ${k}${r} − ${t} < ${f(net(k * haut - t))}`), E(`Divise par ${B}`, `${f(net((k * bas - t) / B))} < Q(${r}) < ${f(net((k * haut - t) / B))}`), E('Garde deux chiffres après la virgule', `${f(mini)} < Q(${r}) < ${f(maxi)}`, 'Ce sont deux nombres qui se suivent, à 0,01 près.')], { note: NEG, bareme: parts(2, 0.5) })] };
}
// Exercice de 3 points : f(x) = (kx² − kpx) / [(x − p)(cx − d)] = kx / (cx − d).
export function exerciceRationnelle(k, p, c, d, i, y) {
  const v = [k * i / (c * i - d), 0], ante = -y * d / (k - y * c); return { contexte: `f est la fonction rationnelle définie par f(x) = (${k}x² − ${k * p}x) / [(x − ${p})(${c}x − ${d})].`, questions: [
    domaine('Trouve les nombres pour lesquels f n\'est pas définie.', [[1, -p], [c, -d]], 0.5),
    Q('rationnelles', 0.5, 'Simplifie f(x), quand f est définie.', 'f(x) = {0}x / ({1}x − {2})', [k, c, d], [E('Mets x en facteur', `${k}x² − ${k * p}x = ${k}x(x − ${p})`), E('Barre la parenthèse commune', `(x − ${p}) est en haut et en bas`, 'Un facteur, pas un terme.'), E('Écris la réponse', `f(x) = ${k}x / (${c}x − ${d})`)]),
    Q('rationnelles-images', 1.5, `Trouve, si c'est possible, les images par f de 0, de ${f(i)} et de ${p}.`, `f(0) = {0}<br>f(${f(i)}) = {1}<br>L'image de ${p} {2}`, [0, v[0], 'n\'existe pas'], [E('Calcule l\'image de 0', `f(0) = 0 / (−${d}) = 0`), E(`Calcule l'image de ${f(i)}`, [`En haut : ${k} × ${f(i)} = ${f(k * i)}`, `En bas : ${c} × ${f(i)} − ${d} = ${n(c * i - d)}`, `f(${f(i)}) = ${f(k * i)} / ${pa(c * i - d)} = ${fr(k * i, c * i - d)}`]), E(`Regarde pour ${p}`, `f n'est pas définie pour ${p}`, 'On l\'a vu à la première question.')], { sel: { 2: ['est 0', 'est 1', 'n\'existe pas'] }, bareme: parts(3, 0.5), note: FRAC }),
    Q('rationnelles-images', 0.5, `Trouve l'antécédent de ${n(y)} par f.`, 'x = {0}', [ante], [E('Écris l\'équation', `${k}x / (${c}x − ${d}) = ${n(y)}`), E('Fais le produit en croix', [`${k}x = ${n(y)}(${c}x − ${d})`, `${k}x = ${deux(y * c, -y * d)}`]), E('Range et réduis', `${k - y * c}x = ${-y * d}`), E('Divise et vérifie', `x = ${n(ante)}`, `f est bien définie pour ${n(ante)}.`)])] };
}
// Exercice de 4 points : f(x) = |2x − p| + |−2x + q|, avec p > q.
export function exerciceValeursAbsolues2(p, q) {
  const g = q / 2, d = p / 2, S = p + q, m = p - q, A = `2x − ${p}`, B = `−2x + ${q}`, V = ['croissante', 'décroissante', 'constante'], x0 = g - 1, x3 = d + 1, y0 = -4 * x0 + S, y3 = 4 * x3 - S; return { contexte: `On considère l'application f définie par f(x) = |${A}| + |${B}|.`, questions: [
    Q('sans-barres', 1.5, 'Écris f(x) sans les barres de valeur absolue, sur chaque intervalle.', `Si x ≤ ${g} : f(x) = {0}x + {1}<br>Si ${g} ≤ x ≤ ${d} : f(x) = {2}<br>Si x ≥ ${d} : f(x) = {3}x + {4}`, [-4, S, m, 4, -S], [
      E('Cherche où chaque intérieur vaut 0', [`${A} = 0 donne x = ${d}`, `${B} = 0 donne x = ${g}`], 'C\'est là que les signes changent.'), E('Écris le premier morceau', [`f(x) = −2x + ${p} − 2x + ${q}`, `f(x) = −4x + ${S}`], `À gauche de ${g}, le premier est négatif.`), E('Écris le deuxième morceau', [`f(x) = −2x + ${p} + 2x − ${q}`, `f(x) = ${m}`], 'Au milieu, les deux sont négatifs.'), E('Écris le troisième morceau', [`f(x) = 2x − ${p} + 2x − ${q}`, `f(x) = 4x − ${S}`], `À droite de ${d}, le deuxième est négatif.`)], { note: NEG, bareme: [[2, 0.5], [1, 0.5], [2, 0.5]] }),
    Q('affines-intervalles', 0.75, `Donne le sens de variation de f pour x ≤ ${g}, puis entre ${g} et ${d}, puis pour x ≥ ${d}.`, `x ≤ ${g} : f est {0}<br>Entre ${g} et ${d} : f est {1}<br>x ≥ ${d} : f est {2}`, [V[1], V[2], V[0]], [E('Regarde le nombre devant x', [`−4x + ${S} : c'est −4`, `${m} : il n'y a pas de x`, `4x − ${S} : c'est 4`], 'Son signe donne le sens.'), E('Conclus', ['décroissante, constante, croissante'], 'Négatif : elle descend. Positif : elle monte.')], { sel: { 0: V, 1: V, 2: V }, bareme: parts(3, 0.25) }),
    Q('affines-intervalles', 1.5, 'Représente f dans un repère orthonormé, sur ta feuille (unité : 1 cm).', '', [], [E('Calcule quatre points', [`f(${x0}) = ${y0} et f(${g}) = ${m}`, `f(${d}) = ${m} et f(${x3}) = ${y3}`], 'Un point à chaque changement, un de chaque côté.'), E('Relie les points à la règle', 'Trois morceaux, sans lever le crayon', 'On continue après les deux bouts.', dessin.repere({ A: [x0, y0], B: [g, m], C: [d, m], D: [x3, y3] }, [['A', 'B', 'var(--red)'], ['B', 'C', 'var(--red)'], ['C', 'D', 'var(--red)']]))], { trace: true }),
    Q('affines-intervalles', 0.25, 'Avec le graphique, donne le nombre de solutions de l\'équation f(x) = 0.', 'Nombre de solutions : {0}', [0], [E('Regarde l\'axe des x', 'La courbe ne touche pas cet axe', `Son point le plus bas est à la hauteur ${m}.`), E('Conclus', 'Il y a 0 solution')])] };
}
// Exercice de 4 points : une application affine en trois morceaux, donnée par ses expressions.
export function exerciceMorceaux(l, [u, v], bouts, essais, y, sol) {
  const F = (x) => { const [a, b] = l[x <= u ? 0 : x <= v ? 1 : 2]; return a * x + b; }, nom = (x) => (x <= u ? 'gauche' : x <= v ? 'milieu' : 'droite'), pts = { A: [bouts[0], F(bouts[0])], B: [u, F(u)], C: [v, F(v)], D: [bouts[1], F(bouts[1])] }, rouge = [['A', 'B', 'var(--red)'], ['B', 'C', 'var(--red)'], ['C', 'D', 'var(--red)']];
  return { contexte: `f est l'application affine par intervalles définie par :<br>f(x) = ${deux(...l[0])} si x ≤ ${u}<br>f(x) = ${deux(...l[1])} si ${u} ≤ x ≤ ${v}<br>f(x) = ${deux(...l[2])} si x ≥ ${v}`, questions: [
    Q('affines-intervalles', 1, `Calcule f(${n(essais[0])}) et f(${n(essais[1])}).`, essais.map((x, i) => `f(${n(x)}) = {${i}}`).join('<br>'), essais.map(F), [...essais.map((x) => { const [a, b] = l[x <= u ? 0 : x <= v ? 1 : 2]; return E(`Prends le morceau de ${nom(x)}`, `f(${n(x)}) = ${n(a)} × ${pa(x)} ${plus(b)} = ${n(F(x))}`, `${n(x)} est ${x <= u ? `plus petit que ${u}` : `plus grand que ${v}`}.`); })], { bareme: parts(2, 0.5), note: NEG }),
    Q('affines-intervalles', 2, 'Représente f dans un repère orthonormé, sur ta feuille (unité : 1 cm).', '', [], [E('Calcule quatre points', [`f(${n(bouts[0])}) = ${n(F(bouts[0]))} et f(${u}) = ${n(F(u))}`, `f(${v}) = ${n(F(v))} et f(${bouts[1]}) = ${n(F(bouts[1]))}`], 'Un point à chaque changement, un de chaque côté.'), E('Relie les points à la règle', 'Trois morceaux, sans lever le crayon', 'On continue après les deux bouts.', dessin.repere(pts, rouge))], { trace: true }),
    Q('affines-intervalles', 1, `Avec le graphique, résous l'équation f(x) = ${y}.`, 'x = {0} ou x = {1} ou x = {2}', sol, [E('Pars du nombre sur l\'axe des y', `On se place à la hauteur ${y}`, 'On cherche les x.'), E('Cherche tous les points', `La courbe y passe ${sol.length} fois`, 'Un point sur chaque morceau.', dessin.repere(pts, rouge, [[0, y, 'var(--ok)']])), E('Lis sur l\'axe des x', `x = ${sol.map(n).join(', x = ')}`)], { note: 'Écris les solutions du plus petit au plus grand.' })] };
}
// Exercice de 5 points : deux tarifs.
export function exerciceTarifs(a, c, d, seances) {
  const x = d / (a - c), A = seances.map((s) => a * s), B = seances.map((s) => c * s + d); return { contexte: `Une piscine propose deux tarifs. Tarif A : ${a} F la séance. Tarif B : une carte à ${d} F, puis ${c} F la séance.`, questions: [
    Q('affines-intervalles', 1, `Calcule le prix de ${ou(seances)} séances avec chaque tarif.`, seances.map((s, i) => `${s} séances : A = {${2 * i}} F, B = {${2 * i + 1}} F`).join('<br>'), seances.flatMap((_, i) => [A[i], B[i]]), [E('Calcule avec le tarif A', seances.map((s, i) => `${a} × ${s} = ${A[i]}`), 'Pas de carte à payer.'), E('Calcule avec le tarif B', seances.map((s, i) => `${c} × ${s} + ${d} = ${B[i]}`), 'On ajoute la carte une seule fois.')], { bareme: parts(4, 0.25, 2) }),
    Q('affines', 1, 'x est le nombre de séances. Écris les prix A(x) et B(x).', 'A(x) = {0}x<br>B(x) = {1}x + {2}', [a, c, d], [E('Remplace le nombre par x', [`A(x) = ${a}x`, `B(x) = ${c}x + ${d}`], 'Même calcul, avec x séances.')], { bareme: [[1, 0.5], [2, 0.5]] }),
    Q('droites-tracer', 2, 'Représente A et B dans un même repère, sur ta feuille. Prends 1 cm pour 2 séances et 1 cm pour 1000 F.', '', [], [E('Trouve deux points', [`A : (0 ; 0) et (${seances[2]} ; ${A[2]})`, `B : (0 ; ${d}) et (${seances[2]} ; ${B[2]})`], 'Le tableau les donne déjà.'), E('Trace les deux droites', ['A passe par l\'origine', `B part de ${d}`], 'Le nombre de séances va sur l\'axe horizontal.', dessin.tarifs(a, c, d, seances[2], x))], { trace: true }),
    Q('problemes', 1, 'Pour combien de séances les deux prix sont-ils les mêmes ?', '{0} séances', [x], [E('Écris l\'équation', `${a}x = ${c}x + ${d}`), E('Range et réduis', `${a - c}x = ${d}`), E('Divise et réponds', `x = ${d} / ${a - c} = ${x}`), E('Réponds par une phrase', `Les deux prix sont les mêmes pour ${x} séances.`)])] };
}
