// Chapitre 2 du programme, « Racine carrée » : sommes de trois racines, développer, comparer, équations x² = k.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé.
// Contenu à faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { carres, sortie } from './generateurs.js';
import { choix, co, melanger, n, nonNul, rt, sg, somme } from './outils.js';

const NEGATIF = 'Si un nombre est négatif, écris le signe − dans la case.';
const ESSAIE = 'Essaie 4, puis 9, 25 et 49, tant que ça tombe juste.';
const entier = (x) => Number.isInteger(Math.sqrt(x));
// « a√m » écrit sans HTML, pour les choix et les dessins.
const court = (a, m) => `${co(a)}√${m}`;
const carreDe = (a, m) => (a === 1 ? `(${rt(m)})² = ${m}` : `(${a}${rt(m)})² = ${a * a} × ${m} = ${a * a * m}`);

export const RADICAUX = [
  { id: 'sommes-racines', g(R, P) {
    // Trois termes c√(p²m). Dans un cas sur trois, l'un d'eux est la racine d'un carré parfait : il devient un nombre.
    const m = P([2, 3, 5, 6, 7]), avecNombre = !R(0, 2);
    let t, total, seul;
    do {
      const ps = melanger(R, [2, 3, 4, 5, 6]).slice(0, 3); if (!R(0, 2)) ps[2] = 1;
      t = ps.map((p) => ({ c: P([1, 1, 2, 3, 4]) * P([1, 1, -1]), p, m }));
      if (avecNombre) t[2] = { c: P([1, 2, 3]) * P([1, -1]), p: R(2, 9), m: 1 };
      t = melanger(R, t); if (t[0].c < 0) t[0].c *= -1;
      total = t.filter((x) => x.m > 1).reduce((s, x) => s + x.c * x.p, 0); seul = t.filter((x) => x.m === 1).reduce((s, x) => s + x.c * x.p, 0);
    } while (Math.abs(total) < 2);
    const N = (x) => x.p * x.p * x.m, A = somme(...t.map((x) => [x.c, rt(N(x))])), racines = t.filter((x) => x.m > 1), ordre = [...racines, ...t.filter((x) => x.m === 1)];
    const petite = (x) => (x.m === 1 ? `${rt(N(x))} = ${x.p}` : x.p === 1 ? `${rt(m)} est déjà simple` : sortie(N(x))), grand = racines.reduce((a, x) => (x.p > a.p ? x : a));
    const reponse = somme([total, rt(m)], [seul, '']), parts = somme(...ordre.map((x) => [x.c * x.p, x.m > 1 ? rt(m) : '']));
    const fois = t.filter((x) => Math.abs(x.c) > 1).map((x) => { const c = Math.abs(x.c), r = x.m > 1 ? rt(m) : ''; return `${c} × ${x.p === 1 && r ? '' : x.p}${r} = ${c * x.p}${r}`; });
    return { q: `A = ${A}. Écris A sous la forme ${avecNombre ? `a${rt('b')} + c` : `a${rt('b')}`}, avec b le plus petit possible.`, a: avecNombre ? 'A = {0} √{1} + {2}' : 'A = {0} √{1}', note: total < 0 || seul < 0 ? NEGATIF : undefined, v: avecNombre ? [total, m, seul] : [total, m],
      near: (v) => (v[1] > 0 && v[1] !== m && v[0] * total > 0 && v[0] ** 2 * v[1] === total * total * m ? 'La valeur est juste, mais on peut encore simplifier la racine.' : ''), s: [
        E('Simplifie chaque racine', t.map(petite), ESSAIE, dessin.escalier(N(grand), carres(N(grand)))),
        E('Multiplie par le nombre de devant', fois.length ? fois : 'Devant chaque racine, il y a 1', fois.length ? 'La racine ne change pas.' : 'Rien à multiplier.'),
        E('Additionne les racines identiques', [`A = ${parts}`, `${somme(...racines.map((x) => [x.c * x.p, '']))} = ${n(total)}`], avecNombre ? 'Un nombre et une racine ne s\'additionnent pas.' : `On compte les ${rt(m)}, comme des mangues.`),
        E('Écris la réponse', `A = ${reponse}`, avecNombre ? 'On ne peut pas aller plus loin.' : `Le ${m} sous la racine ne change pas.`)] };
  } },

  { id: 'developper-racines', g(R, P) {
    const cas = R(0, 3);
    if (cas === 0) { // a√m × b√k
      const [m, k] = melanger(R, P([[2, 6], [2, 10], [3, 6], [3, 15], [5, 10], [5, 15], [6, 10], [6, 15], [10, 15]])), a = R(2, 5), b = R(1, 5), l = carres(m * k), p = Math.sqrt(l.reduce((x, y) => x * y, 1)), r = m * k / p / p;
      return { q: `Calcule ${a}${rt(m)} × ${co(b)}${rt(k)}. Donne le résultat sous la forme a${rt('b')}, avec b le plus petit possible.`, a: '{0} √{1}', v: [a * b * p, r],
        near: (v) => (v[0] > 0 && v[0] ** 2 * v[1] === (a * b) ** 2 * m * k ? 'La valeur est juste, mais on peut encore simplifier la racine.' : ''), s: [
          E('Multiplie les nombres de devant', `${a} × ${b} = ${a * b}`, b === 1 ? `Devant ${rt(k)}, il y a 1.` : 'Les nombres avec les nombres.'),
          E('Multiplie sous les racines', `${rt(m)} × ${rt(k)} = ${rt(m * k)}`, 'Les racines avec les racines.'),
          E('Simplifie la racine', sortie(m * k), ESSAIE, dessin.escalier(m * k, l)),
          E('Écris la réponse', `${a * b} × ${p}${rt(r)} = ${a * b * p}${rt(r)}`, `${a * b} × ${p} = ${a * b * p}.`)] };
    }
    const m = P([2, 3, 5, 6, 7]), a = R(1, 4), A = `${co(a)}${rt(m)}`, A2 = a * a * m, cA = court(a, m);
    if (cas === 1) { // (a√m ± b)²
      const b = R(1, 6), s = P([1, -1]), e = `(${A} ${sg(s * b)})²`, d = 2 * a * b;
      return { q: `Développe et réduis ${e}.`, a: '{0} + {1} √{2}', note: NEGATIF, v: [A2 + b * b, s * d, m],
        near: (v) => (v[0] === A2 + b * b && v[1] === -s * d ? 'Regarde bien le signe entre les deux termes.' : v[0] === A2 + b * b && Math.abs(v[1]) !== d ? 'Le nombre seul est bon. Recalcule 2AB.' : ''), s: [
          E('Choisis la bonne identité', s > 0 ? '(A + B)² = A² + 2AB + B²' : '(A − B)² = A² − 2AB + B²', `Ici A = ${A} et B = ${b}.`),
          E('Calcule A²', carreDe(a, m), a > 1 ? `Le ${a} aussi est au carré.` : 'Le carré enlève la racine.'),
          E('Calcule 2AB', `2 × ${A} × ${b} = ${d}${rt(m)}`, 'La racine reste.'),
          E('Calcule B²', `${b}² = ${b * b}`),
          E('Écris la réponse', [`${e} = ${A2} ${sg(s * d)}${rt(m)} + ${b * b}`, `${e} = ${A2 + b * b} ${sg(s * d)}${rt(m)}`], 'Les nombres ensemble, la racine à part.', dessin.produit([cA, sg(s * b)], [cA, sg(s * b)], [A2, court(s * a * b, m), court(s * a * b, m), b * b]))] };
    }
    if (cas === 2) { // (a√m − b)(a√m + b)
      let b; do b = R(1, 7); while (b * b === A2);
      const moins = R(0, 1), e = moins ? `(${A} − ${b})(${A} + ${b})` : `(${A} + ${b})(${A} − ${b})`;
      return { q: `Développe et réduis ${e}.`, a: '{0}', note: A2 < b * b ? NEGATIF : undefined, v: [A2 - b * b], near: (v) => (v[0] === A2 + b * b ? 'C\'est A² − B², pas A² + B².' : v[0] === b * b - A2 ? 'C\'est A² − B², dans cet ordre.' : ''), s: [
        E('Reconnais la forme', '(A − B)(A + B) = A² − B²', `Ici A = ${A} et B = ${b}.`),
        E('Calcule A²', carreDe(a, m), a > 1 ? `Le ${a} aussi est au carré.` : 'Le carré enlève la racine.'),
        E('Calcule B²', `${b}² = ${b * b}`),
        E('Écris la réponse', `${e} = ${A2} − ${b * b} = ${n(A2 - b * b)}`, 'Les deux cases avec la racine s\'annulent.', dessin.produit([cA, sg(b)], [cA, sg(-b)], [A2, court(a * b, m), court(-a * b, m), n(-b * b)]))] };
    }
    let b, c, d; do { b = nonNul(R, -6, 6); c = R(1, 4); d = nonNul(R, -6, 6); } while (Math.abs(a * d + b * c) < 2 || (a === c && Math.abs(b) === Math.abs(d)) || a * c * m + b * d === 0);
    const C = `${co(c)}${rt(m)}`, e = `(${A} ${sg(b)})(${C} ${sg(d)})`, nb = a * c * m, x = a * d, y = b * c, r = x + y;
    const parentheses = (k) => (k < 0 ? `(${n(k)})` : n(k));
    return { q: `Développe et réduis ${e}.`, a: '{0} + {1} √{2}', note: NEGATIF, v: [nb + b * d, r, m], near: (v) => (v[0] === nb + b * d && v[2] === m ? 'Le nombre seul est bon. Reprends les deux produits avec la racine.' : ''), s: [
      E('Fais les quatre produits', [`${A} × ${C} = ${nb}`, `${A} × ${parentheses(d)} = ${co(x)}${rt(m)}`, `${n(b)} × ${C} = ${co(y)}${rt(m)}`, `${n(b)} × ${parentheses(d)} = ${n(b * d)}`], 'Une case du tableau pour chaque produit.', dessin.produit([cA, sg(b)], [court(c, m), sg(d)], [nb, court(y, m), court(x, m), n(b * d)])),
      E('Réunis les nombres', `${nb} ${sg(b * d)} = ${n(nb + b * d)}`, 'Les nombres avec les nombres.'),
      E('Réunis les racines', `${somme([x, rt(m)], [y, rt(m)])} = ${co(r)}${rt(m)}`, 'Les racines avec les racines.'),
      E('Écris la réponse', `${e} = ${n(nb + b * d)} ${sg(r)}${rt(m)}`, 'On ne peut pas aller plus loin.')] };
  } },

  { id: 'comparer-racines', g(R, P) {
    const cas = R(0, 3);
    if (cas <= 1) { // a√m et b√k, ou un entier
      let a, b, m, k, u, v;
      do { a = R(2, 7); b = R(2, 7); m = P([2, 3, 5, 6, 7]); k = P([1, 2, 3, 5, 6, 7]); if (k === 1) b = R(3, 15); u = a * a * m; v = b * b * k; } while (m === k || u === v || Math.abs(u - v) > 40);
      const moins = cas === 1, ecrit = (x, y) => (y === 1 ? `${x}` : `${co(x)}${rt(y)}`), [X, Y] = [ecrit(a, m), ecrit(b, k)], s = u < v ? '<' : '>', inverse = s === '<' ? '>' : '<', h = (z) => (z === '<' ? '&lt;' : '&gt;');
      const carre = (x, y, t) => (y === 1 ? `${x}² = ${t}` : `(${ecrit(x, y)})² = ${x * x} × ${y} = ${t}`), devant = moins ? '−' : '', bon = moins ? inverse : s;
      return { q: `Compare ${devant}${X} et ${devant}${Y}. Calcule d'abord les carrés de ${X} et de ${Y}.`, a: `Carré de ${X} : {0}<br>Carré de ${Y} : {1}<br>${devant}${X} {2} ${devant}${Y}`, sel: { 2: ['<', '>'] }, v: [u, v, bon],
        near: (w) => (w[0] === u && w[1] === v ? (moins ? 'Les carrés sont bons. Mais avec le signe −, l\'ordre s\'inverse.' : 'Les carrés sont bons. Regarde le signe.') : ''), s: [
          E('Calcule les deux carrés', [carre(a, m, u), carre(b, k, v)], 'Sans racine, on compare facilement.'),
          E('Compare les deux carrés', `${u} ${h(s)} ${v}`, 'Barre verte : le plus petit.', dessin.comparer([court(a, m), u, `carré ${u}`], [k === 1 ? `${b}` : court(b, k), v, `carré ${v}`])),
          E('Reviens aux nombres de départ', `${X} ${h(s)} ${Y}`, 'Nombres positifs : même ordre que leurs carrés.'),
          ...(moins ? [E('Mets le signe − des deux côtés', `−${X} ${h(inverse)} −${Y}`, 'Avec le signe −, l\'ordre s\'inverse.')] : [])] };
    }
    if (cas === 2) { // √N entre deux entiers qui se suivent
      let N; do N = R(5, 150); while (entier(N));
      const p = Math.floor(Math.sqrt(N)), q = p + 1;
      return { q: `Encadre ${rt(N)} entre deux entiers qui se suivent.`, a: `{0} &lt; ${rt(N)} &lt; {1}`, v: [p, q], near: (v) => (v[0] < p + 1 && v[1] > p && v[1] - v[0] > 1 ? 'C\'est vrai, mais les deux entiers doivent se suivre.' : ''), s: [
        E('Cherche les carrés juste autour', [`${p}² = ${p * p}`, `${q}² = ${q * q}`], `Un carré avant ${N}, un carré après.`),
        E('Encadre le nombre sous la racine', `${p * p} &lt; ${N} &lt; ${q * q}`),
        E('Prends les trois racines', `${p} &lt; ${rt(N)} &lt; ${q}`, 'Nombres positifs : l\'ordre ne change pas.', dessin.axe([[p, 'vide'], [q, 'vide']], [p, q]))] };
    }
    // √((k − √m)²) = |k − √m|
    const m = P([2, 3, 5, 6, 7, 10, 11]), bas = Math.floor(Math.sqrt(m)), k = R(0, 1) ? bas : bas + R(1, 3), grand = k * k > m, premier = R(0, 1);
    const X = premier ? `${k} − √${m}` : `√${m} − ${k}`, oppose = premier ? `√${m} − ${k}` : `${k} − √${m}`, positif = premier ? grand : !grand, s = grand ? '&lt;' : '&gt;';
    return choix(R, `Écris ${rt(`(${X})²`)} sans carré et sans grande racine.`, [positif ? X : oppose, positif ? oppose : X, `√${m} + ${k}`], [
      E('Écris une valeur absolue', `${rt(`(${X})²`)} = |${X}|`, `${rt('x²')} = |x|, car une racine est positive.`),
      E('Compare les deux nombres', [`(${rt(m)})² = ${m} et ${k}² = ${k * k}`, `${m} ${s} ${k * k}, donc ${rt(m)} ${s} ${k}`], 'On compare les carrés.', dessin.comparer([`√${m}`, m, `carré ${m}`], [`${k}`, k * k, `carré ${k * k}`])),
      E('Trouve le signe entre les barres', `${X} est ${positif ? 'positif' : 'négatif'}`, positif ? 'Grand moins petit.' : 'Petit moins grand.'),
      E('Enlève les barres', `|${X}| = ${positif ? X : oppose}`, positif ? 'Déjà positif : on ne change rien.' : 'Négatif : on change tous les signes.')]);
  } },

  { id: 'carre-egal', g(R, P) {
    const cas = R(0, 4), a = P([1, 1, 2, 3, 4, 5]), b = R(0, 2) ? nonNul(R, -12, 12) : 0;
    const equation = (k) => `${somme([a, 'x²'], [b, ''])} = ${n(a * k + b)}`;
    const seul = (k) => E('Laisse x² tout seul', [...(b ? [`${co(a)}x² = ${n(a * k + b)} ${sg(-b)} = ${n(a * k)}`] : []), ...(a > 1 ? [`x² = ${n(a * k)} / ${a} = ${n(k)}`] : []), ...(!b && a === 1 ? [`x² = ${n(k)} : x² est déjà seul`] : [])], b ? `${n(b)} change de côté, donc de signe.` : a > 1 ? `On divise par ${a}.` : 'Rien à changer.');
    const signe = (k) => E('Regarde le signe du nombre', `${n(k)} est ${k > 0 ? 'positif' : k ? 'négatif' : 'égal à zéro'}`, k > 0 ? 'Il y a deux solutions : une positive, une négative.' : k ? 'Un carré n\'est jamais négatif.' : 'Un seul nombre a pour carré 0.');
    if (cas === 0) {
      const k = P([-1, -1, 1, 0]) * P([4, 5, 9, 12, 16, 7, 25, 3]) + 0;
      const phrases = ['Deux solutions', 'Une seule solution', 'Aucune solution'], i = k > 0 ? 0 : k ? 2 : 1;
      return choix(R, `Combien de solutions a l'équation ${equation(k)} dans ℝ ?`, [phrases[i], ...phrases.filter((_, j) => j !== i)], [seul(k), signe(k),
        E('Compte les solutions', k > 0 ? 'Il y a deux solutions' : k ? ['Il n\'y a aucune solution', 'S = ∅'] : ['Il y a une seule solution : x = 0', 'S = {0}'], k > 0 ? `Ce sont ${rt(k)} et −${rt(k)}.` : k ? 'L\'ensemble des solutions est vide.' : undefined)]);
    }
    if (cas <= 2) {
      const r = R(2, 12), k = r * r;
      return { q: `Résous dans ℝ : ${equation(k)}. Écris la plus petite solution d'abord.`, a: 'x = {0} ou x = {1}', v: [-r, r],
        near: (v) => (v[0] === r && v[1] === -r ? 'Les deux solutions sont bonnes. Écris la plus petite d\'abord.' : v[0] === r && v[1] === r ? 'Il y a aussi une solution négative.' : ''), s: [seul(k), signe(k),
          E('Prends la racine carrée', [`${rt(k)} = ${r}`, `(−${r})² = ${k}`], `${r} et −${r} ont le même carré.`, dessin.distances(0, r)),
          E('Écris les solutions', `S = {−${r} ; ${r}}`, 'N\'oublie jamais la solution négative.')] };
    }
    const m = P([2, 3, 5, 6, 7]), p = R(2, 6), k = p * p * m;
    return { q: `Résous dans ℝ : ${equation(k)}. Écris les solutions sous la forme a${rt('b')} et −a${rt('b')}, avec b le plus petit possible.`, a: 'a = {0}<br>b = {1}', v: [p, m],
      near: (v) => (v[0] > 0 && v[0] ** 2 * v[1] === k ? 'La valeur est juste, mais on peut encore simplifier la racine.' : ''), s: [seul(k), signe(k),
        E('Simplifie la racine', sortie(k), `${k} n'est pas un carré parfait.`, dessin.escalier(k, carres(k))),
        E('Écris les solutions', `S = {−${p}${rt(m)} ; ${p}${rt(m)}}`, 'N\'oublie jamais la solution négative.')] };
  } },
];

