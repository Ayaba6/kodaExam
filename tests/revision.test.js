import test from 'node:test';
import assert from 'node:assert/strict';
import { gratuit, matiereDe } from '../src/matieres/liste.js';
import { aRefaire, avancement, CAHIER_VIDE, composerProgramme, joursAvant, noterErreurs, programmeDuJour, semaine } from '../src/lib/revision.js';

const J = (n, h = 10) => new Date(2027, 1, 10 + n, h).getTime(); // 10 février 2027, un mercredi
const r = (chapitre, reussi, jour, type = 'exercice') => ({ chapitre, reussi, type, fait_le: new Date(J(jour)).toISOString() });
const tout = () => true;

test('une erreur revient le lendemain, puis 3 jours après, puis elle est réglée', () => {
  const e = { chapitre: 'racines', graine: 5 };
  let c = noterErreurs(CAHIER_VIDE, [{ ...e, reussi: false }], J(0));
  assert.equal(aRefaire(c, tout, J(0, 23)).length, 0);
  assert.equal(aRefaire(c, tout, J(1, 1)).length, 1);
  assert.equal(aRefaire(c, () => false, J(1)).length, 0);
  c = noterErreurs(c, [{ ...e, reussi: true }], J(1));
  assert.equal(aRefaire(c, tout, J(3)).length, 0);
  assert.equal(aRefaire(c, tout, J(4)).length, 1);
  const rate = noterErreurs(c, [{ ...e, reussi: false }], J(4));
  assert.deepEqual([rate.liste.length, rate.liste[0].niveau, rate.reglees], [1, 0, 0]);
  c = noterErreurs(c, [{ ...e, reussi: true }], J(4));
  assert.deepEqual(c, { liste: [], reglees: 1 });
  assert.equal(noterErreurs(CAHIER_VIDE, [{ ...e, reussi: true }]).liste.length, 0);
  assert.equal(CAHIER_VIDE.liste.length, 0);
});

test('le programme propose d\'abord ce qui est utile, jamais un chapitre fermé', () => {
  const debut = composerProgramme({ journal: [], cahier: CAHIER_VIDE, ouvert: gratuit, maintenant: J(0) });
  assert.equal(debut.length, 3);
  assert.ok(debut.every((t) => t.type === 'commencer' && gratuit(t.chapitre)));
  assert.equal(new Set(debut.map((t) => matiereDe(t.chapitre).id)).size, 3);

  const cahier = noterErreurs(CAHIER_VIDE, [{ chapitre: 'svt-digestion', graine: 1, reussi: false }], J(-1));
  const journal = [r('svt-digestion', false, -1), r('svt-digestion', true, -1), r('racines', false, -2), r('racines', false, -2)];
  const p = composerProgramme({ journal, cahier, ouvert: gratuit, maintenant: J(0) });
  assert.deepEqual(p.map((t) => t.type), ['erreurs', 'revoir', 'commencer']);
  assert.equal(p[1].chapitre, 'racines');
});

test('le programme reste le même dans la journée une fois commencé', () => {
  const etat = { journal: [], cahier: CAHIER_VIDE, ouvert: gratuit, maintenant: J(0) };
  const matin = programmeDuJour(null, etat), c = matin.taches[0].chapitre;
  const apres = { ...etat, journal: [r(c, true, 0), r(c, false, 0), r(c, true, 0), r(c, true, 0)] };
  assert.equal(programmeDuJour(matin, apres), matin);
  assert.deepEqual(avancement(matin.taches[0], apres), { fait: 3, but: 3 });
  assert.notEqual(programmeDuJour(matin, { ...apres, maintenant: J(1) }), matin);
  const cahier = noterErreurs(CAHIER_VIDE, [1, 2].map((graine) => ({ chapitre: 'racines', graine, reussi: false })), J(-1));
  const t = { type: 'erreurs', dues: 2 };
  assert.deepEqual(avancement(t, { ...etat, cahier }), { fait: 0, but: 2 });
  assert.deepEqual(avancement(t, { ...etat, cahier: noterErreurs(cahier, [{ chapitre: 'racines', graine: 1, reussi: false }], J(0)) }), { fait: 1, but: 2 });
});

test('un élève qui a tout commencé reçoit un examen, puis de l\'entretien', () => {
  const ids = matiereDe('svt-digestion').chapitres.map((c) => c.id), ouvert = (c) => ids.includes(c);
  const journal = ids.flatMap((c, i) => [r(c, true, -1 - i), r(c, true, -1 - i)]);
  const p = composerProgramme({ journal, cahier: CAHIER_VIDE, ouvert, maintenant: J(0) });
  assert.deepEqual(p.map((t) => t.type), ['examen', 'entretenir', 'entretenir']);
  assert.equal(p[1].chapitre, ids.at(-1));
  assert.ok(!composerProgramme({ journal: [r(ids[0], true, -2, 'examen'), ...journal], cahier: CAHIER_VIDE, ouvert, maintenant: J(0) }).some((t) => t.type === 'examen'));
});

test('semaine, jours d\'affilée et compte à rebours', () => {
  const s = semaine([r('racines', true, 0), r('racines', true, -1), r('racines', true, -2), r('racines', true, -4)], J(0));
  assert.deepEqual(s.jours.map((j) => j.fait), [true, true, true, false, false, false, false]);
  assert.equal(s.jours.findIndex((j) => j.aujourdhui), 2);
  assert.equal(s.suite, 3);
  assert.equal(semaine([r('racines', true, -1)], J(0)).suite, 1);
  assert.equal(semaine([r('racines', true, -2)], J(0)).suite, 0);
  assert.equal(joursAvant('2027-02-12', J(0, 23)), 2);
  assert.equal(joursAvant('', J(0)), null);
});
