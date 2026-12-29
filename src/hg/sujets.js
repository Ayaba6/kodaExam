// Les 40 examens blancs d'histoire-géographie. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// Vrais sujets retrouvés : 2021, 2022, 2025 et 2026. Il manque 2017 à 2020, 2023 et 2024 (docs/programme-hg-3e.md).
// À faire relire par un professeur d'histoire-géographie.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES } from './annales.js';
import { KODAEXAM_1 } from './kodaexam1.js';
import { KODAEXAM_2 } from './kodaexam2.js';

export const POINTS_CHOISIS = [];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `hg-${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Les vraies questions et les vraies réponses de 2022, 2025 et 2026, pour vérifier avec ta feuille. 2021 est refait d\'après le vrai sujet. Les autres années n\'ont pas été retrouvées.'],
  ['melange', 'Sujets mélangés', 'Des questions de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets : documents, questions de cours, calculs et situations.'],
];
// Ce que l'élève doit savoir quand il compare avec sa feuille.
const DOCUMENT = 'Les documents sont résumés par Kodaexam : lis aussi ceux de ta feuille.';
const AVIS = { 'hg-2026': `${DOCUMENT} En histoire, le vrai barème de la situation note la pertinence, la cohérence et les outils : nous l'avons partagé entre les trois consignes.`, 'hg-2022': DOCUMENT, 'hg-2021': 'La copie retrouvée est mal numérisée : compare avec ta feuille.' };
export const EXAMENS = [
  ...['2026', '2025', '2022', '2021'].map((a) => ({ id: `hg-${a}`, type: 'annales', vrai: a !== '2021', avis: AVIS[`hg-${a}`], t: `${a === '2021' ? 'D\'après le ' : ''}BEPC ${a}` })),
  ...suite(6, 'melange', 'Sujet mélangé'), ...suite(30, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const parties = (l) => l.map((e) => ({ titre: e.titre, sous: `${String(Math.round(e.questions.reduce((t, x) => t + x.points, 0) * 100) / 100).replace('.', ',')} points`, contexte: e.contexte, questions: e.questions }));
const SOURCES = Object.fromEntries(Object.entries(ANNALES).map(([id, creer]) => [id, () => parties(creer())]));

// Les 6 sujets mélangés, histoire | géographie, 10 points chacune. « année:partie.question », ou « année:partie » quand un document va avec.
// Dans une matière, chaque question vient d'un chapitre différent. Une question sert deux fois au plus.
const MELANGES = [
  '2021:1.1 2021:1.3 2021:1.4 2022:2.3 2022:2.5 2022:2.6 2022:2.7 2025:1.3 2026:2.3 | 2021:3.2 2021:3.6 2022:3.1 2022:3.4 2022:3.8 2025:2.4 2026:3.5',
  '2021:1.5 2021:1.8 2021:1.9 2022:2.2 2025:1.1 2025:1.2 2025:1.4 2026:2.1 | 2021:3.1 2021:3.4 2021:3.5 2022:3.2 2022:3.6 2022:3.7 2026:3.1 2026:3.4',
  '2022:1 2021:1.7 2022:2.1 2022:2.8 2025:1.5 2025:1.6 | 2021:3.2 2022:3.3 2022:3.7 2025:2.1 2025:2.2 2025:2.3 2025:2.6',
  '2026:1 2021:1.2 2021:1.6 2022:2.4 2026:2.2 | 2021:2 2021:3.1 2022:3.5 2025:2.5 2026:3.3',
  '2021:1.3 2021:1.6 2021:1.8 2022:2.1 2022:2.2 2025:1.1 2025:1.4 2026:2.3 | 2021:3.3 2021:3.4 2025:2.5 2026:3.2 2026:3.4 2026:3.5',
  '2021:1.1 2021:1.4 2022:2.3 2022:2.5 2022:2.6 2022:2.7 2022:2.8 2025:1.2 2025:1.5 2026:2.1 | 2021:2 2022:3.5 2022:3.6 2022:3.8 2025:2.3',
];
MELANGES.forEach((ligne, n) => {
  SOURCES[`hg-melange-${n + 1}`] = () => parties(ligne.split(' | ').flatMap((matiere, i) => {
    const nom = ['A. Histoire', 'B. Géographie'][i], cours = [], documents = [];
    for (const c of matiere.split(' ')) {
      const [annee, reste] = c.split(':'), [p, k] = reste.split('.'), source = `hg-${annee}`, { contexte, questions } = SUJETS[source][p - 1];
      if (k) cours.push({ ...questions[k - 1], source }); else documents.push({ titre: `${nom} : étude de document`, contexte, questions: questions.map((x) => ({ ...x, source })) });
    }
    return [...documents, { titre: `${nom} : questions de cours`, questions: cours }];
  }));
});
// Les deux formats alternent : situation complexe en histoire (comme en 2026), puis en géographie.
KODAEXAM_1.flatMap((a, i) => [a, KODAEXAM_2[i]]).forEach((creer, i) => { SOURCES[`hg-kodaexam-${i + 1}`] = () => parties(creer()); });
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
