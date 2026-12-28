// Les examens blancs de chaque matière qui en a.
import * as maths from '../maths/sujets.js';
import * as pc from '../pc/sujets.js';

export const BLANCS = { maths, pc };
// Une question d'un sujet, quelle que soit la matière : les sujets de maths n'ont pas de préfixe.
export const relireBlanc = (id, rang) => (id.startsWith('pc-') ? pc : maths).relireSujet(id, rang);
