// Programme de 3e, 1er trimestre : vecteurs, équations, triangle rectangle. Textes et méthodes dans textes.js.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé.
// Contenu à faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';

import { choix, co, f, melanger, n, net, nonNul, pa, point, rt, sg, somme } from './outils.js';
import { cm, FRACTION, fr, html, inverse, mult, NEGATIF, pgcd, ppcm, TRIPLETS, V } from './aides.js';

const paire = (R, m = 6) => { let x, y; do { x = R(-m, m); y = R(-m, m); } while (!x || !y); return [x, y]; };
const lettres = ['A', 'B', 'C', 'D', 'E', 'M', 'N', 'P'];
const moins = (nom, a, b) => [`x : ${n(b[0])} − ${pa(a[0])} = ${n(b[0] - a[0])}`, `y : ${n(b[1])} − ${pa(a[1])} = ${n(b[1] - a[1])}`, `${V(nom)}${point(b[0] - a[0], b[1] - a[1])}`];

export const PROGRAMME_1 = [
  { id: 'vecteurs-chasles', g(R, P) {
    if (R(0, 2)) { // relation de Chasles
      const k = R(2, 3), noms = melanger(R, lettres).slice(0, k + 1); if (k === 3 && !R(0, 3)) noms[3] = noms[0];
      const suite = Array.from({ length: k }, (_, i) => noms[i] + noms[i + 1]), envers = R(0, 1) ? R(1, k - 1) : -1;
      let ordre = melanger(R, suite.map((_, i) => i)); if (ordre[0] === envers) ordre = [...ordre.slice(1), ordre[0]];
      const retourne = (x) => x[1] + x[0], e = ordre.map((i, r) => (i === envers ? ` − ${V(retourne(suite[i]))}` : (r ? ' + ' : '') + V(suite[i]))).join(''), sans = ordre.map((i) => V(suite[i])).join(' + '), nul = noms[0] === noms[k];
      const bon = nul ? V('0') : V(noms[0] + noms[k]), autres = nul ? [V(noms[0] + noms[1]), V(noms[2] + noms[0])] : [V(noms[k] + noms[0]), V(noms[1] + noms[k])];
      return choix(R, `Simplifie ${e}.`, [bon, ...autres], [
        E('Enlève les signes −', envers < 0 ? 'Il n\'y a pas de signe − : rien à changer' : [`−${V(retourne(suite[envers]))} = ${V(suite[envers])}`, `On a donc ${sans}`], envers < 0 ? undefined : 'L\'opposé d\'un vecteur : on échange ses deux lettres.'),
        E('Range les vecteurs bout à bout', suite.map(V).join(' + '), 'Dernière lettre de l\'un, première lettre du suivant.', dessin.chaine(noms)),
        E('Garde la première et la dernière lettre', `${suite.map(V).join(' + ')} = ${nul ? `${V(noms[0] + noms[0])} = ${V('0')}` : bon}`, nul ? 'On revient au départ : c\'est le vecteur nul.' : 'C\'est la relation de Chasles.')]);
    }
    const [a, b, c, d] = P(['ABCD', 'EFGH', 'MNPQ', 'RSTU']), nom = a + b + c + d;
    if (R(0, 1)) {
      const [x, bon] = P([[a + b, d + c], [b + c, a + d], [d + c, a + b], [d + a, c + b]]);
      return choix(R, `${nom} est un parallélogramme. Quel vecteur est égal à ${V(x)} ?`, [V(bon), V(bon[1] + bon[0]), V(P([a + c, b + d]))], [
        E('Fais la figure', `On place ${a}, ${b}, ${c}, ${d} dans l'ordre`, 'On tourne autour de la figure.', dessin.parallelogramme([a, b, c, d], [[x[0], x[1], 'rouge']])),
        E('Cherche le côté parallèle', `(${x}) est parallèle à (${bon})`, 'Deux côtés opposés ont la même longueur.'),
        E('Respecte le sens', `${V(x)} = ${V(bon)}`, 'Les deux flèches vont dans le même sens.', dessin.parallelogramme([a, b, c, d], [[x[0], x[1], 'rouge'], [bon[0], bon[1], 'vert']]))]);
    }
    return choix(R, `${nom} est un parallélogramme. Quel vecteur est égal à ${V(a + b)} + ${V(a + d)} ?`, [V(a + c), V(b + d), V(c + a)], [
      E('Fais la figure', `On place ${a}, ${b}, ${c}, ${d} dans l'ordre`, 'On tourne autour de la figure.', dessin.parallelogramme([a, b, c, d], [[a, b, 'rouge'], [a, d, 'rouge']])),
      E('Remplace un des vecteurs', `${V(a + d)} = ${V(b + c)}`, 'Ce sont deux côtés opposés.'),
      E('Mets-les bout à bout', `${V(a + b)} + ${V(b + c)} = ${V(a + c)}`, 'La somme est la diagonale qui part du même point.', dessin.parallelogramme([a, b, c, d], [[a, b, 'rouge'], [b, c, 'rouge'], [a, c, 'vert']]))]);
  } },
  { id: 'vecteurs-calcul', g(R, P) {
    if (R(0, 1)) {
      const u = paire(R), v = paire(R), a = P([1, 2, 3, -2]), b = P([1, 2, -1, -2, 3, -3]), x = a * u[0] + b * v[0], y = a * u[1] + b * v[1], w = somme([a, V('u')], [b, V('v')]);
      const fois = (k, nom, z) => [`${mult(k, z[0])} = ${n(k * z[0])}`, `${mult(k, z[1])} = ${n(k * z[1])}`, `${somme([k, V(nom)])} a pour coordonnées ${point(k * z[0], k * z[1])}`];
      return { q: `On donne ${V('u')}${point(...u)} et ${V('v')}${point(...v)}. Calcule les coordonnées du vecteur ${w}.`, a: '( {0} ; {1} )', note: NEGATIF, v: [x, y], s: [
        E(`Multiplie les coordonnées de u`, a === 1 ? `${V('u')} ne change pas : ${point(...u)}` : fois(a, 'u', u), 'On multiplie x, et aussi y.'),
        E('Multiplie les coordonnées de v', b === 1 ? `${V('v')} ne change pas : ${point(...v)}` : fois(b, 'v', v), b < 0 ? 'Attention au signe −.' : 'Même méthode.'),
        E('Additionne les x, puis les y', [`x : ${n(a * u[0])} ${sg(b * v[0])} = ${n(x)}`, `y : ${n(a * u[1])} ${sg(b * v[1])} = ${n(y)}`], 'Les x avec les x, les y avec les y.'),
        E('Écris la réponse', `${w} a pour coordonnées ${point(x, y)}`)] };
    }
    let A, B, k, M; do { A = [R(-4, 4), R(-4, 4)]; B = [A[0] + nonNul(R, -3, 3), A[1] + nonNul(R, -3, 3)]; k = P([2, 3, -1, -2]); M = [0, 1].map((i) => A[i] + k * (B[i] - A[i])); } while (M.some((z) => Math.abs(z) > 9));
    const ab = [B[0] - A[0], B[1] - A[1]];
    return { q: `On donne A${point(...A)} et B${point(...B)}. M est le point tel que ${V('AM')} = ${somme([k, V('AB')])}. Calcule les coordonnées de M.`, a: 'M ( {0} ; {1} )', note: NEGATIF, v: M, s: [
      E('Calcule les coordonnées de AB', moins('AB', A, B), 'Arrivée moins départ.'),
      E(`Multiplie par le nombre de devant`, [`${mult(k, ab[0])} = ${n(k * ab[0])}`, `${mult(k, ab[1])} = ${n(k * ab[1])}`, `${V('AM')}${point(k * ab[0], k * ab[1])}`], 'On multiplie x, et aussi y.'),
      E('Ajoute les coordonnées de A', [`x : ${n(A[0])} ${sg(k * ab[0])} = ${n(M[0])}`, `y : ${n(A[1])} ${sg(k * ab[1])} = ${n(M[1])}`], 'On part de A et on suit le vecteur.'),
      E('Écris la réponse', `M${point(...M)}`, k < 0 ? 'M est de l\'autre côté de A.' : 'M est sur la droite (AB), après B.', dessin.repere({ A, B, M }, [['A', 'M', 'var(--red)', true], ['A', 'B', 'var(--ink)', true]]))] };
  } },
  { id: 'colineaires', g(R, P) {
    const cas = R(0, 2), oui = !!R(0, 1);
    const croix = (u, v) => [`${mult(u[0], v[1])} = ${n(u[0] * v[1])}`, `${mult(u[1], v[0])} = ${n(u[1] * v[0])}`];
    if (cas === 1) {
      let a, b, c, m; do { [a, b] = paire(R, 6); const k = P([2, 3, -1, -2, -3]); c = a * k; m = b * k; } while (Math.abs(a) === 1);
      return { q: `On donne ${V('u')}${point(a, b)} et ${V('v')}(${n(c)} ; m). Trouve m pour que ${V('u')} et ${V('v')} soient colinéaires.`, a: 'm = {0}', note: NEGATIF, v: [m], s: [
        E('Écris la condition', `${n(a)} × m = ${mult(b, c)}`, 'x du premier × y du second = y du premier × x du second.'),
        E('Calcule le produit connu', `${mult(b, c)} = ${n(b * c)}`),
        E('Divise pour trouver m', `m = ${n(b * c)} / ${pa(a)} = ${n(m)}`, `Vérifie : ${n(a)} × ${pa(c / a)} = ${n(c)} et ${n(b)} × ${pa(c / a)} = ${n(m)}.`)] };
    }
    if (cas === 0) {
      let u, v, d; do { u = paire(R); const k = P([2, 3, -1, -2, -3]); v = [u[0] * k, u[1] * k]; if (!oui) v[R(0, 1)] += P([1, -1, 2, -2]); d = u[0] * v[1] - u[1] * v[0]; } while (!v[0] || !v[1] || (d === 0) !== oui);
      return { q: `On donne ${V('u')}${point(...u)} et ${V('v')}${point(...v)}. Ces vecteurs sont-ils colinéaires ?`, a: `${n(u[0])} × ${pa(v[1])} = {0}<br>${n(u[1])} × ${pa(v[0])} = {1}<br>Les vecteurs {2} colinéaires`, sel: { 2: ['sont', 'ne sont pas'] }, v: [u[0] * v[1], u[1] * v[0], oui ? 'sont' : 'ne sont pas'], s: [
        E('Multiplie en croix', croix(u, v), 'x du premier × y du second, puis y du premier × x du second.'),
        E('Compare les deux produits', `${n(u[0] * v[1])} ${oui ? '=' : '≠'} ${n(u[1] * v[0])}`),
        E('Conclus', `${V('u')} et ${V('v')} ${oui ? 'sont' : 'ne sont pas'} colinéaires`, oui ? `On voit aussi que ${V('v')} = ${somme([v[0] / u[0], V('u')])}.` : 'Produits différents : pas la même direction.')] };
    }
    let A, B, C, ab, ac, d; do { A = [R(-4, 4), R(-4, 4)]; ab = paire(R, 3); const k = P([2, 3, -1, -2]); ac = [ab[0] * k, ab[1] * k]; if (!oui) ac[R(0, 1)] += P([1, -1, 2]); B = [A[0] + ab[0], A[1] + ab[1]]; C = [A[0] + ac[0], A[1] + ac[1]]; d = ab[0] * ac[1] - ab[1] * ac[0]; } while (!ac[0] || !ac[1] || (d === 0) !== oui || C.some((z) => Math.abs(z) > 9));
    return { q: `On donne A${point(...A)}, B${point(...B)} et C${point(...C)}. Les points A, B et C sont-ils alignés ?`, a: `${V('AB')} ( {0} ; {1} )<br>${V('AC')} ( {2} ; {3} )<br>Les points {4} alignés`, sel: { 4: ['sont', 'ne sont pas'] }, note: NEGATIF, v: [...ab, ...ac, oui ? 'sont' : 'ne sont pas'], s: [
      E('Calcule les coordonnées de AB', moins('AB', A, B), 'Arrivée moins départ.'),
      E('Calcule les coordonnées de AC', moins('AC', A, C), 'On part encore de A.'),
      E('Multiplie en croix', croix(ab, ac)),
      E('Compare les deux produits', `${n(ab[0] * ac[1])} ${oui ? '=' : '≠'} ${n(ab[1] * ac[0])}`, `Donc ${V('AB')} et ${V('AC')} ${oui ? 'sont' : 'ne sont pas'} colinéaires.`),
      E('Conclus', `A, B et C ${oui ? 'sont' : 'ne sont pas'} alignés`, oui ? 'Même direction, et le point A en commun.' : 'Les deux vecteurs n\'ont pas la même direction.', dessin.repere({ A, B, C }, [['A', 'B', 'var(--red)', true], ['A', 'C', 'var(--ink)', true]]))] };
  } },

  { id: 'equations-fractions', g(R, P) {
    let a, b; do { a = R(2, 6); b = R(2, 6); } while (a === b);
    const D = ppcm(a, b), ka = D / a, kb = D / b, s = P([1, -1]), cas = R(0, 2), k = ka + s * kb;
    if (cas < 2) { // x/a ± x/b = c, ou une inéquation
      const t = nonNul(R, -3, 3) * (Math.abs(k) === 1 ? 2 : 1), x = D * t, c = t * k, signe = cas ? P(['<', '≤', '>', '≥']) : '=', fin = k < 0 && cas ? inverse[signe] : signe, h = html(signe), hf = html(fin);
      const pris = fin === '≤' || fin === '≥', plus = fin === '>' || fin === '≥';
      const S = plus ? `S = ${pris ? '[' : ']'}${n(x)} ; +∞[` : `S = ]−∞ ; ${n(x)}${pris ? ']' : '['}`;
      return { q: `Résous dans ℝ : x / ${a} ${s > 0 ? '+' : '−'} x / ${b} ${h} ${n(c)}.`, a: cas ? 'x {0} {1}' : 'x = {0}', ...(cas ? { sel: { 0: ['<', '≤', '>', '≥'] } } : {}), v: cas ? [fin, x] : [x], near: (v) => (cas && v[1] === x ? 'Le nombre est bon. Regarde le sens de l\'inégalité.' : ''), s: [
        E('Cherche un dénominateur commun', [`${D} / ${a} = ${ka}`, `${D} / ${b} = ${kb}`], `${D} est le plus petit multiple de ${a} et de ${b}.`),
        E('Multiplie tout par ce nombre', [`${D} × ${pa(c)} = ${n(D * c)}`, `${co(ka)}x ${s > 0 ? '+' : '−'} ${co(kb)}x ${h} ${n(D * c)}`], 'Les fractions disparaissent.'),
        E('Réduis chaque côté', `${co(k)}x ${h} ${n(D * c)}`, `${ka} ${s > 0 ? '+' : '−'} ${kb} = ${n(k)}`),
        E('Divise par le nombre devant x', `x ${hf} ${n(D * c)} / ${pa(k)}`, !cas ? 'On veut un seul x.' : k > 0 ? `${k} est positif : l'ordre ne change pas.` : `${n(k)} est négatif : l'ordre s'inverse.`),
        cas ? E('Écris l\'ensemble des solutions', [`x ${hf} ${n(x)}`, S], 'Toute la partie verte est solution.', dessin.axe([[x, pris ? 'plein' : 'vide']], plus ? [x, Infinity] : [-Infinity, x])) : E('Écris la réponse', `x = ${n(x)}`, `Vérifie : ${n(x)} / ${a} ${s > 0 ? '+' : '−'} ${pa(x)} / ${b} = ${n(c)}.`)] };
    }
    let x, i, j, p, q, c; do { x = nonNul(R, -8, 8); i = R(-3, 4); j = R(-3, 4); p = a * i - x; q = b * j - x; c = i + s * j; } while (!p || !q || Math.abs(p) > 9 || Math.abs(q) > 9);
    const nb = ka * p + s * kb * q, haut = (z) => `(x ${sg(z)})`;
    return { q: `Résous dans ℝ : ${haut(p)} / ${a} ${s > 0 ? '+' : '−'} ${haut(q)} / ${b} = ${n(c)}.`, a: 'x = {0}', v: [x], s: [
      E('Cherche un dénominateur commun', [`${D} / ${a} = ${ka}`, `${D} / ${b} = ${kb}`], `${D} est le plus petit multiple de ${a} et de ${b}.`),
      E('Multiplie tout par ce nombre', `${co(ka)}${haut(p)} ${s > 0 ? '+' : '−'} ${co(kb)}${haut(q)} = ${n(D * c)}`, `Même le nombre de droite : ${D} × ${pa(c)} = ${n(D * c)}.`),
      E('Développe', `${somme([ka, 'x'], [ka * p, ''], [s * kb, 'x'], [s * kb * q, ''])} = ${n(D * c)}`, s < 0 ? 'Le signe − change tous les signes de la parenthèse.' : 'Le nombre de devant multiplie les deux termes.'),
      E('Range et réduis', [`${co(k)}x = ${n(D * c)} ${sg(-nb)}`, `${co(k)}x = ${n(D * c - nb)}`].slice(nb ? 0 : 1), 'Les x à gauche, les nombres à droite.'),
      E('Divise par le nombre devant x', `x = ${n(D * c - nb)} / ${pa(k)} = ${n(x)}`, 'On veut un seul x.')] };
  } },
  { id: 'equations-produit', g(R, P) {
    const cas = R(0, 2), regle = 'Un produit est nul quand un de ses facteurs est nul', plusPetite = 'Écris la plus petite solution d\'abord.', a = 'x = {0} ou x = {1}';
    const finir = (r1, r2, t1, t2) => { const [u, w] = [r1, r2].sort((p, q) => p[2] - q[2]); return { v: [u[2], w[2]], note: r1[1] > 1 || r2[1] > 1 ? FRACTION : undefined, near: (v) => (v[0] === w[2] && v[1] === u[2] ? 'Les deux solutions sont bonnes. Écris la plus petite d\'abord.' : ''), fin: E('Écris les solutions', `S = {${fr(u[0], u[1])} ; ${fr(w[0], w[1])}}`, 'Il y a deux solutions.', dessin.axe([[u[2], 'plein'], [w[2], 'plein']])), un: t1, deux: t2 }; };
    const ligne = (c, d) => [`${somme([c, 'x'], [d, ''])} = 0`, ...(c > 1 ? [`${c}x = ${n(-d)}`, `x = ${fr(-d, c)}`] : [`x = ${n(-d)}`])];
    if (cas === 0) {
      let c, d, e, g; do { c = R(1, 4); e = R(1, 4); d = nonNul(R, -9, 9); g = nonNul(R, -9, 9); } while (d * e === g * c || (pgcd(c, d) > 1) || pgcd(e, g) > 1);
      const { fin, un, deux, ...r } = finir([-d, c, -d / c], [-g, e, -g / e], ligne(c, d), ligne(e, g));
      return { q: `Résous dans ℝ : (${somme([c, 'x'], [d, ''])})(${somme([e, 'x'], [g, ''])}) = 0. ${plusPetite}`, a, ...r, s: [E('Rappelle-toi la règle', regle, 'Ne développe surtout pas !'), E('Résous la première équation', un, 'La première parenthèse vaut 0.'), E('Résous la deuxième équation', deux, 'La deuxième parenthèse vaut 0.'), fin] };
    }
    if (cas === 1) {
      const c = nonNul(R, -9, 9), k = R(2, 9), e = `x ${sg(c)}`, { fin, un, deux, ...r } = finir([k - c, 1, k - c], [-k - c, 1, -k - c], [`${e} = ${k}`, `x = ${k} ${sg(-c)} = ${n(k - c)}`], [`${e} = −${k}`, `x = −${k} ${sg(-c)} = ${n(-k - c)}`]);
      return { q: `Résous dans ℝ : (${e})² = ${k * k}. ${plusPetite}`, a, ...r, s: [E('Écris les deux cas', [`${e} = ${k}`, `${e} = −${k}`], `${k} et −${k} ont le même carré, ${k * k}.`), E('Résous la première équation', un), E('Résous la deuxième équation', deux), fin] };
    }
    const c = R(1, 5); let d; do d = nonNul(R, -9, 9); while (pgcd(c, d) > 1);
    const { fin, un, deux, ...r } = finir([0, 1, 0], [-d, c, -d / c], ['x = 0'], ligne(c, d));
    return { q: `Résous dans ℝ : ${somme([c, 'x²'], [d, 'x'])} = 0. ${plusPetite}`, a, ...r, s: [E('Mets x en facteur', `x(${somme([c, 'x'], [d, ''])}) = 0`, 'Il y a un x dans les deux termes.'), E('Rappelle-toi la règle', regle, 'Ne divise pas par x : tu perdrais une solution.'), E('Résous la première équation', un, 'Le premier facteur est x tout seul.'), E('Résous la deuxième équation', deux), fin] };
  } },
  { id: 'problemes', g(R, P) {
    const cas = R(0, 3);
    if (cas === 0) {
      const [qui, a, b] = P([['Issa', 200, 100], ['Awa', 300, 150], ['Moussa', 500, 250], ['Fati', 250, 125]]), k = R(4, 15), M = a + b * k + P([0, 0, b / 5, 2 * b / 5]);
      const juste = (M - a) % b === 0, q = (M - a) / b;
      return { q: `Un taxi-moto demande ${a} F au départ, puis ${b} F par kilomètre. ${qui} a ${M} F. Combien de kilomètres entiers peut-on faire, au maximum ?`, a: '{0} km', v: [k], s: [
        E('Choisis l\'inconnue', 'x = nombre de kilomètres', 'C\'est ce qu\'on cherche.'),
        E('Traduis la phrase', `${a} + ${b}x ≤ ${M}`, 'Le prix ne doit pas dépasser l\'argent.'),
        E('Résous', [`${b}x ≤ ${M} − ${a}`, `${b}x ≤ ${M - a}`, `x ≤ ${f(net(q))}`], `On enlève ${a}, puis on divise par ${b}.`),
        E('Réponds par une phrase', `Au maximum ${k} km`, juste ? `Prix pour ${k} km : ${a} + ${b} × ${k} = ${M} F.` : 'On garde le nombre entier juste en dessous.', dessin.axe([[k, 'plein']], [-Infinity, k]))] };
    }
    if (cas === 1) {
      const d = P([50, 100]), p = P([50, 100, 150]), k = R(5, 20), c = d * k, q = p + d;
      return { q: `Pour regarder les matchs, un ciné-club propose deux tarifs.<br>A : ${q} F par match.<br>B : une carte à ${c} F, puis ${p} F par match.<br>À partir de combien de matchs le tarif B coûte-t-il moins cher ?`, a: '{0} matchs', v: [k + 1], near: (v) => (v[0] === k ? `Pour ${k} matchs, les deux prix sont égaux.` : ''), s: [
        E('Choisis l\'inconnue', 'x = nombre de matchs', 'C\'est ce qu\'on cherche.'),
        E('Traduis la phrase', [`Tarif A : ${q}x`, `Tarif B : ${c} + ${p}x`, `${c} + ${p}x &lt; ${q}x`], '« Moins cher » : le plus petit prix est à gauche.'),
        E('Résous', [`${c} &lt; ${q}x − ${p}x`, `${c} &lt; ${d}x`, `x &gt; ${c} / ${d}`, `x &gt; ${k}`], 'Les x du même côté.'),
        E('Réponds par une phrase', `À partir de ${k + 1} matchs, le tarif B est moins cher`, `Pour ${k} matchs, les deux prix sont égaux.`, dessin.croisement(k, 'matchs'))] };
    }
    if (cas === 2) {
      const [u, w, chose, F] = P([['Awa', 'Ali', 'mangues', ''], ['Issa', 'Salif', 'cahiers', ''], ['Fati', 'Rasmata', 'francs', '']]), pas = chose === 'francs' ? 50 : 1, x = R(8, 40) * pas, d = R(2, 15) * pas, T = 2 * x + d;
      return { q: `${u} et ${w} ont ${T} ${chose} à deux. ${u} a ${d} ${chose} de plus que ${w}. Trouve la part de chacun.`, a: `${w} : {0}<br>${u} : {1}`, v: [x, x + d], near: (v) => (v[0] === x + d && v[1] === x ? `C'est ${u} qui en a le plus.` : ''), s: [
        E('Choisis l\'inconnue', [`x = la part de ${w}`, `x + ${d} = la part de ${u}`], 'On prend x pour le plus petit.'),
        E('Traduis la phrase', `x + x + ${d} = ${T}`, 'Les deux parts ensemble font le total.', dessin.comparer([w, x, 'x'], [u, x + d, `x + ${d}`])),
        E('Résous', [`2x = ${T} − ${d} = ${2 * x}`, `x = ${2 * x} / 2 = ${x}`]),
        E('Réponds par une phrase', [`${w} a ${x} ${chose}`, `${u} a ${x} + ${d} = ${x + d} ${chose}`], `Vérifie : ${x} + ${x + d} = ${T}.`)] };
    }
    const l = R(5, 30), d = R(2, 20), P2 = 2 * (l + l + d);
    return { q: `Un champ rectangulaire a un périmètre de ${P2} m. Sa longueur mesure ${d} m de plus que sa largeur. Trouve ses dimensions.`, a: 'Largeur : {0} m<br>Longueur : {1} m', v: [l, l + d], near: (v) => (v[0] === l + d && v[1] === l ? 'La longueur est le plus grand côté.' : ''), s: [
      E('Choisis l\'inconnue', ['x = la largeur', `x + ${d} = la longueur`], 'On prend x pour le plus petit.'),
      E('Traduis la phrase', `2 × (x + x + ${d}) = ${P2}`, 'Périmètre = 2 × (largeur + longueur).'),
      E('Résous', [`2x + ${d} = ${P2} / 2 = ${P2 / 2}`, `2x = ${P2 / 2} − ${d} = ${2 * l}`, `x = ${2 * l} / 2 = ${l}`], 'On divise d\'abord par 2 des deux côtés.'),
      E('Réponds par une phrase', [`Largeur : ${l} m`, `Longueur : ${l} + ${d} = ${l + d} m`], `Vérifie : 2 × (${l} + ${l + d}) = ${P2}.`)] };
  } },

  { id: 'relations-metriques', g(R, P) {
    const cas = R(0, 3);
    if (cas <= 1) {
      const k = R(1, 8), [p, q] = R(0, 1) ? [3, 4] : [4, 3], AB = p * k, AC = q * k, BC = 5 * k, AH = net(2.4 * k), BH = net(p * p * k / 5);
      const t = { AB: cm(AB), AC: cm(AC), BC: cm(BC) };
      if (cas === 0) return { q: `ABC est un triangle rectangle en A, et [AH] est sa hauteur. AB = ${AB} cm, AC = ${AC} cm et BC = ${BC} cm. Calcule AH.${dessin.hauteurTriangle({ ...t, AH: '?' })}`, a: 'AH = {0} cm', v: [AH], s: [
        E('Repère ce que tu connais', [`AB = ${AB} cm, AC = ${AC} cm`, `BC = ${BC} cm`], 'On cherche la hauteur AH.', dessin.hauteurTriangle({ ...t, AH: '?' }, ['AH'])),
        E('Choisis la formule', 'BC × AH = AB × AC', 'Les deux produits donnent deux fois l\'aire.'),
        E('Remplace par les nombres', `${BC} × AH = ${AB} × ${AC} = ${AB * AC}`),
        E('Calcule et réponds', `AH = ${AB * AC} / ${BC} = ${f(AH)} cm`, 'La hauteur est plus courte que AB et AC.')] };
      return { q: `ABC est un triangle rectangle en A, et [AH] est sa hauteur. AB = ${AB} cm et BC = ${BC} cm. Calcule BH.${dessin.hauteurTriangle({ AB: t.AB, BC: t.BC, BH: '?' })}`, a: 'BH = {0} cm', v: [BH], s: [
        E('Repère ce que tu connais', [`AB = ${AB} cm`, `BC = ${BC} cm`], 'On cherche BH, un morceau de l\'hypoténuse.', dessin.hauteurTriangle({ AB: t.AB, BC: t.BC, BH: '?' }, ['BH'])),
        E('Choisis la formule', 'AB² = BH × BC', 'Les trois longueurs partent de B.'),
        E('Remplace par les nombres', [`${AB}² = BH × ${BC}`, `${AB * AB} = BH × ${BC}`]),
        E('Calcule et réponds', `BH = ${AB * AB} / ${BC} = ${f(BH)} cm`, `Plus court que BC : c'est normal.`)] };
    }
    const [x, y, r] = P([[1, 4, 2], [4, 9, 6], [2, 8, 4], [1, 9, 3], [4, 16, 8], [3, 12, 6], [9, 25, 15], [2, 18, 6], [5, 20, 10], [8, 18, 12], [9, 16, 12]]), h = cas === 2;
    const c = h ? { BH: cm(x), CH: cm(y), AH: '?' } : { BH: cm(x), BC: cm(y), AB: '?' }, [cible, autre] = h ? ['AH', 'CH'] : ['AB', 'BC'];
    return { q: `ABC est un triangle rectangle en A, et [AH] est sa hauteur. BH = ${x} cm et ${autre} = ${y} cm. Calcule ${cible}.${dessin.hauteurTriangle(c)}`, a: `${cible} = {0} cm`, v: [r], near: (v) => (v[0] === r * r ? `C'est ${cible}². Prends la racine carrée.` : ''), s: [
      E('Repère ce que tu connais', [`BH = ${x} cm`, `${autre} = ${y} cm`], h ? 'On cherche la hauteur AH.' : 'On cherche le côté AB.', dessin.hauteurTriangle(c, [cible])),
      E('Choisis la formule', h ? 'AH² = BH × CH' : 'AB² = BH × BC', h ? 'La hauteur, et les deux morceaux de l\'hypoténuse.' : 'Les trois longueurs partent de B.'),
      E('Remplace par les nombres', `${cible}² = ${x} × ${y} = ${x * y}`),
      E('Prends la racine carrée', `${cible} = ${rt(x * y)} = ${r} cm`, `Car ${r} × ${r} = ${x * y}.`)] };
  } },
  { id: 'pythagore-reciproque', g(R, P) {
    const cas = R(0, 3);
    if (cas <= 1) {
      let [a, b, c] = P(TRIPLETS); const oui = !!R(0, 1); if (!oui) c += c - b > 1 ? P([1, -1]) : 1;
      const [N1, N2, N3] = melanger(R, ['A', 'B', 'C']), nom = (x, y) => [x, y].sort().join(''), grand = nom(N2, N3), p = nom(N1, N2), q = nom(N1, N3), donnees = melanger(R, [[p, a], [q, b], [grand, c]]), S = a * a + b * b;
      return { q: `Dans un triangle ABC, ${donnees.map(([x, z], i) => `${i === 2 ? 'et ' : ''}${x} = ${z} cm`).join(', ').replace(', et', ' et')}. Le triangle ABC est-il rectangle ?`, a: `${grand}² = {0}<br>${p}² + ${q}² = {1}<br>Le triangle {2} rectangle`, sel: { 2: ['est', 'n\'est pas'] }, v: [c * c, S, oui ? 'est' : 'n\'est pas'], s: [
        E('Repère le plus long côté', `C'est [${grand}], avec ${c} cm`, 'Si le triangle est rectangle, c\'est l\'hypoténuse.'),
        E('Calcule son carré', `${grand}² = ${c}² = ${c * c}`),
        E('Additionne les deux autres carrés', [`${p}² + ${q}² = ${a}² + ${b}²`, `${a * a} + ${b * b} = ${S}`]),
        E('Compare, puis conclus', [`${c * c} ${oui ? '=' : '≠'} ${S}`, oui ? `ABC est rectangle en ${N1}` : 'ABC n\'est pas rectangle'], oui ? 'C\'est la réciproque du théorème de Pythagore.' : 'L\'égalité de Pythagore n\'est pas vraie.', ...(oui ? [dessin.rectangle({ noms: [N1, N2, N3], vif: [N2 + N3], cotes: { [N1 + N2]: `${a} cm`, [N1 + N3]: `${b} cm`, [N2 + N3]: `${c} cm` } })] : []))] };
    }
    const k = R(2, 10);
    if (cas === 2) return { q: `ABCD est un carré de ${k} cm de côté. Calcule sa diagonale AC. Écris-la sous la forme a${rt('b')}, avec b le plus petit possible.`, a: 'AC = {0} √{1} cm', v: [k, 2], near: (v) => (v[0] > 0 && v[0] ** 2 * v[1] === 2 * k * k ? 'La valeur est juste, mais on peut encore simplifier la racine.' : ''), s: [
      E('Trouve le triangle rectangle', 'ABC est rectangle en B', 'La diagonale est son hypoténuse.', dessin.rectangle({ noms: ['B', 'A', 'C'], vif: ['AC'], cotes: { BA: `${k} cm`, BC: `${k} cm`, AC: '?' } })),
      E('Écris le théorème de Pythagore', 'AC² = AB² + BC²'),
      E('Remplace par les nombres', [`AC² = ${k}² + ${k}²`, `AC² = ${k * k} + ${k * k} = ${2 * k * k}`]),
      E('Simplifie la racine', `AC = ${rt(2 * k * k)} = ${rt(k * k)} × ${rt(2)} = ${k}${rt(2)} cm`, `À retenir : diagonale = côté × ${rt(2)}.`)] };
    return { q: `ABC est un triangle équilatéral de ${2 * k} cm de côté. [AH] est sa hauteur. Calcule AH. Écris-la sous la forme a${rt('b')}, avec b le plus petit possible.`, a: 'AH = {0} √{1} cm', v: [k, 3], near: (v) => (v[0] > 0 && v[0] ** 2 * v[1] === 3 * k * k ? 'La valeur est juste, mais on peut encore simplifier la racine.' : ''), s: [
      E('Trouve le triangle rectangle', ['AHB est rectangle en H', `BH = ${2 * k} / 2 = ${k} cm`], 'H est le milieu de [BC].', dessin.rectangle({ noms: ['H', 'A', 'B'], vif: ['HA'], cotes: { HA: '?', HB: `${k} cm`, AB: `${2 * k} cm` } })),
      E('Écris le théorème de Pythagore', ['AB² = AH² + BH²', 'AH² = AB² − BH²'], 'On cherche un petit côté : on soustrait.'),
      E('Remplace par les nombres', [`AH² = ${2 * k}² − ${k}²`, `AH² = ${4 * k * k} − ${k * k} = ${3 * k * k}`]),
      E('Simplifie la racine', `AH = ${rt(3 * k * k)} = ${rt(k * k)} × ${rt(3)} = ${k}${rt(3)} cm`, `À retenir : hauteur = moitié du côté × ${rt(3)}.`)] };
  } },
  { id: 'projection', g(R, P) {
    const cas = R(0, 3);
    if (cas === 3) {
      const [a, b, c] = P(TRIPLETS), [AH, MH] = R(0, 1) ? [a, b] : [b, a];
      return { q: `(D) est une droite. H est le projeté orthogonal du point M sur (D), et A est un point de (D). MA = ${c} cm et AH = ${AH} cm. Calcule la distance du point M à la droite (D).${dessin.distanceDroite(cm(c), cm(AH), '?')}`, a: '{0} cm', v: [MH], s: [
        E('Trouve la bonne longueur', 'La distance de M à (D) est MH', 'C\'est le chemin le plus court : il est perpendiculaire.'),
        E('Écris le théorème de Pythagore', ['MA² = MH² + AH²', 'MH² = MA² − AH²'], 'MHA est rectangle en H.'),
        E('Remplace par les nombres', [`MH² = ${c}² − ${AH}²`, `MH² = ${c * c} − ${AH * AH} = ${MH * MH}`]),
        E('Prends la racine carrée', `MH = ${rt(MH * MH)} = ${MH} cm`, 'La distance est plus courte que MA.', dessin.distanceDroite(cm(c), cm(AH), cm(MH)))] };
    }
    const r = P([0.5, 0.6, 0.8, 0.9, 0.7, 0.4]), AB = R(2, 20), HK = net(AB * r), base = 'H et K sont les projetés orthogonaux des points A et B sur la droite (D).';
    const t = [cas === 1 ? '?' : cm(AB), cas === 0 ? '?' : cm(HK)], connu = cas === 0 ? [`AB = ${AB} cm`, `Rapport = ${f(r)}`] : cas === 1 ? [`HK = ${f(HK)} cm`, `Rapport = ${f(r)}`] : [`AB = ${AB} cm`, `HK = ${f(HK)} cm`];
    const q = cas === 0 ? `Le rapport de projection de (AB) sur (D) est ${f(r)}, et AB = ${AB} cm. Calcule HK.` : cas === 1 ? `Le rapport de projection de (AB) sur (D) est ${f(r)}, et HK = ${f(HK)} cm. Calcule AB.` : `AB = ${AB} cm et HK = ${f(HK)} cm. Calcule le rapport de projection de (AB) sur (D).`;
    return { q: `${base} ${q}${dessin.projection(...t)}`, a: ['HK = {0} cm', 'AB = {0} cm', 'Rapport = {0}'][cas], v: [[HK, AB, r][cas]], s: [
      E('Note ce que tu connais', connu, 'Le rapport est aussi le cosinus de l\'angle des deux droites.'),
      E('Écris la formule', 'HK = AB × rapport', 'Longueur projetée = longueur × rapport.', dessin.projection(...t)),
      E('Isole ce que tu cherches', ['HK est déjà seul', 'AB = HK / rapport', 'Rapport = HK / AB'][cas], cas ? 'On divise.' : 'Rien à changer.'),
      E('Remplace et calcule', [`HK = ${AB} × ${f(r)} = ${f(HK)} cm`, `AB = ${f(HK)} / ${f(r)} = ${AB} cm`, `Rapport = ${f(HK)} / ${AB} = ${f(r)}`][cas], cas === 2 ? 'Un rapport de projection va de 0 à 1.' : 'La projection est plus courte que le segment.')] };
  } },
];

