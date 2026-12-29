import t1 from './trimestre1.js';
import t2 from './trimestre2.js';
import t3 from './trimestre3.js';

import pc from '../../pc/idees.js';
import svt from '../../svt/idees.js';
import hg from '../../hg/idees.js';
import fr from '../../fr/idees.js';
import en from '../../en/idees.js';
import { FILMS as films } from './films.js';
import { FILMS_PC } from '../../pc/films.js';
import { FILMS_SVT } from '../../svt/films.js';
import { FILMS_HG } from '../../hg/films.js';
import { FILMS_FR } from '../../fr/films.js';
import { FILMS_EN } from '../../en/films.js';

export const FILMS = { ...films, ...FILMS_PC, ...FILMS_SVT, ...FILMS_HG, ...FILMS_FR, ...FILMS_EN };

// L'idée de chaque leçon de maths, de physique-chimie, de SVT, d'histoire-géographie, de français et d'anglais, à toucher. Une leçon :
//   reglages : { nom: [min, max, pas, nom lu à voix haute] }, depart : leurs valeurs au début
//   toucher(x, y, debut, valeurs) : ce que le doigt change ; « debut » est l'endroit où il s'est posé
//   dessin(valeurs, mission) : le SVG ; lire(valeurs, mission) : la phrase sous le dessin
//   intro : la démonstration, puis missions : ce que l'élève doit réussir (« avant » = sa réussite précédente)
export const IDEES = { ...t1, ...t2, ...t3, ...pc, ...svt, ...hg, ...fr, ...en };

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

const doux = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
// L'image d'un film, à la seconde t de la phrase n.
export function image(id, film, n, t) {
  const idee = IDEES[id];
  if (film.style === 'bouge') {
    const de = film.phrases.slice(0, n).reduce((v, p) => ({ ...v, ...p.vers }), idee.depart), { d, vers } = film.phrases[n], p = doux(t, 0.1 * d, 0.7 * d), v = { ...de };
    for (const [k, a] of Object.entries(vers)) v[k] = Math.round((de[k] + (a - de[k]) * p) / film.fin[k]) * film.fin[k];
    for (const k in v) v[k] = Math.round(v[k] * 1e6) / 1e6;
    // Rien à toucher pendant le film : les points rouges deviennent de simples points.
    return idee.dessin(v, 0).replace(/<circle [^>]*class="halo"\/>/g, '').replace(/r="9" class="main"/g, 'r="4" class="point"').replace(/\d+\.\d{3,}/g, (x) => String(Math.round(x * 100) / 100));
  }
  const debut = film.phrases.slice(0, n + 1).findLastIndex((p) => p.efface);
  return film.phrases.slice(Math.max(0, debut), n + 1).map((p, i, l) => {
    const s = i < l.length - 1 ? 99 : t;
    return p.morceaux.map(([quand, svg, dx, dy]) => {
      if (dx === undefined) { const o = doux(s, quand, quand + 0.4); return o ? (o === 1 ? svg : `<g opacity="${o.toFixed(2)}">${svg}</g>`) : ''; }
      // Un morceau qui glisse : déjà là s'il vient d'une feuille effacée, sinon il apparaît en route.
      const o = 1 - doux(s, quand, quand + 1.1), vu = p.efface ? 1 : doux(s, quand, quand + 0.4);
      return vu ? (o ? `<g transform="translate(${(dx * o).toFixed(1)} ${(dy * o).toFixed(1)})" opacity="${vu.toFixed(2)}">${svg}</g>` : svg) : '';
    }).join('');
  }).join('');
}
