import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chemin, taille } from '../src/lib/feuille.js';
import { chapitresDe } from '../src/prof/rangement.js';
import { MATIERES } from '../src/matieres/liste.js';

test('une photo est réduite sans être déformée, jamais agrandie', () => {
  assert.deepEqual(taille(4000, 3000), [2000, 1500]);
  assert.deepEqual(taille(3000, 4000), [1500, 2000]);
  assert.deepEqual(taille(800, 600), [800, 600]);
  assert.deepEqual(taille(10000, 1), [2000, 1]);
});

test('une photo est rangée chez son auteur, dans son envoi', () => assert.equal(chemin('a', 'b', 'c'), 'a/b/c.jpg'));

test('chaque leçon est dans un seul chapitre, pour savoir où ranger ses photos', () => {
  for (const m of MATIERES) {
    const l = chapitresDe(m).flatMap((c) => c.lecons.map((x) => x.id));
    assert.deepEqual([...l].sort(), m.chapitres.map((c) => c.id).sort(), m.id);
    assert.equal(new Set(l).size, l.length, m.id);
  }
});
