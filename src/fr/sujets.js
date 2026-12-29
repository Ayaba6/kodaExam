// Les examens blancs de français. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// 12 sujets d'après les vrais de 2017 à 2026. Il manque 2020, 2021 et plusieurs 2nds tours (docs/programme-francais-3e.md).
// À faire relire par un professeur de français.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES_1 } from './annales1.js';
import { ANNALES_2 } from './annales2.js';

const A = { ...ANNALES_1, ...ANNALES_2 };
export const POINTS_CHOISIS = [];
export const FAMILLES = [['annales', 'Années passées', 'Même plan, mêmes notions et mêmes points que les vrais sujets, avec nos textes et nos phrases. Les autres années n\'ont pas été retrouvées.']];
// Trois formats : 1er tour jusqu'en 2025 (dictée et étude de texte), 2nd tour (étude de texte), et le nouveau 1er tour de 2026. total : les points de l'épreuve, ramenés sur 20.
export const FORMATS = {
  premier: { duree: 150, total: 100, dictee: true, avis: 'La dictée compte 20 points et l\'étude de texte 80 : ta note sur 100 est ramenée sur 20.' },
  second: { duree: 90, total: 100, avis: 'Au 2nd tour, il n\'y a ni dictée ni rédaction longue. Ta note sur 100 est ramenée sur 20.' },
  nouveau: { duree: 120, total: 60, avis: 'C\'est le format de 2026 : une heure pour la langue, une heure pour la rédaction. La langue compte deux fois plus. Ta note sur 60 est ramenée sur 20.' },
};
export const EXAMENS = [['2026', 1], ['2025', 1], ['2024', 1], ['2024', 2], ['2023', 1], ['2022', 1], ['2019', 1], ['2019', 2], ['2018', 1], ['2018', 2], ['2017', 1], ['2017', 2]].map(([a, t], i) => ({
  id: `fr-${a}-${t}`, type: 'annales', t: `D'après le BEPC ${a}, ${t === 1 ? '1er' : '2nd'} tour`, ...FORMATS[t === 2 ? 'second' : a === '2026' ? 'nouveau' : 'premier'], numero: i + 1,
}));

// Le texte revient dans chaque partie, sauf la dictée : l'écran le replie après la première fois.
const parties = ({ titre, texte, parties: l }) => l.map(([nom, questions]) => ({
  titre: nom, sous: `${String(Math.round(questions.reduce((t, x) => t + x.points, 0) * 100) / 100).replace('.', ',')} points`, contexte: nom === 'Dictée' ? undefined : `<h3>${titre}</h3>${texte}`, questions,
}));
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, Object.fromEntries(Object.entries(A).map(([id, creer]) => [id, () => parties(creer())])));
