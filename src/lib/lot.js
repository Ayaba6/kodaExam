import { use } from 'react';
import { charger, pret } from '../matieres/lots.js';

// À appeler avant de lire le contenu d'une matière : l'écran attend (« Chargement… ») le temps de la charger.
export function useLot(matiere) {
  if (!pret(matiere)) use(charger(matiere));
}
