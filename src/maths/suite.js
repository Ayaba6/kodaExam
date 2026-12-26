// Les chapitres de maths ajoutés d'après les thèmes des vrais sujets du BEPC du Burkina.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé.
// Contenu à faire relire par le professeur de maths.
import { tri } from './generateurs.js';
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { carre, choix, co, f, ligneCarre, n, net, nonNul, pa, point, rt, sg, somme, triangleRectangle } from './outils.js';

const NEGATIF = 'Si un nombre est négatif, écris le signe − dans la case.';
const FRACTION = 'Tu peux écrire une fraction, par exemple −1/2.';

const cercle = (diametre) => `<svg class="fig" viewBox="0 0 320 210" role="img" aria-label="${diametre ? 'Cercle de diamètre [AB], M sur le cercle' : 'Cercle de centre O, A, B et M sur le cercle'}"><circle cx="150" cy="104" r="84" fill="var(--soft)" stroke="var(--ink)" stroke-width="3"/>${diametre
  ? '<path d="M66 104H234L192 31Z" fill="none" stroke="var(--red)" stroke-width="3"/><circle cx="150" cy="104" r="3" fill="var(--ink)"/><text x="144" y="126">O</text><text x="46" y="110">A</text><text x="242" y="110">B</text><text x="196" y="24">M</text>'
  : '<path d="M85 157L150 104L215 157" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M85 157L172 23L215 157" fill="none" stroke="var(--red)" stroke-width="3"/><text x="134" y="98">O</text><text x="66" y="174">A</text><text x="222" y="174">B</text><text x="172" y="16">M</text>'}</svg>`;

function histogramme(eff, vif = []) {
  const max = 8, y = (e) => 170 - e * 18;
  return `<svg class="fig" viewBox="0 0 330 215" role="img" aria-label="Histogramme : ${eff.map((e, i) => `de ${i * 10} à ${i * 10 + 10} minutes, ${e} élèves`).join(' ; ')}">${Array.from({ length: max / 2 + 1 }, (_, i) => `<path d="M40 ${y(2 * i)}H300" stroke="var(--line)"/><text x="16" y="${y(2 * i) + 6}">${2 * i}</text>`).join('')}${eff.map((e, i) => `<rect data-e="${e}" x="${40 + 65 * i}" y="${y(e)}" width="65" height="${e * 18}" fill="var(--soft)" stroke="var(--${vif.includes(i) ? 'red' : 'ink'})" stroke-width="${vif.includes(i) ? 5 : 3}"/><text x="${72 + 65 * i}" y="${y(e) - 5}" text-anchor="middle">${e}</text>`).join('')}${[0, 10, 20, 30, 40].map((x, i) => `<text x="${40 + 65 * i}" y="190" text-anchor="middle">${x}</text>`).join('')}<text x="170" y="210" text-anchor="middle">Temps en minutes</text></svg>`;
}

// Valeurs arrondies au centième.
const ANGLES = [[20, 0.34, 0.94], [25, 0.42, 0.91], [35, 0.57, 0.82], [40, 0.64, 0.77], [50, 0.77, 0.64], [55, 0.82, 0.57], [65, 0.91, 0.42], [70, 0.94, 0.34]];

