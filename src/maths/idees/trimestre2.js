import { rt } from '../outils.js';
import { vec } from '../gabarits2.js';
import { arc, chemin, U, degre, droit, droite, eg, l, lirePiste, lireXY, main, nb, piste, polaire, poly, pr, pt, r, repere, rond, rs, signe, t, vecteur, X, XY, Y } from './traits.js';

const entre = ([x, y], [u, v], k) => [x + (u - x) * k, y + (v - y) * k];
const milieu = (A, B) => entre(A, B, 0.5);
const deux = (x) => Math.round(x * 100) / 100;
const cos = (a) => Math.cos((a * Math.PI) / 180), sin = (a) => Math.sin((a * Math.PI) / 180), tan = (a) => Math.tan((a * Math.PI) / 180);
// « y = ax + b » bien écrit.
export const eqDroite = (a, b) => `y = ${a === 0 ? nb(b) : `${a === 1 ? '' : a === -1 ? '−' : nb(a)}x${b ? ` ${signe(b)}` : ''}`}`;
// Une droite qu'on règle par deux points : sur l'axe vertical (b), puis 2 carreaux plus à droite (a).
const PENTE = {
  reglages: { a: [-4, 4, 0.5, 'a'], b: [-4, 4, 1, 'b'] }, sens: 'libre',
  toucher: (x, y, d, v) => { const h = (95 - y) / U; return d[0] < 178 ? { b: h } : { a: (h - v.b) / 2 }; },
  regler: ({ a, b }) => ({ b, a: Math.max((-5 - b) / 2, Math.min((5 - b) / 2, a)) }),
};
// Un point qui tourne sur un cercle de rayon 78.
const O = [160, 95], R = 78;
const tuiles = (nx, nu, y) => { let s = '', x = 24; for (let i = 0; i < nx; i++, x += 23) s += r(x, y, 19, 46, 'f1') + t(x + 9.5, y + 28, 'x', 'blanc'); x += 8; for (let i = 0; i < nu; i++) s += r(x + 20 * Math.floor(i / 2), y + 24 * (i % 2), 16, 20, 'f2') + t(x + 8 + 20 * Math.floor(i / 2), y + 15 + 24 * (i % 2), '1', 'blanc'); return s; };

