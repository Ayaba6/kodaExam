import test from 'node:test';
import assert from 'node:assert/strict';
import { MATIERES, matiere } from '../src/matieres/liste.js';
import { joindreMemos, MEMO_VIDE, parcours, parties, repartir, versPas } from '../src/lib/parcours.js';
import { composerProgramme, CAHIER_VIDE } from '../src/lib/revision.js';

const pc = matiere('pc'), juste = (chapitre, n = 3, plus = {}) => Array.from({ length: n }, () => ({ chapitre, reussi: true, type: 'exercice', fait_le: '2027-02-10T10:00:00Z', ...plus }));
const etats = (p) => p.pas.map((x) => x.etat);

test('chaque leçon est dans une seule partie, dans l\'ordre', () => {
  for (const m of MATIERES) {
    assert.deepEqual(parties(m).flatMap((p) => p.lecons.map((l) => l.id)), m.chapitres.map((c) => c.id), m.nom);
    assert.ok(parties(m).every((p) => p.t && p.lecons.length >= 2), m.nom);
    assert.equal(new Set(parties(m).map((p) => p.t)).size, parties(m).length, m.nom);
  }
});

test('au départ, une seule leçon est ouverte, et elle commence par le cours', () => {
  for (const m of MATIERES) {
    const p = parcours(m, []);
    assert.equal(p.ici.id, m.chapitres[0].id);
    assert.deepEqual([...new Set(etats(p).slice(1))], ['ferme']);
    assert.deepEqual(versPas(m, p.ici), { to: `/chapitre/${m.chapitres[0].id}`, state: { exos: false } });
  }
  assert.equal(versPas(pc, parcours(pc, [], { ...MEMO_VIDE, cours: ['pc-poids'] }).ici).state.exos, true);
});

test('trois exercices justes ouvrent la leçon suivante, un examen ne compte pas', () => {
  assert.equal(parcours(pc, juste('pc-poids', 2)).ici.id, 'pc-poids');
  assert.equal(parcours(pc, juste('pc-poids', 3, { type: 'examen' })).ici.id, 'pc-poids');
  assert.equal(parcours(pc, juste('pc-poids', 5, { reussi: false })).ici.id, 'pc-poids');
  const p = parcours(pc, juste('pc-poids'));
  assert.equal(p.ici.id, 'pc-poulies');
  // Des erreurs plus tard ne referment jamais une leçon.
  assert.equal(parcours(pc, [...juste('pc-poids', 9, { reussi: false }), ...juste('pc-poids')]).ici.id, 'pc-poulies');
});

test('le défi garde la porte de la partie suivante', () => {
  const [a, b] = parties(pc), faits = a.lecons.flatMap((l) => juste(l.id));
  const p = parcours(pc, faits);
  assert.equal(p.ici.type, 'defi');
  assert.equal(versPas(pc, p.ici).to, '/defi/pc/1');
  assert.equal(p.parties[1].ouverte, false);
  const q = parcours(pc, faits, { ...MEMO_VIDE, defis: [a.lecons.at(-1).id] });
  assert.equal(q.ici.id, b.lecons[0].id);
  assert.equal(q.finis, a.lecons.length + 1);
  // Nouveau téléphone : le défi est oublié, mais la suite est déjà faite.
  assert.equal(parcours(pc, [...faits, ...juste(b.lecons[0].id)]).ici.id, b.lecons[1].id);
});

test('commencer plus loin ouvre cette partie et tout ce qui précède', () => {
  const p = parcours(pc, [], { ...MEMO_VIDE, sauts: { pc: parties(pc)[2].lecons[0].id } });
  assert.equal(p.ici.id, parties(pc)[2].lecons[0].id);
  assert.ok(p.pas.filter((x) => x.partie < 2).every((x) => x.etat === 'ouvert'));
  assert.ok(p.pas.filter((x) => x.partie > 2).every((x) => x.etat === 'ferme'));
  const du = composerProgramme({ journal: [], cahier: CAHIER_VIDE, ouvert: (c) => c.startsWith('pc-'), saute: (c) => p.pas.some((x) => x.id === c && x.etat === 'ouvert') });
  assert.equal(du[0].chapitre, p.ici.id);
});

test('une leçon travaillée par le programme reste ouverte, sans changer la suite', () => {
  const p = parcours(pc, juste('pc-ohm', 1));
  assert.equal(p.ici.id, 'pc-poids');
  assert.equal(p.pas.find((x) => x.id === 'pc-ohm').etat, 'ouvert');
});

test('tout fini : plus de pas à faire, le parcours mène aux examens', () => {
  const tout = pc.chapitres.flatMap((c) => juste(c.id)), p = parcours(pc, tout, { ...MEMO_VIDE, defis: parties(pc).map((x) => x.lecons.at(-1).id) });
  assert.equal(p.ici, null);
  assert.equal(p.finis, p.pas.length);
  assert.equal(versPas(pc, p.ici).to, '/matiere/pc/examen');
});

test('les questions d\'une série couvrent toutes les leçons', () => {
  const l = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  for (let k = 0; k < 50; k++) {
    assert.equal(new Set(repartir(l, 5)).size, 5);
    assert.deepEqual(new Set(repartir(['a', 'b'], 5)), new Set(['a', 'b']));
  }
  assert.deepEqual(joindreMemos({ cours: ['a'], defis: [], sauts: { pc: 'x' } }, { cours: ['a', 'b'], defis: ['c'], sauts: {} }), { cours: ['a', 'b'], defis: ['c'], sauts: { pc: 'x' } });
});
