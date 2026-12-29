// Tout le contenu de maths : voir matieres/lots.js.
import { M, METHODES } from '../matieres/methodes.js';
import { CHAPITRES } from './generateurs.js';
import { COURS } from './cours.js';
import { COURS_SUITE, SUITE } from './suite.js';
import { COURS_REELS, REELS } from './reels.js';
import { COURS_RADICAUX, RADICAUX } from './radicaux.js';
import { PROGRAMME_1 } from './trimestre1.js';
import { PROGRAMME_2 } from './trimestre2.js';
import { PROGRAMME_3 } from './trimestre3.js';
import { DIRE, TEXTES } from './textes.js';
import { composerBepc, relireBepc } from './bepc.js';
import * as blancs from './sujets.js';
import { ASTUCES } from './astuces.js';
import t1 from './idees/trimestre1.js';
import t2 from './idees/trimestre2.js';
import t3 from './idees/trimestre3.js';
import { FILMS } from './idees/films.js';
import { COMMUN, PAROLES, RETIENS } from './parolesMaths.js';
import { dire } from './voix.js';

const COURS_DE = { ...COURS_RADICAUX, ...COURS_REELS, ...COURS_SUITE, ...COURS };
const lecons = [...CHAPITRES, ...SUITE, ...REELS, ...RADICAUX, ...PROGRAMME_1, ...PROGRAMME_2, ...PROGRAMME_3];
// Ce que textes.js écrit pour une leçon ne sert que si rien d'autre n'est écrit ailleurs.
const parLecon = (lire) => Object.fromEntries(Object.entries(TEXTES).map(([id, t]) => [id, lire(t, id)]).filter(([, x]) => x));

export default {
  contenu: Object.fromEntries(lecons.map((c) => [c.id, { cours: COURS_DE[c.id] ?? TEXTES[c.id].cours, g: (R, P) => c.g(R, P) }])),
  methodes: parLecon((t, id) => METHODES[id] ?? t.methodes.map((m) => M(...m))),
  astuces: ASTUCES, idees: { ...t1, ...t2, ...t3 }, films: FILMS,
  paroles: { ...PAROLES, ...parLecon((t, id) => ({ ...t.paroles, ...PAROLES[id] })) },
  retiens: { ...parLecon((t) => t.retiens), ...RETIENS }, commun: { ...DIRE, ...COMMUN },
  blancs, voix: dire, hasard: { composer: composerBepc, relire: relireBepc },
};
