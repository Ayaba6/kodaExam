// Tout le contenu d'histoire-géographie : voir matieres/lots.js.
import premiers from '../matieres/histoire.js';
import { CHAPITRES } from './chapitres.js';
import * as blancs from './sujets.js';
import astuces from './astuces.js';
import idees from './idees.js';
import { FILMS_HG as films } from './films.js';
import { COMMUN_HG as commun, PAROLES_HG as paroles, RETIENS_HG as retiens } from './paroles.js';
import { direHg as voix } from './voix.js';

export default { contenu: { ...premiers, ...CHAPITRES }, blancs, astuces, idees, films, paroles, retiens, commun, voix };