export const SUITE = [
  { id: 'denominateur', t: 'Racines : dénominateurs et encadrements', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      const m = P([2, 3, 5, 6, 7, 10]), j = R(2, 8), k = m * j;
      return { q: `Écris ${k} / ${rt(m)} sans racine carrée au dénominateur.`, a: '{0} √{1}', v: [j, m], s: [
        E('Choisis par quoi multiplier', `On multiplie en haut et en bas par ${rt(m)}`, 'La racine du bas va disparaître.'), E('Calcule en haut', `${k} × ${rt(m)} = ${k}${rt(m)}`), E('Calcule en bas', `${rt(m)} × ${rt(m)} = ${m}`), E('Simplifie et réponds', `${k}${rt(m)} / ${m} = ${co(j)}${rt(m)}`, `${k} / ${m} = ${j}.`)] };
    }
    if (cas === 1) {
      let a, b; do { a = P([3, 5, 6, 7, 10, 11, 13]); b = R(1, 3); } while (b * b >= a);
      const d = a - b * b, k = R(1, 4), c = k * d, s = P([1, -1]);
      return { q: `Écris ${c} / (${rt(a)} ${sg(s * b)}) sans racine carrée au dénominateur.`, a: '{0} √{1} + {2}', note: NEGATIF, v: [k, a, -s * k * b], s: [
        E('Trouve l\'expression conjuguée', `${rt(a)} ${sg(-s * b)}`, 'On change le signe du milieu.'),
        E('Multiplie en haut et en bas', [`En haut : ${c} × (${rt(a)} ${sg(-s * b)})`, `En bas : (${rt(a)} ${sg(s * b)})(${rt(a)} ${sg(-s * b)})`], 'Le quotient ne change pas.'),
        E('Calcule en bas', `(${rt(a)})² − ${b}² = ${a} − ${b * b} = ${d}`, '(A − B)(A + B) = A² − B².'),
        E(d > 1 ? `Divise le haut par ${d}` : 'Regarde le bas : c\'est 1', d > 1 ? `${c} / ${d} = ${k}` : `On garde ${c} × (${rt(a)} ${sg(-s * b)})`),
        E('Développe et réponds', `${k} × (${rt(a)} ${sg(-s * b)}) = ${co(k)}${rt(a)} ${sg(-s * k * b)}`, `${k} multiplie les deux termes.`)] };
    }
    const [m, bas, haut] = P([[2, 1.41, 1.42], [3, 1.73, 1.74], [5, 2.23, 2.24], [7, 2.64, 2.65]]), a = nonNul(R, -5, 5), b = R(1, 9);
    const u = net(a * (a > 0 ? bas : haut)), v = net(a * (a > 0 ? haut : bas));
    return { q: `On donne ${f(bas)} &lt; ${rt(m)} &lt; ${f(haut)}. Encadre ${co(a)}${rt(m)} + ${b}.`, a: `{0} &lt; ${co(a)}${rt(m)} + ${b} &lt; {1}`, v: [net(u + b), net(v + b)], s: [
      E(`Multiplie les trois parties par ${n(a)}`, a > 0 ? `${a} × ${f(bas)} &lt; ${co(a)}${rt(m)} &lt; ${a} × ${f(haut)}` : `${n(a)} × ${f(haut)} &lt; ${co(a)}${rt(m)} &lt; ${n(a)} × ${f(bas)}`, a > 0 ? `${a} est positif : même ordre.` : `${n(a)} est négatif : l'ordre s'inverse.`),
      E('Calcule les bornes', `${f(u)} &lt; ${co(a)}${rt(m)} &lt; ${f(v)}`),
      E(`Ajoute ${b} partout`, [`À gauche : ${f(u)} + ${b} = ${f(u + b)}`, `À droite : ${f(v)} + ${b} = ${f(v + b)}`], 'L\'ordre ne change pas.'),
      E('Écris la réponse', `${f(u + b)} &lt; ${co(a)}${rt(m)} + ${b} &lt; ${f(v + b)}`, 'Le plus petit est à gauche.', dessin.axe([[net(u + b), 'vide'], [net(v + b), 'vide']], [net(u + b), net(v + b)]))] };
  } },
  { id: 'absolue', t: 'Valeur absolue', g(R, P) {
    const cas = R(0, 2);
    if (cas === 2) {
      const m = P([2, 3, 5, 6, 7, 10]), bas = Math.floor(Math.sqrt(m)), k = R(0, 2) ? bas + R(1, 3) : bas, plus = Math.sqrt(m) > k;
      const juste = plus ? `√${m} − ${k}` : `${k} − √${m}`, faux = plus ? `${k} − √${m}` : `√${m} − ${k}`;
      return choix(R, `Écris |${rt(m)} − ${k}| sans les barres de valeur absolue.`, [juste, faux, `√${m} + ${k}`], [
        E(`Compare ${rt(m)} et ${k}`, [`(${rt(m)})² = ${m} et ${k}² = ${k * k}`, `${m} ${plus ? '&gt;' : '&lt;'} ${k * k}, donc ${rt(m)} ${plus ? '&gt;' : '&lt;'} ${k}`], 'On compare les carrés.'),
        E('Trouve le signe du nombre entre les barres', `${rt(m)} − ${k} est ${plus ? 'positif' : 'négatif'}`, plus ? 'Grand moins petit.' : 'Petit moins grand.'),
        plus ? E('Enlève les barres', `|${rt(m)} − ${k}| = ${rt(m)} − ${k}`, 'Déjà positif : on ne change rien.') : E('Enlève les barres en changeant les signes', `|${rt(m)} − ${k}| = ${k} − ${rt(m)}`, 'Une valeur absolue est toujours positive.')]);
    }
    const c = P([1, 1, 2]), b = c * R(1, 6), m = nonNul(R, -6, 6), a = -c * m, x1 = m - b / c, x2 = m + b / c, e = somme([c, 'x'], [a, '']);
    if (cas === 0) return { q: `Résous dans ℝ : |${e}| = ${b}. Écris la plus petite solution d'abord.`, a: 'x = {0} ou x = {1}', v: [x1, x2],
      near: (v) => (v[0] === x2 && v[1] === x1 ? 'Les deux solutions sont bonnes. Écris la plus petite d\'abord.' : ''),
      s: [E('Enlève les barres : deux cas', [`${e} = ${b}`, `${e} = −${b}`], `Deux nombres sont à ${b} de zéro.`, dessin.distances(0, b)), E('Résous le premier cas', [`${co(c)}x = ${b} ${sg(-a)} = ${n(b - a)}`, ...(c > 1 ? [`x = ${n(b - a)} / ${c} = ${n(x2)}`] : [])], `${n(a)} change de côté, donc de signe.`), E('Résous le deuxième cas', [`${co(c)}x = −${b} ${sg(-a)} = ${n(-b - a)}`, ...(c > 1 ? [`x = ${n(-b - a)} / ${c} = ${n(x1)}`] : [])]), E('Écris les solutions', `S = {${n(x1)} ; ${n(x2)}}`, `Elles sont à la même distance de ${n(m)}.`, dessin.distances(m, b / c))] };
    return { q: `Résous dans ℝ : |${e}| ≤ ${b}. Donne l'ensemble des solutions.`, a: 'S = [ {0} ; {1} ]', v: [x1, x2], s: [
      E('Enlève les barres', `−${b} ≤ ${e} ≤ ${b}`, `À ${b} de zéro, au plus.`, dessin.axe([[-b, 'plein'], [0, 'centre'], [b, 'plein']], [-b, b])),
      E(a < 0 ? `Ajoute ${-a} partout` : `Enlève ${a} partout`, [`À gauche : −${b} ${sg(-a)} = ${n(-b - a)}`, `À droite : ${b} ${sg(-a)} = ${n(b - a)}`, `${n(-b - a)} ≤ ${co(c)}x ≤ ${n(b - a)}`], 'On garde les x au milieu.'),
      ...(c > 1 ? [E(`Divise les trois parties par ${c}`, `${n(x1)} ≤ x ≤ ${n(x2)}`, `${c} est positif : même ordre.`)] : []),
      E('Écris l\'ensemble des solutions', `S = [${n(x1)} ; ${n(x2)}]`, 'Toute la partie verte est solution.', dessin.axe([[x1, 'plein'], [x2, 'plein']], [x1, x2]))] };
  } },
  { id: 'rationnelles', t: 'Fonctions rationnelles', g(R, P) {
    let b, c; do { b = R(1, 9); c = nonNul(R, -9, 9); } while (Math.abs(c) === b);
    const cas = R(0, 2), bas = `(x − ${b})(x ${sg(c)})`, [i, j] = [b, -c].sort((x, y) => x - y);
    if (cas === 0) return { q: `f(x) = (x² − ${b * b}) / [${bas}]. Pour quelles valeurs de x la fonction f n'est-elle pas définie ? Écris la plus petite d'abord.`, a: 'x = {0} et x = {1}', v: [i, j],
      near: (v) => (v[0] === j && v[1] === i ? 'Les deux valeurs sont bonnes. Écris la plus petite d\'abord.' : ''),
      s: [E('Rappelle-toi la règle', 'On ne peut pas diviser par 0', 'Le bas du quotient ne doit pas être 0.'), E('Écris le dénominateur égal à 0', `${bas} = 0`, 'Une des deux parenthèses vaut 0.'), E('Résous pour chaque parenthèse', [`x − ${b} = 0 donne x = ${b}`, `x ${sg(c)} = 0 donne x = ${n(-c)}`]), E('Écris la réponse', `f n'est pas définie pour x = ${n(i)} et x = ${n(j)}`, 'En rouge : les valeurs interdites.', dessin.axe([[i, 'interdit'], [j, 'interdit']]))] };
    if (cas === 1) return { q: `f(x) = (x² − ${b * b}) / [${bas}], pour x différent de ${n(i)} et de ${n(j)}. Simplifie f(x).`, a: 'f(x) = (x + {0}) / (x + {1})', note: NEGATIF, v: [b, c], s: [
      E('Factorise le haut', [`x² − ${b * b} = x² − ${b}²`, `x² − ${b * b} = (x − ${b})(x + ${b})`], 'A² − B² = (A − B)(A + B).'), E('Remplace dans f(x)', `f(x) = (x − ${b})(x + ${b}) / [${bas}]`), E('Cherche le facteur commun', `(x − ${b}) est en haut et en bas`, 'On peut le simplifier : il n\'est pas nul.'), E('Simplifie et réponds', `f(x) = (x + ${b}) / (x ${sg(c)})`, c < 0 ? `Dans la case, écris ${n(c)}.` : 'On s\'arrête là.')] };
    let d; do d = nonNul(R, -9, 9); while (d === b || d === -c);
    return { q: `f(x) = (x − ${b})(x ${sg(-d)}) / [${bas}]. Résous l'équation f(x) = 0.`, a: 'x = {0}', v: [d],
      near: (v) => (v[0] === b ? `Attention : ${b} annule aussi le dénominateur. f n'est pas définie pour x = ${b}.` : ''),
      s: [E('Trouve d\'abord les valeurs interdites', `x ≠ ${b} et x ≠ ${n(-c)}`, 'Le bas ne doit pas être 0.', dessin.axe([[i, 'interdit'], [j, 'interdit']])), E('Écris le haut égal à 0', `(x − ${b})(x ${sg(-d)}) = 0`, 'Le quotient vaut 0 si le haut vaut 0.'), E('Résous pour chaque parenthèse', [`x − ${b} = 0 donne x = ${b}`, `x ${sg(-d)} = 0 donne x = ${n(d)}`]), E('Enlève la valeur interdite', `x = ${b} est interdit`, 'On diviserait par 0.'), E('Écris la réponse', `x = ${n(d)}`)] };
  } },
  { id: 'trigo', t: 'Trigonométrie', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      const [x, y, z] = P([[3, 4, 5], [4, 3, 5], [7, 24, 25], [24, 7, 25]]), k = z === 5 ? R(1, 5) : 1, [ab, ac, bc] = [x * k, y * k, z * k];
      const [nom, val, num, mot] = P([['cos', x / z, ['AB', ab], 'côté adjacent'], ['sin', y / z, ['AC', ac], 'côté opposé']]);
      return { q: `ABC est un triangle rectangle en A. AB = ${ab} cm, AC = ${ac} cm et BC = ${bc} cm. Calcule ${nom} B.${tri(`${ab} cm`, `${ac} cm`, `${bc} cm`)}`, a: `${nom} B = {0}`, note: 'Tu peux écrire une fraction, par exemple 3/4.', v: [net(val)], s: [
        E('Repère les côtés, vus de l\'angle B', ['Hypoténuse : [BC], en face de l\'angle droit', 'Côté adjacent : [AB], il touche l\'angle B', 'Côté opposé : [AC], en face de l\'angle B'], undefined, dessin.rectangle({ vif: ['BC', num[0]], angle: 'B', cotes: { AB: 'adjacent', AC: 'opposé', BC: 'hypoténuse' } })), E('Écris la formule', `${nom} B = ${mot} / hypoténuse`, 'Cosinus : adjacent. Sinus : opposé.'), E('Remplace par les nombres', `${nom} B = ${num[0]} / BC = ${num[1]} / ${bc}`), E('Calcule', `${nom} B = ${f(val)}`, 'Toujours entre 0 et 1.')] };
    }
    if (cas === 1) {
      const [d, sin, cos] = P(ANGLES), bc = P([10, 20, 50]), ab = R(0, 1), v = net(bc * (ab ? cos : sin)), [nom, cote, val, mot] = ab ? ['cos', 'AB', cos, 'adjacent'] : ['sin', 'AC', sin, 'opposé'];
      return { q: `ABC est un triangle rectangle en A. L'angle B mesure ${d}° et BC = ${bc} cm. Calcule ${cote}. On prendra sin ${d}° = ${f(sin)} et cos ${d}° = ${f(cos)}.${tri(ab ? '?' : '', ab ? '' : '?', `${bc} cm`)}`, a: `${cote} = {0} cm`, v: [v], s: [
        E('Que connais-tu ? Que cherches-tu ?', [`Tu connais l'hypoténuse : BC = ${bc} cm`, `Tu cherches ${cote}, le côté ${mot} à l'angle B`], ab ? '[AB] touche l\'angle B.' : '[AC] est en face de l\'angle B.', dessin.rectangle({ vif: [cote], angle: 'B', cotes: { [cote]: '?', BC: `${bc} cm` } })), E('Choisis la formule', `${nom} B = côté ${mot} / hypoténuse = ${cote} / BC`, `${ab ? 'Adjacent : cosinus' : 'Opposé : sinus'}.`), E(`Isole ${cote}`, `${cote} = BC × ${nom} ${d}°`, 'On multiplie par BC.'), E('Remplace et calcule', `${cote} = ${bc} × ${f(val)} = ${f(v)} cm`, `Plus petit que ${bc} cm : c'est normal.`)] };
    }
    const [u, w] = P([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]]), [x, y] = P([['sin', 'cos'], ['cos', 'sin']]);
    return { q: `B est un angle aigu et ${x} B = ${f(u)}. Calcule ${y} B, sans chercher l'angle.`, a: `${y} B = {0}`, v: [w], s: [
      E('Écris la formule à connaître', '(cos B)² + (sin B)² = 1', 'Vraie pour tous les angles aigus.'), E(`Remplace ${x} B`, [`(${y} B)² + ${f(u)}² = 1`, `(${y} B)² + ${f(u * u)} = 1`], `${f(u)}² = ${f(u)} × ${f(u)} = ${f(u * u)}.`), E(`Isole (${y} B)²`, `(${y} B)² = 1 − ${f(u * u)} = ${f(w * w)}`), E('Prends la racine carrée', `${y} B = ${rt(f(w * w))} = ${f(w)}`, `Car ${f(w)} × ${f(w)} = ${f(w * w)}.`)] };
  } },
  { id: 'angles', t: 'Angles inscrits et angles au centre', g(R) {
    const cas = R(0, 2), k = R(26, 74);
    if (cas === 0) return { q: `A, B et M sont sur un cercle de centre O. L'angle au centre AOB mesure ${2 * k}°. L'angle AMB intercepte le même arc AB. Calcule l'angle AMB.${cercle()}`, a: 'AMB = {0}°', note: 'La figure n\'est pas à l\'échelle.', v: [k], near: (v) => (v[0] === 4 * k ? 'C\'est l\'inverse : l\'angle inscrit est le plus petit des deux.' : ''), s: [
      E('Regarde les sommets', ['AOB : sommet au centre, angle au centre', 'AMB : sommet sur le cercle, angle inscrit'], undefined, dessin.cercle('deux', { centre: `${2 * k}°`, inscrit: '?' })), E('Vérifie l\'arc', 'Les deux angles interceptent le même arc AB', 'C\'est l\'arc vert.'), E('Écris la règle', 'Angle inscrit = angle au centre / 2'), E('Calcule', `AMB = ${2 * k} / 2 = ${k}°`, 'L\'angle inscrit est le plus petit.')] };
    if (cas === 1) return { q: `A, B et M sont sur un cercle de centre O, et l'angle inscrit AMB mesure ${k}°. N est un autre point du grand arc AB. Calcule l'angle au centre AOB, puis l'angle ANB.${cercle()}`, a: 'AOB = {0}°<br>ANB = {1}°', note: 'La figure n\'est pas à l\'échelle.', v: [2 * k, k], s: [
      E('Regarde les sommets', ['AMB et ANB : sommet sur le cercle, angles inscrits', 'AOB : sommet au centre, angle au centre'], 'Ils interceptent tous l\'arc vert.', dessin.cercle('deux', { centre: '?', inscrit: `${k}°` })), E('Calcule l\'angle au centre', `AOB = 2 × ${k} = ${2 * k}°`, 'Le double de l\'angle inscrit.'), E('Compare les deux angles inscrits', `ANB = AMB = ${k}°`, 'Même arc, donc même angle.', dessin.cercle('jumeaux'))] };
    return { q: `[AB] est un diamètre d'un cercle et M est un point du cercle. L'angle MAB mesure ${k}°. Calcule l'angle AMB, puis l'angle MBA.${cercle(true)}`, a: 'AMB = {0}°<br>MBA = {1}°', note: 'La figure n\'est pas à l\'échelle.', v: [90, 90 - k], s: [
      E('Utilise le diamètre', 'AMB = 90°', 'Avec un diamètre, l\'angle en M est droit.', dessin.cercle('diametre')), E('Additionne les trois angles', 'AMB + MAB + MBA = 180°', 'Vrai dans tous les triangles.'), E('Remplace ce que tu connais', `90 + ${k} + MBA = 180`), E('Calcule', [`MBA = 180 − 90 − ${k}`, `MBA = ${90 - k}°`], `Vérifie : 90 + ${k} + ${90 - k} = 180.`)] };
  } },
  { id: 'solides', t: 'Pyramide et cône', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      let c, h; do { c = R(3, 12); h = R(4, 15); } while ((c * c * h) % 3);
      const V = c * c * h / 3;
      return { q: `Une pyramide a pour base un carré de ${c} cm de côté. Sa hauteur est ${h} cm. Calcule son volume.`, a: 'V = {0} cm³', v: [V], near: (v) => (v[0] === 3 * V ? 'Tu as oublié de diviser par 3.' : ''), s: [
        E('Écris la formule', 'V = aire de la base × hauteur / 3', 'N\'oublie pas de diviser par 3.', dessin.pyramide(`${c} cm`, `${h} cm`)), E('Calcule l\'aire de la base', `${c} × ${c} = ${c * c} cm²`, 'Un carré : côté × côté.'), E('Remplace dans la formule', [`V = ${c * c} × ${h} / 3`, `V = ${c * c * h} / 3`]), E('Écris la réponse', `V = ${V} cm³`, 'Un volume se donne en cm³.')] };
    }
    if (cas === 1) {
      const r = R(2, 10), h = 3 * R(1, 5), V = net(3.14 * r * r * h / 3);
      return { q: `Un cône a une base de rayon ${r} cm et une hauteur de ${h} cm. Calcule son volume. On prendra π = 3,14.`, a: 'V = {0} cm³', v: [V], near: (v) => (Math.abs(v[0] - 3 * V) < 1e-6 ? 'Tu as oublié de diviser par 3.' : ''), s: [
        E('Écris la formule', 'V = π × r² × h / 3', 'π × r² est l\'aire de la base.', dessin.cone(`${r} cm`, `${h} cm`)), E('Calcule le carré du rayon', `r² = ${r} × ${r} = ${r * r}`, 'Rayon × rayon.'), E('Remplace dans la formule', [`V = 3,14 × ${r * r} × ${h} / 3`, `V = 3,14 × ${r * r} × ${h / 3}`], `Astuce : ${h} / 3 = ${h / 3}.`), E('Écris la réponse', `V = ${f(V)} cm³`)] };
    }
    const [p, q] = P([[1, 2], [1, 3], [2, 3]]), H = q * R(2, 6), V = q ** 3 * R(1, 8), v = V * p ** 3 / q ** 3;
    return { q: `Une pyramide de hauteur ${H} cm a un volume de ${V} cm³. On la coupe par un plan parallèle à la base, à ${H * p / q} cm du sommet. Calcule le volume de la petite pyramide, puis celui de la partie qui reste.`, a: 'Petite pyramide : {0} cm³<br>Partie qui reste : {1} cm³', v: [v, V - v], s: [
      E('Compare les hauteurs', `k = ${H * p / q} / ${H} = ${p}/${q}`, 'Petite hauteur / grande hauteur.', dessin.coupe(`${H * p / q} cm`, `${H} cm`)), E('Choisis la règle pour les volumes', `k³ = (${p}/${q})³ = ${p ** 3}/${q ** 3}`, 'Volume : on multiplie par k trois fois.'), E('Calcule le petit volume', [`${V} × ${p ** 3}/${q ** 3} = ${v} cm³`], p === 1 ? `On divise ${V} par ${q ** 3}.` : `On divise ${V} par ${q ** 3}, puis on multiplie par ${p ** 3}.`), E('Calcule ce qui reste', `${V} − ${v} = ${V - v} cm³`, 'Grande pyramide moins petite pyramide.')] };
  } },
  { id: 'droites', t: 'Équations de droites', g(R, P) {
    const cas = R(0, 2);
    if (cas === 0) {
      const m = nonNul(R, -4, 4), p = R(-7, 7), xa = R(-4, 2), xb = xa + R(1, 4), ya = m * xa + p, yb = m * xb + p;
      return { q: `Dans un repère, on donne A${point(xa, ya)} et B${point(xb, yb)}. Trouve l'équation de la droite (AB).`, a: 'y = {0}x + {1}', note: NEGATIF, v: [m, p], s: [
        E('Calcule la différence des y', `y<sub>B</sub> − y<sub>A</sub> = ${n(yb)} − ${pa(ya)} = ${n(yb - ya)}`, 'Arrivée moins départ.', dessin.repere({ A: [xa, ya], B: [xb, yb] }, [], [[m, p]], { marches: ['A', 'B'] })), E('Calcule la différence des x', `x<sub>B</sub> − x<sub>A</sub> = ${n(xb)} − ${pa(xa)} = ${xb - xa}`, 'Même ordre : B moins A.'), E('Calcule le coefficient directeur', `a = ${n(yb - ya)} / ${xb - xa} = ${n(m)}`, 'Les y en haut, les x en bas.'), E('Trouve b avec le point A', [`${n(ya)} = ${n(m)} × ${pa(xa)} + b`, `${n(ya)} = ${n(m * xa)} + b`, `b = ${n(ya)} − ${pa(m * xa)} = ${n(p)}`], 'On remplace x et y par ceux de A.'), E('Vérifie avec B, puis réponds', [`${n(m)} × ${pa(xb)} ${sg(p)} = ${n(yb)}. C'est bien l'ordonnée de B.`, `(AB) : y = ${somme([m, 'x'], [p, ''])}`])] };
    }
    if (cas === 1) {
      const m = P([1, 2, 4, 5]) * P([1, -1]), xa = m * nonNul(R, -2, 2), ya = R(-6, 6), p = R(-6, 6), perp = R(0, 1), k = perp ? -1 / m : m, b = net(ya - k * xa), ec = perp ? (Math.abs(m) === 1 ? n(-m) : `${m > 0 ? '−' : ''}1/${Math.abs(m)}`) : n(m);
      return { q: `La droite (D) a pour équation y = ${somme([m, 'x'], [p, ''])}, dans un repère orthonormé. La droite (L) est ${perp ? 'perpendiculaire' : 'parallèle'} à (D) et passe par A${point(xa, ya)}. Trouve l'équation y = ax + b de la droite (L).`, a: 'a = {0}<br>b = {1}', note: FRACTION, v: [k, b], s: [
        E('Lis le coefficient directeur de (D)', `${n(m)}`, 'C\'est le nombre qui multiplie x.'), perp ? E('Trouve celui de (L)', [`a × ${pa(m)} = −1`, `a = ${ec}`], 'Perpendiculaires : le produit est −1.', dessin.repere({ A: [xa, ya] }, [], [[m, p, 'var(--ink)'], [k, b]])) : E('Trouve celui de (L)', `a = ${n(m)}`, 'Parallèles : même coefficient.', p === b ? undefined : dessin.repere({ A: [xa, ya] }, [], [[m, p, 'var(--ink)'], [k, b]])), E('Trouve b avec le point A', [`${n(ya)} = ${ec} × ${pa(xa)} + b`, `${n(ya)} = ${n(k * xa)} + b`, `b = ${n(ya)} − ${pa(k * xa)} = ${n(b)}`], 'On remplace x et y par ceux de A.'),
        E('Écris la réponse', `(L) : y = ${Math.abs(k) === 1 || !perp ? somme([k, 'x'], [b, '']) : `${ec} x${b ? ` ${sg(b)}` : ''}`}`)] };
    }
    const b = P([1, 2, 3]) * P([1, -1]), m = nonNul(R, -4, 4), p = nonNul(R, -6, 6), a = -m * b, c = -p * b;
    return { q: `Une droite a pour équation ${somme([a, 'x'], [b, 'y'], [c, ''])} = 0. Écris cette équation sous la forme y = ax + b.`, a: 'y = {0}x + {1}', note: NEGATIF, v: [m, p], s: [
      E('Garde y tout seul à gauche', `${somme([b, 'y'])} = ${somme([-a, 'x'], [-c, ''])}`, 'Qui change de côté change de signe.'), ...(b === 1 ? [] : [E(`Divise tout par ${n(b)}`, [`${somme([-a, 'x'])} divisé par ${n(b)} donne ${somme([m, 'x'])}`, `${n(-c)} divisé par ${n(b)} donne ${n(p)}`], 'On divise chaque terme.')]), E('Écris la réponse', `y = ${somme([m, 'x'], [p, ''])}`, `La droite coupe l'axe des y en ${n(p)}.`, dessin.repere({ P: [0, p] }, [], [[m, p]]))] };
  } },
  { id: 'cercle', t: 'Nature d\'un triangle et cercle circonscrit', g(R, P) {
    const { A, B, C, pts, I, r, droit, hyp, c1, c2 } = triangleRectangle(R, P), donnees = `Dans un repère orthonormé, on donne A${point(...A)}, B${point(...B)} et C${point(...C)}.`;
    const [U, V] = [...hyp].map((x) => pts[x]), K = (nom) => carre(pts[nom[0]], pts[nom[1]]), ligne = (nom) => ligneCarre(nom, pts[nom[0]], pts[nom[1]]);
    if (R(0, 1)) return { q: `${donnees} Calcule AB², AC² et BC², puis dis en quel point le triangle ABC est rectangle.`, a: 'AB² = {0}<br>AC² = {1}<br>BC² = {2}<br>Rectangle en {3}', sel: { 3: ['A', 'B', 'C'] }, v: [K('AB'), K('AC'), K('BC'), droit],
      s: [E('Calcule AB²', ligne('AB'), undefined, dessin.repere(pts, [['A', 'B'], ['A', 'C'], ['B', 'C']])), E('Calcule AC²', ligne('AC')), E('Calcule BC²', ligne('BC')), E('Cherche le plus grand', `${hyp}² = ${K(hyp)}`, `[${hyp}] peut être l'hypoténuse.`), E('Additionne les deux autres', [`${c1}² + ${c2}² = ${K(c1)} + ${K(c2)} = ${K(hyp)}`, `Donc ${c1}² + ${c2}² = ${hyp}²`], `Réciproque de Pythagore : ABC est rectangle en ${droit}.`, dessin.repere(pts, [[c1[0], c1[1]], [c2[0], c2[1]], [hyp[0], hyp[1], 'var(--red)']]))] };
    return { q: `${donnees} Le triangle ABC est rectangle en ${droit}. Trouve le centre I et le rayon de son cercle circonscrit.`, a: 'I ( {0} ; {1} )<br>Rayon = {2}', v: [...I, r], near: (v) => (v[0] === I[0] && v[1] === I[1] && v[2] === 2 * r ? 'Le centre est bon. Tu as donné le diamètre : le rayon en est la moitié.' : ''), s: [
      E('Trouve l\'hypoténuse', `[${hyp}]`, `En face de l'angle droit ${droit}.`, dessin.repere(pts, [[c1[0], c1[1]], [c2[0], c2[1]], [hyp[0], hyp[1], 'var(--red)']])), E('Rappelle-toi la règle', 'Le centre est le milieu de l\'hypoténuse', 'Vrai pour tout triangle rectangle.'), E(`Calcule le milieu I de [${hyp}]`, [`x : (${n(U[0])} + ${pa(V[0])}) / 2 = ${n(I[0])}`, `y : (${n(U[1])} + ${pa(V[1])}) / 2 = ${n(I[1])}`, `I${point(...I)}`], 'Moyenne des x, moyenne des y.', dessin.repere({ ...pts, I }, [[c1[0], c1[1]], [c2[0], c2[1]], [hyp[0], hyp[1], 'var(--red)']])), E(`Calcule la longueur ${hyp}`, [ligne(hyp), `${hyp} = ${rt(4 * r * r)} = ${2 * r}`]), E('Divise par 2 pour avoir le rayon', `Rayon = ${2 * r} / 2 = ${r}`, 'Rayon = diamètre / 2.')] };
  } },
  { id: 'classes', t: 'Classes et histogramme', g(R) {
    let e; do { e = [1, 1, 1, 1]; for (let i = 0; i < 16; i++) e[R(0, 3)]++; } while (Math.max(...e) > 8 || e.filter((x) => x === Math.max(...e)).length > 1);
    const debut = `On a demandé à 20 élèves le temps qu'ils mettent pour aller à l'école. Voici l'histogramme des réponses.${histogramme(e)}`, c = [5, 15, 25, 35], S = e.reduce((s, x, i) => s + x * c[i], 0), max = Math.max(...e), i = e.indexOf(max), p = e[2] + e[3];
    if (R(0, 1)) return { q: `${debut}Calcule le temps moyen, en utilisant le centre de chaque classe.`, a: 'Temps moyen : {0} minutes', v: [S / 20], s: [
      E('Trouve le centre de chaque classe', ['[0 ; 10[ a pour centre 5', '[10 ; 20[ a pour centre 15', '[20 ; 30[ a pour centre 25', '[30 ; 40[ a pour centre 35'], 'Le milieu de la classe.'), E('Multiplie chaque centre par son effectif', c.map((x, k) => `${x} × ${e[k]} = ${x * e[k]}`), 'L\'effectif est au-dessus du rectangle.', histogramme(e).replace('class="fig"', 'class="fig e-dessin"')), E('Additionne', `${c.map((x, k) => x * e[k]).join(' + ')} = ${S}`), E('Divise par le nombre d\'élèves', `Temps moyen = ${S} / 20 = ${f(S / 20)} minutes`, 'Il y a 20 élèves.')] };
    return { q: `${debut}Donne la classe modale, puis le pourcentage d'élèves qui mettent au moins 20 minutes.`, a: 'Classe modale : [ {0} ; {1} [<br>Pourcentage : {2} %', v: [10 * i, 10 * i + 10, 5 * p], s: [
      E('Cherche le plus grand rectangle', `${max} élèves : c'est l'effectif le plus grand`, undefined, histogramme(e, [i]).replace('class="fig"', 'class="fig e-dessin"')), E('Lis sa classe', `La classe modale est [${10 * i} ; ${10 * i + 10}[`, 'On donne la classe, pas l\'effectif.'), E('Compte à partir de 20 minutes', `${e[2]} + ${e[3]} = ${p}`, 'Les deux derniers rectangles.', histogramme(e, [2, 3]).replace('class="fig"', 'class="fig e-dessin"')), E('Transforme en pourcentage', `${p} / 20 × 100 = ${5 * p} %`, 'Partie / total × 100.', dessin.cases(p, 20))] };
  } },
];

