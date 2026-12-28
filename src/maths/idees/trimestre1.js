import { rt } from '../outils.js';
import { vec } from '../gabarits2.js';
import { axe, chemin, degre, droit, eg, l, lirePiste, lireXY, main, nb, piste, polaire, poly, pr, pt, r, repere, rond, rs, signe, t, vecteur, X, XY, Y } from './traits.js';

const ax = axe(130), bas = axe(165);
const saut = (de, vers, c) => { let s = ''; const d = Math.sign(vers - de); for (let i = de; i !== vers; i += d) s += chemin(`M${ax.X(i)} 126q${d * 11.5} -34 ${d * 23} 0`, `${c} epais`); return s; };
const lig = (y) => (x, _, d) => (d[1] < y ? 'haut' : 'bas');
const entier = (x) => eg(x, Math.round(x));

export default {
  intervalles: {
    depart: { x: 0 }, reglages: { x: [-6, 6, 0.5, 'x'] }, toucher: (x) => ({ x: ax.lire(x) }),
    dessin: ({ x }) => r(ax.X(-3), 122, 23 * 7, 16, 'surligne') + ax.svg + t(ax.X(-3), 140, '[', 'crochet') + t(ax.X(4), 140, '[', 'crochet') + t(160, 40, '[−3 ; 4[', 'gros') + t(ax.X(x), 104, nb(x), 'gras') + main(ax.X(x), 130),
    lire: ({ x }) => `x = ${nb(x)} : il est <b>${x >= -3 && x < 4 ? 'dans' : 'hors de'}</b> l'intervalle.`,
    intro: [{ d: 6, dire: 'L\'intervalle [−3 ; 4[ est la partie surlignée.', vers: { x: 3 } }, { d: 7, dire: '−3 est pris : le crochet le garde. 4 est exclu : le crochet lui tourne le dos.', vers: { x: 5 } }],
    missions: [
      { dire: 'Place x sur le plus petit nombre de l\'intervalle.', ok: ({ x }) => x === -3, bravo: 'Oui, −3. Son crochet est tourné vers lui.' },
      { dire: 'Place x sur le bord qui est exclu.', ok: ({ x }) => x === 4, bravo: 'Oui, 4. On peut s\'en approcher, pas le prendre.' },
      { dire: 'Place x sur un nombre à virgule de l\'intervalle.', ok: ({ x }) => !entier(x) && x > -3 && x < 4, bravo: 'Oui. Un intervalle contient aussi les nombres à virgule.' }],
  },
  encadrements: {
    depart: { x: 2, y: 3 }, reglages: { x: [1, 3, 0.5, 'x'], y: [2, 5, 0.5, 'y'] },
    toucher: (x, y, d) => (lig(82)(x, y, d) === 'haut' ? { x: lirePiste(0, 6)(x) } : { y: lirePiste(0, 6)(x) }),
    dessin: ({ x, y }) => r(78.7, 27, 81.3, 14, 'surligne') + piste(x, 0, 6, { y: 34, nom: 'x' }) + r(119.3, 99, 122, 14, 'surligne') + piste(y, 0, 6, { y: 106, nom: 'y' }) + t(160, 168, `x + y = ${nb(x + y)}      x − y = ${nb(x - y)}`, 'gras').replace('      ', '&#160;&#160;&#160;&#160;&#160;'),
    lire: ({ x, y }) => `x + y = <b>${nb(x + y)}</b> et x − y = <b>${nb(x - y)}</b>`,
    intro: [{ d: 6, dire: 'x reste entre 1 et 3. y reste entre 2 et 5.', vers: { x: 1.5, y: 4 } }, { d: 6, dire: 'Alors x + y et x − y restent aussi entre deux bornes.', vers: { x: 2.5, y: 3 } }],
    missions: [
      { dire: 'Rends x + y le plus grand possible.', ok: ({ x, y }) => x + y === 8, bravo: '3 + 5 = 8. On prend les deux bornes de droite.' },
      { dire: 'Rends x + y le plus petit possible.', ok: ({ x, y }) => x + y === 3, bravo: '1 + 2 = 3. Donc 3 ≤ x + y ≤ 8.' },
      { dire: 'Attention au piège : rends x − y le plus petit possible.', ok: ({ x, y }) => x - y === -4, bravo: '1 − 5 = −4 : le petit x avec le grand y. On ne soustrait pas les bornes face à face.' }],
  },
  absolue: {
    depart: { x: 0 }, reglages: { x: [-6, 6, 1, 'x'] }, toucher: (x) => ({ x: ax.lire(x) }),
    dessin: ({ x }) => ax.svg + saut(0, x, x < 0 ? 'c2' : 'c1') + t(160, 60, `|${nb(x)}| = ${Math.abs(x)}`, 'gros') + main(ax.X(x), 130),
    lire: ({ x }) => `De 0 à ${nb(x)}, il y a <b>${Math.abs(x)} pas</b>.`,
    intro: [{ d: 6, dire: 'On part de 0 et on compte les pas : 5 pas jusqu\'à 5.', vers: { x: 5 } }, { d: 8, dire: 'Et 5 pas aussi jusqu\'à −5. La valeur absolue, c\'est cette distance.', vers: { x: -5 } }],
    missions: [
      { dire: 'Trouve un nombre qui a 4 pour valeur absolue.', ok: ({ x }) => Math.abs(x) === 4, bravo: 'Oui, il est à 4 pas de 0.' },
      { dire: 'Il y en a un autre. Trouve-le.', ok: ({ x }, avant) => Math.abs(x) === 4 && x !== avant.x, bravo: '|x| = 4 a donc deux solutions : 4 et −4.' },
      { dire: 'Trouve le nombre qui a 0 pour valeur absolue.', ok: ({ x }) => x === 0, bravo: '0 est à 0 pas de lui-même. C\'est le seul.' }],
  },
  'sans-barres': {
    depart: { x: 3 }, reglages: { x: [-6, 6, 1, 'x'] }, toucher: (x) => ({ x: ax.lire(x) }),
    dessin: ({ x }) => ax.svg + saut(3, x, x < 3 ? 'c2' : 'c1') + pt(ax.X(3), 130) + t(160, 34, `|x − 3| = |${nb(x)} − 3| = ${Math.abs(x - 3)}`, 'gros') + t(160, 62, x < 3 ? 'x − 3 est négatif : |x − 3| = 3 − x' : 'x − 3 est positif : |x − 3| = x − 3', x < 3 ? 't2' : 't1') + main(ax.X(x), 130),
    lire: ({ x }) => `De 3 à ${nb(x)}, la distance est <b>${Math.abs(x - 3)}</b>.`,
    intro: [{ d: 6, dire: '|x − 3|, c\'est la distance entre x et 3.', vers: { x: 6 } }, { d: 7, dire: 'À gauche de 3, x − 3 est négatif : on change les signes.', vers: { x: -1 } }],
    missions: [
      { dire: 'Place x à une distance 2 de 3.', ok: ({ x }) => Math.abs(x - 3) === 2, bravo: 'Oui, |x − 3| = 2.' },
      { dire: 'Trouve l\'autre nombre à une distance 2 de 3.', ok: ({ x }, avant) => Math.abs(x - 3) === 2 && x !== avant.x, bravo: 'Les deux solutions sont 1 et 5.' },
      { dire: 'Place x là où les barres donnent 0.', ok: ({ x }) => x === 3, bravo: 'C\'est en 3 que l\'écriture change.' }],
  },
  racines: {
    depart: { c: 3 }, reglages: { c: [1, 10, 1, 'côté du carré'] }, sens: 'libre', toucher: (x, y) => ({ c: (x - 40 + (180 - y)) / 32 }),
    dessin: ({ c }) => { let s = ''; for (let i = 0; i < c * c; i++) s += r(40 + 16 * (i % c), 164 - 16 * Math.floor(i / c), 14.5, 14.5, i % c === 0 || i < c ? 'vif' : 'case'); return s + t(26, 185 - 8 * c, c, 'gras rouge') + t(258, 76, `${c} × ${c} = ${c * c}`, 'gras') + t(258, 112, `${rs(c * c)} = ${c}`, 'gros') + main(40 + 16 * c, 180 - 16 * c); },
    lire: ({ c }) => `Un carré de ${c * c} carreau${c > 1 ? 'x' : ''} a pour côté ${c} : <b>${rt(c * c)} = ${c}</b>`,
    intro: [{ d: 6, dire: 'On range des carreaux en carré. Ici, 7 de côté.', vers: { c: 7 } }, { d: 7, dire: `7 × 7 = 49. Donc ${rt(49)}, c'est le côté : 7.`, vers: {} }],
    missions: [
      { dire: `Trouve ${rt(36)} : fais un carré de 36 carreaux.`, ok: ({ c }) => c === 6, bravo: `6 × 6 = 36, donc ${rt(36)} = 6.` },
      { dire: `Trouve ${rt(81)}.`, ok: ({ c }) => c === 9, bravo: `9 × 9 = 81, donc ${rt(81)} = 9.` },
      { dire: `Trouve ${rt(16)}.`, ok: ({ c }) => c === 4, bravo: `4 × 4 = 16. Ce n'est pas la moitié de 16 !` }],
  },
  'sommes-racines': {
    depart: { n: 0 }, reglages: { n: [0, 7, 1, 'nombre de morceaux'] }, toucher: (x) => ({ n: (x - 34) / 36 }),
    dessin: ({ n }) => { let s = r(34, 30, 72, 26, 'f1') + t(70, 49, rs(12), 'blanc') + r(106, 30, 180, 26, 'f2') + t(196, 49, rs(75), 'blanc') + l(34, 112, 292, 112, 'grille'); for (let i = 0; i < n; i++) s += r(35 + 36 * i, 99, 34, 26, 'case') + t(52 + 36 * i, 118, rs(3)); return s + t(160, 178, n ? `${n > 1 ? n : ''}${rs(3)}` : '0', 'gros') + l(34 + 36 * n, 96, 34 + 36 * n, 140, 'tirets') + main(34 + 36 * n, 142); },
    lire: ({ n }) => `Tu as posé <b>${n}</b> morceau${n > 1 ? 'x' : ''} de longueur ${rt(3)}.`,
    intro: [{ d: 7, dire: `En haut, ${rt(12)} et ${rt(75)}. En bas, des morceaux de longueur ${rt(3)}.`, vers: { n: 1 } }, { d: 6, dire: 'On mesure tout avec le même morceau.', vers: { n: 4 } }],
    missions: [
      { dire: `Fais la même longueur que ${rt(12)}.`, ok: ({ n }) => n === 2, bravo: `${rt(12)} = 2${rt(3)}` },
      { dire: `${rt(75)}, c'est combien de morceaux ?`, ok: ({ n }) => n === 5, bravo: `${rt(75)} = 5${rt(3)}` },
      { dire: `Fais ${rt(12)} + ${rt(75)}.`, ok: ({ n }) => n === 7, bravo: `2${rt(3)} + 5${rt(3)} = 7${rt(3)}. On additionne les morceaux.` }],
  },
  'developper-racines': {
    depart: { b: 3 }, reglages: { b: [1, 18, 1, 'b'] }, toucher: (x) => ({ b: lirePiste(1, 18)(x) }),
    dessin: ({ b }) => { const e = Math.sqrt(2 * b); return t(160, 46, `${rs(2)} × ${rs(b)}`, 'gros') + t(160, 80, `= ${rs(2 * b)}${entier(e) ? ` = ${e}` : ''}`, entier(e) ? 'gros t3' : 'gros') + piste(b, 1, 18, { nom: 'b' }); },
    lire: ({ b }) => (entier(Math.sqrt(2 * b)) ? `${rt(2 * b)} = <b>${Math.sqrt(2 * b)}</b> : la racine a disparu !` : `${rt(2 * b)} : la racine reste.`),
    intro: [{ d: 6, dire: 'Quand on multiplie deux racines, on multiplie sous la racine.', vers: { b: 7 } }, { d: 5, dire: 'Parfois, la racine disparaît.', vers: { b: 11 } }],
    missions: [
      { dire: `Multiplie ${rt(2)} par elle-même.`, ok: ({ b }) => b === 2, bravo: `${rt(2)} × ${rt(2)} = 2. Une racine au carré redonne le nombre.` },
      { dire: 'Trouve b pour que le résultat soit 4.', ok: ({ b }) => b === 8, bravo: `${rt(2)} × ${rt(8)} = ${rt(16)} = 4` },
      { dire: 'Trouve b pour que le résultat soit 6.', ok: ({ b }) => b === 18, bravo: `${rt(2)} × ${rt(18)} = ${rt(36)} = 6` }],
  },
  denominateur: {
    depart: { m: 1 }, reglages: { m: [1, 7, 1, 'm'] }, toucher: (x) => ({ m: lirePiste(1, 7)(x) }),
    dessin: ({ m }, i) => { const [k, a] = [[6, 3], [10, 5], [4, 2]][i], net = m === a; return t(95, 48, k, 'gros') + l(75, 58, 115, 58) + t(95, 82, rs(a), 'gros') + t(133, 66, '×', 'gros') + t(170, 48, rs(m), 'gros t2') + l(150, 58, 190, 58) + t(170, 82, rs(m), 'gros t2') + t(208, 66, '=', 'gros') + t(250, 48, `${k}${rs(m)}`, 'gros') + l(222, 58, 278, 58) + t(250, 82, net ? a : rs(a * m), net ? 'gros t3' : 'gros rouge') + piste(m, 1, 7, { nom: 'm' }); },
    lire: ({ m }, i) => { const a = [3, 5, 2][i]; return m === a ? `En bas, ${rt(a)} × ${rt(a)} = <b>${a}</b> : plus de racine !` : `En bas, il reste ${rt(a * m)}.`; },
    intro: [{ d: 7, dire: `On ne veut pas de racine en bas. On multiplie en haut et en bas par ${rt('m')}.`, vers: { m: 5 } }, { d: 5, dire: 'La valeur ne change pas : on multiplie par 1.', vers: { m: 2 } }],
    missions: [
      { dire: `Choisis m pour enlever la racine du bas dans 6 / ${rt(3)}.`, ok: ({ m }) => m === 3, bravo: `6${rt(3)} / 3 = 2${rt(3)}` },
      { dire: `Maintenant avec 10 / ${rt(5)}.`, ok: ({ m }) => m === 5, bravo: `10${rt(5)} / 5 = 2${rt(5)}. On prend toujours la racine du bas.` },
      { dire: `Et avec 4 / ${rt(2)}.`, ok: ({ m }) => m === 2, bravo: `4${rt(2)} / 2 = 2${rt(2)}` }],
  },
  'comparer-racines': {
    depart: { n: 12 }, reglages: { n: [10, 30, 1, 'n'] }, toucher: (x) => ({ n: lirePiste(10, 30)(x) }),
    dessin: ({ n }) => r(30, 22, 4 * 44, 26, 'f1') + t(42, 41, '4', 'blanc') + t(30 + 176 + 10, 41, '4² = 16', '', 'start') + r(30, 66, Math.sqrt(n) * 44, 26, 'f2') + t(54, 85, rs(n), 'blanc') + (n < 26 ? t(30 + Math.sqrt(n) * 44 + 6, 85, `carré : ${n}`, 'petit', 'start') : t(150, 85, `carré : ${n}`, 'petit blanc')) + piste(n, 10, 30, { nom: 'n' }),
    lire: ({ n }) => `16 ${n > 16 ? '&lt;' : n < 16 ? '&gt;' : '='} ${n}, donc <b>4 ${n > 16 ? '&lt;' : n < 16 ? '&gt;' : '='} ${rt(n)}</b>`,
    intro: [{ d: 6, dire: `Qui est le plus grand : 4 ou ${rt('n')} ? On compare leurs carrés.`, vers: { n: 26 } }, { d: 6, dire: `Le carré de 4 est 16. Le carré de ${rt('n')} est n.`, vers: { n: 12 } }],
    missions: [
      { dire: `Trouve n pour que ${rt('n')} soit égal à 4.`, ok: ({ n }) => n === 16, bravo: `${rt(16)} = 4, car 4² = 16.` },
      { dire: `Trouve le premier nombre entier n où ${rt('n')} dépasse 4.`, ok: ({ n }) => n === 17, bravo: `17 > 16, donc ${rt(17)} > 4.` },
      { dire: `Trouve le plus grand entier n où ${rt('n')} est plus petit que 5.`, ok: ({ n }) => n === 24, bravo: `5² = 25, et 24 < 25. Donc ${rt(24)} < 5.` }],
  },
  'carre-egal': {
    depart: { x: 2 }, reglages: { x: [-6, 6, 1, 'x'] }, toucher: (x) => ({ x: bas.lire(x) }),
    dessin: ({ x }) => r(x < 0 ? bas.X(x) : 160, 165 - 23 * Math.abs(x), 23 * Math.abs(x), 23 * Math.abs(x), 'aire') + bas.svg + t(x > 0 ? 80 : 240, 50, `x² = ${x * x}`, 'gros') + main(bas.X(x), 165),
    lire: ({ x }) => `${pr(x)}² = <b>${x * x}</b>`,
    intro: [{ d: 6, dire: 'Sur le segment de 0 à x, on construit un carré. Son aire est x².', vers: { x: 4 } }, { d: 6, dire: 'À gauche de 0, x est négatif, mais x² reste positif.', vers: { x: -3 } }],
    missions: [
      { dire: 'Trouve un nombre dont le carré est 25.', ok: ({ x }) => x * x === 25, bravo: 'Oui, son carré est 25.' },
      { dire: 'Il y en a un autre. Trouve-le.', ok: ({ x }, avant) => x * x === 25 && x !== avant.x, bravo: 'x² = 25 a deux solutions : −5 et 5.' },
      { dire: 'Trouve le seul nombre dont le carré est 0.', ok: ({ x }) => x === 0, bravo: 'x² = 0 a une seule solution. Et x² = −4 n\'en a aucune.' }],
  },
  'vecteurs-chasles': (() => {
    const A = [-6, -3], C = [4, 3];
    return {
      depart: { x: -4, y: 3 }, reglages: { x: [-8, 8, 1, 'x de B'], y: [-5, 5, 1, 'y de B'] }, sens: 'libre', toucher: lireXY,
      dessin: ({ x, y }) => repere + vecteur(A, C, 'c3') + vecteur(A, [x, y], 'c1') + vecteur([x, y], C, 'c2') + pt(X(-6), Y(-3), 'A', -10, 4) + pt(X(4), Y(3), 'C', 12, 4) + main(X(x), Y(y)) + t(X(x) + (x > 6 ? -20 : 20), Y(y) + (y > 3 ? 8 : -8), 'B', 'gras'),
      lire: ({ x, y }) => `${vec('AB')} + ${vec('BC')} = ${vec('AC')} : (${nb(x + 6)} ; ${nb(y + 3)}) + (${nb(4 - x)} ; ${nb(3 - y)}) = <b>(10 ; 6)</b>`,
      intro: [{ d: 6, dire: 'On va de A à B, puis de B à C.', vers: { x: 0, y: 4 } }, { d: 7, dire: 'Quel que soit le détour, on est allé de A à C.', vers: { x: 2, y: -3 } }],
      missions: [
        { dire: `Place B pour que le trajet ${vec('BC')} soit nul.`, ok: ({ x, y }) => x === 4 && y === 3, bravo: `B est sur C. Alors ${vec('BC')} = ${vec('CC')} = ${vec('0')}.` },
        { dire: `Place B pour que ${vec('AB')} = ${vec('BC')}.`, ok: ({ x, y }) => x === -1 && y === 0, bravo: 'B est le milieu de [AC] : deux trajets égaux.' }],
    };
  })(),
  'vecteurs-calcul': {
    depart: { x: 1, y: 1 }, reglages: { x: [-4, 4, 1, 'x de u'], y: [-2, 2, 1, 'y de u'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => repere + vecteur([0, 0], [2 * x, 2 * y], 'c2') + vecteur([0, 0], [x, y], 'c1') + main(X(x), Y(y)),
    lire: ({ x, y }) => `${vec('u')}(${nb(x)} ; ${nb(y)}) et 2${vec('u')} <b>(${nb(2 * x)} ; ${nb(2 * y)})</b>`,
    intro: [{ d: 6, dire: `En bleu, ${vec('u')}. En violet, 2${vec('u')} : deux fois plus long.`, vers: { x: 3, y: 1 } }, { d: 6, dire: 'On multiplie x par 2, et y par 2.', vers: { x: 2, y: -1 } }],
    missions: [
      { dire: `Fais ${vec('u')}(3 ; 2).`, ok: ({ x, y }) => x === 3 && y === 2, bravo: `3 vers la droite, 2 vers le haut. Et 2${vec('u')}(6 ; 4).` },
      { dire: `Trouve ${vec('u')} pour que 2${vec('u')} soit (−4 ; 2).`, ok: ({ x, y }) => x === -2 && y === 1, bravo: `${vec('u')}(−2 ; 1) : on a divisé les deux nombres par 2.` }],
  },
  colineaires: {
    depart: { x: 1, y: 4 }, reglages: { x: [-8, 8, 1, 'x de v'], y: [-5, 5, 1, 'y de v'] }, sens: 'libre', toucher: lireXY,
    dessin: ({ x, y }) => repere + vecteur([0, 0], [x, y], x === 2 * y && y ? 'c3' : 'c2') + vecteur([0, 0], [2, 1], 'c1') + main(X(x), Y(y)),
    lire: ({ x, y }) => (!x && !y ? 'C\'est le vecteur nul. Tire-le plus loin.' : `2 × ${pr(y)} = ${nb(2 * y)} et 1 × ${pr(x)} = ${nb(x)} : <b>${2 * y === x ? 'égaux, colinéaires' : 'différents'}</b>`),
    intro: [{ d: 6, dire: `${vec('u')}(2 ; 1) est en bleu. Tu peux tourner ${vec('v')}.`, vers: { x: 4, y: 3 } }, { d: 7, dire: 'Ils sont colinéaires quand ils ont la même direction.', vers: { x: 6, y: 0 } }],
    missions: [
      { dire: `Rends ${vec('v')} colinéaire à ${vec('u')}, plus long que lui.`, ok: ({ x, y }) => x === 2 * y && Math.abs(y) > 1, bravo: 'Même direction : les coordonnées sont proportionnelles.' },
      { dire: 'Fais-le encore, mais dans l\'autre sens.', ok: ({ x, y }, avant) => x === 2 * y && y * avant.y < 0, bravo: 'Le sens peut changer. Seule la direction compte.' }],
  },
  equations: {
    depart: { x: 1 }, reglages: { x: [0, 8, 1, 'x'] }, toucher: (x) => ({ x: lirePiste(0, 8)(x) }),
    dessin: ({ x }) => { const g = 2 * x + 3, s = Math.max(-15, Math.min(15, (g - 11) * 2.5)); return l(160, 22, 160, 112) + l(62, 32 + s, 258, 32 - s, 'c1 epais') + rond(160, 32, 5, 'point') + l(62, 32 + s, 62, 56 + s) + l(258, 32 - s, 258, 56 - s) + r(12, 56 + s, 100, 46, 'case') + t(62, 75 + s, '2x + 3', 'gras') + t(62, 95 + s, `= ${g}`) + r(208, 56 - s, 100, 46, 'case') + t(258, 86 - s, '11', 'gros') + piste(x, 0, 8, { nom: 'x' }); },
    lire: ({ x }) => `2 × ${x} + 3 = <b>${2 * x + 3}</b>, ${2 * x + 3 === 11 ? 'c\'est égal à 11' : `c'est ${2 * x + 3 < 11 ? 'plus petit' : 'plus grand'} que 11`}.`,
    intro: [{ d: 6, dire: 'Une équation, c\'est une balance. On cherche le x qui la met droite.', vers: { x: 6 } }, { d: 5, dire: 'À gauche, 2x + 3. À droite, 11.', vers: { x: 2 } }],
    missions: [
      { dire: 'Trouve x pour équilibrer la balance.', ok: ({ x }) => x === 4, bravo: 'x = 4. Par le calcul : 2x = 11 − 3 = 8, donc x = 4.' },
      { dire: 'Trouve le plus grand entier x avec 2x + 3 < 11.', ok: ({ x }) => x === 3, bravo: 'x < 4 : toutes les valeurs avant 4 marchent.' }],
  },
  'equations-fractions': (() => {
    const E = [[2, 3, 6], [4, 6, 12]], fr = (m, d) => { const p = (a, b) => (b ? p(b, a % b) : a), g = p(m, d); return d === g ? (m === g ? '' : m / g) : `${m / g}/${d / g} `; };
    return {
      depart: { m: 1 }, reglages: { m: [1, 12, 1, 'm'] }, toucher: (x) => ({ m: lirePiste(1, 12)(x) }),
      dessin: ({ m }, i) => { const [a, b] = E[i], bon = m % a === 0 && m % b === 0; return t(160, 36, `x/${a} + x/${b} = 5`, 'gros') + t(160, 66, `on multiplie tout par ${m}`, 't2') + t(160, 102, `${fr(m, a)}x + ${fr(m, b)}x = ${5 * m}`, bon ? 'gros t3' : 'gros') + piste(m, 1, 12, { nom: 'm' }); },
      lire: ({ m }, i) => { const [a, b, p] = E[i]; return m % a || m % b ? 'Il reste une fraction.' : m === p ? '<b>Plus de fraction !</b>' : 'Ça marche, mais il y a plus petit.'; },
      intro: [{ d: 6, dire: 'On multiplie chaque terme par le même nombre m.', vers: { m: 4 } }, { d: 6, dire: 'Avec le bon nombre, toutes les fractions disparaissent.', vers: { m: 5 } }],
      missions: [
        { dire: 'Trouve le plus petit m qui enlève les deux fractions.', ok: ({ m }) => m === 6, bravo: '6 se divise par 2 et par 3. Il reste 3x + 2x = 30, donc x = 6.' },
        { dire: 'Même chose avec x/4 + x/6 = 5.', ok: ({ m }) => m === 12, bravo: '12 se divise par 4 et par 6. Il reste 3x + 2x = 60, donc x = 12.' }],
    };
  })(),
  'equations-produit': {
    depart: { x: 0 }, reglages: { x: [-6, 6, 1, 'x'] }, toucher: (x) => ({ x: lirePiste(-6, 6)(x) }),
    dessin: ({ x }) => r(38, 22, 104, 62, x === 2 ? 'aire' : 'case') + t(90, 46, 'x − 2', 'gras') + t(90, 72, nb(x - 2), 'gros') + t(160, 62, '×', 'gros') + r(178, 22, 104, 62, x === -3 ? 'aire' : 'case') + t(230, 46, 'x + 3', 'gras') + t(230, 72, nb(x + 3), 'gros') + t(160, 114, `= ${nb((x - 2) * (x + 3))}`, x === 2 || x === -3 ? 'gros t3' : 'gros') + piste(x, -6, 6, { nom: 'x' }),
    lire: ({ x }) => `${pr(x - 2)} × ${pr(x + 3)} = <b>${nb((x - 2) * (x + 3))}</b>`,
    intro: [{ d: 6, dire: 'Deux facteurs, multipliés entre eux. On fait varier x.', vers: { x: 5 } }, { d: 6, dire: 'On cherche quand le produit vaut 0.', vers: { x: -1 } }],
    missions: [
      { dire: 'Trouve un x qui donne 0.', ok: ({ x }) => x === 2 || x === -3, bravo: 'Un facteur vaut 0, donc tout le produit vaut 0.' },
      { dire: 'Il y en a un autre. Trouve-le.', ok: ({ x }, avant) => (x === 2 || x === -3) && x !== avant.x, bravo: 'x − 2 = 0 donne 2. x + 3 = 0 donne −3. Deux solutions.' }],
  },
  problemes: {
    depart: { x: 1 }, reglages: { x: [0, 9, 1, 'nombre de cahiers'] }, toucher: (x) => ({ x: lirePiste(0, 9)(x) }),
    dessin: ({ x }) => { let s = ''; for (let i = 0; i < x; i++) s += r(20 + 31 * i, 18, 25, 34, 'f1') + r(20 + 31 * i, 18, 5, 34, 'f2'); return s + t(160, 84, '300x + 200', 'gras') + t(160, 114, `= ${(300 * x + 200).toLocaleString('fr-FR')} F`, 300 * x + 200 > 2100 ? 'gros rouge' : 'gros') + piste(x, 0, 9, { nom: 'x' }); },
    lire: ({ x }) => `${x} cahier${x > 1 ? 's' : ''} à 300 F et un stylo à 200 F : <b>${(300 * x + 200).toLocaleString('fr-FR')} F</b>`,
    intro: [{ d: 7, dire: 'Un cahier coûte 300 F. On achète x cahiers et un stylo à 200 F.', vers: { x: 4 } }, { d: 5, dire: 'La phrase devient un calcul : 300x + 200.', vers: { x: 2 } }],
    missions: [
      { dire: 'Dépense exactement 1 700 F.', ok: ({ x }) => x === 5, bravo: '300x + 200 = 1 700 donne x = 5.' },
      { dire: 'Tu as 2 100 F. Prends le plus de cahiers possible.', ok: ({ x }) => x === 6, bravo: '300x + 200 ≤ 2 100 donne x ≤ 6,33. On prend 6 cahiers.' }],
  },
  pythagore: {
    depart: { x: 4, y: 6 }, reglages: { x: [1, 13, 1, 'AB'], y: [1, 10, 1, 'AC'] }, sens: 'libre', toucher: (x, y) => ({ x: (x - 34) / 15, y: (168 - y) / 15 }),
    dessin: ({ x, y }) => { const B = [34, 168], A = [34 + 15 * x, 168], C = [34 + 15 * x, 168 - 15 * y]; return poly([A, B, C], 'aire') + l(...B, ...A, 'c1 epais') + l(...A, ...C, 'c2 epais') + l(...B, ...C, 'c3 epais') + droit(A, B, C) + t(22, 174, 'B') + t(A[0] + 12, 180, 'A') + t((A[0] + 34) / 2, 185, x, 'gras t1') + t(A[0] + 16, (A[1] + C[1]) / 2 + 5, y, 'gras t2') + main(...C) + t(C[0] + 24, C[1] + 6, 'C', 'gras'); },
    lire: ({ x, y }) => { const h = x * x + y * y; return `${x}² + ${y}² = ${x * x} + ${y * y} = ${h}, donc BC = <b>${rt(h)}${entier(Math.sqrt(h)) ? ` = ${Math.sqrt(h)}` : ''}</b>`; },
    intro: [{ d: 6, dire: 'Le triangle est toujours rectangle en A. Tu déplaces C.', vers: { x: 8, y: 4 } }, { d: 6, dire: 'BC² = AB² + AC², dans tous les cas.', vers: { x: 5, y: 5 } }],
    missions: [
      { dire: 'Fais un triangle avec BC = 5.', ok: ({ x, y }) => x * x + y * y === 25, bravo: '3² + 4² = 9 + 16 = 25, et 5² = 25.' },
      { dire: 'Fais un triangle avec BC = 10.', ok: ({ x, y }) => x * x + y * y === 100, bravo: '6² + 8² = 36 + 64 = 100, et 10² = 100.' }],
  },
  'pythagore-reciproque': (() => {
    const A = [120, 160], B = [204, 160], place = (c) => polaire(...A, 112, (Math.acos((100 - c * c) / 96) * 180) / Math.PI);
    return {
      depart: { c: 7 }, reglages: { c: [4, 13, 1, 'BC'] }, sens: 'libre', toucher: (x, y) => ({ c: Math.sqrt(100 - 96 * Math.cos((Math.max(0, degre(x, y, ...A)) * Math.PI) / 180)) }),
      dessin: ({ c }) => { const C = place(c), ok = c === 10; return poly([A, B, C], ok ? 'aire' : 'case') + l(...B, ...C, ok ? 'c3 epais' : 'c1 epais') + (ok ? droit(A, B, C) : '') + t(110, 178, 'A') + t(214, 178, 'B') + t(162, 178, '6', 'gras') + t((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2, '8', 'gras') + t((B[0] + C[0]) / 2 + 14, (B[1] + C[1]) / 2 - 2, c, 'gras rouge') + main(...C) + t(C[0] + 24, C[1] + 4, 'C', 'gras'); },
      lire: ({ c }) => `6² + 8² = 100 et BC² = ${c * c} : <b>${c === 10 ? 'égaux, donc rectangle en A' : 'différents, pas rectangle'}</b>`,
      intro: [{ d: 6, dire: 'AB = 6 et AC = 8. En déplaçant C, on change BC.', vers: { c: 12 } }, { d: 6, dire: 'On compare 6² + 8² avec BC².', vers: { c: 8 } }],
      missions: [
        { dire: 'Rends le triangle rectangle en A.', ok: ({ c }) => c === 10, bravo: '6² + 8² = 100 = 10². L\'égalité est vraie : l\'angle est droit.' },
        { dire: 'Fais maintenant un angle A plus grand que l\'angle droit.', ok: ({ c }) => c > 10, bravo: 'BC² dépasse 100. L\'égalité est fausse : pas de triangle rectangle.' }],
    };
  })(),
  'relations-metriques': (() => {
    const B = [30, 165], C = [290, 165], A = (x) => [30 + 26 * x, 165 - 26 * Math.sqrt(x * (10 - x))];
    return {
      depart: { x: 2 }, reglages: { x: [1, 9, 1, 'BH'] }, toucher: (x) => ({ x: (x - 30) / 26 }),
      dessin: ({ x }) => { const a = A(x), H = [a[0], 165]; return chemin('M30 165A130 130 0 0 1 290 165', 'grille') + poly([a, B, C], 'aire') + l(...B, ...a, 'c1 epais') + l(...a, ...C, 'c2 epais') + l(...a, ...H, 'rougetrait') + droit(a, B, C) + droit(H, C, a, 9) + t(18, 171, 'B') + t(302, 171, 'C') + t(H[0], 183, 'H') + (x > 1 ? t((30 + H[0]) / 2, 182, nb(x), 'gras t1') : '') + (x < 9 ? t((290 + H[0]) / 2, 182, nb(10 - x), 'gras t2') : '') + main(...a) + t(a[0] + 24, a[1] + 2, 'A', 'gras'); },
      lire: ({ x }) => `AB² = BH × BC = ${x} × 10 = <b>${10 * x}</b> &#160; AC² = CH × BC = ${10 - x} × 10 = <b>${100 - 10 * x}</b>`,
      intro: [{ d: 6, dire: 'BC mesure 10. La hauteur [AH] coupe BC en deux morceaux.', vers: { x: 7 } }, { d: 7, dire: 'AB² = BH × BC, et AC² = CH × BC.', vers: { x: 3 } }],
      missions: [
        { dire: 'Place A pour que AB² = 40.', ok: ({ x }) => x === 4, bravo: 'BH = 4, donc AB² = 4 × 10 = 40.' },
        { dire: 'Place A pour que AC² = 20.', ok: ({ x }) => x === 8, bravo: 'CH = 2, donc AC² = 2 × 10 = 20.' },
        { dire: 'Place A pour que AB = AC.', ok: ({ x }) => x === 5, bravo: 'H est au milieu : AB² = AC² = 50.' }],
    };
  })(),
  projection: {
    depart: { x: -6 }, reglages: { x: [-6, 6, 1, 'place de P'] }, toucher: (x) => ({ x: (x - 160) / 23 }),
    dessin: ({ x }) => l(8, 150, 312, 150) + t(302, 142, '(D)') + l(160, 58, 160 + 23 * x, 150, x ? 'c1 epais' : 'c3 epais') + (x ? '' : droit([160, 150], [183, 150], [160, 58])) + rond(160, 58, 5, 'point') + t(160, 44, 'M', 'gras') + t(x < 0 ? 215 : 105, 90, `MP ${entier(Math.sqrt(16 + x * x)) ? '=' : '≈'} ${nb(Math.round(Math.sqrt(16 + x * x) * 10) / 10)}`, 'gros') + main(160 + 23 * x, 150) + t(160 + 23 * x, 181, 'P', 'gras'),
    lire: ({ x }) => (x ? '(MP) est penchée : il y a plus court.' : '(MP) est <b>perpendiculaire</b> à (D).'),
    intro: [{ d: 6, dire: 'P se promène sur la droite (D). La longueur MP change.', vers: { x: 5 } }, { d: 5, dire: 'Où est-elle la plus courte ?', vers: { x: 2 } }],
    missions: [
      { dire: 'Place P pour que MP soit la plus courte.', ok: ({ x }) => x === 0, bravo: 'P est juste sous M : c\'est H, le projeté de M. La distance de M à (D) est 4.' },
      { dire: 'Place P pour que MP = 5.', ok: ({ x }) => Math.abs(x) === 3, bravo: '3² + 4² = 5². P n\'est plus sous M, donc MP est plus longue que 4.' }],
  },
};
