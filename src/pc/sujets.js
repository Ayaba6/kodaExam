// Les 40 examens blancs de physique-chimie. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// En physique-chimie, il n'y a pas de 2nd tour : un sujet par an, et une session spéciale en 2018 et en 2019.
// À faire relire par un professeur de physique-chimie.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES_1 } from './annales1.js';
import { ANNALES_2 } from './annales2.js';
import { KODAEXAM } from './kodaexam.js';

// Les années passées ont les nombres, les questions, l'ordre et les réponses du vrai sujet. Les phrases et les corrections sont les nôtres.
// Le barème de ces cinq sujets n'est pas écrit en entier sur les feuilles retrouvées : la répartition des points est la nôtre.
export const POINTS_CHOISIS = ['pc-2020', 'pc-2019-2', 'pc-2018', 'pc-2018-2', 'pc-2017'];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `pc-${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Les vrais nombres et les vraies réponses, de 2017 à 2026, pour vérifier avec ta feuille.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets, au format le plus récent.'],
];
// Ce que l'élève doit savoir quand il compare avec sa feuille.
const AVIS = {
  'pc-2018': 'Dans l\'exercice de chimie, les masses données par le vrai sujet ne s\'équilibrent pas : nous les avons gardées.',
  'pc-2018-2': 'En chimie, question 1 b, la réponse attendue est « vrai ». Mais il existe d\'autres corps bleus.',
  'pc-2019-2': 'Dans le dernier exercice, la hauteur AB n\'est pas écrite sur la feuille : nous l\'avons mesurée sur la figure.',
};
export const EXAMENS = [
  ...['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2019-2', '2018', '2018-2', '2017'].map((a) => ({ id: `pc-${a}`, type: 'annales', vrai: true, avis: AVIS[`pc-${a}`], t: `BEPC ${a.slice(0, 4)}${a.endsWith('-2') ? ', session spéciale' : ''}` })),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(18, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const somme = (l) => l.reduce((t, x) => t + x.points, 0), points = (l) => `${String(somme(l)).replace('.', ',')} points`;
// D'abord la chimie, puis la physique, comme le jour du BEPC. Dans chaque moitié : le cours, puis les exercices.
const moitie = (nom, cours, exercices) => [
  { titre: `${nom} : le cours`, sous: `Réponds aux questions. ${points(cours)}.`, questions: cours },
  ...exercices.map((e, i) => ({ titre: e.titre ?? `${nom} : exercice${exercices.length > 1 ? ` ${i + 1}` : ''}`, sous: e.sous ?? points(e.questions), contexte: e.contexte, questions: e.questions })),
];
const sujet = (s) => [...moitie('Chimie', s.chimie, s.exosChimie), ...moitie('Physique', s.physique, s.exosPhysique)];
const SOURCES = Object.fromEntries(Object.entries({ ...ANNALES_1, ...ANNALES_2 }).map(([id, creer]) => [id, () => sujet(creer())]));

// Les 10 sujets mélangés. Chaque ligne : cours de chimie (« année:numéro de la question »), exercice de chimie (« année:rang »), cours de physique, exercices de physique.
// Une question ne sert que dans un seul sujet mélangé. Celles qui parlent de la question d'avant restent ensemble.
const MELANGES = [
  ['2018:6 2025:2 2018-2:1 2024:3 2024:4 2024:5 2024:6', '2026:1', '2019-2:2 2017:1 2023:2 2025:1 2019:5', '2020:1 2018-2:2'],
  ['2017:1 2018:2 2025:6 2021:3 2018-2:4', '2024:1', '2020:3 2019:2 2025:3', '2018-2:1 2019-2:2'],
  ['2020:4 2024:1 2025:5 2023:4 2023:5 2022:1 2026:5 2026:6', '2018:1', '2019:1 2025:4 2021:5 2023:1 2018-2:4', '2024:2 2026:1'],
  ['2022:2 2022:3 2022:4 2018:1 2023:1 2025:4', '2018-2:1', '2022:3 2022:4 2024:5 2018-2:3 2017:4', '2018:2 2023:2'],
  ['2022:7 2019:3 2019:4 2020:1 2026:4 2021:1 2023:6', '2019:1', '2017:3 2019:3 2018:2 2025:2 2019-2:1', '2020:2 2026:2'],
  ['2018:5 2022:6 2018-2:5 2026:1 2023:7', '2019-2:1', '2017:2 2018:1 2024:1 2021:6 2020:2', '2022:1 2019:2'],
  ['2019-2:5 2019-2:6 2018:3 2018-2:2 2018-2:3 2019:2', '2020:1', '2024:2 2019:4 2022:2 2018-2:2', '2018:1 2017:2'],
  ['2020:3 2026:2 2021:4 2021:5 2021:6 2018:7', '2023:1', '2018-2:1 2019-2:3 2026:1 2021:2', '2022:2 2019:1'],
  ['2019:5 2026:3 2024:7 2024:8 2023:2 2017:2 2017:3', '2025:1', '2026:3 2020:4', '2024:1 2017:1'],
  ['2024:2 2019:1 2023:3 2019-2:1 2019-2:2 2019-2:3 2019-2:4', '2021:1', '2022:1 2021:3 2025:5', '2023:1 2019-2:1'],
];
MELANGES.forEach((ligne, n) => {
  const lire = (nom, l, trouver) => l.split(' ').map((c) => { const [annee, k] = c.split(':'), source = `pc-${annee}`; return trouver(SUJETS[source].filter((p) => p.titre.startsWith(nom)), +k, source); });
  const question = ([cours], k, source) => ({ ...cours.questions[k - 1], place: null, source });
  // Un exercice reprend son numéro ici ; la situation d'intégration garde son titre.
  const exercice = (parties, k, source) => { const p = parties[k], libre = p.titre.includes('situation'); return { titre: libre ? p.titre : undefined, sous: p.sous, contexte: p.contexte, points: somme(p.questions), questions: p.questions.map((x) => ({ ...x, place: null, source })) }; };
  SOURCES[`pc-melange-${n + 1}`] = () => ['Chimie', 'Physique'].flatMap((nom, i) => moitie(nom, lire(nom, ligne[2 * i], question), lire(nom, ligne[2 * i + 1], exercice)));
});
KODAEXAM.forEach((creer, i) => { SOURCES[`pc-kodaexam-${i + 1}`] = () => sujet(creer()); });
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
