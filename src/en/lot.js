// Tout le contenu d'anglais : voir matieres/lots.js.
import premiers from '../matieres/anglais.js';
import { CHAPITRES } from './chapitres.js';
import * as blancs from './sujets.js';
import astuces from './astuces.js';
import idees from './idees.js';
import { FILMS_EN as films } from './films.js';
import { COMMUN_EN as commun, PAROLES_EN as paroles, RETIENS_EN as retiens } from './paroles.js';
import { direEn as voix } from './voix.js';

export default { contenu: { ...premiers, ...CHAPITRES }, blancs, astuces, idees, films, paroles, retiens, commun, voix };
