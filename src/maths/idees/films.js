import { rt } from '../outils.js';
import { vec } from '../gabarits2.js';
import { chemin, droit, l, poly, pt, r, rond, rs, t } from './traits.js';

// Les leçons qui se regardent avant de se toucher. Deux styles :
// « bouge » : le dessin de la leçon avance tout seul ; « vers » = où il va, « fin » = la finesse du mouvement.
// « construit » : chaque phrase ajoute des morceaux [seconde, svg, dx, dy]. Avec dx et dy, le morceau arrive en
// glissant depuis cet écart. « efface » : on repart d'une feuille vide.
export const bouge = (fin, ...phrases) => ({ style: 'bouge', fin, phrases: phrases.map(([d, dire, vers]) => ({ d, dire, vers })) });
export const construit = (...phrases) => ({ style: 'construit', phrases: phrases.map(([d, dire, morceaux, efface]) => ({ d, dire, morceaux, efface: !!efface })) });

// Racines : 49 carreaux en vrac, puis rangés.
const vrac = (i) => [12 + 23 * (i % 13), 40 + 23 * Math.floor(i / 13)], range = (i) => [44 + 18 * (i % 7), 40 + 18 * Math.floor(i / 7)];
const carreau = ([x, y], c = 'case') => r(x, y, 16.5, 16.5, c), tous = Array.from({ length: 49 }, (_, i) => i);

// Réduire : les x et les unités, dans l'ordre de l'énoncé puis rangés par famille.
const barre = (x, y) => r(x, y, 19, 44, 'f1') + t(x + 9.5, y + 27, 'x', 'blanc'), un = (x, y) => r(x, y, 17, 20, 'f2') + t(x + 8.5, y + 15, '1', 'blanc');
const X0 = [[14, 50], [36, 50], [58, 50], [168, 50], [190, 50]], X1 = [0, 1, 2, 3, 4].map((i) => [40 + 22 * i, 112]);
const U0 = [[88, 50], [88, 73], [108, 50], [108, 73], [128, 50], [226, 50]], U1 = [0, 1, 2, 3, 4, 5].map((i) => [190 + 20 * Math.floor(i / 2), 112 + 23 * (i % 2)]);
const de = (A, B, f, quand = 0.4) => B.map((b, i) => [quand + i * 0.25, f(...b), A[i][0] - b[0], A[i][1] - b[1]]);
const enonce = t(160, 28, '3x + 5 + 2x + 1', 'gros');

const fraction = (x, haut, bas, c = 'gros', y = 88) => t(x, y, haut, c) + l(x - 24, y + 11, x + 24, y + 11) + t(x, y + 36, bas, c);
const cahier = (x) => r(x, 22, 24, 32, 'f1') + r(x, 22, 5, 32, 'f2');
// Partage : la demi-droite et ses 5 longueurs égales.
const cran = (i) => [40 + 38 * i, 140 - 20 * i], M = [184, 140];

