// Les 40 examens blancs de physique-chimie. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// En physique-chimie, il n'y a pas de 2nd tour : un sujet par an, et une session spéciale en 2018 et en 2019.
// À faire relire par un professeur de physique-chimie.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES_1 } from './annales1.js';
import { ANNALES_2 } from './annales2.js';

// Le barème officiel de ces sujets n'a pas été retrouvé en entier : la répartition des points est la nôtre.
export const POINTS_CHOISIS = ['pc-2020', 'pc-2019-2', 'pc-2018', 'pc-2018-2', 'pc-2017'];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `pc-${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Comme aux vrais sujets de 2017 à 2026 : mêmes notions, même format, avec d\'autres nombres.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets, au format le plus récent.'],
];
export const EXAMENS = [
  ...['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2019-2', '2018', '2018-2', '2017'].map((a) => ({ id: `pc-${a}`, type: 'annales', t: `D'après le BEPC ${a.slice(0, 4)}${a.endsWith('-2') ? ', session spéciale' : ''}` })),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(18, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const somme = (l) => l.reduce((t, x) => t + x.points, 0), points = (l) => `${String(somme(l)).replace('.', ',')} points`;
// D'abord la chimie, puis la physique, comme le jour du BEPC. Dans chaque moitié : le cours, puis les exercices.
const moitie = (nom, cours, exercices) => [
  { titre: `${nom} : le cours`, sous: `Réponds aux questions. ${points(cours)}.`, questions: cours },
  ...exercices.map((e, i) => ({ titre: e.titre ?? `${nom} : exercice${exercices.length > 1 ? ` ${i + 1}` : ''}`, sous: e.sous ?? points(e.questions), contexte: e.contexte, questions: e.questions })),
];
const SOURCES = Object.fromEntries(Object.entries({ ...ANNALES_1, ...ANNALES_2 }).map(([id, creer]) => [id, () => { const s = creer(); return [...moitie('Chimie', s.chimie, s.exosChimie), ...moitie('Physique', s.physique, s.exosPhysique)]; }]));
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
