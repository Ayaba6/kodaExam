import { ecrire, lire } from './journal.js';

// Les notes des examens blancs, gardées sur le téléphone : { '2025-1': [{ debut, note }] }, une ligne par essai.
const cle = (eleve, matiere) => `kodaexam-notes-${eleve ?? 'invite'}-${matiere}`;
export const lireNotes = (eleve, matiere) => lire(cle(eleve, matiere), null) ?? {};
export function noter(eleve, matiere, sujet, debut, note) {
  const n = lireNotes(eleve, matiere), l = (n[sujet] ?? []).filter((x) => x.debut !== debut);
  ecrire(cle(eleve, matiere), { ...n, [sujet]: [...l, { debut, note }].sort((a, b) => a.debut - b.debut).slice(-20) });
}
export const meilleure = (essais) => Math.max(...essais.map((x) => x.note));
// 12.5 s'écrit 12,5.
export const ecrireNote = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
