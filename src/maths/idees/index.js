import t1 from './trimestre1.js';
import t2 from './trimestre2.js';
import t3 from './trimestre3.js';

// L'idée de chaque leçon de maths, à toucher. Une leçon :
//   reglages : { nom: [min, max, pas, nom lu à voix haute] }, depart : leurs valeurs au début
//   toucher(x, y, debut, valeurs) : ce que le doigt change ; « debut » est l'endroit où il s'est posé
//   dessin(valeurs, mission) : le SVG ; lire(valeurs, mission) : la phrase sous le dessin
//   intro : la démonstration, puis missions : ce que l'élève doit réussir (« avant » = sa réussite précédente)
export const IDEES = { ...t1, ...t2, ...t3 };

// Ramène des valeurs dans leurs limites et sur leur pas.
export const caler = (idee, valeurs) => {
  const v = {};
  for (const [nom, [min, max, pas]] of Object.entries(idee.reglages)) v[nom] = Math.round(Math.min(max, Math.max(min, min + Math.round((valeurs[nom] - min) / pas) * pas)) * 1e6) / 1e6 + 0;
  return idee.regler ? idee.regler(v) : v;
};

// Toutes les positions possibles d'un dessin : pour montrer une solution, et pour les tests.
export const positions = (idee) => Object.entries(idee.reglages)
  .reduce((l, [nom, [min, max, pas]]) => l.flatMap((v) => Array.from({ length: Math.round((max - min) / pas) + 1 }, (_, i) => ({ ...v, [nom]: min + i * pas }))), [{}])
  .map((v) => caler(idee, v));
