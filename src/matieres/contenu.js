// Lire les cours et les exercices d'une matière déjà chargée : voir lots.js.
import { tirage } from '../maths/nombres.js';
import { relireBlanc } from './examens.js';
import { CONTENU, HASARD } from './lots.js';
import { METHODES } from './methodes.js';

export { CONTENU };
// Une même graine redonne toujours le même exercice. Une graine écrite vient d'un examen :
// « a:sujet:rang » pour un des 40 examens blancs, sinon un sujet de maths au hasard.
export function creer(id, graine) {
  if (typeof graine !== 'string') return CONTENU[id].g(...tirage(graine));
  const [genre, sujet, rang] = graine.split(':');
  return genre === 'a' ? relireBlanc(sujet, +rang) : HASARD.maths.relire(graine);
}
export const cours = (id) => ({ ...CONTENU[id].cours, methodes: METHODES[id] });

const hasard = () => Math.floor(Math.random() * 2 ** 31);
// Évite de reposer un énoncé déjà vu tant qu'il en reste d'autres. « vus » est complété au passage.
export function nouvelleGraine(id, vus = new Set()) {
  let graine = hasard();
  for (let i = 0; i < 60 && vus.has(creer(id, graine).q); i++) graine = hasard();
  const { q } = creer(id, graine);
  if (vus.has(q)) vus.clear();
  vus.add(q);
  return graine;
}

// 10 questions différentes. Moins de 10 chapitres : tous, puis au hasard pour compléter. Plus de 10 : 10 chapitres au hasard.
export function composerExamen(m) {
  const ids = m.chapitres.map((c) => c.id), melange = [...ids];
  for (let i = melange.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [melange[i], melange[j]] = [melange[j], melange[i]]; }
  const choisis = Array.from({ length: 10 }, (_, i) => melange[i % melange.length]).sort((a, b) => ids.indexOf(a) - ids.indexOf(b));
  const vus = new Set();
  return choisis.map((id) => ({ id, graine: nouvelleGraine(id, vus) }));
}

// Le sujet de 2 heures : 16 questions d'un point, puis une situation d'intégration de 4 points.
export const composerSujetBepc = (m) => HASARD[m.id].composer(m.chapitres.map((c) => c.id), tirage(hasard())[0], hasard);
