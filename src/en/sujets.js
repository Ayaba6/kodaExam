// Les examens blancs d'anglais. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// 40 sujets : 7 d'après le BEPC, 10 mélangés et 23 Kodaexam (18 au format 2026, 5 au format d'avant).
// Il manque 2018 à 2021 et 2023 (docs/programme-anglais-3e.md).
// À faire relire par un professeur d'anglais.
import { fabrique } from '../matieres/fabrique.js';
import { ANNALES } from './annales.js';
import { CORRIGES } from './corriges.js';
import { MELANGES, melange } from './melanges.js';
import { KODAEXAM_1 } from './kodaexam1.js';
import { KODAEXAM_2 } from './kodaexam2.js';
import { KODAEXAM_3 } from './kodaexam3.js';
import { KODAEXAM_4 } from './kodaexam4.js';

export const POINTS_CHOISIS = [];
export const FAMILLES = [['annales', 'Années passées', 'Même plan, mêmes règles et mêmes points que les vrais sujets, avec nos textes. Chaque sujet a aussi le corrigé de la vraie feuille, avec ses numéros. Les autres années n\'ont pas été retrouvées.'],
  ['melange', 'Sujets mélangés', 'Un texte d\'une année, avec la grammaire et le writing d\'autres années.'],
  ['kodaexam', 'Sujets Kodaexam', 'Écrits par nous : 18 au format de 2026, puis 5 au format des années d\'avant.']];
const AVIS = {
  2026: 'C\'est le nouveau format : le vocabulaire passe à 4 points et le writing à 6, avec trois consignes.',
  2025: 'La page 3 n\'a pas été retrouvée : nous avons choisi les questions de Grammar et de Writing.',
};
const KODAEXAM = [...KODAEXAM_1, ...KODAEXAM_2, ...KODAEXAM_3, ...KODAEXAM_4];
export const EXAMENS = [...Object.keys(ANNALES).map((id, i) => ({ id, type: 'annales', t: `D'après le BEPC ${id.slice(3)}`, duree: 120, avis: AVIS[id.slice(3)], debut: id === 'en-2025' ? 'Mêmes notions et mêmes points que les pages 1 et 2 du vrai sujet.' : undefined, numero: i + 1, corrige: CORRIGES[id] })),
  ...MELANGES.map((l, i) => ({ id: `en-melange-${i + 1}`, type: 'melange', t: `Sujet mélangé ${i + 1}`, duree: 120, numero: i + 1, avis: !/^\d+\*/.test(l) ? undefined : l.startsWith('2026') ? 'Le texte est celui de 2026, avec un nouveau writing.' : `Le texte est celui de ${l.slice(0, 4)}, avec de nouvelles questions.` })),
  ...KODAEXAM.map((_, i) => ({ id: `en-kodaexam-${i + 1}`, type: 'kodaexam', t: `Sujet Kodaexam ${i + 1}`, duree: 120, numero: i + 1, format: i < 18 ? undefined : 'au format des années 2014 à 2025' }))];

// Le texte revient dans chaque partie : l'écran le replie après la première fois.
const parties = ({ titre, texte, parties: l }) => l.map(([nom, questions]) => ({ titre: nom, sous: `${questions.reduce((t, x) => t + x.points, 0)} points`, contexte: `<h3>${titre}</h3>${texte}`, questions }));
export const { SUJETS, composerSujet, relireSujet } = fabrique(EXAMENS, Object.fromEntries([
  ...Object.entries(ANNALES), ...MELANGES.map((l, i) => [`en-melange-${i + 1}`, melange(l)]), ...KODAEXAM.map((creer, i) => [`en-kodaexam-${i + 1}`, creer]),
].map(([id, creer]) => [id, () => parties(creer())])));
