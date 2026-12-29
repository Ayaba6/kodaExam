// Tout le contenu : cours et exercices. Chargé seulement par les écrans qui en ont besoin.
import { CHAPITRES as MATHS, tirage } from '../maths/generateurs.js';
import { COURS as COURS_MATHS } from '../maths/cours.js';
import { COURS_SUITE, SUITE } from '../maths/suite.js';
import { COURS_REELS, REELS } from '../maths/reels.js';
import { COURS_RADICAUX, RADICAUX } from '../maths/radicaux.js';
import { PROGRAMME_1 } from '../maths/trimestre1.js';
import { PROGRAMME_2 } from '../maths/trimestre2.js';
import { PROGRAMME_3 } from '../maths/trimestre3.js';
import { TEXTES } from '../maths/textes.js';
import { composerBepc, relireBepc } from '../maths/bepc.js';
import { METHODES } from './methodes.js';
import physique from './physique.js';
import chimie from './chimie.js';
import mecanique from './mecanique.js';
import svt from './svt.js';
import { CHAPITRES as SVT } from '../svt/chapitres.js';
import francais from './francais.js';
import { CHAPITRES as FR } from '../fr/chapitres.js';
import histoire from './histoire.js';
import { CHAPITRES as HG } from '../hg/chapitres.js';
import anglais from './anglais.js';
import { CHAPITRES as EN } from '../en/chapitres.js';

const maths = Object.fromEntries([...MATHS, ...SUITE, ...REELS, ...RADICAUX, ...PROGRAMME_1, ...PROGRAMME_2, ...PROGRAMME_3].map((c) => [c.id, { cours: COURS_MATHS[c.id] ?? COURS_SUITE[c.id] ?? COURS_REELS[c.id] ?? COURS_RADICAUX[c.id] ?? TEXTES[c.id].cours, g: (R, P) => c.g(R, P) }]));
export const CONTENU = { ...maths, ...physique, ...chimie, ...mecanique, ...svt, ...SVT, ...francais, ...FR, ...histoire, ...HG, ...anglais, ...EN };

// Une même graine redonne toujours le même exercice. Une graine écrite vient d'un sujet type BEPC.
export const creer = (id, graine) => (typeof graine === 'string' ? relireBepc(graine) : CONTENU[id].g(...tirage(graine)));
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
export const composerSujetBepc = (m) => composerBepc(m.chapitres.map((c) => c.id), tirage(hasard())[0], hasard);
