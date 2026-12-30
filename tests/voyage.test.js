import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MATIERES, matiere } from '../src/matieres/liste.js';
import { MEMO_VIDE, parties } from '../src/lib/parcours.js';
import { ARRIVEE, CARTE, LIEUX, lieuDe, situer, TRAJETS, voyage } from '../src/lib/voyage.js';

const juste = (chapitre) => Array.from({ length: 3 }, () => ({ chapitre, reussi: true, type: 'exercice', fait_le: '2027-02-10T10:00:00Z' }));
const carte = (v, id) => v.cartes.find((c) => c.id === id);

test('chaque partie a son lieu, jamais deux fois le même dans une matière', () => {
  for (const m of MATIERES) {
    assert.equal(TRAJETS[m.id].length, parties(m).length, m.nom);
    assert.equal(new Set(TRAJETS[m.id]).size, TRAJETS[m.id].length, m.nom);
    assert.ok(TRAJETS[m.id].every((x) => LIEUX[x] && x !== ARRIVEE), m.nom);
  }
  for (const id of Object.keys(LIEUX)) if (id !== ARRIVEE) assert.ok(MATIERES.some((m) => TRAJETS[m.id].includes(id)), id);
});

test('chaque lieu est dessiné et tient sur la carte', () => {
  const dessins = readFileSync('src/composants/Lieu.jsx', 'utf8');
  for (const id of Object.keys(LIEUX)) {
    const [x, y] = situer(id);
    assert.ok(x > 0 && x < CARTE[0] && y > 0 && y < CARTE[1], id);
    assert.ok(dessins.includes(`\n  ${id}: `), id);
  }
});

test('un défi réussi donne la carte du lieu, avec le tampon de la matière', () => {
  const pc = matiere('pc'), p = parties(pc)[0], vide = voyage([]);
  assert.equal(vide.gagnees, 0);
  assert.equal(carte(voyage(p.lecons.flatMap((l) => juste(l.id))), lieuDe(pc, 0)).gagnes.length, 0, 'sans le défi, pas de carte');
  const v = voyage(p.lecons.flatMap((l) => juste(l.id)), { ...MEMO_VIDE, defis: [p.lecons.at(-1).id] });
  assert.equal(v.gagnees, 1);
  assert.deepEqual(carte(v, lieuDe(pc, 0)).gagnes.map((x) => x.m.id), ['pc']);
});

test('Ouagadougou est l\'arrivée : il faut finir tout le parcours d\'une matière', () => {
  const pc = matiere('pc'), tout = pc.chapitres.flatMap((c) => juste(c.id)), defis = parties(pc).map((x) => x.lecons.at(-1).id);
  assert.equal(carte(voyage(tout, { ...MEMO_VIDE, defis: defis.slice(1) }), ARRIVEE).gagnes.length, 1, 'un défi oublié sur un autre téléphone est retrouvé');
  assert.equal(carte(voyage(tout, { ...MEMO_VIDE, defis: defis.slice(0, -1) }), ARRIVEE).gagnes.length, 0);
  assert.equal(voyage(tout, { ...MEMO_VIDE, defis }).gagnees, 7);
});