export default {
  'reduire-ordonner': (() => {
    const E = [['3x + 5 + 2x + 1', 5, 6], ['4x + 2 + 3x + 6', 7, 8]];
    return {
      depart: { a: 1, b: 1 }, reglages: { a: [0, 8, 1, 'nombre de x'], b: [0, 8, 1, 'nombre d\'unités'] },
      toucher: (x, y, d) => (d[1] < 140 ? { a: lirePiste(0, 8)(x) } : { b: lirePiste(0, 8)(x) }),
      dessin: ({ a, b }, i) => t(160, 26, E[i][0], 'gros') + tuiles(a, b, 38) + piste(a, 0, 8, { y: 114, nom: 'x' }).replace(/<text[^>]*class="petit">[^<]*<\/text>/g, '') + piste(b, 0, 8, { y: 157, nom: '1' }),
      lire: ({ a, b }) => `Tu as rangé : <b>${a ? `${a === 1 ? '' : a}x` : ''}${a && b ? ' + ' : ''}${b || (a ? '' : '0')}</b>`,
      intro: [{ d: 6, dire: 'Les x vont avec les x. Les nombres vont avec les nombres.', vers: { a: 3, b: 5 } }, { d: 5, dire: 'On ne mélange jamais les deux.', vers: { a: 4, b: 3 } }],
      missions: [
        { dire: 'Réduis 3x + 5 + 2x + 1.', ok: ({ a, b }) => a === 5 && b === 6, bravo: '3x + 2x = 5x et 5 + 1 = 6. Résultat : 5x + 6. On ne va pas plus loin !' },
        { dire: 'Réduis 4x + 2 + 3x + 6.', ok: ({ a, b }) => a === 7 && b === 8, bravo: '4x + 3x = 7x et 2 + 6 = 8. Résultat : 7x + 8.' }],
    };
  })(),
  polynomes: {
    depart: { b: 1 }, reglages: { b: [1, 6, 1, 'b'] }, sens: 'libre', toucher: (x, y) => ({ b: (x - 122 + (y - 104)) / 24 }),
    dessin: ({ b }) => { const c = 12 * b, x = 32, y = 14, g = 90; return r(x, y, g, g, 'f1') + t(x + 45, y + 51, 'x²', 'gros blanc') + r(x + g, y, c, g, 'case') + r(x, y + g, g, c, 'case') + r(x + g, y + g, c, c, 'f2') + (b > 1 ? t(x + g + c / 2, y + 50, `${b}x`, b > 2 ? 'gras' : 'petit') + t(x + 45, y + g + c / 2 + 6, `${b}x`, b > 2 ? 'gras' : 'petit') : '') + (b > 1 ? t(x + g + c / 2, y + g + c / 2 + 5, b * b, 'petit blanc') : '') + t(258, 56, `(x + ${b})²`, 'gros') + t(258, 88, `x² + ${2 * b}x + ${b * b}`, 'gras') + main(x + g + c, y + g + c); },
    lire: ({ b }) => `Un carré x², deux rectangles ${b === 1 ? '' : b}x, un carré ${b * b} : <b>x² + ${2 * b}x + ${b * b}</b>`,
    intro: [{ d: 6, dire: 'Un grand carré de côté x + b. On le découpe en 4 morceaux.', vers: { b: 5 } }, { d: 7, dire: 'N\'oublie jamais les deux rectangles : c\'est le 2ab.', vers: { b: 2 } }],
    missions: [
      { dire: 'Fais apparaître x² + 8x + 16.', ok: ({ b }) => b === 4, bravo: '(x + 4)² = x² + 2 × 4x + 4² = x² + 8x + 16' },
      { dire: 'Quel carré donne x² + 6x + 9 ?', ok: ({ b }) => b === 3, bravo: 'x² + 6x + 9 = (x + 3)². Tu viens de factoriser !' }],
  },
  factoriser: (() => {
    const E = [[12, 18, 6], [10, 15, 5]];
    return {
      depart: { k: 1 }, reglages: { k: [1, 9, 1, 'facteur'] }, toucher: (x) => ({ k: lirePiste(1, 9)(x) }),
      dessin: ({ k }, i) => { const [a, b] = E[i], ok = a % k === 0 && b % k === 0; return t(160, 36, `${a}x + ${b}`, 'gros') + t(160, 72, `${a} ÷ ${k} = ${a % k ? 'pas entier' : a / k}`, a % k ? 'rouge' : 't3') + t(160, 94, `${b} ÷ ${k} = ${b % k ? 'pas entier' : b / k}`, b % k ? 'rouge' : 't3') + t(160, 122, ok ? `= ${k}(${a / k === 1 ? '' : a / k}x + ${b / k})` : '?', 'gros') + piste(k, 1, 9, { nom: 'k' }); },
      lire: ({ k }, i) => { const [a, b, g] = E[i]; return a % k || b % k ? `${k} n'est pas un facteur commun.` : k === g ? '<b>C\'est le plus grand facteur commun.</b>' : `${k} marche. Y a-t-il plus grand ?`; },
      intro: [{ d: 6, dire: 'On cherche un nombre k qui divise les deux termes.', vers: { k: 5 } }, { d: 6, dire: 'On le met devant la parenthèse.', vers: { k: 3 } }],
      missions: [
        { dire: 'Factorise 12x + 18 avec le plus grand k.', ok: ({ k }) => k === 6, bravo: '12x + 18 = 6(2x + 3). Pour vérifier, développe.' },
        { dire: 'Factorise 10x + 15.', ok: ({ k }) => k === 5, bravo: '10x + 15 = 5(2x + 3)' }],
    };
  })(),
  thales: (() => {
    const A = [139.5, 34], B = [12, 146.4], C = [216, 146.4];
    return {
      depart: { k: 0.6 }, reglages: { k: [0.1, 0.9, 0.05, 'AM / AB'] }, sens: 'libre', toucher: (x, y) => ({ k: (y - 34) / 112.4 }),
      dessin: ({ k }) => { const M = entre(A, B, k), N = entre(A, C, k), b = [['AM / AB', 10], ['AN / AC', 8], ['MN / BC', 12]]; return poly([A, B, C]) + l(...A, ...M, 'c1 epais') + l(...A, ...N, 'c2 epais') + l(...M, ...N, 'c3 epais') + t(139.5, 26, 'A') + t(10, 166, 'B') + t(212, 166, 'C') + t(M[0] - 14, M[1], 'M', 'gras') + t(N[0] + 16, N[1], 'N', 'gras') + t(110, 180, 'AB = 10, AC = 8, BC = 12', 'petit') + pt(...M) + pt(...N) + main(...milieu(M, N)) + b.map(([nom, n], i) => t(238, 24 + 56 * i, nom, 'petit', 'start') + r(238, 30 + 56 * i, 74, 8, 'rail') + r(238, 30 + 56 * i, 74 * k, 8, `f${i + 1}`) + t(238, 56 + 56 * i, `${nb(n * k)} / ${n}`, 'petit', 'start')).join(''); },
      lire: ({ k }) => `AM = ${nb(10 * k)}, AN = ${nb(8 * k)}, MN = ${nb(12 * k)}. Les trois rapports valent <b>${nb(k)}</b>.`,
      intro: [{ d: 7, dire: '(MN) glisse en restant parallèle à (BC). Les longueurs changent.', vers: { k: 0.8 } }, { d: 7, dire: 'Mais les trois rapports restent égaux entre eux.', vers: { k: 0.35 } }],
      missions: [
        { dire: 'Place (MN) pour que AM = 5.', ok: ({ k }) => eg(k, 0.5), bravo: 'AM est la moitié de AB. Alors AN et MN sont aussi des moitiés : 4 et 6.' },
        { dire: 'Place (MN) pour que AN = 2.', ok: ({ k }) => eg(k, 0.25), bravo: '2 / 8 = 0,25. Donc MN = 0,25 × 12 = 3.' },
        { dire: 'Place (MN) pour que MN = 9.', ok: ({ k }) => eg(k, 0.75), bravo: '9 / 12 = 0,75. Donc AM = 7,5 et AN = 6.' }],
    };
  })(),
  'thales-papillon': (() => {
    const A = [130, 96], B = [60, 166], C = [186, 166];
    return {
      depart: { k: 0.8 }, reglages: { k: [0.3, 1, 0.1, 'AM / AB'] }, sens: 'libre', toucher: (x, y) => ({ k: (96 - y) / 70 }),
      dessin: ({ k }) => { const M = entre(A, B, -k), N = entre(A, C, -k); return poly([A, B, C], 'case') + poly([A, M, N], 'aire') + l(...B, ...M) + l(...C, ...N) + l(...M, ...N, 'c3 epais') + l(...B, ...C, 'c3 epais') + t(112, 101, 'A', 'gras') + t(48, 172, 'B') + t(198, 172, 'C') + t(M[0] + 13, M[1] + 10, 'M', 'gras') + t(N[0] - 13, N[1] + 10, 'N', 'gras') + t(123, 185, '6', 'gras') + main(...milieu(M, N)) + t(260, 50, `MN = ${nb(6 * k)}`, 'gros t3') + t(260, 100, `AM = ${nb(5 * k)}`) + t(260, 122, `AN = ${nb(4 * k)}`) + t(260, 150, 'AB = 5', 'petit') + t(260, 168, 'AC = 4', 'petit'); },
      lire: ({ k }) => `${nb(5 * k)} / 5 = ${nb(4 * k)} / 4 = ${nb(6 * k)} / 6 = <b>${nb(k)}</b>`,
      intro: [{ d: 6, dire: 'Les deux triangles se touchent en A. (MN) est parallèle à (BC).', vers: { k: 0.4 } }, { d: 7, dire: 'Le petit triangle est une copie retournée du grand.', vers: { k: 0.7 } }],
      missions: [
        { dire: 'Place (MN) pour que MN = 3.', ok: ({ k }) => eg(k, 0.5), bravo: '3 / 6 = 0,5. Donc AM = 2,5 et AN = 2.' },
        { dire: 'Rends les deux triangles de même taille.', ok: ({ k }) => eg(k, 1), bravo: 'Le rapport vaut 1. A est alors le centre de symétrie.' }],
    };
  })(),
  'thales-reciproque': (() => {
    const A = [150, 26], B = [24, 166], C = [250, 166];
    return {
      depart: { m: 4, n: 4 }, reglages: { m: [1, 9, 1, 'AM'], n: [0.5, 4.5, 0.5, 'AN'] }, sens: 'libre', toucher: (x, y, d) => ({ [d[0] < 150 ? 'm' : 'n']: ((y - 26) / 140) * (d[0] < 150 ? 10 : 5) }),
      dessin: ({ m, n }) => { const M = entre(A, B, m / 10), N = entre(A, C, n / 5), ok = eg(m, 2 * n); return poly([A, B, C]) + l(...M, ...N, ok ? 'c3 epais' : 'c1 epais') + l(...B, ...C, ok ? 'c3 epais' : 'trait') + t(150, 19, 'A') + t(14, 180, 'B') + t(260, 180, 'C') + main(...M) + t(M[0] - 24, M[1] + 2, 'M', 'gras') + main(...N) + t(N[0] + 24, N[1] + 2, 'N', 'gras') + t(36, 50, `${nb(m)} / 10`, 'gras t1') + t(36, 70, `= ${nb(m / 10)}`, 't1') + t(280, 50, `${nb(n)} / 5`, 'gras t2') + t(280, 70, `= ${nb(n / 5)}`, 't2'); },
      lire: ({ m, n }) => (eg(m, 2 * n) ? 'Rapports égaux : <b>(MN) est parallèle à (BC)</b>.' : `${nb(m / 10)} et ${nb(n / 5)} : différents, pas parallèles.`),
      intro: [{ d: 6, dire: 'AB = 10 et AC = 5. On déplace M et N.', vers: { m: 7, n: 2 } }, { d: 7, dire: 'On calcule AM/AB et AN/AC, puis on compare.', vers: { m: 4, n: 3 } }],
      missions: [
        { dire: 'Garde AM = 4. Place N pour que (MN) soit parallèle à (BC).', ok: ({ m, n }) => m === 4 && n === 2, bravo: '4 / 10 = 2 / 5 = 0,4. Les droites sont parallèles.' },
        { dire: 'Recommence avec AM = 6.', ok: ({ m, n }) => m === 6 && n === 3, bravo: '6 / 10 = 3 / 5 = 0,6. Même rapport, donc parallèles.' }],
    };
  })(),
  'partage-segment': {
    depart: { n: 4, p: 1 }, reglages: { n: [2, 8, 1, 'nombre de parts'], p: [0, 8, 1, 'parts prises'] },
    toucher: (x, y, d, v) => (d[1] < 105 ? { p: ((x - 30) / 260) * v.n } : { n: lirePiste(2, 8)(x) }), regler: ({ n, p }) => ({ n, p: Math.min(n, p) }),
    dessin: ({ n, p }) => { let s = r(30, 56, 260, 10, 'rail') + r(30, 56, (260 * p) / n, 10, 'f1'); for (let i = 0; i <= n; i++) s += l(30 + (260 * i) / n, 50, 30 + (260 * i) / n, 72); return s + t(14, 67, 'A') + t(306, 67, 'B') + main(30 + (260 * p) / n, 61) + t(30 + (260 * p) / n, 38, 'M', 'gras') + t(160, 108, `AM = ${p}/${n} de AB`, 'gros') + piste(n, 2, 8, { y: 148, nom: 'n' }); },
    lire: ({ n, p }) => `Le segment est coupé en <b>${n}</b> parts. Tu en prends <b>${p}</b>.`,
    intro: [{ d: 6, dire: 'En bas, tu choisis le nombre de parts égales.', vers: { n: 7, p: 1 } }, { d: 6, dire: 'En haut, tu places M : combien de parts prends-tu ?', vers: { n: 7, p: 4 } }],
    missions: [
      { dire: 'Place M aux 3/5 de [AB].', ok: ({ n, p }) => n === 5 && p === 3, bravo: '5 parts égales, on en prend 3.' },
      { dire: 'Place M aux 2/3 de [AB].', ok: ({ n, p }) => n === 3 && p === 2, bravo: '3 parts égales, on en prend 2.' }],
  },
  repere: {
    depart: { x: 1, y: 1 }, reglages: { x: [-8, 8, 1, 'x de B'], y: [-5, 5, 1, 'y de B'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => repere + l(X(-2), Y(-1), X(x), Y(-1), 'c2 epais') + l(X(x), Y(-1), X(x), Y(y), 'c3 epais') + vecteur([-2, -1], [x, y], 'c1') + pt(X(-2), Y(-1), 'A', -12, 4) + main(X(x), Y(y)) + t(X(x) + (x > 6 ? -22 : 22), Y(y) + 5, 'B', 'gras'),
    lire: ({ x, y }) => { const a = x + 2, b = y + 1, d = a * a + b * b, e = Math.sqrt(d); return `${vec('AB')}(${nb(a)} ; ${nb(b)}) et AB = ${rt(`${pr(a)}² + ${pr(b)}²`)} = <b>${eg(e, Math.round(e)) ? e : rt(d)}</b>`; },
    intro: [{ d: 6, dire: 'De A à B : on avance en violet, puis on monte en vert.', vers: { x: 4, y: 2 } }, { d: 7, dire: 'Ces deux nombres donnent le vecteur. Pythagore donne la distance.', vers: { x: 5, y: -3 } }],
    missions: [
      { dire: `Place B pour que ${vec('AB')} soit (4 ; 3).`, ok: ({ x, y }) => x === 2 && y === 2, bravo: 'On part de A(−2 ; −1) : −2 + 4 = 2 et −1 + 3 = 2.' },
      { dire: 'Garde la distance AB = 5, mais place B ailleurs.', ok: ({ x, y }, avant) => (x + 2) ** 2 + (y + 1) ** 2 === 25 && (x !== avant.x || y !== avant.y), bravo: 'Tous les points à 5 de A forment un cercle.' },
      { dire: 'Place B pour que O soit le milieu de [AB].', ok: ({ x, y }) => x === 2 && y === 1, bravo: 'La moyenne de −2 et 2 est 0. Celle de −1 et 1 aussi.' }],
  },
  orthogonaux: {
    depart: { x: 3, y: 3 }, reglages: { x: [-8, 8, 1, 'x de v'], y: [-5, 5, 1, 'y de v'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => { const ok = !(2 * x + y) && (x || y); return repere + vecteur([0, 0], [2, 1], 'c1') + vecteur([0, 0], [x, y], ok ? 'c3' : 'c2') + (ok ? droit(XY([0, 0]), XY([2, 1]), XY([x, y])) : '') + main(X(x), Y(y)); },
    lire: ({ x, y }) => (!x && !y ? 'C\'est le vecteur nul. Tire-le plus loin.' : `2 × ${pr(x)} + 1 × ${pr(y)} = <b>${nb(2 * x + y)}</b>${2 * x + y ? '' : ' : angle droit !'}`),
    intro: [{ d: 6, dire: `${vec('u')}(2 ; 1) est en bleu. On fait tourner ${vec('v')}.`, vers: { x: 0, y: 4 } }, { d: 7, dire: 'On calcule x × x\' + y × y\'. Si c\'est 0, l\'angle est droit.', vers: { x: 1, y: 3 } }],
    missions: [
      { dire: `Tourne ${vec('v')} pour faire un angle droit avec ${vec('u')}.`, ok: ({ x, y }) => (x || y) && 2 * x + y === 0, bravo: 'Le calcul donne 0 : les vecteurs sont orthogonaux.' },
      { dire: 'Fais l\'autre angle droit, de l\'autre côté.', ok: ({ x, y }, avant) => x * avant.x < 0 && 2 * x + y === 0, bravo: 'Encore 0. Il y a deux directions opposées.' }],
  },
  quadrilatere: (() => {
    const F = [[[-4, -2], [2, -3], [5, 2], [-1, 3]], [[-5, -2], [3, -2], [3, 3], [-5, 3]]];
    return {
      depart: { x: -4, y: 1 }, reglages: { x: [-8, 8, 1, 'x de D'], y: [-5, 5, 1, 'y de D'] }, sens: 'libre', toucher: lireXY,
      dessin: ({ x, y }, i) => { const [A, B, C, D] = F[i], P = [x, y], ok = x === D[0] && y === D[1]; return repere + poly([A, B, C, P].map(XY), ok ? 'aire' : 'case') + l(...XY(A), ...XY(C), 'c1') + l(...XY(B), ...XY(P), 'c2') + rond(...XY(milieu(A, C)), 5, 'f1') + rond(...XY(milieu(B, P)), 5, 'f2') + t(X(A[0]) - 10, Y(A[1]) + 14, 'A') + t(X(B[0]) + 10, Y(B[1]) + 14, 'B') + t(X(C[0]) + 12, Y(C[1]) - 4, 'C') + main(...XY(P)) + t(X(x) - (x < -6 ? -22 : 22), Y(y) + 5, 'D', 'gras'); },
      lire: ({ x, y }, i) => { const [A, B, C] = F[i], p = (M) => `(${nb(M[0])} ; ${nb(M[1])})`; return `Milieu de [AC] : ${p(milieu(A, C))}. Milieu de [BD] : <b>${p(milieu(B, [x, y]))}</b>`; },
      intro: [{ d: 6, dire: 'On trace les deux diagonales et leurs milieux.', vers: { x: 1, y: 4 } }, { d: 7, dire: 'Même milieu pour les deux : c\'est un parallélogramme.', vers: { x: -4, y: 2 } }],
      missions: [
        { dire: 'Place D pour que ABCD soit un parallélogramme.', ok: ({ x, y }) => x === -1 && y === 3, bravo: 'Les diagonales ont le même milieu : (0,5 ; 0).' },
        { dire: 'Ici, l\'angle en B est droit. Place D pour faire un rectangle.', ok: ({ x, y }) => x === -5 && y === 3, bravo: 'Un parallélogramme avec un angle droit est un rectangle.' }],
    };
  })(),
  cercle: {
    depart: { x: 1, y: 2 }, reglages: { x: [-7, 7, 1, 'x de C'], y: [-5, 5, 1, 'y de C'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => { const A = XY([-5, 0]), B = XY([5, 0]), C = XY([x, y]), ok = x * x + y * y === 25 && y; return repere + rond(160, 95, 5 * U, 'tirets') + poly([A, B, C], ok ? 'aire' : 'case') + (ok ? droit(C, A, B) : '') + pt(...A, 'A', -12, -6) + pt(...B, 'B', 12, -6) + main(...C) + t(C[0] + 24, C[1] + (y > 3 ? 14 : 0), 'C', 'gras'); },
    lire: ({ x, y }) => { const s = (x + 5) ** 2 + y * y + (x - 5) ** 2 + y * y; return y ? `AC² + BC² = ${(x + 5) ** 2 + y * y} + ${(x - 5) ** 2 + y * y} = <b>${s}</b> et AB² = 100${s === 100 ? ' : égaux !' : ''}` : 'Les trois points sont alignés : pas de triangle.'; },
    intro: [{ d: 6, dire: 'On calcule AC² + BC² et on compare avec AB² = 100.', vers: { x: 6, y: 3 } }, { d: 7, dire: 'Égaux, le triangle est rectangle en C. Regarde le cercle.', vers: { x: 2, y: 3 } }],
    missions: [
      { dire: 'Place C pour que le triangle soit rectangle en C.', ok: ({ x, y }) => y !== 0 && x * x + y * y === 25 && x !== 0, bravo: 'C est sur le cercle de diamètre [AB].' },
      { dire: 'Rends-le rectangle et isocèle.', ok: ({ x, y }) => x === 0 && Math.abs(y) === 5, bravo: 'AC² = BC² = 50, et 50 + 50 = 100.' }],
  },
  droites: {
    depart: { a: 1 }, reglages: { a: [-3, 2, 0.5, 'a'] }, sens: 'libre', toucher: (x, y) => ({ a: ((95 - y) / U - 1) / 2 }),
    dessin: ({ a }) => repere + droite(a, 1) + pt(X(0), Y(1)) + main(X(2), Y(2 * a + 1)) + t(66, 34, eqDroite(a, 1), 'gros fond'),
    lire: ({ a }) => `a = <b>${nb(a)}</b> : la droite ${a > 0 ? 'monte' : a < 0 ? 'descend' : 'est horizontale'}.`,
    intro: [{ d: 6, dire: 'Le nombre a devant x donne la pente de la droite.', vers: { a: 2 } }, { d: 6, dire: 'Quand a change, la droite tourne.', vers: { a: -2 } }],
    missions: [
      { dire: 'Trace la droite de pente 1,5.', ok: ({ a }) => a === 1.5, bravo: 'Quand x avance de 2, y monte de 3 : 3 / 2 = 1,5.' },
      { dire: 'Trace une droite horizontale.', ok: ({ a }) => a === 0, bravo: 'a = 0 : y vaut toujours 1.' },
      { dire: 'Trace la droite y = −x + 1.', ok: ({ a }) => a === -1, bravo: 'a = −1 : quand x avance de 1, y descend de 1.' }],
  },
  'droites-points': {
    depart: { x: -4, y: 1 }, reglages: { x: [-8, 8, 1, 'x de A'], y: [-5, 5, 1, 'y de A'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => repere + droite(2, -1) + main(X(x), Y(y)) + t(X(x) + 24, Y(y) + 5, 'A', 'gras') + t(62, 34, 'y = 2x − 1', 'gros fond'),
    lire: ({ x, y }) => `2 × ${pr(x)} − 1 = ${nb(2 * x - 1)} et y = ${nb(y)} : <b>A est ${2 * x - 1 === y ? 'sur' : 'hors de'} la droite</b>`,
    intro: [{ d: 6, dire: 'On remplace x par celui du point, et on compare avec y.', vers: { x: 1, y: 4 } }, { d: 6, dire: 'Égal : le point est sur la droite. Sinon, il est à côté.', vers: { x: 4, y: 3 } }],
    missions: [
      { dire: 'Place A sur la droite, avec x = 2.', ok: ({ x, y }) => x === 2 && y === 3, bravo: '2 × 2 − 1 = 3. Le point (2 ; 3) est sur la droite.' },
      { dire: 'Place A sur la droite, avec x = −1.', ok: ({ x, y }) => x === -1 && y === -3, bravo: '2 × (−1) − 1 = −3. Attention au signe !' }],
  },
  'droites-tracer': {
    ...PENTE, depart: { a: 0, b: 0 },
    dessin: ({ a, b }) => repere + droite(a, b) + main(X(0), Y(b)) + main(X(2), Y(2 * a + b)) + t(66, 34, eqDroite(a, b), 'gros fond'),
    lire: ({ a, b }) => `Sur l'axe : b = <b>${nb(b)}</b>. Quand x avance de 2, y ${a < 0 ? 'descend' : 'monte'} de ${nb(Math.abs(2 * a))} : a = <b>${nb(a)}</b>`,
    intro: [{ d: 6, dire: 'Le premier point est sur l\'axe vertical : c\'est b.', vers: { a: 0, b: 3 } }, { d: 6, dire: 'Le deuxième point règle la pente : c\'est a.', vers: { a: -1.5, b: 3 } }],
    missions: [
      { dire: 'Trace y = x + 2.', ok: ({ a, b }) => a === 1 && b === 2, bravo: 'On part de 2 sur l\'axe, puis on monte de 1 à chaque pas.' },
      { dire: 'Trace y = −2x + 1.', ok: ({ a, b }) => a === -2 && b === 1, bravo: 'On part de 1, puis on descend de 2 à chaque pas.' },
      { dire: 'Trace y = 0,5x − 1.', ok: ({ a, b }) => a === 0.5 && b === -1, bravo: 'On part de −1. En 2 pas, on monte de 1.' }],
  },
  angles: {
    depart: { c: 80, m: 0 }, reglages: { c: [40, 180, 10, 'angle au centre'], m: [-60, 60, 10, 'place de M'] }, sens: 'libre',
    toucher: (x, y, d) => { const g = degre(x, y, ...O); return d[1] < 95 && Math.abs(degre(d[0], d[1], ...O) - 90) < 75 ? { m: 90 - g } : { c: 2 * ((((g + 90) % 360) + 360) % 360 > 180 ? 0 : (g + 90)) }; },
    dessin: ({ c, m }) => { const A = polaire(...O, R, 270 - c / 2), B = polaire(...O, R, 270 + c / 2), M = polaire(...O, R, 90 - m); return rond(...O, R) + arc(...O, R, 270 - c / 2, 270 + c / 2, 'c3 epais') + l(...O, ...A, 'c1 epais') + l(...O, ...B, 'c1 epais') + l(...M, ...A, 'c2 epais') + l(...M, ...B, 'c2 epais') + pt(...O, 'O', 0, -9) + pt(...A, 'A', -14, 8) + main(...B) + t(B[0] + 23, B[1] + 8, 'B', 'gras') + main(...M) + t(M[0] + 24, M[1] + 2, 'M', 'gras') + t(42, 60, 'centre', 't1') + t(42, 84, `${c}°`, 'gros t1') + t(284, 60, 'inscrit', 't2') + t(284, 84, `${c / 2}°`, 'gros t2'); },
    lire: ({ c }) => `Angle inscrit = ${c}° / 2 = <b>${c / 2}°</b>`,
    intro: [{ d: 6, dire: 'Les deux angles regardent le même arc, en vert.', vers: { c: 140, m: 0 } }, { d: 7, dire: 'Celui du centre est toujours le double de l\'autre.', vers: { c: 60, m: 20 } }],
    missions: [
      { dire: 'Déplace B pour que l\'angle inscrit fasse 50°.', ok: ({ c }) => c === 100, bravo: 'L\'angle au centre fait 100°, le double.' },
      { dire: 'Déplace M sans toucher à B. L\'angle inscrit change-t-il ?', ok: ({ c, m }, avant) => c === avant.c && Math.abs(m - avant.m) >= 20, bravo: 'Non ! Tous les angles inscrits du même arc sont égaux.' },
      { dire: 'Fais un angle droit en M.', ok: ({ c }) => c === 180, bravo: '[AB] est devenu un diamètre : l\'angle AMB est droit.' }],
  },
  'angles-figures': {
    depart: { a: 80 }, reglages: { a: [50, 130, 10, 'angle A'] }, sens: 'libre', toucher: (x, y) => ({ a: (Math.max(10, Math.min(170, y > 95 ? (x > 160 ? 10 : 170) : degre(x, y, ...O))) + 90) / 2 }),
    dessin: ({ a }) => { const A = polaire(...O, R, 180), B = polaire(...O, R, 2 * a - 90), C = polaire(...O, R, 0), D = polaire(...O, R, 270); return rond(...O, R) + poly([A, B, C, D], 'aire') + pt(...A, 'A', -13, 5) + pt(...C, 'C', 13, 5) + pt(...D, 'D', 14, 4) + main(...B) + t(B[0] + (B[0] > 160 ? 24 : -24), B[1] + 6, 'B', 'gras') + t(38, 34, `A = ${a}°`, 'gras t1') + t(282, 150, `C = ${180 - a}°`, 'gras t2'); },
    lire: ({ a }) => `A + C = ${a}° + ${180 - a}° = <b>180°</b>`,
    intro: [{ d: 6, dire: 'Quatre points sur un cercle. On déplace B.', vers: { a: 110 } }, { d: 7, dire: 'A et C changent, mais leur somme reste 180°.', vers: { a: 60 } }],
    missions: [
      { dire: 'Déplace B pour que l\'angle A fasse 70°.', ok: ({ a }) => a === 70, bravo: 'Alors C = 180° − 70° = 110°.' },
      { dire: 'Rends les angles A et C égaux.', ok: ({ a }) => a === 90, bravo: 'Deux angles égaux qui font 180° : 90° chacun.' },
      { dire: 'Fais un angle C de 60°.', ok: ({ a }) => a === 120, bravo: 'A = 180° − 60° = 120°.' }],
  },
  trigo: (() => {
    const B = [30, 172];
    return {
      depart: { g: 40, h: 5 }, reglages: { g: [15, 75, 5, 'angle B'], h: [4, 10, 1, 'BC'] }, sens: 'libre', toucher: (x, y) => ({ g: degre(x, y, ...B), h: Math.hypot(x - 30, y - 172) / 16 }),
      dessin: ({ g, h }) => { const C = polaire(...B, 16 * h, g), A = [C[0], 172]; return poly([B, A, C], 'aire') + l(...B, ...A, 'c1 epais') + l(...A, ...C, 'c2 epais') + l(...B, ...C, 'c3 epais') + droit(A, B, C) + arc(...B, 26, 0, g, 'rougetrait') + t(17, 178, 'B') + t(A[0] + 12, 185, 'A') + main(...C) + t(C[0] + 24, C[1] + 5, 'C', 'gras') + t(262, 74, `angle B = ${g}°`) + t(262, 98, `BC = ${nb(h)}`) + t(262, 128, `cos ≈ ${nb(cos(g))}`, 'gras t1') + t(262, 152, `sin ≈ ${nb(sin(g))}`, 'gras t2'); },
      lire: ({ g, h }) => `cos B = AB / BC ≈ ${nb(h * cos(g))} / ${h} ≈ <b>${nb(cos(g))}</b>`,
      intro: [{ d: 6, dire: 'On agrandit le triangle. L\'angle B ne change pas.', vers: { g: 40, h: 8 } }, { d: 7, dire: 'On ouvre l\'angle : là, le cosinus et le sinus changent.', vers: { g: 70, h: 8 } }],
      missions: [
        { dire: 'Agrandis jusqu\'à BC = 10, avec un angle B de 40°.', ok: ({ g, h }) => g === 40 && h === 10, bravo: 'cos B vaut toujours 0,77. La taille ne compte pas, seulement l\'angle.' },
        { dire: 'Trouve l\'angle dont le cosinus vaut 0,5.', ok: ({ g }) => g === 60, bravo: 'cos 60° = 0,5 : AB est la moitié de BC.' },
        { dire: 'Trouve l\'angle dont le sinus vaut 0,5.', ok: ({ g }) => g === 30, bravo: 'sin 30° = 0,5 : AC est la moitié de BC.' }],
    };
  })(),
  'trigo-cotes': (() => {
    const F = [['cos', 'adjacent', 'hypoténuse'], ['sin', 'opposé', 'hypoténuse'], ['tan', 'opposé', 'adjacent']], B = [30, 122], A = [170, 122], C = [170, 22], W = [58, 160, 262];
    return {
      depart: { f: 0 }, reglages: { f: [0, 2, 1, 'formule : cos, sin ou tan'] }, toucher: (x) => ({ f: Math.floor(x / 107) }),
      dessin: ({ f }) => { const pris = (c) => F[f].includes(c), cote = (P, Q, c, k) => l(...P, ...Q, pris(c) ? `${k} epais` : 'grille'); return poly([B, A, C], 'case') + cote(B, A, 'adjacent', 'c1') + cote(A, C, 'opposé', 'c2') + cote(B, C, 'hypoténuse', 'c3') + droit(A, B, C) + arc(...B, 26, 0, 35.5, 'rougetrait') + t(17, 128, 'B', 'rouge') + t(100, 139, 'adjacent', pris('adjacent') ? 'gras t1' : 'petit') + t(178, 76, 'opposé', pris('opposé') ? 'gras t2' : 'petit', 'start') + t(62, 52, 'hypoténuse', pris('hypoténuse') ? 'gras t3' : 'petit') + W.map((x, i) => r(x - 46, 148, 92, 36, i === f ? 'vif' : 'case') + t(x, 172, `${F[i][0]} B`, i === f ? 'gras blanc' : 'gras')).join(''); },
      lire: ({ f }) => `${F[f][0]} B = <b>${F[f][1]} / ${F[f][2]}</b>`,
      intro: [{ d: 6, dire: 'Chaque formule utilise seulement deux côtés. Regarde lesquels.', vers: { f: 2 } }, { d: 6, dire: 'On prend celle qui a le côté connu et le côté cherché.', vers: { f: 0 } }],
      missions: [
        { dire: 'Tu connais l\'hypoténuse, tu cherches le côté opposé. Quelle formule ?', ok: ({ f }) => f === 1, bravo: 'sin B = opposé / hypoténuse' },
        { dire: 'Tu connais le côté adjacent, tu cherches le côté opposé.', ok: ({ f }) => f === 2, bravo: 'tan B = opposé / adjacent' },
        { dire: 'Tu connais le côté adjacent, tu cherches l\'hypoténuse.', ok: ({ f }) => f === 0, bravo: 'cos B = adjacent / hypoténuse' }],
    };
  })(),
  'trigo-angle': (() => {
    const B = [30, 172];
    return {
      depart: { g: 40 }, reglages: { g: [15, 75, 1, 'angle B'] }, sens: 'libre', toucher: (x, y) => ({ g: degre(x, y, ...B) }),
      dessin: ({ g }) => { const C = polaire(...B, 155, g), A = [C[0], 172]; return poly([B, A, C], 'aire') + l(...B, ...A, 'c1 epais') + l(...A, ...C, 'c2 epais') + l(...B, ...C, 'c3 epais') + droit(A, B, C) + arc(...B, 30, 0, g, 'rougetrait') + main(...C) + r(208, 40, 104, 84, 'case') + t(260, 64, `B = ${g}°`, 'gros rouge') + t(260, 90, `cos ≈ ${cos(g).toFixed(3).replace('.', ',')}`, 'gras t1') + t(260, 113, `sin ≈ ${sin(g).toFixed(3).replace('.', ',')}`, 'gras t2'); },
      lire: ({ g }) => `Dans la table : ${g}° donne cos ≈ <b>${cos(g).toFixed(3).replace('.', ',')}</b> et sin ≈ <b>${sin(g).toFixed(3).replace('.', ',')}</b>`,
      intro: [{ d: 6, dire: 'La table donne le cosinus et le sinus de chaque angle.', vers: { g: 65 } }, { d: 6, dire: 'On la lit à l\'envers : du nombre vers l\'angle.', vers: { g: 45 } }],
      missions: [
        { dire: 'AB = 3 et BC = 5, donc cos B = 0,6. Trouve l\'angle le plus proche.', ok: ({ g }) => g === 53, bravo: 'cos 53° ≈ 0,602 et cos 54° ≈ 0,588. Donc 53° < B < 54°.' },
        { dire: 'AC = 5 et BC = 10. Calcule sin B, puis trouve l\'angle.', ok: ({ g }) => g === 30, bravo: 'sin B = 5 / 10 = 0,5, donc B = 30°.' }],
    };
  })(),
  'trigo-exactes': (() => {
    const B = [34, 168], V = { 30: [`${rs(3)}/2`, '1/2'], 45: [`${rs(2)}/2`, `${rs(2)}/2`], 60: ['1/2', `${rs(3)}/2`] }, H = { 30: [`${rt(3)}/2`, '1/2'], 45: [`${rt(2)}/2`, `${rt(2)}/2`], 60: ['1/2', `${rt(3)}/2`] };
    return {
      depart: { g: 45 }, reglages: { g: [30, 60, 15, 'angle B'] }, sens: 'libre', toucher: (x, y) => ({ g: degre(x, y, ...B) }),
      dessin: ({ g }) => { const C = polaire(...B, 150, g), A = [C[0], 168]; return arc(...B, 150, 0, 90, 'grille') + poly([B, A, C], 'aire') + l(...B, ...A, 'c1 epais') + l(...A, ...C, 'c2 epais') + l(...B, ...C, 'c3 epais') + droit(A, B, C) + [30, 45, 60].map((a) => rond(...polaire(...B, 150, a), 5, 'point')).join('') + t(72, 158, `${g}°`, 'gras rouge') + main(...C) + t(262, 70, `cos = ${V[g][0]}`, 'gros t1') + t(262, 112, `sin = ${V[g][1]}`, 'gros t2'); },
      lire: ({ g }) => `cos ${g}° = <b>${H[g][0]}</b> et sin ${g}° = <b>${H[g][1]}</b>`,
      intro: [{ d: 6, dire: 'Trois angles à connaître : 30°, 45° et 60°.', vers: { g: 60 } }, { d: 7, dire: 'De 30° à 60°, le cosinus et le sinus s\'échangent.', vers: { g: 30 } }],
      missions: [
        { dire: 'Quel angle a pour cosinus 1/2 ?', ok: ({ g }) => g === 60, bravo: `cos 60° = 1/2 et sin 60° = ${rt(3)}/2` },
        { dire: 'Quel angle a le même cosinus et le même sinus ?', ok: ({ g }) => g === 45, bravo: `cos 45° = sin 45° = ${rt(2)}/2` },
        { dire: `Quel angle a pour cosinus ${rt(3)}/2 ?`, ok: ({ g }) => g === 30, bravo: `cos 30° = ${rt(3)}/2 et sin 30° = 1/2` }],
    };
  })(),
  rationnelles: {
    depart: { x: -3 }, reglages: { x: [-5, 5, 1, 'x'] }, toucher: (x) => ({ x: lirePiste(-5, 5)(x) }),
    dessin: ({ x }) => t(80, 48, 'x + 1', 'gros') + l(48, 58, 112, 58) + t(80, 84, 'x − 2', 'gros') + t(136, 66, '=', 'gros') + t(182, 48, nb(x + 1), 'gros') + l(156, 58, 208, 58) + t(182, 84, nb(x - 2), x === 2 ? 'gros rouge' : 'gros') + t(262, 66, x === 2 ? 'impossible' : `= ${(x + 1) % (x - 2) ? `${(x + 1) * (x - 2) < 0 ? '−' : ''}${Math.abs(x + 1)}/${Math.abs(x - 2)}` : nb((x + 1) / (x - 2))}`, x === 2 ? 'gras rouge' : 'gros t3') + piste(x, -5, 5, { y: 146, nom: 'x' }),
    lire: ({ x }) => (x === 2 ? '<b>Diviser par 0 est interdit !</b>' : `En haut : ${nb(x + 1)}. En bas : ${nb(x - 2)}. C'est possible.`),
    intro: [{ d: 6, dire: 'On remplace x en haut et en bas, puis on divise.', vers: { x: 1 } }, { d: 6, dire: 'Mais le bas ne doit jamais valoir 0.', vers: { x: 4 } }],
    missions: [
      { dire: 'Trouve la valeur interdite de x.', ok: ({ x }) => x === 2, bravo: 'x − 2 = 0 donne x = 2. On écrit : f(x) existe si x ≠ 2.' },
      { dire: 'Trouve x pour que f(x) = 0.', ok: ({ x }) => x === -1, bravo: 'Le haut vaut 0 et le bas vaut −3 : 0 / (−3) = 0.' }],
  },
  'rationnelles-images': {
    depart: { x: 3 }, reglages: { x: [-5, 5, 1, 'x'] }, toucher: (x) => ({ x: lirePiste(-5, 5)(x) }),
    dessin: ({ x }) => { const h = 2 * x + 1, b = x - 1; return t(40, 72, nb(x), 'gros t1') + l(58, 66, 76, 66) + r(82, 30, 128, 74, 'case') + t(146, 58, '2x + 1', 'gros') + l(112, 67, 180, 67) + t(146, 92, 'x − 1', 'gros') + l(214, 66, 232, 66) + t(272, 73, b ? (eg(h / b, deux(h / b)) ? nb(h / b) : `${h * b < 0 ? '−' : ''}${Math.abs(h)}/${Math.abs(b)}`) : 'rien', b ? 'gros t3' : 'gros rouge') + t(40, 98, 'x', 'petit') + t(272, 98, 'f(x)', 'petit') + piste(x, -5, 5, { y: 146, nom: 'x' }); },
    lire: ({ x }) => (x === 1 ? 'Le bas vaut 0 : <b>1 n\'a pas d\'image</b>.' : `f(${nb(x)}) = ${nb(2 * x + 1)} / ${pr(x - 1)}`),
    intro: [{ d: 6, dire: 'f est une machine : x entre à gauche, f(x) sort à droite.', vers: { x: -2 } }, { d: 7, dire: 'f(x) est l\'image de x. Et x est un antécédent de f(x).', vers: { x: 0 } }],
    missions: [
      { dire: 'Trouve l\'image de 2.', ok: ({ x }) => x === 2, bravo: 'f(2) = 5 / 1 = 5. L\'image de 2 est 5.' },
      { dire: 'Trouve l\'antécédent de 3 : ce qui sort doit être 3.', ok: ({ x }) => x === 4, bravo: 'f(4) = 9 / 3 = 3. Par le calcul : 2x + 1 = 3(x − 1).' },
      { dire: 'Trouve le nombre qui n\'a pas d\'image.', ok: ({ x }) => x === 1, bravo: 'x − 1 = 0 quand x = 1 : c\'est la valeur interdite.' }],
  },
};
