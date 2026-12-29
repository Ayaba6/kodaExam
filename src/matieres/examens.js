// Les examens blancs de chaque matière déjà chargée : voir lots.js.
import { BLANCS } from './lots.js';

export { BLANCS };
// Une question d'un sujet, quelle que soit la matière : les sujets de maths n'ont pas de préfixe.
const PREFIXES = { pc: 'pc', svt: 'svt', hg: 'hg', fr: 'francais', en: 'anglais' };
export const relireBlanc = (id, rang) => BLANCS[PREFIXES[id.split('-')[0]] ?? 'maths'].relireSujet(id, rang);
