import { bouge, construit } from '../maths/idees/films.js';
import { chemin, fleche, l, r, rond, t } from '../maths/idees/traits.js';
import { femme } from './figures.js';

// Les chapitres de SVT qui se regardent avant de se toucher.
const G = (x, y) => rond(x, y, 11, 'f1') + t(x, y + 5, 'G', 'petit blanc'); // un glucose
const lien = (x, y) => l(x + 11, y, x + 19, y, 'trait epais');
const boite = (x, y, nom, c) => r(x, y, 84, 32, c) + t(x + 42, y + 21, nom, 'blanc');
const cavite = (x, y, nom, c) => r(x, y, 38, 28, c) + t(x + 19, y + 20, nom, 'gras blanc');
const scene = [0, `<g class="fig" transform="translate(32 0) scale(.8)">${femme.dedans}</g>`];
const sp = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" class="f1"/>` + chemin(`M${x - 5} ${y}q-4 5 -8 1t-8 2`, 'c1');
const ovule = (x, y) => rond(x, y, 9, 'f2') + rond(x + 2, y - 1, 3, 'surligne');
const oeuf = (x, y) => [[-5, -4], [5, -4], [-5, 5], [5, 5]].map(([a, b]) => rond(x + a, y + b, 5.5, 'f3')).join('');

export const FILMS_SVT = {
  'svt-digestion': construit(
    [6, 'Le tô contient de l\'amidon : une longue chaîne de glucoses.', [0, 1, 2, 3, 4, 5].map((i) => [0.3 * i, G(85 + 30 * i, 44) + (i < 5 ? lien(85 + 30 * i, 44) : '')])],
    [6, 'La paroi de l\'intestin a de tout petits passages.', [[0.5, [20, 88, 156, 224, 292].map((x) => r(x - 24, 128, 40, 12, 'f3')).join('')], [1.4, t(160, 164, 'sang', 'gras rouge') + l(8, 176, 312, 176, 'rougetrait')]]],
    [6, 'La chaîne est trop grosse : elle ne peut pas passer.', [[1, t(160, 100, 'trop gros !', 'gras rouge')]]],
    [7, 'Les enzymes coupent la chaîne : c\'est la digestion.', [...[0, 1, 2, 3, 4, 5].map((i) => [0, G([44, 76, 124, 180, 226, 270][i], [44, 70, 40, 66, 38, 70][i]), 85 + 30 * i - [44, 76, 124, 180, 226, 270][i], 44 - [44, 70, 40, 66, 38, 70][i]]), [2.4, t(160, 108, 'des glucoses seuls', 'gras t1')], [0, [20, 88, 156, 224, 292].map((x) => r(x - 24, 128, 40, 12, 'f3')).join('') + t(160, 164, 'sang', 'gras rouge') + l(8, 176, 312, 176, 'rougetrait')]], true],
    [7, 'Les petits glucoses passent dans le sang : c\'est l\'absorption.', [[0, [20, 88, 156, 224, 292].map((x) => r(x - 24, 128, 40, 12, 'f3')).join('') + l(8, 186, 312, 186, 'rougetrait')], ...[50, 118, 186, 254].map((x, i) => [0.4 + 0.7 * i, G(x, 164), 0, -86]), [3.6, t(160, 60, 'absorption', 'gros t3')]], true]),
  'svt-coeur': construit(
    [6, 'Le cœur a deux côtés. À droite, le sang est pauvre en dioxygène.', [[0, cavite(110, 66, 'OD', 'f1') + cavite(110, 98, 'VD', 'f1')], [1.2, cavite(172, 66, 'OG', 'f2') + cavite(172, 98, 'VG', 'f2')]]],
    [7, 'Le côté droit envoie le sang aux poumons. Il y prend du dioxygène.', [[0.4, boite(118, 6, 'poumons', 'f3')], [1.4, l(110, 112, 66, 112, 'c1 epais') + l(66, 112, 66, 22, 'c1 epais') + fleche(66, 22, 116, 22, 'c1')]]],
    [6, 'Le sang revient dans l\'oreillette gauche.', [[0.8, l(202, 22, 254, 22, 'c2 epais') + l(254, 22, 254, 80, 'c2 epais') + fleche(254, 80, 212, 80, 'c2')], [2, t(284, 50, 'riche', 'petit t2')]]],
    [7, 'Le ventricule gauche l\'envoie par l\'aorte à tous les organes.', [[0.4, boite(118, 152, 'organes', 'f3')], [1.4, l(210, 112, 254, 112, 'c2 epais') + l(254, 112, 254, 168, 'c2 epais') + fleche(254, 168, 204, 168, 'c2')], [2.4, t(284, 146, 'aorte', 'petit t2')]]],
    [7, 'Le sang pauvre revient à droite. Et tout recommence.', [[0.8, l(118, 168, 36, 168, 'c1 epais') + l(36, 168, 36, 80, 'c1 epais') + fleche(36, 80, 108, 80, 'c1')], [2.2, t(62, 186, 'pauvre', 'petit t1')]]]),
  'svt-reproduction': construit(
    [6, 'L\'ovaire libère un ovule : c\'est l\'ovulation.', [scene, [0.8, ovule(256, 54), -18, 20], [2, t(262, 116, 'ovulation', 'gras t2')]]],
    [7, 'Il entre dans la trompe. Les spermatozoïdes montent de l\'utérus.', [scene, [0, ovule(232, 31), 24, 23], ...[[200, 46], [210, 38], [192, 54]].map(([x, y], i) => [0.8 + 0.6 * i, sp(x, y), -36, 50]), [2.4, t(254, 116, 'dans la trompe', 'gras t1')]], true],
    [6, 'Un seul entre dans l\'ovule : c\'est la fécondation.', [scene, [0, ovule(232, 31)], [0.6, sp(224, 32), -20, 12], [2, t(262, 116, 'fécondation', 'gras t3')]], true],
    [7, 'L\'œuf se divise et descend vers l\'utérus.', [scene, [0, oeuf(196, 52), 36, -21], [1.4, t(262, 116, 'l\'œuf descend', 'gras t3')]], true],
    [7, 'Il se fixe dans la paroi de l\'utérus : c\'est la nidation.', [scene, [0, oeuf(146, 74), 50, -22], [2.4, t(262, 116, 'nidation', 'gras t3')]], true]),
  'svt-muscle': bouge({ a: 2 },
    [6, 'Le bras est tendu : le triceps est court et gros.', { a: 0 }],
    [6, 'Le biceps se contracte. Il devient court et gros.', { a: 130 }],
    [6, 'Pendant ce temps, le triceps se relâche.', { a: 130 }],
    [7, 'Pour tendre le bras, c\'est l\'inverse : ils sont antagonistes.', { a: 0 }]),
  'svt-poumons': bouge({ V: 0.05 },
    [6, 'Tu respires sans y penser : 0,5 L entre.', { V: 3.5 }],
    [6, 'Tu souffles normalement : ce 0,5 L ressort.', { V: 3 }],
    [6, 'Tu inspires à fond : l\'air complémentaire entre.', { V: 5 }],
    [6, 'Tu souffles à fond : l\'air de réserve sort.', { V: 1.5 }],
    [7, 'Il reste 1,5 L : les poumons ne se vident jamais.', { V: 1.5 }]),
};
