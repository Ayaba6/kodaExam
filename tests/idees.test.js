import test from 'node:test';
import assert from 'node:assert/strict';
import { CARREAUX, IDEES, mesures, TRIANGLE } from '../src/maths/idees.js';
import { matiereDe } from '../src/matieres/liste.js';

test('chaque idée animée est courte et laisse le temps de lire', () => {
  for (const [id, { phrases, resume }] of Object.entries(IDEES)) {
    assert.equal(matiereDe(id)?.id, 'maths', id);
    assert.ok(resume);
    assert.ok(phrases.reduce((s, p) => s + p.d, 0) <= 40, `${id} dure plus de 40 secondes`);
    for (const { d, mots } of phrases) {
      const texte = mots.map((m) => m[1].replace(/<[^>]+>/g, '')).join(' ');
      assert.ok(d >= 0.8 + texte.length * 0.068, `${id}, trop vite : ${texte}`);
      mots.forEach(([quand], i) => assert.ok(quand < d - 1 && (i === 0 ? quand === 0 : quand > mots[i - 1][0]), texte));
    }
  }
});

test('les dessins disent vrai', () => {
  assert.equal(new Set(CARREAUX.map((c) => c.range.join())).size, 49);
  assert.equal(new Set(CARREAUX.map((c) => c.range[0])).size, 7);
  const long = ([a, b], [c, d]) => Math.hypot(a - c, b - d), { A, B, C } = TRIANGLE, u = long(B, C) / TRIANGLE.BC;
  assert.ok(Math.abs(long(A, B) / u - TRIANGLE.AB) < 0.05 && Math.abs(long(A, C) / u - TRIANGLE.AC) < 0.05);
  for (let k = 0.2; k < 0.9; k += 0.013) {
    const m = mesures(k);
    for (const x of [m.AM / 10, m.AN / 8, m.MN / 12]) assert.ok(Math.abs(x - m.k) < 1e-9);
  }
});
