// Programme de 3e, 3e trimestre : applications affines, statistiques, inéquations à deux inconnues, droite et cercle, isométries, solides.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé. Textes et méthodes dans textes.js.
// Contenu à faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { choix, co, f, melanger, n, net, nonNul, pa, point, rt, sg, somme } from './outils.js';
import { cm, FRACTION, fr, html, mult, NEGATIF, TRIPLETS, V } from './aides.js';

const bin = (a, b) => somme([a, 'x'], [b, '']);
const calculAxB = (a, x, b) => `${mult(a, x)}${b ? ` ${sg(b)}` : ''} = ${n(a * x + b)}`;
const plan = (a, b, c) => somme([a, 'x'], [b, 'y'], [c, '']);
const vrai = { '<': (z) => z < 0, '≤': (z) => z <= 0, '>': (z) => z > 0, '≥': (z) => z >= 0 };
// « 2 × 3 − 1 × (−2) + 4 » : la valeur de ax + by + c en un point.
const valeurEn = (a, b, c, x, y) => `${mult(a, x)} ${b < 0 ? '−' : '+'} ${mult(Math.abs(b), y)}${c ? ` ${sg(c)}` : ''} = ${n(a * x + b * y + c)}`;

export const PROGRAMME_3 = [
  { id: 'affines-images', g(R, P) {
    const cas = R(0, 3);
    if (cas === 0) {
      const a = nonNul(R, -6, 6), b = nonNul(R, -9, 9), k = R(1, 5), type = R(0, 3);
      const e = [[bin(a, 0), bin(a, 0)], [bin(a, b), bin(a, b)], [n(b), n(b)], [`(x + ${k})² − x²`, bin(2 * k, k * k)]][type], lin = type === 0, cst = type === 2;
      const noms = ['Affine, et aussi linéaire', 'Affine, mais pas linéaire', 'Constante'], bon = lin ? 0 : cst ? 2 : 1;
      return choix(R, `f est l'application définie par f(x) = ${e[0]}. Quelle est sa nature exacte ?`, [noms[bon], ...noms.filter((_, i) => i !== bon)], [
        E('Réduis l\'expression', type === 3 ? [`(x + ${k})² = x² + ${2 * k}x + ${k * k}`, `f(x) = ${e[1]}`] : `f(x) = ${e[1]}`, type === 3 ? 'Les x² s\'annulent.' : 'Elle est déjà réduite.'),
        E('Compare avec ax + b', cst ? ['a = 0', `b = ${n(b)}`] : [`a = ${n(type === 3 ? 2 * k : a)}`, `b = ${lin ? 0 : n(type === 3 ? k * k : b)}`], 'a est devant x, b est tout seul.'),
        E('Conclus', noms[bon], lin ? 'b = 0 : elle est linéaire.' : cst ? 'Il n\'y a pas de x : f(x) ne change jamais.' : 'b n\'est pas 0 : elle n\'est pas linéaire.')]);
    }
    if (cas === 1) {
      const k = nonNul(R, -5, 5), a = nonNul(R, -6, 6), m = a * k, x = nonNul(R, -6, 6);
      return { q: `f est une application linéaire telle que f(${n(k)}) = ${n(m)}. Trouve a tel que f(x) = ax, puis calcule f(${n(x)}).`, a: `a = {0}<br>f(${n(x)}) = {1}`, note: NEGATIF, v: [a, a * x], s: [
        E('Écris la forme de f(x)', 'f(x) = ax', 'Linéaire : il n\'y a pas de b.'), E('Remplace par la valeur connue', `a × ${pa(k)} = ${n(m)}`, `Car f(${n(k)}) = ${n(m)}.`), E('Divise pour trouver a', `a = ${n(m)} / ${pa(k)} = ${n(a)}`),
        E('Calcule et réponds', [`f(x) = ${bin(a, 0)}`, `f(${n(x)}) = ${mult(a, x)} = ${n(a * x)}`])] };
    }
    const a = nonNul(R, -6, 6), b = nonNul(R, -9, 9), k = nonNul(R, -6, 6), y = a * k + b;
    if (cas === 2) return { q: `f(x) = ${bin(a, b)}. Calcule l'image de ${n(k)} par f.`, a: `f(${n(k)}) = {0}`, note: NEGATIF, v: [y], s: [
      E('Remplace x par le nombre', `f(${n(k)}) = ${mult(a, k)} ${sg(b)}`, 'L\'image : on connaît x, on cherche f(x).', dessin.passages([n(k), `× ${pa(a)}`, n(a * k)], [n(a * k), sg(b), '?'])), E('Fais la multiplication', `${mult(a, k)} = ${n(a * k)}`, 'La multiplication passe avant.'), E('Termine le calcul', `f(${n(k)}) = ${n(a * k)} ${sg(b)} = ${n(y)}`)] };
    return { q: `f(x) = ${bin(a, b)}. Trouve l'antécédent de ${n(y)} par f.`, a: 'x = {0}', v: [k], near: (v) => (v[0] === a * y + b ? 'Tu as calculé une image. Ici, on cherche x.' : ''), s: [
      E('Écris l\'équation', `${bin(a, b)} = ${n(y)}`, 'L\'antécédent : on connaît f(x), on cherche x.'), E('Range et réduis', `${co(a)}x = ${n(y)} ${sg(-b)} = ${n(y - b)}`, 'Le nombre change de côté, donc de signe.'), E('Divise et réponds', `x = ${n(y - b)} / ${pa(a)} = ${n(k)}`, `Vérifie : ${calculAxB(a, k, b)}.`)] };
  } },
  { id: 'affines-graphique', g(R, P) {
    let a, b, x, y; do { a = P([1, 2, -1, -2]); b = R(-3, 3); x = nonNul(R, -4, 4); y = a * x + b; } while (!y || Math.abs(y) > 6);
    const g = dessin.repere({ A: [0, b], B: [x > 0 ? 4 : -4, a * (x > 0 ? 4 : -4) + b] }, [], [[a, b]]), M = { M: [x, y], H: [x, 0], K: [0, y] }, image = R(0, 1);
    const q = `Voici la droite qui représente f. Un carreau mesure 1. Par lecture sur le dessin, trouve `;
    if (image) return { q: `${q}l'image de ${n(x)}.${g}`, a: `f(${n(x)}) = {0}`, note: NEGATIF, v: [y], near: (v) => (a * v[0] + b === x ? 'Tu as lu dans l\'autre sens. Pars de l\'axe des x.' : ''), s: [
      E('Pars du nombre sur l\'axe des x', `x = ${n(x)}`, 'L\'axe des x est horizontal.'), E('Va tout droit jusqu\'à la droite', `On arrive au point M`, 'On monte ou on descend, sans aller de côté.', dessin.repere(M, [['H', 'M', 'var(--ok)', true], ['M', 'K', 'var(--ok)', true]], [[a, b]])), E('Lis sur l\'axe des y', `f(${n(x)}) = ${n(y)}`, 'L\'axe des y est vertical.')] };
    return { q: `${q}l'antécédent de ${n(y)}.${g}`, a: 'x = {0}', note: NEGATIF, v: [x], s: [
      E('Pars du nombre sur l\'axe des y', `y = ${n(y)}`, 'L\'axe des y est vertical.'), E('Va tout droit jusqu\'à la droite', `On arrive au point M`, 'On va à gauche ou à droite, sans monter.', dessin.repere(M, [['K', 'M', 'var(--ok)', true], ['M', 'H', 'var(--ok)', true]], [[a, b]])), E('Lis sur l\'axe des x', `x = ${n(x)}, car f(${n(x)}) = ${n(y)}`, 'L\'axe des x est horizontal.')] };
  } },
  { id: 'affines-intervalles', g(R, P) {
    if (R(0, 1)) {
      const s = R(2, 6), p = P([200, 300, 400, 500]), r = p - P([50, 100]), t = P([R(1, s), s + R(1, 5), s + R(1, 5)]), F = p * s, prix = t <= s ? p * t : F + r * (t - s), loin = t > s, chose = P(['un vélo', 'une charrette', 'une moto-pompe']);
      return { q: `Pour louer ${chose}, on paie ${p} F par heure pendant les ${s} premières heures, puis ${r} F par heure. Combien paie-t-on pour ${t} heure${t > 1 ? 's' : ''} ?`, a: '{0} F', v: [prix], near: (v) => (loin && v[0] === p * t ? `Après ${s} heures, le prix de l'heure change.` : loin && v[0] === r * t ? `Les ${s} premières heures coûtent plus cher.` : ''), s: [
        E('Choisis le bon morceau', `${t} ${loin ? '&gt;' : '≤'} ${s}, donc on prend le ${loin ? 'deuxième' : 'premier'} morceau`, 'On compare avec le nombre où ça change.', dessin.morceaux([[0, 0], [s, F], [s + 5, F + 5 * r]], loin ? 1 : 0, ['heures', 'prix'])),
        E('Écris l\'expression', loin ? `Prix = ${p} × ${s} + ${r} × (x − ${s})` : `Prix = ${p}x`, loin ? 'D\'abord les premières heures, puis le reste.' : 'Un seul prix par heure.'),
        E('Remplace x', loin ? [`${p} × ${s} = ${F}`, `${t} − ${s} = ${t - s} et ${r} × ${t - s} = ${r * (t - s)}`] : `Prix = ${p} × ${t}`),
        E('Calcule et réponds', loin ? `Prix = ${F} + ${r * (t - s)} = ${prix} F` : `Prix = ${p} × ${t} = ${prix} F`)] };
    }
    const s = R(-2, 3), a = nonNul(R, -4, 4), b = nonNul(R, -6, 6); let c; do c = nonNul(R, -4, 4); while (c === a); const d = (a - c) * s + b, x = P([s - R(1, 4), s, s + R(1, 4), s + R(1, 4)]), un = x <= s, [u, w] = un ? [a, b] : [c, d], y = u * x + w;
    return { q: `f est affine par intervalles :<br>si x ≤ ${n(s)}, f(x) = ${bin(a, b)}<br>si x ≥ ${n(s)}, f(x) = ${bin(c, d)}<br>Calcule f(${n(x)}).`, a: `f(${n(x)}) = {0}`, note: NEGATIF, v: [y], near: (v) => (v[0] === (un ? c * x + d : a * x + b) ? 'Tu as pris l\'autre morceau. Compare x avec le nombre où ça change.' : ''), s: [
      E('Choisis le bon morceau', `${n(x)} ${un ? '≤' : '&gt;'} ${n(s)}, donc on prend le ${un ? 'premier' : 'deuxième'} morceau`, 'On compare avec le nombre où ça change.', dessin.axe(x === s ? [[s, 'plein']] : [[s, 'centre'], [x, 'plein']], un ? [-Infinity, s] : [s, Infinity])),
      E('Écris l\'expression', `f(x) = ${bin(u, w)}`), E('Remplace x', `f(${n(x)}) = ${mult(u, x)}${w ? ` ${sg(w)}` : ''}`), E('Calcule et réponds', `f(${n(x)}) = ${n(u * x)}${w ? ` ${sg(w)}` : ''} = ${n(y)}`)] };
  } },

  { id: 'cumules', g(R, P) {
    if (R(0, 2) === 0) {
      const N = P([5, 7, 9]), l = Array.from({ length: N }, () => R(4, 18)), t = [...l].sort((x, y) => x - y), m = (N + 1) / 2;
      return { q: `Voici les notes de ${N} élèves : ${l.join(' ; ')}. Trouve la médiane.`, a: 'Médiane : {0}', v: [t[m - 1]], near: (v) => (v[0] === l[m - 1] ? 'Range d\'abord les notes de la plus petite à la plus grande.' : ''), s: [
        E('Range les valeurs', t.join(' ; '), 'De la plus petite à la plus grande, avec les répétitions.'), E('Cherche la place du milieu', `(${N} + 1) / 2 = ${m}`, `Il y a ${m - 1} notes avant, et ${m - 1} notes après.`), E('Lis la médiane', `La note numéro ${m} est ${t[m - 1]}`, 'Autant de notes avant qu\'après.')] };
    }
    const N = P([20, 25, 50]), notes = [6, 8, 10, 12, 14], e = [1, 1, 1, 1, 1]; for (let i = 0; i < N - 5; i++) e[R(0, 4)]++;
    const j = R(1, 3), croissant = R(0, 2) > 0, choisi = notes.map((_, i) => i).filter((i) => (croissant ? i <= j : i >= j)), S = choisi.reduce((x, i) => x + e[i], 0), p = net(100 * S / N);
    return { q: `Notes de ${N} élèves :<br>${notes.map((x, i) => `note ${x} : ${e[i]} élève${e[i] > 1 ? 's' : ''}`).join('<br>')}<br>Calcule l'effectif cumulé ${croissant ? 'croissant' : 'décroissant'} de la note ${notes[j]}, puis sa fréquence cumulée.`, a: 'Effectif cumulé : {0}<br>Fréquence cumulée : {1} %', v: [S, p], near: (v) => (v[0] === e[j] ? 'C\'est l\'effectif de cette note. Pour le cumulé, on additionne aussi les autres.' : ''), s: [
      E('Choisis les lignes à additionner', `Notes ${choisi.map((i) => notes[i]).join(' ; ')}`, croissant ? 'Croissant : cette note, et les notes plus petites.' : 'Décroissant : cette note, et les notes plus grandes.', dessin.barres(notes, e, choisi, 'Notes')),
      E('Additionne les effectifs', `${choisi.map((i) => e[i]).join(' + ')} = ${S}`), E('Divise par l\'effectif total', `${S} / ${N} = ${f(S / N)}`, `Il y a ${N} élèves en tout.`), E('Transforme en pourcentage', `${f(S / N)} × 100 = ${f(p)} %`, undefined, dessin.cases(S, N))] };
  } },
  { id: 'diagrammes', g(R, P) {
    const cas = R(0, 2), quoi = P([['élèves', 'viennent à vélo'], ['élèves', 'aiment le football'], ['paysans', 'cultivent du maïs'], ['habitants', 'écoutent la radio']]);
    if (cas === 2) {
      const N = P([2, 5, 10]), e = N * R(2, 9), debut = 10 * R(0, 4);
      return { q: `On construit un histogramme. Sur l'axe vertical, 1 cm représente ${N} élèves. La classe [${debut} ; ${debut + 10}[ contient ${e} élèves. Quelle est la hauteur de son rectangle ?`, a: '{0} cm', v: [e / N], s: [
        E('Lis l\'échelle', `1 cm représente ${N} élèves`, 'L\'échelle est écrite sur l\'axe.'), E('Cherche l\'opération', `${N} élèves × hauteur = ${e} élèves`, 'Plus il y a d\'élèves, plus le rectangle est haut.'), E('Divise et réponds', `Hauteur = ${e} / ${N} = ${e / N} cm`, `Le rectangle va de ${debut} à ${debut + 10}.`)] };
    }
    const N = P([20, 30, 36, 40, 60, 72, 90, 120]), u = 360 / N, e = R(Math.ceil(N / 8), Math.floor(N * 0.8)), a = net(e * u);
    const un = E('Trouve l\'angle pour une personne', `360 / ${N} = ${f(u)}°`, 'Le disque entier fait 360°.');
    if (cas === 0) return { q: `Dans une enquête, ${e} ${quoi[0]} sur ${N} ${quoi[1]}. On fait un diagramme circulaire. Quel est l'angle de cette part ?`, a: '{0}°', v: [a], s: [un, E('Multiplie par l\'effectif', `${e} × ${f(u)} = ${f(a)}°`, `Il y a ${e} ${quoi[0]} dans cette part.`), E('Écris la réponse', `L'angle mesure ${f(a)}°`, undefined, dessin.camembert(a, `${f(a)}°`))] };
    return { q: `Un diagramme circulaire représente ${N} ${quoi[0]}. La part de ceux qui ${quoi[1]} a un angle de ${f(a)}°. Combien sont-ils ?${dessin.camembert(a, `${f(a)}°`)}`, a: '{0} '.concat(quoi[0]), v: [e], s: [un, E('Divise l\'angle de la part', `${f(a)} / ${f(u)} = ${e}`, 'On cherche combien de fois cet angle y va.'), E('Écris la réponse', `${e} ${quoi[0]} ${quoi[1]}`, undefined, dessin.camembert(a, `${e}`))] };
  } },

  { id: 'inequations-couple', g(R, P) {
    let a, b, c; do { a = nonNul(R, -3, 3); b = nonNul(R, -3, 3); c = nonNul(R, -6, 6); } while (Math.abs(c / b) > 5); const s = P(['<', '≤', '>', '≥']), h = html(s), e = plan(a, b, c);
    if (R(0, 1)) {
      const x = nonNul(R, -4, 4), y = nonNul(R, -4, 4), z = a * x + b * y + c, oui = vrai[s](z);
      return { q: `Le couple ${point(x, y)} est-il solution de l'inéquation ${e} ${h} 0 ?`, a: 'Valeur trouvée à gauche : {0}<br>Le couple {1} solution', sel: { 1: ['est', 'n\'est pas'] }, note: NEGATIF, v: [z, oui ? 'est' : 'n\'est pas'], s: [
        E('Remplace x et y', valeurEn(a, b, c, x, y), `x = ${n(x)} et y = ${n(y)}.`), E('Compare avec 0', `${n(z)} ${z < 0 ? '&lt;' : z ? '&gt;' : '='} 0`, `On voulait un résultat ${h} 0.`),
        E('Conclus', `Le couple ${point(x, y)} ${oui ? 'est' : 'n\'est pas'} solution`, oui ? 'Le point M est dans la partie verte.' : z ? 'Le point M n\'est pas dans la partie verte.' : 'Le point M est sur la droite, qui est exclue.', dessin.region([[a, b, c, s]], { M: [x, y] }))] };
    }
    const oui = vrai[s](c), y0 = -c / b, x1 = P([1, -1, 2, -2]), y1 = (-c - a * x1) / b, borde = s === '≤' || s === '≥';
    return { q: `On veut représenter les solutions de ${e} ${h} 0. On teste l'origine O(0 ; 0). La partie qui contient O est-elle la partie des solutions ?`, a: 'Pour O, on trouve à gauche : {0}<br>La partie qui contient O {1} la bonne', sel: { 1: ['est', 'n\'est pas'] }, note: NEGATIF, v: [c, oui ? 'est' : 'n\'est pas'], s: [
      E('Trace la droite', [`${e} = 0`, `x = 0 donne y = ${fr(-c, b)}`, `x = ${n(x1)} donne y = ${fr(-c - a * x1, b)}`], 'Deux points suffisent pour la tracer.'), E('Teste l\'origine', valeurEn(a, b, c, 0, 0), 'O est le point le plus facile à tester.'), E('Compare avec 0', `${n(c)} ${c < 0 ? '&lt;' : '&gt;'} 0`, `On voulait un résultat ${h} 0.`),
      E('Choisis le bon côté', oui ? 'On garde le côté de O' : 'On garde l\'autre côté', borde ? 'La droite fait partie des solutions.' : 'La droite ne fait pas partie des solutions.', dessin.region([[a, b, c, s]], { O: [0, 0] }))] };
  } },
  { id: 'inequations-systeme', g(R, P) {
    if (R(0, 1)) {
      let I; do I = [0, 1].map(() => [nonNul(R, -2, 2), nonNul(R, -2, 2), nonNul(R, -5, 5), P(['<', '≤', '>', '≥'])]); while (I[0][0] * I[1][1] === I[0][1] * I[1][0]);
      const x = nonNul(R, -4, 4), y = nonNul(R, -4, 4), z = I.map(([a, b, c]) => a * x + b * y + c), ok = I.map((i, k) => vrai[i[3]](z[k])), oui = ok[0] && ok[1], teste = (k, nom) => E(`Teste la ${nom} inéquation`, [`${valeurEn(I[k][0], I[k][1], I[k][2], x, y)}`, `${n(z[k])} ${html(I[k][3])} 0 est ${ok[k] ? 'vrai' : 'faux'}`], ok[k] ? 'Celle-ci est vérifiée.' : 'Celle-ci n\'est pas vérifiée.');
      return { q: `On donne le système :<br>${I.map(([a, b, c, s]) => `${plan(a, b, c)} ${html(s)} 0`).join('<br>')}<br>Le couple ${point(x, y)} est-il solution ?`, a: 'Première inéquation, à gauche : {0}<br>Deuxième inéquation, à gauche : {1}<br>Le couple {2} solution', sel: { 2: ['est', 'n\'est pas'] }, note: NEGATIF, v: [...z, oui ? 'est' : 'n\'est pas'], s: [
        teste(0, 'première'), teste(1, 'deuxième'), E('Conclus', `Le couple ${point(x, y)} ${oui ? 'est' : 'n\'est pas'} solution`, oui ? 'Les deux inéquations sont vraies.' : 'Il faut que les deux soient vraies en même temps.', dessin.region(I, { M: [x, y] }))] };
    }
    const [u, w, pu, pw, qui] = P([['cahiers', 'stylos', 200, 100, 'Awa'], ['poulets', 'pintades', 2500, 3000, 'Issa'], ['sacs de riz', 'bidons d\'huile', 20000, 5000, 'Moussa'], ['mangues', 'papayes', 50, 150, 'Fati']]), x = R(2, 6), y = R(2, 7), B = pu * x + pw * y + P([0, pw / 5, pw / 2]), reste = B - pu * x;
    return { q: `${qui} a ${B} F. ${qui} achète x ${u} à ${pu} F et y ${w} à ${pw} F. Si ${qui} prend ${x} ${u}, combien de ${w} au maximum ?`, a: `{0} ${w}`, v: [y], s: [
      E('Traduis en inéquation', `${pu}x + ${pw}y ≤ ${B}`, 'La dépense ne doit pas dépasser l\'argent.'), E('Remplace x', [`${pu} × ${x} = ${pu * x}`, `${pu * x} + ${pw}y ≤ ${B}`], `Ici x = ${x}.`), E('Isole y', [`${pw}y ≤ ${B} − ${pu * x}`, `${pw}y ≤ ${reste}`, `y ≤ ${f(net(reste / pw))}`], `On divise par ${pw}, positif : même ordre.`),
      E('Réponds par une phrase', `Au maximum ${y} ${w}`, reste % pw ? 'On garde le nombre entier juste en dessous.' : 'Il ne reste plus d\'argent.')] };
  } },

  { id: 'droite-cercle', g(R, P) {
    if (R(0, 1)) {
      const r = R(2, 9), type = R(0, 2), d = type === 0 ? R(1, r - 1) : type === 1 ? r : r + R(1, 5), noms = ['sécante', 'tangente', 'extérieure'];
      return { q: `Un cercle de centre O a un rayon de ${r} cm. La distance du point O à la droite (D) est ${d} cm. Combien (D) et le cercle ont-ils de points communs ? Quelle est la position de (D) ?`, a: 'Points communs : {0}<br>(D) est {1} au cercle', sel: { 1: noms }, v: [2 - type, noms[type]], s: [
        E('Note le rayon et la distance', [`r = ${r} cm`, `d = ${d} cm`], 'La distance se mesure avec un angle droit.'), E('Compare d et r', `${d} ${['&lt;', '=', '&gt;'][type]} ${r}`, undefined, dessin.droiteCercle(d, r)),
        E('Conclus', [['(D) est sécante au cercle', 'Il y a 2 points communs'], ['(D) est tangente au cercle', 'Il y a 1 point commun'], ['(D) est extérieure au cercle', 'Il y a 0 point commun']][type], ['La droite passe dans le cercle.', 'La droite touche le cercle en un seul point.', 'La droite ne touche pas le cercle.'][type])] };
    }
    const [a, b, r] = P(TRIPLETS), [d, m] = R(0, 1) ? [a, b] : [b, a];
    return { q: `Un cercle de centre O a un rayon de ${r} cm. Une droite coupe ce cercle en A et B. La distance du point O à cette droite est ${d} cm. Calcule AB.${dessin.droiteCercle(d, r, { corde: true })}`, a: 'AB = {0} cm', v: [2 * m], near: (v) => (v[0] === m ? 'C\'est la moitié de AB. Multiplie par 2.' : ''), s: [
      E('Trouve le triangle rectangle', ['OHB est rectangle en H', `OB = ${r} cm et OH = ${d} cm`], 'H est le milieu de [AB].', dessin.droiteCercle(d, r, { corde: true })), E('Écris le théorème de Pythagore', ['OB² = OH² + HB²', 'HB² = OB² − OH²'], 'On cherche un petit côté : on soustrait.'),
      E('Calcule la moitié de la corde', [`HB² = ${r}² − ${d}² = ${r * r - d * d}`, `HB = ${rt(m * m)} = ${m} cm`]), E('Multiplie par 2', `AB = 2 × ${m} = ${2 * m} cm`, 'H est au milieu : AB, c\'est deux fois HB.')] };
  } },
  { id: 'tangente', g(R, P) {
    const cas = R(0, 2);
    if (cas === 2) {
      const p = R(15, 75), o = 90 - p;
      return { q: `La droite (PT) est tangente en T à un cercle de centre O. L'angle OPT mesure ${p}°. Calcule l'angle OTP, puis l'angle POT.${dessin.tangente('', '', '')}`, a: 'OTP = {0}°<br>POT = {1}°', v: [90, o], s: [
        E('Trouve l\'angle droit', 'OTP = 90°', 'Une tangente est perpendiculaire au rayon.', dessin.tangente('', '', '')), E('Additionne les trois angles', `90 + ${p} + POT = 180`, 'Dans un triangle, les angles font 180°.'), E('Calcule', `POT = 180 − 90 − ${p} = ${o}°`)] };
    }
    const [a, b, c] = P(TRIPLETS), [r, t] = R(0, 1) ? [a, b] : [b, a], hyp = cas === 1, T = hyp ? [cm(r), cm(t), '?'] : [cm(r), '?', cm(c)];
    return { q: `La droite (PT) est tangente en T à un cercle de centre O et de rayon ${r} cm. ${hyp ? `PT = ${t} cm. Calcule OP.` : `OP = ${c} cm. Calcule PT.`}${dessin.tangente(...T)}`, a: `${hyp ? 'OP' : 'PT'} = {0} cm`, v: [hyp ? c : t], s: [
      E('Trouve l\'angle droit', 'OTP est rectangle en T', 'Une tangente est perpendiculaire au rayon.', dessin.tangente(...T)), E('Écris le théorème de Pythagore', hyp ? 'OP² = OT² + PT²' : ['OP² = OT² + PT²', 'PT² = OP² − OT²'], hyp ? '[OP] est l\'hypoténuse.' : 'On cherche un petit côté : on soustrait.'),
      E('Remplace par les nombres', hyp ? [`OP² = ${r}² + ${t}²`, `OP² = ${r * r} + ${t * t} = ${c * c}`] : [`PT² = ${c}² − ${r}²`, `PT² = ${c * c} − ${r * r} = ${t * t}`]), E('Prends la racine carrée', hyp ? `OP = ${rt(c * c)} = ${c} cm` : `PT = ${rt(t * t)} = ${t} cm`)] };
  } },

  { id: 'isometries-images', g(R, P) {
    const cas = R(0, 3), M = [nonNul(R, -5, 5), nonNul(R, -5, 5)], a = 'N ( {0} ; {1} )', note = NEGATIF, [x, y] = M;
    if (cas === 0) {
      const u = [nonNul(R, -5, 5), nonNul(R, -5, 5)], N = [x + u[0], y + u[1]];
      return { q: `On donne M${point(...M)} et ${V('u')}${point(...u)}. Le point N est l'image de M par la translation de vecteur ${V('u')}. Trouve ses coordonnées.`, a, note, v: N, s: [
        E('Traduis avec un vecteur', `${V('MN')} = ${V('u')}`, 'Une translation, c\'est un glissement.'), E('Ajoute les coordonnées du vecteur', [`x : ${n(x)} ${sg(u[0])} = ${n(N[0])}`, `y : ${n(y)} ${sg(u[1])} = ${n(N[1])}`], 'Les x ensemble, les y ensemble.'), E('Écris la réponse', `N${point(...N)}`, undefined, dessin.repere({ M, N }, [['M', 'N', 'var(--red)', true]]))] };
    }
    if (cas === 1) {
      let I; do I = [R(-3, 3), R(-3, 3)]; while (I[0] === x && I[1] === y); const N = [2 * I[0] - x, 2 * I[1] - y];
      return { q: `On donne M${point(...M)} et I${point(...I)}. Le point N est l'image de M par la symétrie de centre I. Trouve ses coordonnées.`, a, note, v: N, near: (v) => (v[0] === (x + I[0]) / 2 && v[1] === (y + I[1]) / 2 ? 'C\'est I qui est au milieu de [MN].' : ''), s: [
        E('Traduis avec un milieu', 'I est le milieu de [MN]', 'M et N sont de chaque côté de I, à la même distance.'), E('Calcule les coordonnées', [`x : 2 × ${pa(I[0])} − ${pa(x)} = ${n(N[0])}`, `y : 2 × ${pa(I[1])} − ${pa(y)} = ${n(N[1])}`], 'Deux fois le centre, moins le point de départ.'), E('Écris la réponse', `N${point(...N)}`, undefined, dessin.repere({ M, I, N }, [['M', 'N']]))] };
    }
    if (cas === 2) {
      const h = R(0, 1), N = h ? [x, -y] : [-x, y];
      return { q: `Dans un repère orthonormé, on donne M${point(...M)}. Le point N est l'image de M par la symétrie d'axe ${h ? 'des x (l\'axe horizontal)' : 'des y (l\'axe vertical)'}. Trouve ses coordonnées.`.replace('d\'axe des', 'par rapport à l\'axe des'), a, note, v: N, near: (v) => (v[0] === (h ? -x : x) && v[1] === (h ? y : -y) ? 'Tu as changé l\'autre coordonnée.' : ''), s: [
        E('Imagine un pli sur l\'axe', h ? 'On plie sur l\'axe des x' : 'On plie sur l\'axe des y', 'N vient se poser sur M.'), E('Garde une coordonnée, change l\'autre', h ? [`x ne change pas : ${n(x)}`, `y devient ${n(-y)}`] : [`x devient ${n(-x)}`, `y ne change pas : ${n(y)}`], h ? 'On passe de l\'autre côté, en haut ou en bas.' : 'On passe de l\'autre côté, à gauche ou à droite.'), E('Écris la réponse', `N${point(...N)}`, undefined, dessin.repere({ M, N }, [['M', 'N', 'var(--red)']]))] };
    }
    const direct = R(0, 1), N = direct ? [-y, x] : [y, -x];
    return { q: `Dans un repère orthonormé de centre O, on donne M${point(...M)}. Le point N est l'image de M par la rotation de centre O et d'angle 90°, ${direct ? 'dans le sens contraire des aiguilles d\'une montre' : 'dans le sens des aiguilles d\'une montre'}. Trouve ses coordonnées.`, a, note, v: N, near: (v) => (v[0] === -N[0] && v[1] === -N[1] ? 'Tu as tourné dans l\'autre sens.' : ''), s: [
      E('Fais le quart de tour', ['ON = OM', 'L\'angle MON est droit'], 'On tourne autour de O, sans changer la distance.'), E('Échange les deux coordonnées', direct ? [`x devient l'opposé de ${pa(y)} : ${n(N[0])}`, `y devient ${n(N[1])}`] : [`x devient ${n(N[0])}`, `y devient l'opposé de ${pa(x)} : ${n(N[1])}`], direct ? 'Le x de N est l\'opposé du y de M.' : 'Le y de N est l\'opposé du x de M.'), E('Écris la réponse', `N${point(...N)}`, undefined, dessin.repere({ M, O: [0, 0], N }, [['O', 'M'], ['O', 'N', 'var(--red)']]))] };
  } },
  { id: 'isometries-proprietes', g(R, P) {
    const nom = P(['une translation', 'une symétrie centrale', 'une symétrie orthogonale', 'une rotation']);
    if (R(0, 1)) {
      const AB = R(3, 9), h = R(2, 8), ang = R(30, 80), aire = AB * h / 2;
      return { q: `Par ${nom}, le triangle ABC a pour image le triangle DEF. AB = ${AB} cm, l'angle ABC mesure ${ang}° et l'aire de ABC est ${f(aire)} cm². Donne DE, l'angle DEF et l'aire de DEF.`, a: 'DE = {0} cm<br>DEF = {1}°<br>Aire : {2} cm²', v: [AB, ang, aire], s: [
        E('Fais correspondre les points', ['A donne D', 'B donne E', 'C donne F'], 'On suit l\'ordre des lettres.', dessin.jumelles(['A', 'B', 'C'], ['D', 'E', 'F'])), E('Rappelle-toi la règle', 'Une isométrie garde les longueurs, les angles et les aires', 'La figure bouge, mais sa taille ne change pas.'),
        E('Écris la réponse', [`DE = AB = ${AB} cm`, `DEF = ABC = ${ang}°`, `Aire de DEF = ${f(aire)} cm²`])] };
    }
    const d = R(2, 9), cas = R(0, 2);
    const T = [[`On fait la symétrie de centre I, puis la symétrie de centre J. IJ = ${d} cm. Le point M a pour image N après ces deux symétries. Calcule MN.`, 'Deux symétries centrales', 'C\'est une translation, de longueur 2 × IJ', 2 * d, 'IJ'], [`(D) et (L) sont deux droites parallèles, à ${d} cm l'une de l'autre. On fait la symétrie d'axe (D), puis la symétrie d'axe (L). M a pour image N. Calcule MN.`, 'Deux symétries d\'axes parallèles', 'C\'est une translation, de longueur 2 × la distance', 2 * d, 'distance'], [`(D) et (L) sont deux droites perpendiculaires qui se coupent en O. On fait la symétrie d'axe (D), puis la symétrie d'axe (L). M a pour image N, et OM = ${d} cm. Calcule MN.`, 'Deux symétries d\'axes perpendiculaires', 'C\'est la symétrie de centre O', 2 * d, 'OM']][cas];
    return { q: T[0], a: 'MN = {0} cm', v: [T[3]], near: (v) => (v[0] === d ? 'Il faut multiplier par 2.' : ''), s: [
      E('Regarde les deux transformations', T[1], 'On en fait une, puis l\'autre.'), E('Choisis la règle', T[2], cas === 2 ? 'O est donc le milieu de [MN].' : 'Une seule transformation remplace les deux.'), E('Calcule et réponds', `MN = 2 × ${d} = ${2 * d} cm`, `C'est deux fois ${cas === 1 ? 'la distance des droites' : T[4]}.`)] };
  } },

  { id: 'solides-longueurs', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      const [p, q, r, d] = P([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [3, 4, 12, 13], [2, 4, 4, 6], [4, 6, 12, 14]]), [a, b, c] = melanger(R, [p, q, r]).map((x, i, l) => (i === 2 ? x : i ? Math.min(l[0], l[1]) : Math.max(l[0], l[1]))), S = a * a + b * b;
      return { q: `Un carton a la forme d'un pavé droit. Longueur : ${a} cm, largeur : ${b} cm, hauteur : ${c} cm. Calcule sa grande diagonale, d'un coin en bas au coin opposé en haut.${dessin.pave(cm(a), cm(b), cm(c), '?')}`, a: '{0} cm', v: [d], s: [
        E('Trouve le triangle rectangle', ['Un côté : la diagonale du bas', `L'autre côté : la hauteur, ${c} cm`], 'La grande diagonale est l\'hypoténuse, en rouge.', dessin.pave(cm(a), cm(b), cm(c), '?')), E('Écris le théorème de Pythagore', ['Bas² = longueur² + largeur²', 'Diagonale² = bas² + hauteur²'], 'On l\'utilise deux fois.'),
        E('Remplace par les nombres', [`Bas² = ${a * a} + ${b * b} = ${S}`, `Diagonale² = ${S} + ${c * c} = ${d * d}`], 'Garde le carré : pas besoin de la racine au milieu.'), E('Prends la racine carrée', `Diagonale = ${rt(d * d)} = ${d} cm`)] };
    }
    const [x, y, z] = P(TRIPLETS), [r, h] = R(0, 1) ? [x, y] : [y, x];
    if (cas === 1) {
      const gen = R(0, 1);
      return { q: `Un cône a une base de rayon ${r} cm. ${gen ? `Sa hauteur est ${h} cm. Calcule la longueur de sa génératrice, du sommet au bord de la base.` : `Sa génératrice, du sommet au bord de la base, mesure ${z} cm. Calcule sa hauteur.`}`, a: '{0} cm', v: [gen ? z : h], s: [
        E('Trouve le triangle rectangle', ['Petits côtés : le rayon et la hauteur', 'Hypoténuse : la génératrice'], 'La hauteur est perpendiculaire à la base.', dessin.cone(cm(r), gen ? cm(h) : '?')), E('Écris le théorème de Pythagore', gen ? 'g² = r² + h²' : ['g² = r² + h²', 'h² = g² − r²'], 'g : génératrice. r : rayon. h : hauteur.'),
        E('Remplace par les nombres', gen ? `g² = ${r * r} + ${h * h} = ${z * z}` : `h² = ${z * z} − ${r * r} = ${h * h}`), E('Prends la racine carrée', gen ? `g = ${rt(z * z)} = ${z} cm` : `h = ${rt(h * h)} = ${h} cm`)] };
    }
    return { q: `Une pyramide régulière de sommet S a pour base un carré de centre O. Le côté du carré mesure ${2 * r} cm, et la hauteur SO mesure ${h} cm. M est le milieu d'un côté de la base. Calcule SM.`, a: 'SM = {0} cm', v: [z], near: (v) => (Math.abs(v[0] ** 2 - 4 * r * r - h * h) < 1e-6 ? 'OM est la moitié du côté du carré.' : ''), s: [
      E('Trouve le triangle rectangle', ['SOM est rectangle en O', `OM = ${2 * r} / 2 = ${r} cm`], 'O est le centre : OM est la moitié du côté.', dessin.pyramide(cm(2 * r), cm(h))), E('Écris le théorème de Pythagore', 'SM² = SO² + OM²', '[SM] est l\'hypoténuse.'),
      E('Remplace par les nombres', `SM² = ${h * h} + ${r * r} = ${z * z}`), E('Prends la racine carrée', `SM = ${rt(z * z)} = ${z} cm`)] };
  } },
  { id: 'solides-section', g(R, P) {
    const [p, q] = P([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]), k = R(2, 4), h = p * k, H = q * k, cas = R(0, 1), F = `${p}/${q}`;
    const texte = `On coupe une pyramide de hauteur ${H} cm par un plan parallèle à la base, à ${h} cm du sommet.`;
    const deb = E('Compare les hauteurs', `${h} / ${H} = ${F}`, 'Petite hauteur divisée par grande hauteur.', dessin.coupe(cm(h), cm(H)));
    if (cas === 0) { const c = q * R(1, 4), r = c * p / q; return { q: `${texte} La base est un carré de ${c} cm de côté. Calcule le côté de la section.`, a: '{0} cm', v: [r], near: (v) => (Math.abs(v[0] - c * p * p / q / q) < 1e-9 ? 'Pour une longueur, le rapport compte une seule fois.' : ''), s: [deb, E('Choisis la règle', `Longueurs : on multiplie par ${F}`, 'La section est la base en plus petit.'), E('Calcule et réponds', `${c} × ${p} / ${q} = ${r} cm`, 'La section est aussi un carré.')] }; }
    const A = q * q * R(1, 4), r = A * p * p / q / q;
    return { q: `${texte} L'aire de la base est ${A} cm². Calcule l'aire de la section.`, a: '{0} cm²', v: [r], near: (v) => (Math.abs(v[0] - A * p / q) < 1e-9 ? 'Pour une aire, le rapport compte deux fois.' : ''), s: [deb, E('Choisis la règle', [`Aires : on multiplie par ${F}, deux fois`, `${F} × ${F} = ${p * p}/${q * q}`], 'Une aire, c\'est deux longueurs multipliées.'), E('Calcule et réponds', `${A} × ${p * p} / ${q * q} = ${r} cm²`, 'Une petite section, près du sommet.')] };
  } },
];
