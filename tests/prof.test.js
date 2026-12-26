import test from 'node:test';
import assert from 'node:assert/strict';
import { creer } from '../src/matieres/contenu.js';
import { leconRacines } from '../src/maths/prof.js';

test('le prof dit et trouve la même chose que la correction', () => {
  let vus = 0;
  for (let g = 0; g < 600; g++) {
    const ex = creer('racines', g), n = [...ex.q.matchAll(/"r">(\d+)</g)].map((x) => +x[1]);
    if (!/^Calcule/.test(ex.q) || n.length !== 2 || !/\+/.test(ex.q)) continue;
    vus++;
    const l = leconRacines(...n), texte = l.map((x) => x.dit).join(' ');
    assert.match(texte, new RegExp(`La réponse est ${ex.v[0]} racine de ${ex.v[1]}\\.`), ex.q);
    for (const [, a, b, c] of texte.matchAll(/(\d+) divisé par (\d+), ça fait (\d+)/g)) assert.equal(a / b, +c);
    for (const [, a, l2] of texte.matchAll(/(\d+) divisé par ([^ç]*), ça ne tombe/g)) for (const b of l2.match(/\d+/g)) assert.notEqual(a % b, 0);
    for (const [, a, c] of texte.matchAll(/(\d+(?: fois \d+)+), ça fait (\d+)/g)) assert.equal(a.split(' fois ').reduce((x, y) => x * y, 1), +c);
    assert.doesNotMatch(JSON.stringify(l), /undefined|NaN|null/);
    // Rien ne sort de la page de 320 sur 334.
    for (const p of l) for (const t of p.traits) assert.ok(t.x >= 0 && t.x < 300 && t.y >= 0 && t.y <= 306, `${ex.q} ${t.x} ${t.y}`);
  }
  assert.ok(vus > 50);
});
