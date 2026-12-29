// Les examens blancs de français. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// 40 sujets : 12 d'après les vrais de 2017 à 2026, 10 mélangés et 18 KodaExam (13 au format 2026, 5 au format du 2nd tour).
// Il manque 2020, 2021 et plusieurs 2nds tours (docs/programme-francais-3e.md).
// À faire relire par un professeur de français.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES_1 } from './annales1.js';
import { ANNALES_2 } from './annales2.js';
import { CORRIGES } from './corriges.js';
import { KODAEXAM_1 } from './kodaexam1.js';
import { KODAEXAM_2 } from './kodaexam2.js';
import { KODAEXAM_3 } from './kodaexam3.js';

const A = { ...ANNALES_1, ...ANNALES_2 };
export const POINTS_CHOISIS = [];
export const FAMILLES = [['annales', 'Années passées', 'Même plan et mêmes points que les vrais sujets, avec les vrais mots à transformer et nos textes. Chaque sujet a aussi le corrigé de la vraie feuille, avec ses numéros. Les autres années n\'ont pas été retrouvées.'],
  ['melange', 'Sujets mélangés', 'Un texte et des questions de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets KodaExam', 'Écrits par nous : 13 au format de 2026, puis 5 au format du 2nd tour.']];
// Trois formats : 1er tour jusqu'en 2025 (dictée et étude de texte), 2nd tour (étude de texte), et le nouveau 1er tour de 2026. total : les points de l'épreuve, ramenés sur 20.
export const FORMATS = {
  premier: { duree: 150, total: 100, dictee: true, avis: 'La dictée compte 20 points et l\'étude de texte 80 : ta note sur 100 est ramenée sur 20.' },
  second: { duree: 90, total: 100, avis: 'Au 2nd tour, il n\'y a ni dictée ni rédaction longue. Ta note sur 100 est ramenée sur 20.' },
  nouveau: { duree: 120, total: 60, avis: 'C\'est le format de 2026 : une heure pour la langue, une heure pour la rédaction. La langue compte deux fois plus. Ta note sur 60 est ramenée sur 20.' },
};
const suite = (type, t, formats) => formats.map((f, i) => ({ id: `fr-${type}-${i + 1}`, type, t: `${t} ${i + 1}`, ...FORMATS[f], numero: i + 1 }));
const fois = (n, f) => Array.from({ length: n }, () => f);
export const EXAMENS = [...[['2026', 1], ['2025', 1], ['2024', 1], ['2024', 2], ['2023', 1], ['2022', 1], ['2019', 1], ['2019', 2], ['2018', 1], ['2018', 2], ['2017', 1], ['2017', 2]].map(([a, t], i) => ({
  id: `fr-${a}-${t}`, type: 'annales', t: `D'après le BEPC ${a}, ${t === 1 ? '1er' : '2nd'} tour`, ...FORMATS[t === 2 ? 'second' : a === '2026' ? 'nouveau' : 'premier'], numero: i + 1, corrige: CORRIGES[`fr-${a}-${t}`],
})), ...suite('melange', 'Sujet mélangé', [...fois(7, 'premier'), ...fois(3, 'second')]), ...suite('kodaexam', 'Sujet KodaExam', [...fois(13, 'nouveau'), ...fois(5, 'second')])];

