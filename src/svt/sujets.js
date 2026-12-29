// Les 40 examens blancs de SVT. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// Le BEPC a donné deux sujets en 2017, 2018 et 2019. Ceux de 2020 et de 2025 n'ont pas été retrouvés (docs/programme-svt-3e.md).
// À faire relire par un professeur de SVT.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES_1 } from './annales1.js';
import { ANNALES_2 } from './annales2.js';
import { KODAEXAM_1 } from './kodaexam1.js';
import { KODAEXAM_2 } from './kodaexam2.js';

// Les années passées ont les questions, les choix, l'ordre, les nombres et les réponses du vrai sujet. Les phrases et les corrections sont les nôtres.
// En 2017, les points ne sont pas écrits en entier sur les feuilles retrouvées : la répartition est la nôtre.
export const POINTS_CHOISIS = ['svt-2017', 'svt-2017-2'];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `svt-${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Les vraies questions et les vraies réponses, de 2017 à 2026, pour vérifier avec ta feuille. Il manque 2020 et 2025.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets KodaExam', 'Nos propres sujets, au format le plus récent.'],
];
// Ce que l'élève doit savoir quand il compare avec sa feuille.
const DESSIN = 'Nous avons refait le dessin à annoter : il peut avoir moins de légendes que le tien.';
const AVIS = {
  'svt-2017-2': 'Exercice IV, question 2 b : nous répondons « le bol alimentaire ». Si ton professeur attend le sucre formé, c\'est le maltose.',
  'svt-2018-2': DESSIN, 'svt-2019-2': DESSIN, 'svt-2023': DESSIN,
  'svt-2024': `${DESSIN} Exercice III, phrase 3 : certains livres réservent « détruire les microbes » à l'antisepsie. Demande à ton professeur.`,
};
export const EXAMENS = [
  ...['2026', '2024', '2023', '2022', '2021', '2019', '2019-2', '2018', '2018-2', '2017', '2017-2'].map((a) => ({ id: `svt-${a}`, type: 'annales', vrai: true, avis: AVIS[`svt-${a}`], t: `BEPC ${a.slice(0, 4)}${a.endsWith('-2') ? ', sujet 2' : ''}` })),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(19, 'kodaexam', 'Sujet KodaExam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const ROMAINS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'], somme = (l) => l.reduce((t, x) => t + x.points, 0);
const parties = (l) => l.map((e, i) => ({ titre: `Exercice ${ROMAINS[i]}`, sous: `${String(somme(e.questions)).replace('.', ',')} points`, contexte: e.contexte, questions: e.questions }));
const SOURCES = Object.fromEntries(Object.entries({ ...ANNALES_1, ...ANNALES_2 }).map(([id, creer]) => [id, () => parties(creer())]));

// Les 10 sujets mélangés : des exercices entiers, « année:rang », tous d'années différentes. Un exercice ne sert qu'une fois. Chaque ligne fait 20 points.
const MELANGES = [
  '2026:5 2018-2:4 2017-2:4 2023:2',
  '2019:3 2024:1 2026:4 2017-2:2 2018-2:3',
  '2023:3 2017:1 2019-2:2 2022:3',
  '2018:2 2021:6 2022:1 2024:2 2019-2:4',
  '2026:1 2019:4 2018:4 2024:5',
  '2018:5 2026:3 2021:3 2019:5 2017:4',
  '2024:3 2018-2:1 2021:5 2017-2:1 2019-2:1',
  '2019-2:3 2026:2 2017-2:3 2018:1 2023:4',
  '2024:4 2018-2:2 2019:1 2023:1 2017:2',
  '2021:1 2019:2 2017:3 2018:3 2022:2',
];
MELANGES.forEach((ligne, n) => {
  SOURCES[`svt-melange-${n + 1}`] = () => parties(ligne.split(' ').map((c) => { const [annee, k] = c.split(':'), source = `svt-${annee}`, p = SUJETS[source][k - 1]; return { ...p, questions: p.questions.map((x) => ({ ...x, source })) }; }));
});
[...KODAEXAM_1, ...KODAEXAM_2].forEach((creer, i) => { SOURCES[`svt-kodaexam-${i + 1}`] = () => parties(creer()); });
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