export const FILMS = {
  racines: construit(
    [6, 'Voici 49 petits carreaux. Peut-on en faire un grand carré ?', tous.map((i) => [0.04 * i, carreau(vrac(i))])],
    [6, 'On les range. Oui, le carré est complet !', tous.map((i) => { const [a, b] = vrac(i), [x, y] = range(i); return [0.3 + 0.05 * i, carreau([x, y]), a - x, b - y]; }), true],
    [7, 'On compte un côté : 7 carreaux. Et 7 × 7 = 49.', [...[0, 1, 2, 3, 4, 5, 6].map((i) => [0.5 + 0.35 * i, carreau(range(7 * i), 'vif')]), [3, t(28, 108, '7', 'gros rouge')], [3.6, t(107, 30, '7', 'gros rouge')], [4.4, t(250, 84, '7 × 7 = 49', 'gros')]]],
    [7, `La racine carrée de 49, c'est le côté du carré : ${rt(49)} = 7.`, [[1.5, t(250, 124, `${rs(49)} = 7`, 'gros t3')]]]),
  'sommes-racines': construit(
    [5, `${rt(12)} + ${rt(75)} : ces racines ont l'air différentes.`, [[0, t(160, 34, `${rs(12)} + ${rs(75)}`, 'gros')]]],
    [7, 'On cherche un carré caché : 12 = 4 × 3 et 75 = 25 × 3.', [[1, t(82, 72, `${rs('4 × 3')}`, 'gros t1')], [3, t(238, 72, `${rs('25 × 3')}`, 'gros t2')]]],
    [7, `${rt(4)} = 2 et ${rt(25)} = 5 : on les sort de la racine.`, [[0.8, t(82, 106, `2${rs(3)}`, 'gros t1')], [2.8, t(238, 106, `5${rs(3)}`, 'gros t2')]]],
    [8, `Maintenant, tout se compte en ${rt(3)} : 2 + 5 = 7.`, [...[0, 1, 2, 3, 4, 5, 6].map((i) => [0.5 + 0.35 * i, r(36 + 36 * i, 122, 33, 25, i < 2 ? 'f1' : 'f2') + t(52.5 + 36 * i, 140, rs(3), 'blanc')]), [4, t(160, 178, `= 7${rs(3)}`, 'gros t3')]]]),
  'developper-racines': construit(
    [6, `${rt(2)} multiplie les deux termes de la parenthèse.`, [[0, t(74, 58, rs(2), 'gros t1') + t(106, 58, '×', 'gros') + t(136, 58, '(', 'gros') + t(162, 58, rs(2), 'gros') + t(194, 58, '+', 'gros') + t(220, 58, '5', 'gros') + t(238, 58, ')', 'gros')], [1.4, chemin('M76 36Q118 8 160 34', 'c1 epais')], [2.6, chemin('M76 36Q148 -14 220 34', 'c2 epais')]]],
    [7, `D'abord ${rt(2)} × ${rt(2)}. Une racine au carré redevient un nombre.`, [[0.8, t(160, 96, `${rs(2)} × ${rs(2)} = 2`, 'gros t1')]]],
    [5, `Ensuite, ${rt(2)} × 5 = 5${rt(2)}.`, [[0.8, t(160, 130, `${rs(2)} × 5 = 5${rs(2)}`, 'gros t2')]]],
    [8, `Résultat : 2 + 5${rt(2)}. On s'arrête là : un nombre et une racine ne s'additionnent pas.`, [[0.8, r(94, 146, 132, 36, 'aire') + t(160, 171, `2 + 5${rs(2)}`, 'gros')]]]),
  denominateur: construit(
    [5, 'On ne laisse pas de racine en bas d\'une fraction.', [[0, fraction(40, '6', rs(3))], [1.5, rond(40, 117, 21, 'rougetrait')]]],
    [7, `On multiplie en haut et en bas par ${rt(3)}. La valeur ne change pas.`, [[0.8, t(78, 104, '×', 'gros')], [1.2, t(112, 88, rs(3), 'gros t2') + l(88, 99, 136, 99)], [2, t(112, 124, rs(3), 'gros t2')]]],
    [6, `En bas, ${rt(3)} × ${rt(3)} = 3. La racine a disparu.`, [[0.6, t(148, 104, '=', 'gros')], [1, t(186, 88, `6${rs(3)}`, 'gros') + l(160, 99, 212, 99)], [2, t(186, 124, '3', 'gros t3')]]],
    [6, `On simplifie : 6 / 3 = 2. Il reste 2${rt(3)}.`, [[1, t(226, 104, '=', 'gros')], [1.6, r(240, 80, 62, 38, 'aire') + t(271, 106, `2${rs(3)}`, 'gros')]]]),
  'equations-fractions': construit(
    [5, 'Deux fractions dans une équation : on veut les enlever.', [[0, t(160, 34, 'x/2 + x/3 = 5', 'gros')]]],
    [7, '6 se divise par 2 et par 3. On multiplie chaque terme par 6.', [[1, t(82, 72, '6 × x/2', 'gros t1')], [1.8, t(132, 72, '+', 'gros') + t(182, 72, '6 × x/3', 'gros t1')], [2.6, t(232, 72, '=', 'gros') + t(272, 72, '6 × 5', 'gros t1')]]],
    [7, '6 ÷ 2 = 3 et 6 ÷ 3 = 2. Il n\'y a plus de fraction !', [[1, t(82, 108, '3x', 'gros')], [2, t(132, 108, '+', 'gros') + t(182, 108, '2x', 'gros')], [3, t(232, 108, '=', 'gros') + t(272, 108, '30', 'gros')]]],
    [6, '5x = 30, donc x = 6. C\'est une équation ordinaire.', [[0.6, t(160, 142, '5x = 30', 'gros')], [2, t(160, 178, 'x = 6', 'gros t3')]]]),
  'reduire-ordonner': construit(
    [6, '3x + 5 + 2x + 1 : des x et des nombres, dans le désordre.', [[0, enonce], ...X0.map((p, i) => [0.6 + 0.2 * i, barre(...p)]), ...U0.map((p, i) => [1.8 + 0.2 * i, un(...p)])]],
    [6, 'On met les x avec les x : 3x + 2x = 5x.', [[0, enonce], ...U0.map((p) => [0, un(...p), 0, 0]), ...de(X0, X1, barre), [3, t(94, 178, '5x', 'gros t1')]], true],
    [6, 'Puis les nombres avec les nombres : 5 + 1 = 6.', [...[[0, enonce, 0, 0]], ...X1.map((p) => [0, barre(...p), 0, 0]), [0, t(94, 178, '5x', 'gros t1'), 0, 0], ...de(U0, U1, un), [3, t(158, 178, '+', 'gros') + t(219, 178, '6', 'gros t2')]], true],
    [7, 'C\'est fini : 5x + 6. On ne mélange pas 5x et 6, ils ne se ressemblent pas.', [[0.5, l(158, 104, 158, 160, 'tirets')]]]),
  polynomes: construit(
    [6, '(x + 3)², c\'est l\'aire d\'un carré de côté x + 3.', [[0, r(40, 24, 140, 140, 'trait')], [0.8, t(85, 16, 'x', 'gras') + t(155, 16, '3', 'gras rouge')], [1.4, t(26, 74, 'x', 'gras') + t(26, 145, '3', 'gras rouge')], [2, t(256, 36, '(x + 3)²', 'gros')]]],
    [5, 'Dedans, il y a un carré de côté x : x².', [[0.4, r(40, 24, 90, 90, 'f1') + t(85, 76, 'x²', 'gros blanc'), -60, 0], [1.8, t(256, 70, 'x²', 'gros t1')]]],
    [6, 'Deux rectangles de 3 sur x : 3x et encore 3x.', [[0.4, r(130, 24, 50, 90, 'case') + t(155, 75, '3x', 'gras'), 0, -60], [1.6, r(40, 114, 90, 50, 'case') + t(85, 145, '3x', 'gras'), -60, 0], [3, t(256, 98, '+ 3x + 3x', 'gros')]]],
    [5, 'Et un petit carré : 3 × 3 = 9.', [[0.4, r(130, 114, 50, 50, 'f2') + t(155, 145, '9', 'gras blanc'), 60, 30], [1.8, t(256, 126, '+ 9', 'gros t2')]]],
    [7, 'Donc (x + 3)² = x² + 6x + 9. N\'oublie jamais les deux rectangles !', [[0.6, r(202, 142, 110, 34, 'aire') + t(257, 165, 'x² + 6x + 9', 'gras')]]]),
  factoriser: construit(
    [6, 'Factoriser, c\'est transformer une somme en produit.', [[0, t(100, 36, '12x', 'gros') + t(150, 36, '+', 'gros') + t(200, 36, '18', 'gros')]]],
    [7, '12 = 6 × 2 et 18 = 6 × 3. On voit 6 deux fois.', [[1, t(70, 78, '6', 'gros rouge') + t(108, 78, '× 2x', 'gros')], [2.6, t(150, 78, '+', 'gros') + t(182, 78, '6', 'gros rouge') + t(214, 78, '× 3', 'gros')]]],
    [6, 'On écrit 6 une seule fois, devant la parenthèse.', [[0.6, t(92, 122, '6', 'gros rouge'), -22, -44], [0.6, t(92, 122, '6', 'gros rouge'), 90, -44], [2, t(166, 122, '(2x + 3)', 'gros')]]],
    [7, 'On vérifie en développant : 6 × 2x = 12x et 6 × 3 = 18.', [[0.8, r(56, 142, 208, 36, 'aire') + t(160, 167, '12x + 18 = 6(2x + 3)', 'gras')]]]),
  systemes: construit(
    [6, 'Deux équations, x et y. On veut faire disparaître une lettre.', [[0, t(130, 32, '2x + 3y = 12', 'gros')], [1, t(130, 62, 'x − y = 1', 'gros t2')]]],
    [7, 'On multiplie la deuxième par 3, pour avoir −3y en face de 3y.', [[0.8, t(252, 62, '× 3', 'gros rouge')], [2, t(130, 96, '3x − 3y = 3', 'gros t2'), 0, -34]]],
    [7, 'On additionne la première et la nouvelle : 3y et −3y s\'annulent.', [[0.6, l(56, 106, 204, 106)], [1.6, t(130, 132, '5x = 15', 'gros t3')]]],
    [7, 'x = 3. On remplace dans x − y = 1 : 3 − y = 1, donc y = 2.', [[0.6, r(48, 146, 80, 34, 'aire') + t(88, 170, 'x = 3', 'gros')], [3, r(152, 146, 80, 34, 'aire') + t(192, 170, 'y = 2', 'gros')]]]),
  problemes: construit(
    [8, 'Un stylo à 200 F et des cahiers à 300 F. On a payé 1 700 F. Combien de cahiers ?', [[0, l(24, 26, 24, 50, 'c3 epais') + t(24, 72, '200 F', 'petit')], ...[0, 1, 2].map((i) => [1 + 0.4 * i, cahier(70 + 32 * i)]), [2.4, t(176, 46, '…', 'gros') + t(114, 72, '300 F chacun', 'petit')], [3.4, t(262, 46, '1 700 F', 'gros rouge')]]],
    [6, 'On donne un nom à ce qu\'on cherche : x cahiers.', [[0.8, t(114, 98, 'x cahiers', 'gras t1')]]],
    [6, 'Les cahiers coûtent 300x. Avec le stylo : 300x + 200.', [[0.6, t(108, 126, '300x', 'gros t1')], [2.4, t(166, 126, '+ 200', 'gros t3')]]],
    [5, 'En tout, on a payé 1 700 F : voilà l\'équation.', [[0.8, t(242, 126, '= 1 700', 'gros rouge')]]],
    [7, '300x = 1 500, donc x = 5. On répond par une phrase : 5 cahiers.', [[0.6, t(96, 168, '300x = 1 500', 'gras')], [2.4, r(190, 146, 88, 34, 'aire') + t(234, 170, 'x = 5', 'gros')]]]),
  'partage-segment': construit(
    [5, 'On veut placer M aux 3/5 du segment [AB].', [[0, l(40, 140, 280, 140) + pt(40, 140, 'A', -14, 6) + pt(280, 140, 'B', 14, 6)]]],
    [7, 'On trace une demi-droite, et on y reporte 5 longueurs égales au compas.', [[0.4, l(40, 140, 268, 20, 'tirets')], ...[1, 2, 3, 4, 5].map((i) => [1 + 0.6 * i, rond(...cran(i), 4, 'f2') + t(cran(i)[0] - 6, cran(i)[1] - 10, i, 'gras t2')])]],
    [5, 'On joint le dernier point, le 5, au point B.', [[0.6, l(...cran(5), 280, 140, 'c1 epais')]]],
    [6, 'On trace la parallèle qui passe par le point 3.', [[0.6, l(...cran(3), ...M, 'c1 epais'), 76, 0]]],
    [7, 'Elle coupe [AB] en M. Avec Thalès, AM = 3/5 de AB.', [[0.4, l(40, 140, ...M, 'c3 epais') + rond(...M, 6, 'main') + t(184, 164, 'M', 'gras rouge')], [1.6, t(100, 176, 'AM = 3/5 de AB', 'gras t3')]]]),

  thales: bouge({ k: 0.01 },
    [6, 'Un triangle ABC. La droite (MN) est parallèle à (BC).', { k: 0.5 }],
    [7, '5 sur 10, 4 sur 8, 6 sur 12 : c\'est la moitié, trois fois.', {}],
    [6, 'La droite monte : toutes les longueurs diminuent.', { k: 0.25 }],
    [7, 'Elle descend : tout grandit. Mais les trois barres restent égales.', { k: 0.8 }],
    [7, 'Donc AM / AB = AN / AC = MN / BC.', { k: 0.5 }]),
  'thales-papillon': bouge({ k: 0.01 },
    [6, 'Deux droites se croisent en A. Voilà les deux ailes du papillon.', { k: 0.5 }],
    [6, '(MN) est parallèle à (BC) : Thalès marche encore.', { k: 0.8 }],
    [7, 'L\'aile du haut est une copie de celle du bas, en plus petit.', { k: 0.4 }],
    [7, 'Donc AM / AB = AN / AC = MN / BC, comme dans un triangle.', { k: 0.5 }]),
  'vecteurs-chasles': bouge({ x: 0.1, y: 0.1 },
    [6, 'On va de A à B, en bleu. Puis de B à C, en violet.', { x: -3, y: 2 }],
    [6, 'Au total, on est allé de A à C, en vert.', {}],
    [6, 'On change le détour : B passe ailleurs.', { x: 3, y: -3 }],
    [6, 'L\'arrivée ne change pas : toujours de A à C.', { x: 1, y: 4 }],
    [7, `C'est la relation de Chasles : ${vec('AB')} + ${vec('BC')} = ${vec('AC')}.`, { x: -2, y: 3 }]),
  'relations-metriques': bouge({ x: 0.1 },
    [6, 'ABC est rectangle en A. La hauteur [AH] tombe sur [BC].', { x: 4 }],
    [7, 'Elle coupe BC en deux morceaux : BH = 4 et CH = 6.', {}],
    [7, 'AB² = BH × BC = 4 × 10 = 40. Et AC² = 6 × 10 = 60.', {}],
    [7, 'A bouge : quand BH grandit, AB grandit et AC diminue.', { x: 8 }],
    [7, 'À retenir : AB² = BH × BC, et AC² = CH × BC.', { x: 5 }]),
  'angles-figures': bouge({ a: 1 },
    [6, 'Quatre points sur un cercle. Regarde les angles A et C.', { a: 100 }],
    [6, 'B se déplace : l\'angle A grandit, l\'angle C diminue.', { a: 125 }],
    [6, 'Dans l\'autre sens, c\'est le contraire.', { a: 60 }],
    [7, 'Mais leur somme ne bouge pas : A + C = 180°.', { a: 110 }]),
  trigo: bouge({ g: 1, h: 0.1 },
    [6, 'Un triangle rectangle. L\'angle B mesure 40°.', { g: 40, h: 5 }],
    [7, 'On l\'agrandit. Les côtés changent, pas le cosinus ni le sinus.', { g: 40, h: 10 }],
    [6, 'On ouvre l\'angle : cette fois, ils changent.', { g: 70, h: 9 }],
    [6, 'Le cosinus diminue quand l\'angle grandit. Le sinus augmente.', { g: 30, h: 9 }],
    [7, 'cos B = adjacent / hypoténuse et sin B = opposé / hypoténuse.', { g: 40, h: 9 }]),
  'isometries-proprietes': bouge({ g: 3 },
    [6, 'Un triangle : ses côtés mesurent 3, 4 et 5.', {}],
    [6, 'On le tourne d\'un quart de tour. Ses côtés n\'ont pas changé.', { g: 90 }],
    [6, 'Un demi-tour : l\'angle droit est toujours droit.', { g: 180 }],
    [7, 'La figure bouge, mais longueurs, angles et aire restent pareils.', { g: 315 }]),
  solides: bouge({ n: 0.02 },
    [7, 'Un cône et un cylindre : même base, même hauteur.', {}],
    [6, 'On remplit le cône d\'eau et on le verse : 1 tiers.', { n: 1 }],
    [5, 'Une deuxième fois : 2 tiers.', { n: 2 }],
    [5, 'Une troisième fois : le cylindre est plein.', { n: 3 }],
    [7, 'Le cône, c\'est donc le cylindre divisé par 3 : π × r² × h / 3.', {}]),
  'solides-longueurs': bouge({ r: 0.1, h: 0.1 },
    [7, 'Dans ce cône se cache un triangle rectangle, en vert clair.', { r: 6, h: 8 }],
    [7, 'Ses côtés : le rayon 6, la hauteur 8 et la génératrice g.', {}],
    [7, 'Avec Pythagore : g² = 6² + 8² = 100, donc g = 10.', {}],
    [7, 'Si le cône change, on refait pareil : g² = r² + h².', { r: 7, h: 5 }]),
  'solides-section': bouge({ h: 0.1 },
    [7, 'Une pyramide de hauteur 10. Sa base est un carré de côté 10.', { h: 10 }],
    [6, 'On la coupe parallèlement à la base, à mi-hauteur.', { h: 5 }],
    [7, 'k = 5 / 10 = 0,5. Le côté est divisé par 2 : il vaut 5.', {}],
    [7, 'Mais l\'aire est multipliée par k² : 100 × 0,25 = 25.', {}],
    [7, 'Longueurs : × k. Aires : × k². Ne confonds pas !', { h: 3 }]),
};