export const COURS_SUITE = {
  denominateur: {
    idee: `Dans un résultat final, on ne laisse pas de racine carrée au dénominateur. Pour la faire disparaître, on utilise ${rt('a')} × ${rt('a')} = a.`,
    regles: [`k / ${rt('a')} = k${rt('a')} / a, avec a &gt; 0`, `L'expression conjuguée de ${rt('a')} + b est ${rt('a')} − b.`, `(${rt('a')} + b)(${rt('a')} − b) = a − b²`, 'Multiplier un encadrement par un nombre négatif change le sens des inégalités.'],
    methode: [`Si le dénominateur est ${rt('a')}, multiplie en haut et en bas par ${rt('a')}.`, `Si c'est ${rt('a')} + b ou ${rt('a')} − b, multiplie en haut et en bas par la conjuguée.`, 'Calcule le dénominateur, puis simplifie.', 'Pour encadrer une expression, multiplie d\'abord les bornes, puis ajoute.'],
    exemple: [`Écris 4 / (${rt(5)} − 1) sans racine au dénominateur.`, `On multiplie en haut et en bas par ${rt(5)} + 1.`, `Dénominateur : 5 − 1² = 4`, `4(${rt(5)} + 1) / 4 = ${rt(5)} + 1`],
    pieges: ['Multiplier seulement le dénominateur : il faut multiplier en haut et en bas.', 'Oublier d\'échanger les bornes quand on multiplie par un nombre négatif.'],
  },
  absolue: {
    idee: 'La valeur absolue d\'un nombre est sa distance à zéro. Elle n\'est jamais négative : |5| = 5 et |−5| = 5.',
    regles: ['Si a ≥ 0, alors |a| = a.', 'Si a ≤ 0, alors |a| = −a.', 'Si b &gt; 0 : |X| = b veut dire X = b ou X = −b.', 'Si b &gt; 0 : |X| ≤ b veut dire −b ≤ X ≤ b.', 'Si b &lt; 0, l\'équation |X| = b n\'a pas de solution.'],
    methode: ['Regarde le nombre à droite. S\'il est négatif, il n\'y a pas de solution à |X| = b.', 'Enlève les barres en écrivant les deux cas, ou l\'encadrement.', 'Résous chaque cas.', 'Écris l\'ensemble des solutions.'],
    exemple: ['Résous |x − 3| = 5.', 'x − 3 = 5 donne x = 8', 'x − 3 = −5 donne x = −2', 'S = {−2 ; 8}'],
    pieges: ['Oublier le deuxième cas.', `Écrire |${rt(2)} − 3| = ${rt(2)} − 3. Ce nombre est négatif : la réponse est 3 − ${rt(2)}.`],
  },
  rationnelles: {
    idee: 'Une fonction rationnelle est un quotient de deux polynômes. On ne peut jamais diviser par zéro : certaines valeurs de x sont donc interdites.',
    regles: ['f(x) existe si le dénominateur n\'est pas nul.', 'Un produit est nul si l\'un au moins de ses facteurs est nul.', 'On simplifie seulement un facteur commun au numérateur et au dénominateur.', 'Un quotient est nul quand son numérateur est nul et que son dénominateur ne l\'est pas.'],
    methode: ['Cherche les valeurs qui annulent le dénominateur et exclus-les.', 'Factorise le numérateur et le dénominateur.', 'Simplifie par le facteur commun.', 'Pour résoudre f(x) = 0, vérifie que ta solution n\'est pas interdite.'],
    exemple: ['f(x) = (x² − 9) / [(x − 3)(x + 1)]', 'f est définie pour x ≠ 3 et x ≠ −1.', 'x² − 9 = (x − 3)(x + 3)', 'f(x) = (x + 3) / (x + 1)'],
    pieges: ['Chercher les valeurs interdites après avoir simplifié : on en oublie une.', 'Dans (x + 3) / (x + 1), simplifier les x. Ce ne sont pas des facteurs, on n\'a pas le droit.'],
  },
  trigo: {
    idee: 'Dans un triangle rectangle, les rapports entre les côtés ne dépendent que de l\'angle. On les appelle cosinus, sinus et tangente.',
    regles: ['cos B = côté adjacent / hypoténuse', 'sin B = côté opposé / hypoténuse', 'tan B = côté opposé / côté adjacent', '(cos B)² + (sin B)² = 1', 'tan B = sin B / cos B'],
    methode: ['Repère l\'angle droit et l\'hypoténuse.', 'Par rapport à ton angle, repère le côté opposé et le côté adjacent.', 'Choisis la formule qui contient ce que tu connais et ce que tu cherches.', 'Remplace, puis calcule.'],
    exemple: ['ABC est rectangle en A, BC = 10 cm, B = 60°, cos 60° = 0,5.', 'cos B = AB / BC', 'AB = 10 × 0,5 = 5 cm'],
    pieges: ['Confondre côté opposé et côté adjacent : ils changent quand on change d\'angle.', 'Trouver un cosinus ou un sinus plus grand que 1 pour un angle aigu : c\'est impossible.'],
  },
  angles: {
    idee: 'Un angle au centre a son sommet au centre du cercle. Un angle inscrit a son sommet sur le cercle. Quand ils interceptent le même arc, l\'un est le double de l\'autre.',
    regles: ['Angle inscrit = angle au centre / 2, s\'ils interceptent le même arc.', 'Deux angles inscrits qui interceptent le même arc sont égaux.', 'Si [AB] est un diamètre et M un autre point du cercle, alors AMB est rectangle en M.'],
    methode: ['Repère le sommet de chaque angle : au centre ou sur le cercle.', 'Vérifie que les angles interceptent le même arc.', 'Cite la propriété.', 'Calcule.'],
    exemple: ['AOB = 100° et M est sur le grand arc AB.', 'AMB et AOB interceptent le même arc.', 'AMB = 100 / 2 = 50°'],
    pieges: ['Doubler au lieu de diviser : l\'angle inscrit est le plus petit.', 'Oublier de dire que les angles interceptent le même arc.'],
  },
  solides: {
    idee: 'Une pyramide et un cône se terminent par un sommet. Leur volume est le tiers de celui du prisme ou du cylindre qui a la même base et la même hauteur.',
    regles: ['Volume d\'une pyramide = aire de la base × hauteur / 3', 'Volume d\'un cône = π × r² × h / 3', 'Une section parallèle à la base donne une réduction du solide, de rapport k.', 'Réduction : longueurs × k, aires × k², volumes × k³'],
    methode: ['Calcule d\'abord l\'aire de la base.', 'Multiplie par la hauteur, puis divise par 3.', 'Pour une section, calcule k = petite hauteur / grande hauteur.', 'Multiplie le volume par k³.'],
    exemple: ['Base carrée de côté 6 cm, hauteur 5 cm.', 'Aire de la base = 6 × 6 = 36 cm²', 'V = 36 × 5 / 3 = 60 cm³'],
    pieges: ['Oublier de diviser par 3.', 'Multiplier le volume par k au lieu de k³.', 'Confondre le rayon et le diamètre.'],
  },
  droites: {
    idee: 'Dans un repère, une droite qui n\'est pas verticale a une équation y = ax + b. Le nombre a donne sa pente : c\'est le coefficient directeur.',
    regles: ['a = (y<sub>B</sub> − y<sub>A</sub>) / (x<sub>B</sub> − x<sub>A</sub>), avec x<sub>A</sub> ≠ x<sub>B</sub>', 'Un point est sur la droite si ses coordonnées vérifient l\'équation.', 'Droites parallèles : a = a\'', 'Droites perpendiculaires, en repère orthonormé : a × a\' = −1'],
    methode: ['Calcule a avec deux points, ou avec une droite parallèle ou perpendiculaire.', 'Écris y = ax + b.', 'Remplace x et y par les coordonnées d\'un point de la droite pour trouver b.', 'Vérifie avec l\'autre point.'],
    exemple: ['A(1 ; 3) et B(3 ; 7)', 'a = (7 − 3) / (3 − 1) = 2', '3 = 2 × 1 + b, donc b = 1', '(AB) : y = 2x + 1'],
    pieges: ['Mettre les x en haut et les y en bas dans le calcul de a.', 'Pour une perpendiculaire à y = 2x, prendre −2. C\'est −1/2.'],
  },
  cercle: {
    idee: 'Avec les coordonnées, on calcule les trois côtés d\'un triangle et on reconnaît sa nature. S\'il est rectangle, son hypoténuse est un diamètre de son cercle circonscrit.',
    regles: ['AB² = (x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²', 'Si BC² = AB² + AC², alors ABC est rectangle en A.', 'Si deux côtés sont égaux, le triangle est isocèle.', 'Triangle rectangle : le centre du cercle circonscrit est le milieu de l\'hypoténuse, et le rayon est la moitié de l\'hypoténuse.'],
    methode: ['Calcule les carrés des trois côtés.', 'Compare le plus grand avec la somme des deux autres.', 'Cite la réciproque du théorème de Pythagore.', 'Calcule le milieu de l\'hypoténuse, puis le rayon.'],
    exemple: ['A(0 ; 0), B(6 ; 0) et C(0 ; 8)', 'AB² = 36, AC² = 64, BC² = 100', '36 + 64 = 100 : ABC est rectangle en A', 'Centre I(3 ; 4), rayon 10 / 2 = 5'],
    pieges: ['Donner la longueur de l\'hypoténuse comme rayon : c\'est le diamètre.', 'Conclure d\'après le dessin, sans calcul.'],
  },
  classes: {
    idee: 'Quand il y a beaucoup de valeurs différentes, on les regroupe en classes. L\'histogramme montre l\'effectif de chaque classe avec un rectangle.',
    regles: ['[10 ; 20[ contient 10, mais pas 20.', 'Centre d\'une classe = (début + fin) / 2', 'Moyenne = somme des (centre × effectif) / effectif total', 'La classe modale est celle qui a le plus grand effectif, si les classes ont la même largeur.'],
    methode: ['Lis l\'effectif de chaque classe sur l\'histogramme.', 'Calcule le centre de chaque classe.', 'Multiplie chaque centre par son effectif et additionne.', 'Divise par l\'effectif total.'],
    exemple: ['[0 ; 10[ : 3 élèves, [10 ; 20[ : 7 élèves', 'Centres : 5 et 15', 'Moyenne = (5 × 3 + 15 × 7) / 10 = 120 / 10 = 12'],
    pieges: ['Utiliser le début de la classe à la place du centre.', 'Donner l\'effectif au lieu de la classe quand on demande la classe modale.'],
  },
};
