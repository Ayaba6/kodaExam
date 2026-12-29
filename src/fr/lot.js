// Tout le contenu de français : voir matieres/lots.js.
import premiers from '../matieres/francais.js';
import { CHAPITRES } from './chapitres.js';
import * as blancs from './sujets.js';
import astuces from './astuces.js';
import idees from './idees.js';
import { FILMS_FR as films } from './films.js';
import { COMMUN_FR as commun, PAROLES_FR as paroles, RETIENS_FR as retiens } from './paroles.js';
import { direFr as voix } from './voix.js';

export default { contenu: { ...premiers, ...CHAPITRES }, blancs, astuces, idees, films, paroles, retiens, commun, voix };