export const COURS_RADICAUX = {
  'sommes-racines': {
    idee: `On additionne seulement les racines identiques. ${rt(12)} et ${rt(75)} ont l'air différentes, mais ${rt(12)} = 2${rt(3)} et ${rt(75)} = 5${rt(3)}.`,
    regles: [`a${rt('m')} + b${rt('m')} = (a + b)${rt('m')}`, 'On simplifie toujours chaque racine avant d\'additionner.', `La racine d'un carré parfait est un nombre : ${rt(16)} = 4.`, `5${rt(2)} + 3 reste 5${rt(2)} + 3.`],
    exemple: [`Écris A = ${rt(12)} + ${rt(75)} − ${rt(3)} plus simplement.`, `A = 2${rt(3)} + 5${rt(3)} − ${rt(3)}`, `A = 6${rt(3)}`],
    pieges: [`Additionner sous la racine : ${rt(9)} + ${rt(16)} = 7, mais ${rt(25)} = 5.`, `Oublier que ${rt(3)}, c'est 1${rt(3)}.`, 'Additionner un nombre et une racine.'],
  },
  'developper-racines': {
    idee: 'On développe avec des racines comme avec des x. Une racine au carré redevient un nombre.',
    regles: [`${rt('a')} × ${rt('b')} = ${rt('a × b')}, avec a et b positifs`, `(${rt('a')})² = a`, '(A + B)² = A² + 2AB + B²', '(A − B)² = A² − 2AB + B²', '(A − B)(A + B) = A² − B²'],
    exemple: [`Développe (${rt(5)} + 3)².`, `(${rt(5)})² + 2 × ${rt(5)} × 3 + 3²`, `5 + 6${rt(5)} + 9`, `14 + 6${rt(5)}`],
    pieges: ['Oublier 2AB dans le carré d\'une somme.', `Oublier le nombre de devant : (2${rt(3)})² = 4 × 3 = 12, pas 6.`, `Écrire 14 + 6${rt(5)} = 20${rt(5)}. C'est faux.`],
  },
  'comparer-racines': {
    idee: 'Deux nombres positifs sont rangés dans le même ordre que leurs carrés. Avec les carrés, les racines disparaissent.',
    regles: ['Si a et b sont positifs, et si a² &lt; b², alors a &lt; b.', 'Avec le signe −, l\'ordre s\'inverse : si a &lt; b, alors −a &gt; −b.', `${rt('x²')} = |x|. C'est x si x est positif, −x si x est négatif.`],
    exemple: [`Compare 3${rt(2)} et 4.`, `(3${rt(2)})² = 18 et 4² = 16`, `18 &gt; 16, donc 3${rt(2)} &gt; 4`],
    pieges: [`Croire que ${rt('(1 − √2)²')} = 1 − ${rt(2)}. Ce nombre est négatif, et une racine est toujours positive.`, 'Comparer les carrés de deux nombres négatifs sans changer l\'ordre.'],
  },
  'carre-egal': {
    idee: 'On cherche tous les nombres qui ont pour carré k. Un nombre et son opposé ont le même carré : 5² = 25 et (−5)² = 25.',
    regles: [`Si k est positif : deux solutions, −${rt('k')} et ${rt('k')}.`, 'Si k = 0 : une seule solution, 0.', 'Si k est négatif : aucune solution. On écrit S = ∅.'],
    exemple: ['Résous 2x² − 6 = 44.', '2x² = 50, donc x² = 25', 'S = {−5 ; 5}'],
    pieges: ['Oublier la solution négative.', `Prendre la racine avant d'avoir x² tout seul.`, 'Chercher une solution quand le nombre est négatif.'],
  },
};
