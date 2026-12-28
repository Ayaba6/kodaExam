import { rt } from '../outils.js';
import { vec } from '../gabarits2.js';
import { arc, chemin, degre, droit, droite, eg, fleche, l, lirePiste, lireXY, main, nb, piste, polaire, poly, pr, pt, r, repere, rond, signe, t, U, vecteur, X, XY, Y } from './traits.js';
import { eqDroite } from './trimestre2.js';

const milliers = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ' ');
const coche = (x, y, ok) => t(x, y, ok ? '✓' : '✗', ok ? 'gros t3' : 'gros rouge');
const PENTE = {
  reglages: { a: [-4, 4, 0.5, 'a'], b: [-4, 4, 1, 'b'] }, sens: 'libre',
  toucher: (x, y, d, v) => { const h = (95 - y) / U; return d[0] < 178 ? { b: h } : { a: (h - v.b) / 2 }; },
  regler: ({ a, b }) => ({ b, a: Math.max((-5 - b) / 2, Math.min((5 - b) / 2, a)) }),
};
const XYreg = { reglages: { x: [-8, 8, 1, 'x'], y: [-5, 5, 1, 'y'] }, sens: 'libre', toucher: lireXY };

export default {
  'systemes-directs': (() => {
    const S = [[['x + y = 7', (x, y) => x + y === 7], ['x − y = 1', (x, y) => x - y === 1]], [['2x + y = 8', (x, y) => 2 * x + y === 8], ['x + y = 5', (x, y) => x + y === 5]]];
    return {
      depart: { x: 1, y: 1 }, reglages: { x: [0, 8, 1, 'x'], y: [0, 8, 1, 'y'] }, toucher: (x, y, d) => ({ [d[1] < 128 ? 'x' : 'y']: lirePiste(0, 8)(x) }),
      dessin: ({ x, y }, i) => S[i].map(([e, f], j) => t(130, 30 + 32 * j, e, 'gros') + coche(222, 31 + 32 * j, f(x, y))).join('') + piste(x, 0, 8, { y: 100, nom: 'x' }).replace(/<text[^>]*class="petit">[^<]*<\/text>/g, '') + piste(y, 0, 8, { y: 152, nom: 'y' }),
      lire: ({ x, y }, i) => { const n = S[i].filter(([, f]) => f(x, y)).length; return `Couple (${x} ; ${y}) : <b>${n === 2 ? 'les deux sont vraies' : n ? 'une seule est vraie' : 'aucune n\'est vraie'}</b>`; },
      intro: [{ d: 6, dire: 'Deux équations, deux nombres à trouver : x et y.', vers: { x: 5, y: 2 } }, { d: 6, dire: 'Le couple doit marcher dans les deux en même temps.', vers: { x: 3, y: 6 } }],
      missions: [
        { dire: 'Trouve le couple qui rend les deux équations vraies.', ok: ({ x, y }) => x === 4 && y === 3, bravo: 'On additionne : 2x = 8, donc x = 4. Puis y = 7 − 4 = 3.' },
        { dire: 'Encore un, avec 2x + y = 8 et x + y = 5.', ok: ({ x, y }) => x === 3 && y === 2, bravo: 'On soustrait : x = 3. Puis y = 5 − 3 = 2.' }],
    };
  })(),
  'systemes-graphique': (() => {
    const S = [[[1, 1], [-1, 3]], [[2, -1], [-1, -4]]];
    return {
      depart: { x: -4, y: 2 }, ...XYreg,
      dessin: ({ x, y }, i) => { const [[a, b], [c, d]] = S[i]; return repere + droite(a, b, 'c1 epais') + droite(c, d, 'c2 epais') + t(52, 28, eqDroite(a, b), 'gras t1 fond') + t(52, 50, eqDroite(c, d), 'gras t2 fond') + main(X(x), Y(y)); },
      lire: ({ x, y }, i) => { const n = S[i].map(([a, b]) => a * x + b === y); return `(${nb(x)} ; ${nb(y)}) : <b>${n[0] && n[1] ? 'sur les deux droites' : n[0] ? 'sur la droite bleue seulement' : n[1] ? 'sur la droite violette seulement' : 'sur aucune droite'}</b>`; },
      intro: [{ d: 6, dire: 'Chaque équation est une droite.', vers: { x: -1, y: 4 } }, { d: 7, dire: 'Le point doit être sur les deux droites à la fois.', vers: { x: 3, y: 4 } }],
      missions: [
        { dire: 'Place le point sur la solution du système.', ok: ({ x, y }) => x === 1 && y === 2, bravo: 'La solution est (1 ; 2). Vérifie : 1 + 1 = 2 et −1 + 3 = 2.' },
        { dire: 'Fais pareil avec ces deux nouvelles droites.', ok: ({ x, y }) => x === -1 && y === -3, bravo: 'La solution est (−1 ; −3).' }],
    };
  })(),
  systemes: {
    depart: { k: 1 }, reglages: { k: [-4, 4, 1, 'k'] }, toucher: (x) => ({ k: lirePiste(-4, 4)(x) }),
    dessin: ({ k }) => { const a = 2 + k, b = 3 - k, c = 12 + k; const e = (u, v, w) => `${u ? `${u === 1 ? '' : u === -1 ? '−' : nb(u)}x` : ''}${v ? (u ? ` ${v < 0 ? '−' : '+'} ${Math.abs(v) === 1 ? '' : Math.abs(v)}y` : `${v === 1 ? '' : v === -1 ? '−' : nb(v)}y`) : ''}${u || v ? '' : '0'} = ${nb(w)}`; return t(150, 28, '2x + 3y = 12', 'gros') + t(150, 58, e(k, -k, k), 'gros t2') + t(266, 58, `× ${pr(k)}`, 'gras t2') + l(60, 70, 240, 70) + t(28, 46, '+', 'gros') + t(150, 98, e(a, b, c), !a || !b ? 'gros t3' : 'gros') + piste(k, -4, 4, { y: 142, nom: 'k' }); },
    lire: ({ k }) => (k === 3 ? '<b>y a disparu !</b> Il reste une équation facile.' : k === -2 ? '<b>x a disparu !</b> Il reste une équation facile.' : 'Il reste encore x et y.'),
    intro: [{ d: 7, dire: 'La deuxième équation est x − y = 1. On la multiplie par k, puis on additionne.', vers: { k: 4 } }, { d: 5, dire: 'Le but : faire disparaître une lettre.', vers: { k: 2 } }],
    missions: [
      { dire: 'Choisis k pour faire disparaître y.', ok: ({ k }) => k === 3, bravo: '5x = 15, donc x = 3.' },
      { dire: 'Choisis k pour faire disparaître x.', ok: ({ k }) => k === -2, bravo: '5y = 10, donc y = 2. La solution est (3 ; 2).' }],
  },
  'affines-images': {
    depart: { x: 1 }, reglages: { x: [-4, 6, 1, 'x'] }, toucher: (x) => ({ x: lirePiste(-4, 6)(x) }),
    dessin: ({ x }) => t(34, 72, nb(x), 'gros t1') + l(52, 66, 70, 66) + r(76, 40, 62, 52, 'case') + t(107, 73, '× 3', 'gros') + l(140, 66, 156, 66) + r(160, 40, 62, 52, 'case') + t(191, 73, '− 2', 'gros') + l(226, 66, 244, 66) + t(280, 73, nb(3 * x - 2), 'gros t3') + t(34, 98, 'x', 'petit') + t(280, 98, 'f(x)', 'petit') + piste(x, -4, 6, { y: 146, nom: 'x' }),
    lire: ({ x }) => `f(${nb(x)}) = 3 × ${pr(x)} − 2 = <b>${nb(3 * x - 2)}</b>`,
    intro: [{ d: 6, dire: 'La machine f multiplie par 3, puis enlève 2.', vers: { x: 5 } }, { d: 7, dire: 'De gauche à droite : l\'image. De droite à gauche : l\'antécédent.', vers: { x: 0 } }],
    missions: [
      { dire: 'Trouve l\'image de 4.', ok: ({ x }) => x === 4, bravo: 'f(4) = 3 × 4 − 2 = 10. L\'image de 4 est 10.' },
      { dire: 'Trouve l\'antécédent de 7 : ce qui sort doit être 7.', ok: ({ x }) => x === 3, bravo: '3x − 2 = 7 donne 3x = 9, donc x = 3.' },
      { dire: 'Trouve l\'antécédent de −8.', ok: ({ x }) => x === -2, bravo: '3x = −8 + 2 = −6, donc x = −2.' }],
  },
  affines: {
    ...PENTE, depart: { a: 1, b: 1 },
    dessin: ({ a, b }) => repere + droite(a, b, a > 0 ? 'c3 epais' : a < 0 ? 'c2 epais' : 'c1 epais') + main(X(0), Y(b)) + main(X(2), Y(2 * a + b)) + t(10, 34, eqDroite(a, b).replace('y', 'f(x)'), 'gros fond', 'start'),
    lire: ({ a, b }) => `a = ${nb(a)} : <b>${a > 0 ? 'croissante' : a < 0 ? 'décroissante' : 'constante'}</b>. b = ${nb(b)}${b ? '' : ' : linéaire'}.`,
    intro: [{ d: 6, dire: 'Le graphique de f(x) = ax + b est une droite.', vers: { a: 0.5, b: -2 } }, { d: 6, dire: 'a dit si elle monte. b dit où elle coupe l\'axe.', vers: { a: 1, b: -2 } }],
    missions: [
      { dire: 'Rends f décroissante.', ok: ({ a }) => a < 0, bravo: 'a est négatif : la droite descend.' },
      { dire: 'Rends f constante.', ok: ({ a }) => a === 0, bravo: 'a = 0 : f(x) vaut toujours b.' },
      { dire: 'Rends f linéaire et croissante.', ok: ({ a, b }) => a > 0 && b === 0, bravo: 'b = 0 : la droite passe par O.' }],
  },
  'affines-graphique': {
    depart: { x: -4 }, reglages: { x: [-8, 8, 2, 'x'] }, toucher: (x) => ({ x: (x - 160) / U }),
    dessin: ({ x }) => { const y = x / 2 + 1; return repere + droite(0.5, 1) + (x ? fleche(X(x), Y(0), X(x), Y(y), 'c2') : '') + (y && x ? fleche(X(x), Y(y), X(0), Y(y), 'c3') : '') + t(X(0) + (x > 0 ? -14 : 14), Math.max(18, Y(y) + 6), nb(y), 'gras t3 fond') + main(X(x), Y(0)) + t(X(x), Y(0) + (y > 0 || !x ? 34 : -18), nb(x), 'gras t2 fond'); },
    lire: ({ x }) => `L'image de ${nb(x)} est <b>${nb(x / 2 + 1)}</b>. L'antécédent de ${nb(x / 2 + 1)} est <b>${nb(x)}</b>.`,
    intro: [{ d: 6, dire: 'On part de x, on va tout droit jusqu\'à la droite.', vers: { x: 6 } }, { d: 6, dire: 'Puis on va jusqu\'à l\'axe vertical : c\'est l\'image.', vers: { x: 2 } }],
    missions: [
      { dire: 'Lis l\'image de 4.', ok: ({ x }) => x === 4, bravo: 'On monte jusqu\'à la droite, puis à gauche : 3.' },
      { dire: 'Trouve l\'antécédent de 0.', ok: ({ x }) => x === -2, bravo: 'La droite coupe l\'axe des x en −2.' },
      { dire: 'Trouve l\'antécédent de −2.', ok: ({ x }) => x === -6, bravo: 'De −2 sur l\'axe vertical, on arrive à x = −6.' }],
  },
  'affines-intervalles': (() => {
    const prix = (x) => (x <= 3 ? 200 * x : 100 * x + 300), P = (x) => [56 + 30 * x, 150 - prix(x) * 0.115];
    return {
      depart: { x: 1 }, reglages: { x: [0, 8, 1, 'heures'] }, toucher: (x) => ({ x: (x - 56) / 30 }),
      dessin: ({ x }) => { let s = l(56, 150, 312, 150) + l(56, 150, 56, 8); for (let i = 0; i <= 8; i++) s += l(56 + 30 * i, 146, 56 + 30 * i, 154) + t(56 + 30 * i, 172, i, 'petit'); for (const p of [400, 600, 1000]) s += l(52, 150 - p * 0.115, 60, 150 - p * 0.115) + t(48, 155 - p * 0.115, milliers(p), 'petit', 'end'); return s + t(300, 188, 'heures', 'petit') + t(68, 16, 'F', 'petit') + l(...P(0), ...P(3), 'c1 epais') + l(...P(3), ...P(8), 'c2 epais') + l(P(x)[0], 150, ...P(x), 'tirets') + l(56, P(x)[1], ...P(x), 'tirets') + main(...P(x)) + t(236, 124, `${milliers(prix(x))} F`, 'gros fond'); },
      lire: ({ x }) => (x <= 3 ? `Jusqu'à 3 h : 200 × ${x} = <b>${milliers(prix(x))} F</b>` : `Après 3 h : 100 × ${x} + 300 = <b>${milliers(prix(x))} F</b>`),
      intro: [{ d: 6, dire: 'Une location : 200 F l\'heure, jusqu\'à 3 heures.', vers: { x: 3 } }, { d: 7, dire: 'Ensuite, 100 F l\'heure : la droite monte moins vite.', vers: { x: 8 } }],
      missions: [
        { dire: 'Combien paie-t-on pour 5 heures ? Place le point.', ok: ({ x }) => x === 5, bravo: '5 est dans le deuxième morceau : 100 × 5 + 300 = 800 F.' },
        { dire: 'On a payé 400 F. Combien d\'heures ?', ok: ({ x }) => x === 2, bravo: 'Premier morceau : 200 × 2 = 400.' },
        { dire: 'On a payé 1 000 F. Combien d\'heures ?', ok: ({ x }) => x === 7, bravo: 'Deuxième morceau : 100 × 7 + 300 = 1 000.' }],
    };
  })(),
  stats: {
    depart: { x: 7 }, reglages: { x: [0, 20, 1, 'troisième note'] }, sens: 'libre', toucher: (x, y) => ({ x: (160 - y) / 7 }),
    dessin: ({ x }) => { const m = (20 + x) / 3, b = (i, n, c) => r(36 + 62 * i, 160 - 7 * n, 44, 7 * n, c) + t(58 + 62 * i, 180, n, 'gras'); return l(24, 160, 226, 160) + b(0, 8, 'f1') + b(1, 12, 'f1') + b(2, x, 'f2') + l(24, 160 - 7 * m, 226, 160 - 7 * m, 'rougetrait') + main(182, 160 - 7 * x) + t(272, 74, 'moyenne', 'rouge') + t(272, 104, nb(Math.round(m * 10) / 10), 'gros rouge'); },
    lire: ({ x }) => `(8 + 12 + ${x}) / 3 = ${20 + x} / 3 ${(20 + x) % 3 ? '≈' : '='} <b>${nb(Math.round(((20 + x) / 3) * 10) / 10)}</b>`,
    intro: [{ d: 6, dire: 'Trois notes : 8, 12 et une troisième que tu choisis.', vers: { x: 18 } }, { d: 7, dire: 'La ligne rouge, c\'est la moyenne : tout mis au même niveau.', vers: { x: 4 } }],
    missions: [
      { dire: 'Quelle note faut-il pour avoir 10 de moyenne ?', ok: ({ x }) => x === 10, bravo: '3 × 10 = 30, et 30 − 20 = 10.' },
      { dire: 'Et pour avoir 12 de moyenne ?', ok: ({ x }) => x === 16, bravo: '3 × 12 = 36, et 36 − 20 = 16.' }],
  },
  classes: (() => {
    const E = [6, 9, 5], C = (x) => Math.min(2, Math.floor(x / 10)), P = (x) => 40 + 8 * x;
    return {
      depart: { x: 4 }, reglages: { x: [0, 29, 1, 'valeur'] }, toucher: (x) => ({ x: (x - 40) / 8 }),
      dessin: ({ x }) => { const c = C(x); return E.map((e, i) => r(P(10 * i), 134 - 12 * e, 80, 12 * e, i === c ? 'vif' : 'case') + t(P(10 * i) + 40, 126, `${e} élèves`, i === c ? 'blanc petit' : 'petit')).join('') + l(30, 134, 296, 134) + [0, 10, 20, 30].map((v) => l(P(v), 130, P(v), 140) + t(P(v), 184, v, 'gras')).join('') + main(P(x), 134) + (x % 10 ? t(P(x), 163, x, 'gras rouge') : ''); },
      lire: ({ x }) => { const c = C(x); return `${x} est dans la classe <b>[${10 * c} ; ${10 * c + 10}[</b>, de centre ${10 * c + 5}.`; },
      intro: [{ d: 6, dire: 'On range les notes par paquets : ce sont les classes.', vers: { x: 13 } }, { d: 7, dire: 'La hauteur du rectangle donne le nombre d\'élèves.', vers: { x: 27 } }],
      missions: [
        { dire: 'Place le point sur la valeur 20. Dans quelle classe est-elle ?', ok: ({ x }) => x === 20, bravo: 'Dans [20 ; 30[. La classe [10 ; 20[ s\'arrête juste avant 20.' },
        { dire: 'Place le point au centre de la classe [10 ; 20[.', ok: ({ x }) => x === 15, bravo: '(10 + 20) / 2 = 15. On l\'utilise pour calculer la moyenne.' }],
    };
  })(),
  cumules: (() => {
    const N = [8, 10, 12, 14, 16], E = [3, 5, 6, 4, 2], cum = (i) => E.slice(0, i + 1).reduce((a, b) => a + b, 0);
    return {
      depart: { i: 0 }, reglages: { i: [0, 4, 1, 'note'] }, toucher: (x) => ({ i: (x - 50) / 46 }),
      dessin: ({ i }) => E.map((e, j) => { let s = ''; for (let k = 0; k < e; k++) s += rond(50 + 46 * j, 128 - 18 * k, 7, j <= i ? 'f1' : 'rail'); return s + t(50 + 46 * j, 180, N[j], 'gras'); }).join('') + l(28, 146, 258, 146) + main(50 + 46 * i, 148) + t(284, 70, cum(i), 'gros t1') + t(284, 92, 'sur 20', 'petit'),
      lire: ({ i }) => `${E.slice(0, i + 1).join(' + ')} = <b>${cum(i)} élèves</b> ont au plus ${N[i]}.`,
      intro: [{ d: 6, dire: 'Chaque rond est un élève. En bas, sa note.', vers: { i: 2 } }, { d: 7, dire: 'On additionne au fur et à mesure : c\'est l\'effectif cumulé.', vers: { i: 4 } }],
      missions: [
        { dire: 'Combien d\'élèves ont au plus 10 ? Place le point.', ok: ({ i }) => i === 1, bravo: '3 + 5 = 8 élèves.' },
        { dire: 'La médiane : la première note où on atteint la moitié, 10 élèves.', ok: ({ i }) => i === 2, bravo: '3 + 5 + 6 = 14, on a dépassé 10. La médiane est 12.' },
        { dire: 'Trouve la note que 18 élèves ne dépassent pas.', ok: ({ i }) => i === 3, bravo: '3 + 5 + 6 + 4 = 18 élèves ont au plus 14.' }],
    };
  })(),
  diagrammes: {
    depart: { n: 2 }, reglages: { n: [1, 19, 1, 'nombre d\'élèves'] }, sens: 'libre', toucher: (x, y) => ({ n: ((((90 - degre(x, y, 110, 95)) % 360) + 360) % 360) / 18 }),
    dessin: ({ n }) => { const g = 18 * n, [x, y] = polaire(110, 95, 78, 90 - g); return rond(110, 95, 78, 'case') + chemin(`M110 95L110 17A78 78 0 ${g > 180 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z`, 'vif') + main(x, y) + t(258, 60, `${n} élève${n > 1 ? 's' : ''}`, 'gras') + t(258, 82, 'sur 20') + t(258, 122, `${g}°`, 'gros t1'); },
    lire: ({ n }) => `360 / 20 = 18° par élève. ${n} × 18 = <b>${18 * n}°</b>`,
    intro: [{ d: 6, dire: 'Le disque entier, c\'est toute la classe : 20 élèves, 360°.', vers: { n: 14 } }, { d: 6, dire: 'Plus il y a d\'élèves, plus la part est grande.', vers: { n: 7 } }],
    missions: [
      { dire: 'Fais la part de la moitié de la classe.', ok: ({ n }) => n === 10, bravo: '10 élèves, 180° : un demi-disque.' },
      { dire: 'Fais un angle droit. Combien d\'élèves ?', ok: ({ n }) => n === 5, bravo: '90° / 18 = 5 élèves : un quart de la classe.' },
      { dire: '4 élèves viennent à vélo. Fais leur part.', ok: ({ n }) => n === 4, bravo: '4 × 18° = 72°.' }],
  },
  'inequations-couple': {
    depart: { x: -4, y: 1 }, ...XYreg,
    dessin: ({ x, y }) => { const v = x + y - 2, bord = [[-3.1, 5.1], [7.1, -5.1]].map(XY); return repere + (v ? poly([...bord, ...(v > 0 ? [[8.2, -5.1], [8.2, 5.1]] : [[-8.2, -5.1], [-8.2, 5.1]]).map(XY)], v > 0 ? 'zone3' : 'zone1') : '') + l(...bord[0], ...bord[1], 'c1 epais') + main(X(x), Y(y)) + t(X(x) + (x > 6 ? -22 : 22), Y(y) + 5, 'M', 'gras'); },
    lire: ({ x, y }) => { const v = x + y - 2; return `${nb(x)} ${signe(y)} − 2 = <b>${nb(v)}</b>, ${v > 0 ? 'positif' : v < 0 ? 'négatif' : 'on est sur la droite'}`; },
    intro: [{ d: 6, dire: 'La droite x + y − 2 = 0 coupe la feuille en deux.', vers: { x: 5, y: 2 } }, { d: 7, dire: 'D\'un côté le calcul est positif, de l\'autre il est négatif.', vers: { x: -3, y: -2 } }],
    missions: [
      { dire: 'Place M dans les solutions de x + y − 2 > 0.', ok: ({ x, y }) => x + y > 2, bravo: 'Tout ce côté de la droite convient.' },
      { dire: 'Place M sur la droite.', ok: ({ x, y }) => x + y === 2, bravo: 'Le calcul donne 0 : ni positif, ni négatif.' },
      { dire: 'Teste O(0 ; 0). De quel côté est-il ?', ok: ({ x, y }) => x === 0 && y === 0, bravo: '0 + 0 − 2 = −2 : O est du côté négatif. C\'est le test le plus rapide.' }],
  },
  'inequations-systeme': {
    depart: { x: 4, y: -3 }, ...XYreg,
    dessin: ({ x, y }) => repere + poly([[-8.2, 5.1], [-1.1, 5.1], [2, 2], [-5.1, -5.1], [-8.2, -5.1]].map(XY), 'zone3') + droite(-1, 4, 'c1 epais') + droite(1, 0, 'c2 epais') + t(266, 24, 'x + y ≤ 4', 'gras t1 fond') + coche(214, 25, x + y <= 4) + t(266, 180, 'y ≥ x', 'gras t2 fond') + coche(224, 181, y >= x) + main(X(x), Y(y)),
    lire: ({ x, y }) => `${nb(x)} ${signe(y)} = ${nb(x + y)} : ${x + y <= 4 ? 'oui' : 'non'}. ${nb(y)} ≥ ${nb(x)} : ${y >= x ? 'oui' : 'non'}. <b>${x + y <= 4 && y >= x ? 'Solution !' : 'Pas solution.'}</b>`,
    intro: [{ d: 6, dire: 'Deux conditions. Le point doit respecter les deux.', vers: { x: 5, y: 4 } }, { d: 6, dire: 'La partie colorée est la partie commune.', vers: { x: 3, y: -2 } }],
    missions: [
      { dire: 'Place le point sur une solution, à droite de l\'axe vertical.', ok: ({ x, y }) => x + y <= 4 && y >= x && x > 0 && !(x === 2 && y === 2), bravo: 'Les deux inéquations sont vraies.' },
      { dire: 'Trouve un point où seule x + y ≤ 4 est vraie.', ok: ({ x, y }) => x + y <= 4 && y < x, bravo: 'Une seule condition vraie ne suffit pas.' },
      { dire: 'Place le point au coin de la partie commune.', ok: ({ x, y }) => x === 2 && y === 2, bravo: '2 + 2 = 4 et 2 = 2 : les deux droites se croisent ici.' }],
  },
  'droite-cercle': {
    depart: { d: 2 }, reglages: { d: [0, 8, 1, 'distance'] }, toucher: (x) => ({ d: (x - 110) / 16 }),
    dessin: ({ d }) => { const x = 110 + 16 * d, h = d < 5 ? 16 * Math.sqrt(25 - d * d) : 0; return rond(110, 95, 80, 'case') + l(110, 95, 110 - 56.6, 95 - 56.6, 'c2') + t(70, 82, 'r = 5', 'petit') + l(110, 95, x, 95, 'c1 epais') + l(x, 4, x, 186, d === 5 ? 'c3 epais' : 'trait') + pt(110, 95, 'O', -4, 20) + (d < 5 ? rond(x, 95 - h, 6, 'f3') + rond(x, 95 + h, 6, 'f3') : '') + main(x, 95) + t(286, 40, `d = ${d}`, 'gros t1'); },
    lire: ({ d }) => (d < 5 ? `${d} < 5 : la droite est <b>sécante</b>, 2 points communs.` : d === 5 ? '5 = 5 : la droite est <b>tangente</b>, 1 point commun.' : `${d} > 5 : la droite est <b>extérieure</b>, aucun point commun.`),
    intro: [{ d: 6, dire: 'Le rayon mesure 5. On éloigne la droite du centre.', vers: { d: 7 } }, { d: 6, dire: 'On compare d et le rayon.', vers: { d: 3 } }],
    missions: [
      { dire: 'Fais que la droite touche le cercle en un seul point.', ok: ({ d }) => d === 5, bravo: 'd = r = 5 : la droite est tangente.' },
      { dire: 'Fais que la droite ne touche plus le cercle.', ok: ({ d }) => d > 5, bravo: 'd > r : la droite est extérieure.' },
      { dire: 'Fais passer la droite par le centre.', ok: ({ d }) => d === 0, bravo: 'd = 0 : elle coupe le cercle suivant un diamètre.' }],
  },
  tangente: (() => {
    // T avance par dixièmes de l'angle où (PT) touche le cercle : cos = 6 / 10.
    const pas = (Math.acos(0.6) * 180) / Math.PI / 5, C = [96, 95], P = [246, 95], T = (i) => polaire(...C, 90, pas * i);
    const angle = (i) => { const [x, y] = T(i), u = [C[0] - x, C[1] - y], v = [P[0] - x, P[1] - y]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180) / Math.PI; };
    return {
      depart: { i: 2 }, reglages: { i: [-6, 6, 1, 'place de T'] }, sens: 'libre', toucher: (x, y) => ({ i: degre(x, y, ...C) / pas }),
      dessin: ({ i }) => { const M = T(i), ok = Math.abs(i) === 5, k = 1.35, bout = [P[0] + (M[0] - P[0]) * k, P[1] + (M[1] - P[1]) * k]; return rond(...C, 90, 'case') + l(...C, ...P, 'tirets') + l(...P, ...bout, ok ? 'c3 epais' : 'trait') + l(...C, ...M, 'c1 epais') + (ok ? droit(M, C, P) : '') + pt(...C, 'O', -12, 5) + pt(...P, 'P', 14, 5) + main(...M) + t(M[0] + 22, M[1] + (i < 0 ? 12 : 6), 'T', 'gras') + t(276, 40, 'angle OTP', 'petit') + t(276, 66, `${Math.round(angle(i))}°`, ok ? 'gros t3' : 'gros'); },
      lire: ({ i }) => (Math.abs(i) === 5 ? '90° : <b>(PT) est tangente</b>.' : i ? `${Math.round(angle(i))}° : (PT) n'est pas tangente.` : 'O, T et P sont alignés.'),
      intro: [{ d: 6, dire: 'T se promène sur le cercle. On trace [OT] et (PT).', vers: { i: 6 } }, { d: 7, dire: 'Quand l\'angle OTP est droit, (PT) touche le cercle en un seul point.', vers: { i: 3 } }],
      missions: [
        { dire: 'Place T pour que (PT) soit tangente au cercle.', ok: ({ i }) => Math.abs(i) === 5, bravo: 'OT = 6 et OP = 10. OTP est rectangle en T, donc PT = 8.' },
        { dire: 'Il y a une autre tangente depuis P. Trouve-la.', ok: ({ i }, avant) => Math.abs(i) === 5 && i !== avant.i, bravo: 'Depuis P, deux tangentes, de même longueur.' }],
    };
  })(),
  'isometries-images': (() => {
    const I = [(x, y) => [x + 3, y + 1], (x, y) => [-x, -y], (x, y) => [x, -y]], but = [[2, 3], [-3, 2], [4, -3]], nom = ['Translation (3 ; 1)', 'Symétrie de centre O', 'Symétrie d\'axe des x'];
    return {
      depart: { x: -4, y: -2 }, reglages: { x: [-5, 5, 1, 'x de M'], y: [-4, 4, 1, 'y de M'] }, sens: 'libre', toucher: lireXY,
      dessin: ({ x, y }, i) => { const N = I[i](x, y); return repere + (i === 2 ? l(8, 95, 312, 95, 'c3 epais') : i === 1 ? rond(160, 95, 6, 'f3') : '') + (N[0] === x && N[1] === y ? '' : i ? l(X(x), Y(y), ...XY(N), 'tirets') : vecteur([x, y], N, 'c3')) + rond(...XY(but[i]), 13, 'cible') + rond(...XY(N), 8, 'f1') + t(X(N[0]) + (N[0] > 6 ? -18 : 18), Y(N[1]) - 8, 'N', 'gras t1') + main(X(x), Y(y)) + t(X(x) - 22, Y(y) - 4, 'M', 'gras') + t(12, 20, nom[i], 'gras fond', 'start'); },
      lire: ({ x, y }, i) => { const N = I[i](x, y); return `M(${nb(x)} ; ${nb(y)}) donne <b>N(${nb(N[0])} ; ${nb(N[1])})</b>`; },
      intro: [{ d: 6, dire: 'Tu déplaces M en rouge. Son image N, en bleu, suit.', vers: { x: 1, y: 0 } }, { d: 6, dire: 'Le but : amener N dans le rond vert.', vers: { x: 2, y: -3 } }],
      missions: [
        { dire: 'Translation : amène N en (2 ; 3).', ok: ({ x, y }) => x === -1 && y === 2, bravo: 'M(−1 ; 2) : on ajoute 3 à x et 1 à y.' },
        { dire: 'Symétrie de centre O : amène N en (−3 ; 2).', ok: ({ x, y }) => x === 3 && y === -2, bravo: 'x et y changent de signe tous les deux.' },
        { dire: 'Symétrie d\'axe des x : amène N en (4 ; −3).', ok: ({ x, y }) => x === 4 && y === 3, bravo: 'Seul y change de signe.' }],
    };
  })(),
  'isometries-proprietes': (() => {
    const S = [160, 95], fig = (g) => [S, polaire(...S, 84, g), polaire(...S, 63, g + 90)];
    return {
      depart: { g: 0 }, reglages: { g: [0, 345, 15, 'angle'] }, sens: 'libre', toucher: (x, y) => ({ g: (((degre(x, y, ...S) % 360) + 360) % 360) }),
      dessin: ({ g }) => { const [O, B, C] = fig(g); return poly(fig(0), 'tirets') + poly([O, B, C], 'aire') + droit(O, B, C) + pt(...O) + t(...[(B[0] + O[0]) / 2, (B[1] + O[1]) / 2 + 5], '4', 'gras t1 fond') + t((C[0] + O[0]) / 2, (C[1] + O[1]) / 2 + 5, '3', 'gras t2 fond') + t((C[0] + B[0]) / 2, (C[1] + B[1]) / 2 + 5, '5', 'gras t3 fond') + main(...B) + t(44, 34, `${g}°`, 'gros rouge'); },
      lire: () => 'Côtés : 3, 4 et 5. Aire : 6. <b>Rien ne change.</b>',
      intro: [{ d: 6, dire: 'On fait tourner le triangle autour d\'un point.', vers: { g: 135 } }, { d: 7, dire: 'Il change de place, mais pas de taille ni de forme.', vers: { g: 300 } }],
      missions: [
        { dire: 'Fais un quart de tour.', ok: ({ g }) => g === 90, bravo: '90° : les côtés mesurent toujours 3, 4 et 5.' },
        { dire: 'Fais un demi-tour.', ok: ({ g }) => g === 180, bravo: '180° : c\'est la même chose qu\'une symétrie centrale.' }],
    };
  })(),
  solides: {
    depart: { n: 0 }, reglages: { n: [0, 3, 1, 'nombre de cônes'] }, sens: 'libre', toucher: (x, y) => ({ n: (156 - y) / 40 }),
    dessin: ({ n }) => { const y = Math.round((156 - 40 * n) * 10) / 10, ov = (cx, cy, c) => `<ellipse cx="${cx}" cy="${cy}" rx="50" ry="12" class="${c}"/>`; return (n ? r(176, y, 100, 156 - y, 'aire') + ov(226, 156, 'aire') + ov(226, y, 'vif') : '') + ov(226, 156, 'trait') + l(176, 36, 176, 156) + l(276, 36, 276, 156) + ov(226, 36, 'trait') + poly([[30, 36], [130, 36], [80, 156]], 'aire') + ov(80, 36, 'case') + t(80, 184, 'cône', '') + t(226, 184, 'cylindre', '') + t(153, 76, `× ${Math.floor(n + 1e-6)}`, 'gros') + main(276, y); },
    lire: ({ n }) => `${n} cône${n > 1 ? 's' : ''} versé${n > 1 ? 's' : ''} : le cylindre est ${n === 3 ? '<b>plein</b>' : n ? `rempli aux <b>${n}/3</b>` : 'vide'}.`.replace('aux <b>1/3', 'au <b>1/3'),
    intro: [{ d: 6, dire: 'Même base, même hauteur. On verse l\'eau du cône dans le cylindre.', vers: { n: 1 } }, { d: 5, dire: 'Combien de fois faut-il verser ?', vers: { n: 2 } }],
    missions: [
      { dire: 'Remplis le cylindre.', ok: ({ n }) => n === 3, bravo: 'Il faut 3 cônes. Donc volume du cône = π × r² × h / 3.' },
      { dire: 'Le cylindre contient 90 L. Montre le volume du cône.', ok: ({ n }) => n === 1, bravo: '90 / 3 = 30 L. Même règle pour la pyramide et le prisme.' }],
  },
  'solides-longueurs': {
    depart: { r: 5, h: 5 }, reglages: { r: [2, 8, 1, 'rayon'], h: [2, 9, 1, 'hauteur'] }, sens: 'libre', toucher: (x, y, d) => (Math.abs(d[0] - 130) < 24 && d[1] < 140 ? { h: (160 - y) / 16 } : { r: (x - 130) / 14 }),
    dessin: ({ r: q, h }) => { const S = [130, 160 - 16 * h], A = [130 + 14 * q, 160]; return `<ellipse cx="130" cy="160" rx="${14 * q}" ry="16" class="case"/>` + l(130 - 14 * q, 160, ...S) + poly([[130, 160], A, S], 'aire') + l(130, 160, ...A, 'c1 epais') + l(130, 160, ...S, 'c2 epais') + l(...A, ...S, 'c3 epais') + droit([130, 160], A, S) + t(130 + 7 * q, 187, nb(q), 'gras t1') + t(112, 164 - 8 * h, nb(h), 'gras t2 fond') + main(...A) + main(...S) + t(280, 50, 'g² =', 't3') + t(280, 78, nb(q * q + h * h), 'gros t3'); },
    lire: ({ r: q, h }) => { const g = q * q + h * h, e = Math.sqrt(g); return `g² = ${q}² + ${h}² = ${g}, donc g = <b>${eg(e, Math.round(e)) ? e : rt(g)}</b>`; },
    intro: [{ d: 6, dire: 'Dans le cône se cache un triangle rectangle.', vers: { r: 7, h: 5 } }, { d: 7, dire: 'Rayon, hauteur, et la génératrice g en hypoténuse : c\'est Pythagore.', vers: { r: 6, h: 6 } }],
    missions: [
      { dire: 'Fais un cône avec une génératrice de 5.', ok: ({ r: q, h }) => q * q + h * h === 25, bravo: '3² + 4² = 25 = 5²' },
      { dire: 'Fais un cône avec une génératrice de 10.', ok: ({ r: q, h }) => q * q + h * h === 100, bravo: '6² + 8² = 100 = 10²' }],
  },
  'solides-section': {
    depart: { h: 8 }, reglages: { h: [1, 10, 1, 'petite hauteur'] }, sens: 'libre', toucher: (x, y) => ({ h: (y - 14) / 12.5 }),
    dessin: ({ h }) => { const S = [116, 14], base = [[30, 154], [146, 154], [202, 124], [86, 124]], p = base.map(([x, y]) => [S[0] + ((x - S[0]) * h) / 10, S[1] + ((y - S[1]) * h) / 10]); return base.map((b, i) => l(...S, ...b, i === 3 ? 'tirets' : 'trait')).join('') + l(...base[0], ...base[1]) + l(...base[1], ...base[2]) + l(...base[2], ...base[3], 'tirets') + l(...base[3], ...base[0], 'tirets') + poly(p, 'vif') + t(88, 174, '10', 'gras') + t(116, 11, 'S', 'petit') + main((p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2) + t(262, 60, `k = ${nb(h / 10)}`, 'gros') + t(262, 92, `côté : ${nb(h)}`, 'gras t1') + t(262, 116, `aire : ${nb(h * h)}`, 'gras t1') + t(262, 140, 'hauteur : 10', 'petit'); },
    lire: ({ h }) => `k = ${h} / 10 = ${nb(h / 10)}. Côté : 10 × k = <b>${h}</b>. Aire : 100 × k² = <b>${h * h}</b>`,
    intro: [{ d: 6, dire: 'On coupe la pyramide parallèlement à sa base, un carré de côté 10.', vers: { h: 4 } }, { d: 7, dire: 'La coupe est aussi un carré, réduit k fois.', vers: { h: 7 } }],
    missions: [
      { dire: 'Coupe pour avoir un carré de côté 5.', ok: ({ h }) => h === 5, bravo: 'k = 0,5. Mais l\'aire est 25 : le quart de 100, pas la moitié !' },
      { dire: 'Coupe pour avoir une aire de 36.', ok: ({ h }) => h === 6, bravo: 'k = 0,6 et 100 × 0,6² = 36.' }],
  },
};
