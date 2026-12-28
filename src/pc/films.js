import { bouge, construit } from '../maths/idees/films.js';
import { chemin, l, r, rond, t } from '../maths/idees/traits.js';

// Les chapitres de physique-chimie qui se regardent avant de se toucher.
const atome = (x, y, nom, c, R = 15) => rond(x, y, R, c) + t(x, y + 6, nom, c === 'case' ? '' : 'gras blanc');
const C = (x, y) => atome(x, y, 'C', 'f1'), H = (x, y) => atome(x, y, 'H', 'case', 11), O = (x, y) => atome(x, y, 'O', 'f2');
const ch4 = (x, y) => H(x - 19, y - 17) + H(x + 19, y - 17) + H(x - 19, y + 17) + H(x + 19, y + 17) + C(x, y);
const o2 = (x, y) => O(x - 12, y) + O(x + 12, y), co2 = (x, y) => O(x - 24, y) + O(x + 24, y) + C(x, y), h2o = (x, y) => H(x - 17, y + 13) + H(x + 17, y + 13) + O(x, y);
const res = (x, y, nom, c) => r(x, y, 56, 24, c) + t(x + 28, y + 17, nom, 'blanc');
const ion = (x, y, nom, c) => r(x, y, 60, 32, c) + t(x + 30, y + 22, nom, 'gras blanc');
const cu = (x, y) => atome(x, y, 'Cu', 'f1', 19);

