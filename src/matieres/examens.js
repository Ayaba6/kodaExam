// Les examens blancs de chaque matière qui en a.
import * as maths from '../maths/sujets.js';
import * as pc from '../pc/sujets.js';
import * as svt from '../svt/sujets.js';
import * as hg from '../hg/sujets.js';
import * as francais from '../fr/sujets.js';
import * as anglais from '../en/sujets.js';

export const BLANCS = { maths, pc, svt, hg, francais, anglais };
// Une question d'un sujet, quelle que soit la matière : les sujets de maths n'ont pas de préfixe.
export const relireBlanc = (id, rang) => (id.startsWith('pc-') ? pc : id.startsWith('svt-') ? svt : id.startsWith('hg-') ? hg : id.startsWith('fr-') ? francais : id.startsWith('en-') ? anglais : maths).relireSujet(id, rang);
