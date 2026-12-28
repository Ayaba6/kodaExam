// Les nouveaux chapitres d'histoire-géographie, prêts pour contenu.js. Les six premiers chapitres restent dans matieres/histoire.js.
import { banque } from '../matieres/outils.js';
import { CHAPITRES_1 } from './chapitres1.js';
import { CHAPITRES_2 } from './chapitres2.js';

export const CHAPITRES = Object.fromEntries(Object.entries({ ...CHAPITRES_1, ...CHAPITRES_2 }).map(([id, c]) => [id, { cours: c.cours, g: banque(id, c.questions) }]));
