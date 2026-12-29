// Les trente et un chapitres d'anglais de src/en/, prêts pour contenu.js. Les cinq premiers restent dans matieres/anglais.js.
import { banque } from '../matieres/outils.js';
import { TEMPS } from './temps.js';
import { PHRASES } from './phrases.js';
import { NOMS } from './noms.js';
import { MOTS } from './mots.js';
import { LIRE_ECRIRE } from './textes.js';

export const CHAPITRES = Object.fromEntries(Object.entries({ ...TEMPS, ...PHRASES, ...NOMS, ...MOTS, ...LIRE_ECRIRE }).map(([id, c]) => [id, { cours: c.cours, g: banque(id, c.questions) }]));
