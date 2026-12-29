import { useMemo, useState } from 'react';
import { useDonnees } from './Donnees.jsx';
import { ecrireReglages, lireReglages } from './reglages.js';
import { lireNotes } from './notes.js';
import { composerPlan } from './plan.js';
import { cleJour } from './revision.js';

// Le programme de l'élève sur ce téléphone, ou rien s'il n'a pas donné la date du BEPC.
export function usePlan() {
  const { eleve, journal, chapitreOuvert } = useDonnees(), [tour, setTour] = useState(0), jour = cleJour(Date.now());
  const reglages = useMemo(() => lireReglages(eleve?.id), [eleve?.id, tour]);
  const plan = useMemo(() => reglages && composerPlan(reglages, { journal, ouvert: chapitreOuvert, notes: (m) => lireNotes(eleve?.id, m) }), [reglages, journal, eleve, jour]);
  return { reglages, plan, regler: (r) => { ecrireReglages(eleve?.id, r); setTour(tour + 1); } };
}