export const FILMS_PC = {
  'pc-associations': construit(
    [6, 'En série : un seul chemin. Le courant traverse les deux résistances.', [[0, l(20, 40, 300, 40)], [0.6, res(70, 28, '6 Ω', 'f1')], [1.2, res(180, 28, '3 Ω', 'f2')]]],
    [5, 'Les obstacles s\'ajoutent : 6 + 3 = 9 Ω.', [[0.8, t(160, 78, '6 + 3 = 9 Ω', 'gros t1')]]],
    [7, 'En dérivation : deux chemins. Une partie du courant passe de chaque côté.', [[0.4, l(20, 136, 60, 136) + chemin('M60 108H188V164H60Z') + l(188, 136, 206, 136)], [1.4, res(96, 96, '6 Ω', 'f1')], [2, res(96, 152, '3 Ω', 'f2')]]],
    [6, 'Avec deux chemins, le courant passe mieux : R est plus petite.', [[1, t(264, 122, '6 × 3', 'gras') + l(236, 130, 292, 130) + t(264, 150, '6 + 3', 'gras')]]],
    [5, '18 / 9 = 2 Ω : moins que 3 Ω.', [[0.6, t(264, 180, '= 2 Ω', 'gros t3')]]]),
  'pc-chimie': construit(
    [6, 'Le méthane brûle avec le dioxygène. Comptons les atomes.', [[0, ch4(32, 46) + t(71, 52, '+', 'gros')], [0.6, o2(107, 46)], [1.2, t(150, 52, '→', 'gros')], [1.8, co2(206, 46) + t(253, 52, '+', 'gros') + h2o(289, 42)]]],
    [6, 'Les H : 4 à gauche, mais seulement 2 à droite.', [[0.8, t(32, 98, '4 H', 'gras')], [1.8, t(289, 88, '2 H', 'gras')]]],
    [6, 'On ajoute une molécule d\'eau : 4 H de chaque côté.', [[0.8, h2o(289, 112), 0, 50], [2.6, t(243, 124, '4 H', 'gras t3')]]],
    [6, 'Les O : 4 à droite, donc il faut 2 O₂ à gauche.', [[1, o2(107, 104), 0, 50], [2.8, t(107, 138, '4 O', 'gras t3') + t(200, 88, '4 O', 'gras t3')]]],
    [6, 'Tout est égal : CH₄ + 2 O₂ → CO₂ + 2 H₂O.', [[0.6, r(28, 150, 264, 34, 'aire') + t(160, 174, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'gras')]]]),
  'pc-ions': construit(
    [6, 'Un atome de cuivre est neutre : autant de + que de −.', [[0, rond(60, 50, 30, 'f1') + t(60, 57, 'Cu', 'gros blanc')], [1, t(60, 104, 'neutre', '')]]],
    [7, 'Il perd 2 électrons. Il lui manque deux « − » : il devient Cu²⁺.', [[0.6, rond(116, 34, 9, 'f2') + t(116, 39, '−', 'gras blanc'), -40, 10], [1.2, rond(116, 66, 9, 'f2') + t(116, 71, '−', 'gras blanc'), -40, -10], [2.6, t(152, 57, '→', 'gros') + rond(210, 50, 30, 'f1') + t(210, 57, 'Cu²⁺', 'gras blanc')], [3.4, t(210, 104, '2 charges +', 'gras t1')]]],
    [6, 'Un ion chlorure Cl⁻ porte une seule charge −.', [[0.6, ion(30, 128, 'Cu²⁺', 'f1')], [1.6, t(108, 151, '+', 'gros') + ion(128, 128, 'Cl⁻', 'f2')]]],
    [6, 'Il en faut donc deux pour que tout soit neutre.', [[0.8, ion(194, 128, 'Cl⁻', 'f2'), 60, 0], [2.4, t(160, 184, '2 + et 2 − : (Cu²⁺ + 2 Cl⁻)', 'gras t3')]]]),
  'pc-oxydation': construit(
    [6, 'L\'oxyde de cuivre CuO contient de l\'oxygène. Le carbone C, non.', [[0, cu(48, 40) + O(82, 40) + cu(48, 96) + O(82, 96)], [1, atome(210, 68, 'C', 'f3', 19)], [1.4, t(60, 136, '2 CuO', 'gras') + t(210, 136, 'C', 'gras')]]],
    [6, 'On chauffe : les atomes O quittent le cuivre pour le carbone.', [[0, cu(48, 40) + cu(48, 96) + atome(210, 68, 'C', 'f3', 19), 0, 0], [0.8, O(176, 68), -94, -28], [1.6, O(244, 68), -162, 28], [3.4, t(48, 136, '2 Cu', 'gras') + t(210, 136, 'CO₂', 'gras')]], true],
    [7, 'CuO a donné son oxygène : c\'est l\'oxydant. Il est réduit.', [[1, t(20, 160, 'CuO donne O : oxydant', 'gras t1', 'start')]]],
    [7, 'Le carbone a pris l\'oxygène : c\'est le réducteur. Il est oxydé.', [[1, t(20, 183, 'C prend O : réducteur', 'gras t3', 'start')]]]),

  'pc-poulies': bouge({ h: 0.05 },
    [6, 'Deux caisses de 500 N. À gauche, une poulie fixe.', {}],
    [7, 'À droite, la poulie mobile : la caisse est portée par deux brins.', {}],
    [7, 'On monte les caisses. À droite, on tire deux fois plus de corde.', { h: 3 }],
    [7, 'Mais on tire avec deux fois moins de force : 250 N au lieu de 500 N.', {}],
    [6, 'Le travail est le même : 500 × 3 = 250 × 6.', {}]),
  'pc-mecanique': bouge({ h: 0.1 },
    [6, 'Une balle de 2 kg à 5 m du sol. Elle ne bouge pas.', {}],
    [6, 'Toute son énergie est en hauteur : Ep = 2 × 10 × 5 = 100 J.', {}],
    [7, 'Elle tombe : Ep diminue, et l\'énergie de mouvement Ec augmente.', { h: 2 }],
    [6, 'Au ras du sol, tout est devenu du mouvement.', { h: 0 }],
    [6, 'Le total n\'a jamais changé : 100 J.', { h: 5 }]),
  'pc-moteur': bouge({ c: 0.05 },
    [7, '1er temps, admission. Le piston descend, les gaz frais entrent.', { c: 0.95 }],
    [7, '2e temps, compression. Tout est fermé, le piston serre les gaz.', { c: 1.95 }],
    [7, '3e temps, explosion. L\'étincelle ! Les gaz poussent le piston.', { c: 2.95 }],
    [7, '4e temps, échappement. Le piston chasse les gaz brûlés.', { c: 4 }]),
  'pc-electrolyse': bouge({ k: 0.05 },
    [6, 'Un objet à recouvrir de cuivre. On le relie à la borne −.', {}],
    [7, 'À la borne +, une plaque de cuivre : c\'est l\'anode.', {}],
    [7, 'Le courant passe : le cuivre part dans l\'eau, en ions Cu²⁺.', { k: 4 }],
    [7, 'Les ions vont vers l\'objet et redeviennent du métal.', { k: 9 }],
    [6, 'L\'anode maigrit, et l\'objet se couvre de cuivre.', {}]),
  'pc-eau': bouge({ o: 0.5 },
    [6, 'Deux tubes pleins d\'eau. On fait passer le courant.', {}],
    [6, 'Des gaz montent et poussent l\'eau vers le bas.', { o: 15 }],
    [7, 'Le dihydrogène, à la cathode, monte deux fois plus vite.', { o: 30 }],
    [6, 'Ici, 60 cm³ d\'un côté et 30 cm³ de l\'autre.', {}],
    [6, 'Toujours 2 pour 1, comme dans la formule H₂O.', { o: 40 }]),
  'pc-lentilles': bouge({ f: 1 },
    [6, 'La lumière arrive tout droit sur une lentille convergente.', {}],
    [6, 'Les rayons se croisent en un point : le foyer image F′.', {}],
    [7, 'Une lentille plus bombée dévie plus : le foyer se rapproche.', { f: 10 }],
    [6, 'f = 0,1 m, donc C = 1 / 0,1 = 10 δ.', {}],
    [7, 'Une lentille plus plate : le foyer s\'éloigne, C diminue.', { f: 50 }]),
  'pc-lumiere': bouge({ i: 1 },
    [6, 'Un rayon arrive sur un miroir, en bleu. Il repart, en violet.', {}],
    [7, 'La normale est la ligne perpendiculaire au miroir, en pointillés.', {}],
    [6, 'On penche le rayon : les deux angles grandissent ensemble.', { i: 70 }],
    [6, 'On le redresse : ils restent égaux.', { i: 30 }],
    [7, 'Donc r = i. On mesure toujours depuis la normale.', { i: 45 }]),
};
