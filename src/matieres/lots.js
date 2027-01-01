// Le contenu, rangé par matière. Chaque matière est un lot que le téléphone charge seulement quand l'élève l'ouvre.
// Ces tables sont vides au départ. charger(matiere) les remplit ; il faut l'attendre avant de les lire.

import { NOUVELLES } from './liste.js';

export const CONTENU = {}; // leçon : { cours, g }
export const ASTUCES = {}, IDEES = {}, FILMS = {}, PAROLES = {}, RETIENS = {}; // par leçon
export const BLANCS = {}, COMMUN = {}, VOIX = {}, HASARD = {}; // par matière

// Écrits en entier : l'outil de construction en fait un fichier par matière.
const LOTS = {
  maths: () => import('../maths/lot.js'), pc: () => import('../pc/lot.js'), svt: () => import('../svt/lot.js'),
  hg: () => import('../hg/lot.js'), francais: () => import('../fr/lot.js'), anglais: () => import('../en/lot.js'),
};
const prets = new Set(), enRoute = {}, LECONS = {};
// Ce que les professeurs ont changé, par leçon : posé après chaque chargement, et tout de suite sur ce qui est déjà chargé.
let retouches = {}, poser;
export const retoucheDe = (cle) => retouches[cle];
export function retoucher(l) { retouches = l; for (const m of prets) poser(m); }
export const pret = (matiere) => prets.has(matiere);
export function charger(matiere) {
  return (enRoute[matiere] ??= Promise.all([LOTS[matiere](), import('./methodes.js'), import('./retouches.js')]).then(([{ default: lot }, { METHODES }, { appliquer }]) => {
    const { contenu, astuces, idees, films, paroles, retiens, methodes, blancs, commun, voix, hasard } = lot;
    for (const [table, ajout] of [[CONTENU, contenu], [ASTUCES, astuces], [IDEES, idees], [FILMS, films], [PAROLES, paroles], [RETIENS, retiens], [METHODES, methodes]]) Object.assign(table, ajout);
    BLANCS[matiere] = blancs; COMMUN[matiere] = commun; VOIX[matiere] = voix; HASARD[matiere] = hasard;
    LECONS[matiere] = Object.keys(contenu);
    poser = (m) => appliquer([...LECONS[m], ...Object.keys(NOUVELLES).filter((id) => NOUVELLES[id].matiere === m)], retouches, { CONTENU, METHODES, ASTUCES });
    poser(matiere);
    prets.add(matiere);
  }).catch((e) => { delete enRoute[matiere]; throw e; })); // sans connexion, on pourra réessayer
}