// Le texte revient dans chaque partie, sauf la dictée : l'écran le replie après la première fois.
const parties = ({ titre, texte, parties: l }) => l.map(([nom, questions]) => ({
  titre: nom, sous: `${String(Math.round(questions.reduce((t, x) => t + x.points, 0) * 100) / 100).replace('.', ',')} points`, contexte: nom === 'Dictée' ? undefined : `<h3>${titre}</h3>${texte}`, questions,
}));
const SOURCES = Object.fromEntries(Object.entries(A).map(([id, creer]) => [id, () => parties(creer())]));
// Mélangés : « sujet du texte, sujet de la dictée, sujet de la rédaction | grammaire | vocabulaire ». 2018-1:2.4 = 4e question de la 2e partie.
// La compréhension et les mots en gras restent avec leur texte. Les autres questions se comprennent sans texte.
const MELANGES = [
  '2018-1 2022-1 2025-1 | 2024-1:2.3 2026-1:2.5 2017-1:2.4 2018-1:2.2 2024-1:2.6 | 2017-1:3.2 2026-1:3.4 2017-1:3.3 2022-1:3.6 2019-1:3.4 2025-1:3.4',
  '2023-1 2017-1 2018-1 | 2019-1:2.3 2022-1:2.5 2018-1:2.3 2017-1:2.2 | 2017-1:3.5 2018-1:3.2 2017-1:3.4 2024-1:3.3 2024-1:3.5 2023-1:3.3',
  '2025-1 2019-1 2022-1 | 2018-1:2.5 2025-1:2.6 2023-1:2.6 2026-1:2.3 2017-1:2.3 | 2024-1:3.6 2018-1:3.3 2025-1:3.2 2018-1:3.4 2019-1:3.5',
  '2019-1 2024-1 2019-1 | 2018-1:2.4 2017-1:2.5 2024-1:2.2 2023-1:2.2 2019-1:2.4 | 2018-1:3.1 2026-1:3.5 2022-1:3.5 2019-1:3.3 2018-1:3.5 2026-1:3.3',
  '2017-1 2023-1 2023-1 | 2019-1:2.5 2023-1:2.3 2022-1:2.2 2025-1:2.5 | 2025-1:3.5 2022-1:3.3 2024-1:3.4 2023-1:3.2 2022-1:3.4 2026-1:3.1',
  '2024-1 2018-1 2024-1 | 2023-1:2.4 2024-1:2.4 2023-1:2.5 2022-1:2.3 2019-1:2.2 | 2019-1:3.6 2025-1:3.6 2022-1:3.2 2023-1:3.4 2022-1:3.6 2024-1:3.2 2019-1:3.1',
  '2022-1 2025-1 2017-1 | 2024-1:2.5 2022-1:2.6 2025-1:2.3 2025-1:2.4 2026-1:2.2 | 2023-1:3.5 2019-1:3.2 2023-1:3.6 2026-1:3.2 2024-1:3.3 2025-1:3.4 2024-1:3.5',
  '2018-2 | 2019-2:1.1 2018-2:1.3 2024-2:1.3 2017-2:1.4 2019-2:1.5 2024-2:1.6 | 2017-2:2.4 2024-2:2.3 2024-2:2.6 2018-2:2.2 2019-2:2.2',
  '2017-2 | 2017-2:1.5 2018-2:1.1 2019-2:1.3 2024-2:1.1 2018-2:1.5 | 2018-2:2.5 2018-2:2.1 2017-2:2.5 2019-2:2.5 2017-2:2.3 2024-2:2.5',
  '2024-2 | 2019-2:1.2 2018-2:1.2 2024-2:1.4 2018-2:1.4 2017-2:1.2 2017-2:1.3 | 2017-2:2.6 2019-2:2.6 2018-2:2.3 2019-2:2.1 2018-2:2.4 2019-2:2.3',
];
MELANGES.forEach((ligne, n) => {
  SOURCES[`fr-melange-${n + 1}`] = () => {
    const [sujets, ...listes] = ligne.split(' | ').map((l) => l.split(' ')), [base, dictee, redaction] = sujets.map((id) => `fr-${id}`);
    const prendre = (id, nom) => A[id]().parties.find((p) => p[0] === nom)[1].map((x) => ({ ...x, source: id }));
    const liees = prendre(base, 'Grammaire').filter((x) => x.q.startsWith('Donne la nature et la fonction'));
    const [grammaire, vocabulaire] = listes.map((l) => l.map((c) => { const [id, k] = c.split(':'), [p, i] = k.split('.'); return { ...A[`fr-${id}`]().parties[p - 1][1][i - 1], source: `fr-${id}` }; }));
    return parties({ ...A[base](), parties: [
      ...(dictee ? [['Dictée', prendre(dictee, 'Dictée')]] : []), ['Grammaire', [...liees, ...grammaire]], ['Vocabulaire', vocabulaire], ['Compréhension', prendre(base, 'Compréhension')],
      ...(redaction ? [['Rédaction', prendre(redaction, 'Rédaction')]] : []),
    ] });
  };
});
[...KODAEXAM_1, ...KODAEXAM_2, ...KODAEXAM_3].forEach((creer, i) => { SOURCES[`fr-kodaexam-${i + 1}`] = () => parties(creer()); });
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, SOURCES);
