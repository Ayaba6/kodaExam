// Les tests lisent toutes les matières : on charge tous les lots avant de commencer.
import { MATIERES } from '../src/matieres/liste.js';
import { charger } from '../src/matieres/lots.js';

await Promise.all(MATIERES.map((m) => charger(m.id)));
