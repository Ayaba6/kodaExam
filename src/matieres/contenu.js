// Lire les cours et les exercices d'une matière déjà chargée : voir lots.js.
import { tirage } from '../maths/nombres.js';
import { relireBlanc } from './examens.js';
import { CONTENU, HASARD } from './lots.js';
import { METHODES } from './methodes.js';
import { preparerAjout } from './retouches.js';

export { CONTENU };
// Une même graine redonne toujours le même exercice. Une graine écrite vient d'un examen :
// « a:sujet:rang » pour un des 40 examens blancs, « p:nom:tirage » pour un exercice ajouté par un professeur, sinon un sujet de maths au hasard.
export function creer(id, graine) {
  if (typeof graine !== 'string') return CONTENU[id].g(...tirage(graine));
  const [genre, sujet, rang] = graine.split(':');
  if (genre === 'p') {
    const x = CONTENU[id].ajouts?.[sujet]; // il a pu être retiré depuis
    return x ? preparerAjout(id, x, tirage(+rang)[0]) : CONTENU[id].g(...tirage(+rang));
  }
  return genre === 'a' ? relireBlanc(sujet, +rang) : HASARD.maths.relire(graine);
}
export const cours = (id) => ({ ...CONTENU[id].cours, methodes: METHODES[id] });

const hasard = () => Math.floor(Math.random() * 2 ** 31);
// Les exercices ajoutés par un professeur sortent aussi souvent que les autres. Une leçon tirée au hasard compte pour 12.
function tirer(id) {
  const { g, ajouts = {}, auto } = CONTENU[id], a = Object.keys(ajouts), n = auto === false ? 0 : g.liste?.length ?? 12;
  return a.length && Math.random() * (n + a.length) < a.length ? `p:${a[Math.floor(Math.random() * a.length)]}:${hasard()}` : hasard();
}
// L'exercice du cours : toujours le même pour une leçon.
export const exemple = (id) => creer(id, CONTENU[id].auto === false ? `p:${Object.keys(CONTENU[id].ajouts)[0]}:1` : 1);
// Évite de reposer un énoncé déjà vu tant qu'il en reste d'autres. « vus » est complété au passage.
export function nouvelleGraine(id, vus = new Set()) {
  let graine = tirer(id);
  for (let i = 0; i < 60 && vus.has(creer(id, graine).q); i++) graine = tirer(id);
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
export const composerSujetBepc = (m) => HASARD[m.id].composer(m.chapitres.filter((c) => !c.neuf).map((c) => c.id), tirage(hasard())[0], hasard);
