// Les astuces : une par leçon de maths et de physique-chimie, courte, sans balise cassée.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ASTUCES } from '../src/matieres/astuces.js';
import { MATIERES } from '../src/matieres/liste.js';

test('chaque leçon de maths et de PC a son astuce, courte et propre', () => {
  assert.deepEqual(Object.keys(ASTUCES).sort(), [...MATIERES[0].chapitres, ...MATIERES[1].chapitres].map((c) => c.id).sort());
  for (const [id, t] of Object.entries(ASTUCES)) {
    const lu = t.replace(/<[^>]+>/g, '');
    assert.ok(lu.length <= 150, `${id} : ${lu.length}`);
    assert.doesNotMatch(lu, /undefined|NaN|<|>(?! )/, id);
    assert.equal((t.match(/<span/g) ?? []).length, (t.match(/<\/span/g) ?? []).length, id);
  }
});
