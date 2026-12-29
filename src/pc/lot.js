// Tout le contenu de physique-chimie : voir matieres/lots.js.
import physique from '../matieres/physique.js';
import chimie from '../matieres/chimie.js';
import mecanique from '../matieres/mecanique.js';
import * as blancs from './sujets.js';
import astuces from './astuces.js';
import idees from './idees.js';
import { FILMS_PC as films } from './films.js';
import { COMMUN_PC as commun, PAROLES_PC as paroles, RETIENS_PC as retiens } from './paroles.js';
import { direPc as voix } from './voix.js';

export default { contenu: { ...physique, ...chimie, ...mecanique }, blancs, astuces, idees, films, paroles, retiens, commun, voix };
