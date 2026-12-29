import { ecrire, lire } from './journal.js';

// Les réglages du programme de révision, gardés sur le téléphone : { date, heure, temps, jours, matieres, semaine }.
const cle = (eleve) => `kodaexam-plan-${eleve ?? 'invite'}`;
export const cleDuJour = (eleve) => `kodaexam-jour-${eleve ?? 'invite'}`;
export const lireReglages = (eleve) => { const r = lire(cle(eleve), null); return r?.date && Array.isArray(r.jours) && Array.isArray(r.matieres) ? r : null; };
export function ecrireReglages(eleve, reglages) {
  ecrire(cle(eleve), reglages);
  ecrire(cleDuJour(eleve), null); // le programme du jour est refait avec les nouveaux réglages
}
