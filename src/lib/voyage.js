// Mon Tour du Faso : chaque partie d'une matière est un lieu du Burkina. Le défi réussi donne sa carte postale.
import { MATIERES } from '../matieres/liste.js';
import { MEMO_VIDE, parcours } from './parcours.js';

// Dans l'ordre du voyage : [nom, longitude, latitude, titre de la carte, ce qu'il faut savoir].
export const LIEUX = {
  banfora: ['Banfora', -4.76, 10.63, 'Les cascades', 'Près de Banfora, l\'eau saute de rocher en rocher : ce sont les cascades de Karfiguéla.'],
  sindou: ['Sindou', -5.17, 10.67, 'Les pics', 'L\'eau et le vent ont taillé ces aiguilles de grès, pendant des millions d\'années.'],
  bobo: ['Bobo-Dioulasso', -4.29, 11.18, 'La grande mosquée', 'Elle est en banco : de la terre et de la paille. Les bois qui dépassent servent d\'échelle pour la réparer.'],
  bala: ['Bala', -4.15, 11.57, 'La mare aux hippopotames', 'Des hippopotames vivent dans cette mare. Elle est protégée, avec la forêt autour.'],
  dedougou: ['Dédougou', -3.46, 12.46, 'Les masques', 'Tous les deux ans, des masques de plusieurs pays dansent ici : c\'est le FESTIMA.'],
  sabou: ['Sabou', -2.23, 12.06, 'Les crocodiles sacrés', 'Ici, les crocodiles sont sacrés. Personne n\'a le droit de leur faire du mal.'],
  loropeni: ['Loropéni', -3.58, 10.25, 'Les ruines', 'Ces grands murs de pierre sont le premier site du pays inscrit au patrimoine mondial, en 2009.'],
  gaoua: ['Gaoua', -3.13, 10.42, 'Les maisons lobi', 'En pays lobi, la maison de terre ressemble à un petit château fort : elle protégeait la famille.'],
  nazinga: ['Nazinga', -1.6, 11.15, 'Les éléphants', 'Dans cette réserve, au sud du pays, les éléphants vivent en liberté.'],
  tiebele: ['Tiébélé', -0.97, 11.1, 'Les maisons peintes', 'En pays kasséna, ce sont les femmes qui peignent les murs. Chaque dessin a un sens.'],
  bagre: ['Bagré', -0.55, 11.47, 'Le barrage', 'Il retient l\'eau du Nakambé. Il donne de l\'électricité et arrose les rizières.'],
  arly: ['Arly', 1.45, 11.55, 'Les lions', 'Le parc d\'Arly, à l\'est, abrite des lions. Il touche de grands parcs du Bénin et du Niger.'],
  gobnangou: ['Gobnangou', 1.79, 12.05, 'Les falaises', 'Une longue falaise de grès, à l\'est du pays. Des villages se sont installés à ses pieds.'],
  fada: ['Fada N\'Gourma', 0.36, 12.06, 'Le royaume du Gourma', 'Fada est la capitale du Gourma, le royaume des Gourmantché.'],
  kaya: ['Kaya', -1.08, 13.09, 'Le cuir', 'Les artisans de Kaya sont connus pour le cuir : des sacs, des sandales, des poufs.'],
  bani: ['Bani', -0.17, 13.72, 'Les sept mosquées', 'Sept mosquées de terre : la grande est au village, les autres sont sur les collines.'],
  gorom: ['Gorom-Gorom', -0.23, 14.44, 'Le grand marché', 'Au nord, éleveurs et commerçants se retrouvent chaque semaine à ce grand marché.'],
  oursi: ['Oursi', -0.47, 14.67, 'La mare et les dunes', 'Le sable et l\'eau, côte à côte. Beaucoup d\'oiseaux s\'arrêtent à la mare d\'Oursi.'],
  ouahigouya: ['Ouahigouya', -2.42, 13.58, 'Le royaume du Yatenga', 'Ouahigouya est l\'ancienne capitale du Yatenga, un grand royaume moaga du nord.'],
  ouaga: ['Ouagadougou', -1.52, 12.37, 'L\'arrivée', 'La capitale, et la ville du FESPACO, le grand festival du cinéma africain. Tu as fini le Tour !'],
};
export const ARRIVEE = 'ouaga';
// La route de chaque matière, une étape par partie. Toutes finissent à Ouagadougou.
export const TRAJETS = {
  maths: Object.keys(LIEUX).filter((x) => x !== ARRIVEE),
  pc: ['sindou', 'banfora', 'bobo', 'bala', 'dedougou', 'sabou'],
  svt: ['loropeni', 'gaoua', 'nazinga', 'tiebele', 'bagre', 'arly', 'fada'],
  francais: ['gobnangou', 'fada', 'kaya', 'bani', 'gorom', 'oursi', 'ouahigouya'],
  hg: ['banfora', 'bobo', 'loropeni', 'gaoua', 'nazinga', 'tiebele', 'bagre'],
  anglais: ['oursi', 'gorom', 'bani', 'kaya', 'ouahigouya', 'dedougou'],
};
export const lieuDe = (m, partie) => TRAJETS[m.id][m.rangs[partie] ?? partie] ?? ARRIVEE;

/* L'album : pour chaque lieu, qui l'a donné et qui peut encore le donner.
   { cartes: [{ id, gagnes: [{ m, partie }], reste: [{ m, partie }] }], gagnees, chemins: { matière: parcours } } */
export function voyage(journal, memo = MEMO_VIDE) {
  const chemins = {}, cartes = Object.keys(LIEUX).map((id) => ({ id, gagnes: [], reste: [] })), de = Object.fromEntries(cartes.map((c) => [c.id, c]));
  for (const m of MATIERES) {
    const p = chemins[m.id] = parcours(m, journal, memo);
    for (const x of p.parties) de[lieuDe(m, x.n)][x.finie ? 'gagnes' : 'reste'].push({ m, partie: x });
    de[ARRIVEE][p.finis === p.pas.length ? 'gagnes' : 'reste'].push({ m, partie: null });
  }
  return { cartes, chemins, gagnees: cartes.filter((c) => c.gagnes.length).length };
}

// Le contour du pays, simplifié, puis un point de la carte pour chaque lieu.
const TOUR = [[-2.83, 9.64], [-3.51, 9.9], [-3.98, 9.86], [-4.33, 9.61], [-4.78, 9.82], [-4.95, 10.15], [-5.4, 10.37], [-5.47, 10.95], [-5.2, 11.38], [-5.22, 11.71], [-4.43, 12.54], [-4.28, 13.23], [-4.01, 13.47], [-3.52, 13.34], [-3.1, 13.54], [-2.97, 13.8], [-2.19, 14.25], [-2, 14.56], [-1.07, 14.97], [-0.52, 15.12], [-0.27, 14.92], [0.37, 14.93], [0.3, 14.44], [0.43, 13.99], [0.99, 13.34], [1.02, 12.85], [2.18, 12.63], [2.15, 11.94], [1.94, 11.64], [1.45, 11.55], [1.24, 11.11], [0.9, 11], [0.02, 11.02], [-0.44, 11.1], [-0.76, 10.94], [-1.2, 11.01], [-2.94, 10.96], [-2.96, 10.4]];
export const CARTE = [416, 306];
const point = ([x, y]) => [Math.round((x + 5.7) * 516) / 10, Math.round((15.3 - y) * 525) / 10];
export const CONTOUR = `M${TOUR.map((p) => point(p).join(' ')).join('L')}Z`;
export const situer = (id) => point(LIEUX[id].slice(1, 3));
