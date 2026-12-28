// Les trente nouveaux chapitres de français, prêts pour contenu.js. Les six premiers restent dans matieres/francais.js.
import { banque } from '../matieres/outils.js';
import { GRAMMAIRE } from './grammaire.js';
import { VERBES } from './verbes.js';
import { TEXTES_FR } from './textes.js';

export const CHAPITRES = Object.fromEntries(Object.entries({ ...GRAMMAIRE, ...VERBES, ...TEXTES_FR }).map(([id, c]) => [id, { cours: c.cours, g: banque(id, c.questions) }]));
