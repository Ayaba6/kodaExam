// Le programme de révision jusqu'au BEPC.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { gratuit, matiereDe, MATIERES } from '../src/matieres/liste.js';
import { SANS_QUESTION, SUJETS } from '../src/matieres/bareme.js';
import { BLANCS } from '../src/matieres/lots.js';
import { creer } from '../src/matieres/contenu.js';
import { composerPlan, enHeure, enSemaines, HEURES, questionsDe, REGLAGES, tachesDe } from '../src/lib/plan.js';
import { avancement, CAHIER_VIDE, composerProgramme } from '../src/lib/revision.js';
import { fusionner } from '../src/lib/journal.js';

const J = (n, h = 10) => new Date(2027, 1, 10 + n, h).getTime(); // 10 février 2027, un mercredi
const dateDans = (n) => { const d = new Date(J(n)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fait = (chapitre, jour, epreuve, reussi = true) => Array.from({ length: 3 }, () => ({ chapitre, reussi, type: 'exercice', fait_le: new Date(J(jour)).toISOString(), ...(epreuve && { epreuve }) }));
const plan = (reglages = {}, etat = {}) => composerPlan({ ...REGLAGES, date: dateDans(118), ...reglages }, { journal: [], ouvert: () => true, maintenant: J(0), ...etat });

test('le programme va d\'aujourd\'hui à la veille, sans travail les jours de repos', () => {
  for (const total of [1, 2, 3, 10, 22, 45, 118, 300]) for (const temps of [1, 2, 3, 6]) for (const jours of [[1, 2, 3, 4, 5, 6], [3], [0, 6], [1, 2, 3, 4, 5, 6, 0]]) {
    const p = plan({ date: dateDans(total), temps, jours }), vus = new Set();
    assert.equal(p.jours.length, total); assert.equal(p.jours[0].jour, dateDans(0)); assert.equal(p.jours.at(-1).type, 'veille');
    for (const j of p.jours) {
      const travail = jours.includes(new Date(`${j.jour}T12:00`).getDay());
      if (!travail && j.type !== 'veille') assert.deepEqual([j.type, j.seances.length, j.examen], ['repos', 0, null]);
      if (travail && j.reste > 1) assert.ok(j.examen ? !j.seances.length : j.seances.length === temps, `${j.jour} ${j.type}`);
      assert.equal(new Set(j.seances.map((s) => s.chapitre)).size, j.seances.length);
      for (const s of j.seances) if (!s.revoir) { assert.ok(!vus.has(s.chapitre)); vus.add(s.chapitre); }
    }
    assert.equal(vus.size + p.laisses, p.chapitres);
    assert.equal(enSemaines(p.jours).flat().length, total);
  }
  assert.equal(plan({ date: dateDans(0) }).jours.length, 0);
  assert.equal(plan({ date: dateDans(-1) }), null);
  assert.equal(plan({ date: '' }), null);
});

test('peu de temps : toutes les matières avancent, avec ce qui rapporte le plus', () => {
  const p = plan({ date: dateDans(40) }), l = p.jours.flatMap((j) => j.seances).filter((s) => !s.revoir).map((s) => s.chapitre);
  assert.equal(new Set(l.map((c) => matiereDe(c).id)).size, 6);
  for (const c of ['repere', 'pc-oxydation', 'fr-comprendre', 'en-reading']) assert.ok(l.includes(c), c);
  const examens = p.jours.filter((j) => j.examen).map((j) => j.examen);
  assert.equal(new Set(examens.map((x) => x.sujet)).size, examens.length);
  assert.equal(new Set(examens.map((x) => x.matiere)).size, 6);
  assert.ok(examens.every((x) => BLANCS[x.matiere].SUJETS[x.sujet]));
});

test('le programme suit le travail fait, et ne bouge pas pendant la journée', () => {
  const a = plan(), c = a.jours[0].seances[0].chapitre;
  const midi = plan({}, { journal: [...fait(c, 0), ...fait(c, 0, true)] });
  assert.deepEqual(midi.jours, a.jours);
  const demain = plan({}, { journal: [...fait(c, 0), ...fait(c, 0, true)], maintenant: J(1) });
  assert.equal(demain.finis, 1);
  assert.ok(!demain.jours.flatMap((j) => j.seances).some((s) => s.chapitre === c && !s.revoir));
  // Le cours fait sans les questions d'examen : il ne reste que les questions.
  const moitie = plan({}, { journal: fait(c, -1) });
  const s = moitie.jours.flatMap((j) => j.seances).find((x) => x.chapitre === c);
  assert.deepEqual([s.appris, tachesDe({ seances: [s] }).map((t) => t.type)], [true, ['epreuve']]);
  // Un sujet déjà passé n'est pas reproposé.
  const deja = SUJETS.pc[0][0], n = plan({}, { notes: (m) => (m === 'pc' ? { [deja]: [{ debut: J(-2), note: 12 }] } : {}) });
  assert.ok(!n.jours.some((j) => j.examen?.sujet === deja));
});

test('un horaire différent chaque jour', () => {
  const semaine = { 1: { temps: 1, heure: 1170 }, 2: { temps: 0, heure: 1080 }, 3: { temps: 4, heure: 900 }, 4: { temps: 0, heure: 1080 }, 5: { temps: 2, heure: 1080 }, 6: { temps: 2, heure: 480 }, 0: { temps: 0, heure: 1080 } };
  const p = plan({ semaine });
  for (const j of p.jours) {
    const h = semaine[new Date(`${j.jour}T12:00`).getDay()];
    assert.deepEqual([j.temps, j.heure], [h.temps, h.heure]);
    if (j.type === 'etude') assert.equal(j.seances.length, h.temps);
    if (!h.temps && j.reste > 1) assert.equal(j.type, 'repos');
    // L'examen blanc de la semaine tombe le jour où il a le plus de temps : le mercredi.
    if (j.examen && j.reste > 21) assert.equal(h.temps, 4);
  }
  assert.ok(p.examens > 5);
  const pareil = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((j) => [j, { temps: j ? 2 : 0, heure: 1080 }]));
  assert.deepEqual(plan({ semaine: pareil }), plan());
});

test('les heures proposées s\'écrivent simplement', () => {
  assert.deepEqual([HEURES[0], HEURES.at(-1), REGLAGES.heure, 1410 + 60].map((h) => enHeure(h).replace(/\u00a0/g, ' ')), ['5 h', '22 h 30', '18 h', '0 h 30']);
  assert.ok(HEURES.includes(REGLAGES.heure));
});

test('un chapitre fermé n\'est jamais proposé', () => {
  const p = plan({}, { ouvert: gratuit });
  assert.ok(p.jours.flatMap((j) => j.seances).every((s) => gratuit(s.chapitre)));
  assert.equal(p.examens, 0);
  const seule = plan({ matieres: ['pc'] });
  assert.ok(seule.jours.flatMap((j) => j.seances).every((s) => matiereDe(s.chapitre).id === 'pc') && seule.laisses === 0);
});

test('les tâches du jour se cochent : le cours et les questions d\'examen comptent à part', () => {
  const etat = { journal: [], cahier: CAHIER_VIDE, ouvert: () => true, maintenant: J(0) };
  const t = composerProgramme({ ...etat, prevues: tachesDe(plan().jours[0]) }), c = t[0].chapitre;
  assert.deepEqual(t.slice(0, 2).map((x) => [x.type, x.chapitre]), [['commencer', c], ['epreuve', c]]);
  assert.deepEqual(t.slice(0, 2).map((x) => avancement(x, { ...etat, journal: fait(c, 0) }).fait), [3, 0]);
  assert.deepEqual(t.slice(0, 2).map((x) => avancement(x, { ...etat, journal: fait(c, 0, true) }).fait), [0, 3]);
  const x = { ...fait(c, 0, true)[0], id: 'a' };
  assert.equal(fusionner([x], [{ id: 'a', chapitre: c, reussi: true, type: 'exercice', fait_le: x.fait_le }])[0].epreuve, true);
});

test('les questions d\'examen d\'un chapitre : trois, corrigeables, et différentes la fois suivante', () => {
  for (const m of MATIERES) for (const { id } of m.chapitres) {
    const lire = (g) => creer(id, g), l = questionsDe(id, BLANCS[m.id], lire);
    assert.equal(l.length === 0, SANS_QUESTION.has(id), id);
    assert.equal(new Set(l.map((q) => q.graine)).size, l.length);
    for (const q of l) { const ex = lire(q.graine); assert.ok(!ex.trace && ex.v.length && ex.s.length && q.t, id); }
  }
  const lire = (g) => creer('pc-ohm', g), un = questionsDe('pc-ohm', BLANCS.pc, lire), deux = questionsDe('pc-ohm', BLANCS.pc, lire, un.map((q) => q.graine));
  assert.ok(un.length === 3 && deux.length === 3 && un.every((q) => !deux.some((x) => x.graine === q.graine)));
  assert.equal(new Set(un.map((q) => q.sujet)).size, 3);
});
