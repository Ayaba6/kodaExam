// Les 40 examens blancs de maths. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// Les années passées (annales.js) ont les nombres, les questions, le barème et les réponses du vrai sujet. Les phrases et les corrections sont les nôtres.
// À faire relire par le professeur de maths.
import { COURT, EX, I, II, POINTS_CHOISIS, QCM, SOURCES as ANNALES, ex, partie, pts } from './annales.js';
import { KODAEXAM } from './kodaexam.js';
import { fabrique } from '../matieres/fabrique.js';

export { POINTS_CHOISIS };
const SOURCES = { ...ANNALES };
const ANNEES = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];
// Ce que nous n'avons pas pu lire sur les feuilles : l'élève doit le savoir.
const AVIS = {
  '2025-2': 'Dans la question II, 2, un nombre est effacé sur notre feuille : compare avec la tienne.',
  '2024-2': 'Dans l\'exercice 2, nous avons partagé nous-mêmes les 3 points.',
  '2018-1': 'Les quatre choix de la question I, 5 sont de nous.',
  '2018-2': 'La fin de l\'exercice 2 est de nous.',
};
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Les vrais nombres, les vrais points et les vraies réponses, pour vérifier avec ta feuille.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets, au format le plus récent.'],
];
export const EXAMENS = [
  ...ANNEES.flatMap((a) => [1, 2].map((tour) => ({ id: `${a}-${tour}`, type: 'annales', vrai: true, avis: AVIS[`${a}-${tour}`], t: `BEPC ${a}, ${tour === 1 ? '1er' : '2nd'} tour` }))),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(10, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

// Les 10 sujets mélangés, au format de 2026 : 6 questions à choix, 6 points de calcul, puis deux exercices (8 points).
// Chaque ligne : questions à choix, questions à calculer (« sujet:numéro de la question »), exercices (« sujet:rang de l'exercice »).
// Une question ne sert que dans un seul sujet mélangé.
const MELANGES = [
  ['2025-2:2 2019-2:1 2024-1:5 2024-2:6 2019-2:3 2024-2:4', '2017-1:2 2023-1:7 2017-2:10 2018-2:3 2017-1:4 2023-1:11', '2025-1:1 2026-2:2'],
  ['2025-2:1 2023-2:2 2025-1:5 2021-2:5 2018-1:3 2026-1:3', '2019-1:10 2023-2:8 2022-2:3 2019-1:11 2026-2:8 2021-1:13', '2024-1:2 2020-1:2'],
  ['2021-2:4 2018-1:1 2022-1:5 2020-2:2 2023-1:2 2021-2:1', '2019-2:9 2026-1:12 2017-2:4 2017-1:6 2023-1:9 2020-2:7', '2025-2:2 2023-2:1'],
  ['2026-2:1 2024-2:1 2022-1:4 2023-2:5 2024-1:1 2017-1:9', '2026-2:7 2021-1:7 2020-1:8 2020-2:11 2023-2:12 2018-1:11', '2023-1:2 2021-2:2'],
  ['2018-1:2 2026-1:4 2024-1:4 2024-1:6 2023-1:12 2019-1:9', '2017-1:8 2018-2:5 2017-1:7 2021-1:8 2022-1:11 2021-1:5', '2026-2:1 2020-2:2'],
  ['2020-2:1 2026-2:2 2022-1:1 2026-1:1 2025-1:1 2025-2:11', '2019-2:6 2025-2:6 2018-1:9 2024-1:10 2019-1:8 2026-1:8', '2021-2:1 2023-1:1'],
  ['2026-2:3 2023-1:1 2026-2:4 2018-1:4 2020-2:5 2024-2:3', '2019-2:5 2021-1:4 2020-1:6 2021-2:8 2024-2:10 2021-2:9', '2019-1:2 2024-1:1'],
  ['2024-2:2 2025-2:3 2025-1:2 2026-1:6 2024-1:2 2018-1:5', '2018-1:6 2021-1:12 2019-1:6 2019-2:12 2023-2:11 2021-2:7', '2018-2:1 2022-1:1'],
  ['2020-1:5 2023-1:3 2023-2:4 2022-1:6 2019-2:4 2023-2:1', '2019-1:4 2021-2:6 2025-2:7 2018-2:12 2026-1:7 2019-1:7', '2024-2:2 2022-1:2'],
  ['2025-1:4 2020-2:3 2020-1:2 2026-2:6 2020-1:4 2022-1:3', '2017-2:7 2022-1:8 2023-1:10 2021-1:11 2026-2:10 2024-1:9', '2023-2:2 2026-1:2'],
];
const FORMAT_2026 = { qcm: pts(QCM, 6), court: pts(COURT, 6) };
MELANGES.forEach(([qcm, court, exos], n) => {
  const lire = (l, trouver) => l.split(' ').map((c) => { const [id, k] = c.split(':'); return trouver(SUJETS[id], k - 1, id); });
  const question = (parties, k, source) => ({ ...parties.flatMap((p) => p.questions)[k], ordre: false, place: null, source });
  const exercice = (parties, k, source) => { const p = parties.filter((x) => x.titre.startsWith('Deuxième'))[k]; return { ...p, questions: p.questions.map((x) => ({ ...x, place: null, source })) }; };
  SOURCES[`melange-${n + 1}`] = () => [partie(I, FORMAT_2026.qcm, lire(qcm, question)), partie(II, FORMAT_2026.court, lire(court, question)),
    ...lire(exos, exercice).map((p, i) => ({ ...p, titre: EX(i + 1) + (p.titre.split(' : ')[1] ? ` : ${p.titre.split(' : ')[1]}` : '') }))];
});

KODAEXAM.forEach((creer, n) => { SOURCES[`kodaexam-${n + 1}`] = () => { const [qcm, court, exercice, situation] = creer(); return [partie(I, FORMAT_2026.qcm, qcm), partie(II, FORMAT_2026.court, court), partie(EX(1), ex(4), exercice), partie(`${EX(2)} : situation d'intégration`, ex(4), situation)]; }; });

export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
