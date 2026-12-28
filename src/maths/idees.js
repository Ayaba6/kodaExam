import { rt } from './outils.js';

// L'idée d'une leçon, racontée par un dessin animé. Trois leçons à l'essai, trois styles.
// Une phrase : « d » = sa durée en secondes, « mots » = [seconde où le morceau apparaît, morceau].
// Le dessin de chaque leçon est dans src/composants/Idee.jsx, réglé sur les mêmes secondes.
export const IDEES = {
  // Style 1 : le dessin se construit.
  racines: {
    resume: '49 petits carreaux se rangent en un grand carré de 7 carreaux de côté.',
    phrases: [
      { d: 5.5, mots: [[0, 'Voici 49 petits carreaux.'], [2.8, 'Peut-on en faire un grand carré ?']] },
      { d: 5.5, mots: [[0, 'On les range.'], [3.6, 'Oui, le carré est complet !']] },
      { d: 8, mots: [[0, 'On compte un côté :'], [3.4, '<b>7 carreaux</b>.'], [5, 'Et 7 × 7 = 49.']] },
      { d: 7, mots: [[0, `Donc ${rt(49)} = <b>7</b>.`], [2.4, 'La racine carrée de 49, c\'est le côté du carré.']] },
      { d: 8, mots: [[0, 'Retiens :'], [0.8, `${rt('a')} est le nombre positif`], [2.8, 'dont le carré est a.']] },
    ],
  },
  // Style 2 : le dessin bouge et les nombres suivent.
  thales: {
    resume: 'La droite (MN) glisse dans le triangle ABC en restant parallèle à (BC). Les trois rapports restent égaux.',
    phrases: [
      { d: 6.5, mots: [[0, 'Voici un triangle ABC.'], [2.2, 'M est sur [AB]'], [3.6, 'et N est sur [AC].']] },
      { d: 5, mots: [[0, 'La droite (MN)'], [1.4, 'est <b>parallèle</b> à (BC).']] },
      { d: 9, mots: [[0, 'On compare les longueurs :'], [1.6, '5 / 10,'], [3, '4 / 8'], [4.4, 'et 6 / 12.'], [6, 'C\'est la moitié, trois fois.']] },
      { d: 10, mots: [[0, 'La droite glisse.'], [2, 'Les longueurs changent,'], [4.2, 'mais les trois rapports <b>restent égaux</b>.']] },
      { d: 8, mots: [[0, 'Retiens : si (MN) // (BC), alors'], [2.4, 'AM / AB = AN / AC = MN / BC.']] },
    ],
  },
  // Style 3 : une courte animation, puis l'élève touche.
  absolue: {
    resume: 'Sur une droite graduée, 5 et −5 sont tous les deux à 5 pas de 0.',
    phrases: [
      { d: 7, mots: [[0, 'On part de 0 et on va à 5.'], [4.4, 'Il y a <b>5 pas</b>.']] },
      { d: 7, mots: [[0, 'On repart de 0 et on va à −5.'], [4.4, 'Il y a aussi <b>5 pas</b>.']] },
      { d: 7.5, mots: [[0, 'La valeur absolue, c\'est cette distance à 0.'], [3.2, '|5| = 5'], [4.4, 'et |−5| = 5.']] },
      { d: 6, mots: [[0, 'Retiens : une distance n\'est jamais négative.'], [2.8, 'Une valeur absolue non plus.']] },
    ],
  },
};

// Racines : la place d'un carreau quand il est en vrac, puis quand il est rangé dans le carré de 7 sur 7.
export const CARREAUX = Array.from({ length: 49 }, (_, i) => ({
  vrac: [13 + 23 * (i % 13), 52 + 23 * Math.floor(i / 13)],
  range: [52 + 20 * (i % 7), 34 + 20 * Math.floor(i / 7)],
}));

// Thalès : AB = 10, AC = 8, BC = 12, dessinés à la même échelle.
export const TRIANGLE = { A: [139.5, 45.6], B: [12, 158], C: [216, 158], AB: 10, AC: 8, BC: 12 };
export const sur = ([x, y], [u, v], k) => [x + (u - x) * k, y + (v - y) * k];
// Les nombres affichés avancent par pas de 0,05 : ils tombent toujours juste.
export const mesures = (k) => {
  const p = Math.round(k * 20) / 20, r = (x) => Math.round(x * 100) / 100;
  return { k: p, AM: r(10 * p), AN: r(8 * p), MN: r(12 * p) };
};
