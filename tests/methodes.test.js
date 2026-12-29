// Chaque correction suit la méthode affichée dans le cours : mêmes étapes, même ordre.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { MATIERES } from '../src/matieres/liste.js';
import { cours, creer } from '../src/matieres/contenu.js';
import { METHODES } from '../src/matieres/methodes.js';

const ids = MATIERES.flatMap((m) => m.chapitres.map((c) => c.id));

test('chaque chapitre a sa méthode', () => {
  assert.deepEqual(Object.keys(METHODES).sort(), [...ids].sort());
  for (const id of ids) {
    assert.equal(cours(id).methodes, METHODES[id]);
    for (const { quand, etapes } of METHODES[id]) assert.ok(quand && etapes.length >= 3 && new Set(etapes).size === etapes.length, `${id} : ${quand}`);
  }
});

test('chaque correction suit une des méthodes du chapitre', () => {
  for (const id of ids) {
    const connues = METHODES[id].map((m) => m.etapes.join(' > ')), vues = new Set();
    for (let g = 0; g < 1000; g++) {
      const x = creer(id, g * 7919 + 5), suite = x.s.map((e) => e.faire).join(' > ');
      assert.ok(connues.includes(suite), `${id} : « ${suite} » (${x.q.replace(/<svg.*?<\/svg>/gs, '')})`);
      assert.ok(x.s.every((e) => e.calcul.length || e.pourquoi), `${id} : étape vide (${x.q})`);
      vues.add(suite);
    }
    assert.equal(vues.size, new Set(connues).size, `${id} : une méthode du cours n'a aucun exercice`);
  }
});
