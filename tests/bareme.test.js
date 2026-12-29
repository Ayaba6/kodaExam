// src/matieres/bareme.js résume les examens pour le programme de révision, sans avoir à les charger.
// Après un changement dans les examens : ECRIRE=1 node --test tests/bareme.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import './tout.js';
import { MATIERES } from '../src/matieres/liste.js';
import { creer } from '../src/matieres/contenu.js';
import { BLANCS } from '../src/matieres/lots.js';

const FICHIER = 'src/matieres/bareme.js';
function calculer() {
  const points = {}, sans = [], sujets = {};
  for (const m of MATIERES) {
    const B = BLANCS[m.id], annales = B.EXAMENS.filter((e) => e.type === 'annales'), questions = new Set();
    for (const e of B.EXAMENS) {
      const l = B.composerSujet(e.id).map((q) => [q.id, creer(q.id, q.graine)]), total = l.reduce((t, [, x]) => t + (x.points ?? 1), 0);
      for (const [id, x] of l) {
        if (!x.trace) questions.add(id);
        if (e.type === 'annales') points[id] = (points[id] ?? 0) + (20 * (x.points ?? 1)) / total / annales.length;
      }
    }
    sans.push(...m.chapitres.map((c) => c.id).filter((id) => !questions.has(id)));
    sujets[m.id] = B.EXAMENS.map((e) => [e.id, e.t]);
  }
  const ligne = (m) => m.chapitres.filter((c) => points[c.id]).map((c) => `'${c.id}': ${+points[c.id].toFixed(2)}`).join(', ');
  return `// Écrit par tests/bareme.test.js, à partir des examens. Ne pas changer à la main.
// Ce que chaque chapitre rapporte au BEPC, en moyenne, sur 20, dans les années passées retrouvées. Absent : 0.
export const POINTS = {
${MATIERES.map((m) => `  ${ligne(m)},`).join('\n')}
};
// Ces chapitres n'ont pas de question à corriger seule : on les travaille dans les examens complets.
export const SANS_QUESTION = new Set(${JSON.stringify(sans).replace(/"/g, '\'')});
// Les examens blancs, dans l'ordre où on les propose : les années passées d'abord.
export const SUJETS = {
${MATIERES.map((m) => `  ${m.id}: ${JSON.stringify(sujets[m.id]).replace(/'/g, '\\\'').replace(/"/g, '\'')},`).join('\n')}
};
`;
}

test('le résumé des examens est à jour', () => {
  const attendu = calculer();
  if (process.env.ECRIRE) writeFileSync(FICHIER, attendu);
  assert.ok(existsSync(FICHIER) && readFileSync(FICHIER, 'utf8').replace(/\r\n/g, '\n') === attendu, 'relance avec ECRIRE=1');
});
