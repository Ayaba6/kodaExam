import { bouge, construit } from '../maths/idees/films.js';
import { chemin, fleche, l, r, rond, t } from '../maths/idees/traits.js';
import { BURKINA, morceaux, placer } from './cartes.js';

// Les chapitres d'histoire-géographie qui se regardent avant de se toucher.
const pays = (x, y, nom, c) => r(x, y, 92, 28, c) + t(x + 46, y + 20, nom, 'petit blanc');
const carte = (g) => placer(g, 60, 34, 0.62);
const an = (texte, c = 't1') => t(160, 28, texte, `gros ${c}`);
const case1 = (x, y, h) => r(x, y, 60, 60, 'aire') + Array.from({ length: h }, (_, i) => rond(x + 12 + 12 * (i % 4), y + 12 + 12 * Math.floor(i / 4), 4, 'point')).join('');

export const FILMS_HG = {
  'hg-guerre1': construit(
    [6, 'En 1914, l\'Europe est coupée en deux camps.', [[0, t(70, 24, 'Triple Alliance', 'gras t2') + pays(24, 38, 'Allemagne', 'f2')], [0.8, pays(24, 78, 'Autriche', 'f2') + pays(24, 118, 'Italie', 'f2')], [2, t(250, 24, 'Triple Entente', 'gras t1') + pays(204, 38, 'Russie', 'f1')], [2.7, pays(204, 78, 'France', 'f1')], [3.4, pays(204, 118, 'Royaume-Uni', 'f1')]]],
    [7, 'Le 28 juin, l\'archiduc d\'Autriche est tué à Sarajevo par un Serbe de Bosnie.', [[1, rond(160, 158, 13, 'surligne') + t(160, 163, '!', 'gras rouge') + t(160, 186, 'Sarajevo', 'petit rouge')]]],
    [6, 'L\'Autriche attaque la Serbie. La Russie défend la Serbie.', [[0.6, r(128, 116, 64, 26, 'f3') + t(160, 134, 'Serbie', 'petit blanc') + fleche(118, 96, 134, 114, 'c2')], [2.6, fleche(202, 60, 180, 114, 'c1')]]],
    [6, 'Alors l\'Allemagne déclare la guerre à la Russie et à la France.', [[0.8, fleche(118, 46, 202, 46, 'c2')], [2.4, fleche(118, 52, 202, 86, 'c2')]]],
    [6.5, 'Puis le Royaume-Uni entre en guerre. Chaque allié entraîne l\'autre.', [[1, fleche(202, 122, 118, 62, 'c1')]]]),
  'hg-crise1929': bouge({ k: 0.05 },
    [6, 'En 1929, les usines américaines produisent trop.', { k: 0 }],
    [6, 'Le 24 octobre, la Bourse s\'effondre : c\'est le jeudi noir.', { k: 1 }],
    [6, 'Les banques perdent leur argent. Beaucoup ferment.', { k: 2 }],
    [6, 'Sans crédit et sans clients, les usines ferment aussi.', { k: 3 }],
    [6, 'Des millions d\'ouvriers perdent leur travail.', { k: 4 }],
    [5.5, 'La misère aide les partis extrêmes à monter.', { k: 5 }]),
  'hg-francophone': bouge({ k: 1 },
    [6, 'En 1944, la France promet des réformes à Brazzaville.', { k: 0 }],
    [6, 'En 1946, l\'Union française. Mais les colonies restent.', { k: 1 }],
    [6, 'En 1956, la loi-cadre : un gouvernement par territoire.', { k: 2 }],
    [6, 'En 1958, la Guinée vote non. Elle est libre tout de suite.', { k: 3 }],
    [6, 'En 1960, presque tous les autres pays sont libres.', { k: 4 }]),
  'hg-hautevolta': construit(
    [6, 'Le 1er mars 1919, la France crée la colonie de Haute-Volta.', [[0, an('1919')], [0.6, carte(BURKINA)]]],
    [7, 'Le 5 septembre 1932, elle la supprime et la coupe en trois.', [[-1, an('1932', 'rouge')], [0.6, carte(morceaux.ci), 18, -12], [1, carte(morceaux.ml), 14, 14], [1.4, carte(morceaux.ne), -20, 4]], true],
    [7, 'Les morceaux vont à la Côte d\'Ivoire, au Soudan français et au Niger.', [[0.8, t(76, 174, 'Côte d\'Ivoire', 'petit t3')], [2.2, t(74, 62, 'Soudan français', 'petit t2')], [3.6, t(272, 92, 'Niger', 'petit t1')]]],
    [6, 'Le 4 septembre 1947, la Haute-Volta est rétablie.', [[-1, an('1947')], [0.6, carte(BURKINA)]], true],
    [7, 'Le 5 août 1960, elle est indépendante. En 1984, elle devient le Burkina Faso.', [[-1, carte(BURKINA)], [0.8, an('1960 : libre', 't3')], [3.4, t(160, 182, '1984 : Burkina Faso', 'gras t3')]], true]),
  'hg-population': construit(
    [6, 'Voici deux villages. Chacun a 12 familles.', [[0, case1(40, 50, 12)], [1.4, case1(196, 50, 12)]]],
    [6, 'Le premier tient sur 1 km². Le second s\'étale sur 2 km².', [[1, t(70, 130, '1 km²', 'gras')], [2.4, r(256, 50, 60, 60, 'aire') + t(256, 130, '2 km²', 'gras')]]],
    [6.5, 'Même nombre de gens, mais on est plus serré dans le premier.', [[1.2, t(70, 32, 'serré', 'gras rouge')], [2.2, t(256, 32, 'au large', 'gras t3')]]],
    [7, 'La densité dit cela : on divise les habitants par la superficie.', [[1.2, t(70, 154, '12 / 1 = 12', 'gras t1')], [2.8, t(256, 154, '12 / 2 = 6', 'gras t1')], [4, t(160, 182, 'densité = habitants / superficie', 'petit')]]]),
  'hg-echelle': construit(
    [6, 'Sur la carte, deux villes sont à 3 cm l\'une de l\'autre.', [[0, r(10, 34, 300, 60, 'aire')], [0.8, rond(60, 60, 6, 'f2') + t(60, 84, 'A', 'gras')], [1.4, rond(180, 60, 6, 'f2') + t(180, 84, 'B', 'gras')], [2.2, l(66, 60, 174, 60, 'c1 epais') + [100, 140].map((x) => l(x, 53, x, 67, 'c1')).join('') + t(120, 50, '3 cm', 'petit')]]],
    [6, 'L\'échelle est 1/1 000 000. On enlève cinq zéros.', [[0.4, t(160, 24, 'échelle 1/1 000 000', 'gras t1')], [2, t(160, 134, '1 000 000 cm = 10 km', 'gras')]]],
    [6, 'Donc 1 cm sur la carte représente 10 km en vrai.', [[1, [80, 120, 160].map((x) => t(x, 110, '10', 'petit t3')).join('')]]],
    [6, 'On multiplie : 3 fois 10, cela fait 30 km.', [[1, t(160, 162, '3 × 10 = 30 km', 'gros t3') + chemin('M90 170H230', 'c3')]]]),
};
