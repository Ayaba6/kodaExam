// Tout le contenu de SVT : voir matieres/lots.js.
import premiers from '../matieres/svt.js';
import { CHAPITRES } from './chapitres.js';
import * as blancs from './sujets.js';
import astuces from './astuces.js';
import idees from './idees.js';
import { FILMS_SVT as films } from './films.js';
import { COMMUN_SVT as commun, PAROLES_SVT as paroles, RETIENS_SVT as retiens } from './paroles.js';
import { direSvt as voix } from './voix.js';

export default { contenu: { ...premiers, ...CHAPITRES }, blancs, astuces, idees, films, paroles, retiens, commun, voix };
