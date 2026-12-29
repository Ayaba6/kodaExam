// Les examens blancs de SVT : barème, choix, places des bonnes réponses, dessins et textes des corrections.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS, relireBlanc } from '../src/matieres/examens.js';
import { pointsDe } from '../src/matieres/points.js';
import { verifier } from '../src/maths/verifier.js';

const { EXAMENS, FAMILLES, SUJETS, composerSujet, POINTS_CHOISIS } = BLANCS.svt, m = MATIERES.find((x) => x.id === 'svt');
const tous = Object.keys(SUJETS).map((id) => [id, composerSujet(id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const somme = (l) => l.reduce((t, q) => t + q.points, 0), nu = (t) => t.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ');
const enonce = (p, x) => `${p.contexte ?? ''} ${x.q} ${x.a ?? ''}`;

test('40 examens de SVT, tous prêts : 11 années passées, 10 mélangés, 19 KodaExam', () => {
  assert.equal(new Set(EXAMENS.map((x) => x.id)).size, 40); assert.equal(m.sujets, 40);
  assert.deepEqual(Object.keys(SUJETS).sort(), EXAMENS.map((x) => x.id).sort());
  assert.deepEqual(FAMILLES.map(([t]) => EXAMENS.filter((x) => x.type === t).length), [11, 10, 19]);
  for (const id of POINTS_CHOISIS) assert.ok(SUJETS[id], id);
  assert.equal(relireBlanc('svt-2026', 0).q, SUJETS['svt-2026'][0].questions[0].q);
});

test('chaque sujet de SVT vaut 20 points, et les bonnes réponses les donnent tous', () => {
  const ids = m.chapitres.map((c) => c.id), vus = new Set();
  for (const [id, l] of tous) {
    assert.equal(somme(SUJETS[id].flatMap((p) => p.questions)), 20, id);
    for (const { sous, questions } of SUJETS[id]) assert.equal(somme(questions), +sous.match(/^([\d,]+) points/)[1].replace(',', '.'), `${id} ${sous}`);
    for (const { id: chapitre, ex } of l) {
      vus.add(chapitre); assert.ok(ids.includes(chapitre), chapitre);
      if (ex.trace) { assert.ok(ex.s.some((e) => e.dessin) && !ex.v.length, ex.q); continue; }
      assert.ok(ex.v.length <= 10, ex.q);
      assert.deepEqual([...ex.a.matchAll(/\{(\d)\}/g)].map((x) => +x[1]), ex.v.map((_, i) => i), ex.q);
      if (ex.bareme) assert.deepEqual([ex.bareme.reduce((t, b) => t + b[0], 0), ex.bareme.reduce((t, b) => t + b[1], 0)], [ex.v.length, ex.points], ex.q);
      for (const [i, choix] of Object.entries(ex.sel ?? {})) assert.ok(choix.includes(ex.v[i]) && new Set(choix).size === choix.length && choix.length > 1 && (ex.qcm || choix.every((c) => !/[<{]/.test(c))), `${ex.q} ${choix}`);
      assert.equal(pointsDe(ex, ex.v.map(String), verifier), ex.points, ex.q); assert.equal(pointsDe(ex, [], verifier), 0);
      assert.equal(pointsDe(ex, ex.v.map(() => '777'), verifier), 0);
      if (ex.qcm) assert.ok(ex.sel[0].length === 4 || (ex.ordre && ex.sel[0].length === 3), ex.q); // ordre : les choix du vrai sujet
    }
  }
  assert.deepEqual([...vus].sort(), [...ids].sort());
});

test('SVT : la bonne réponse d\'une question à choix est à toutes les places', () => {
  for (const [id, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm && !ex.ordre).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`);
  }
});

test('SVT : corrections courtes, sans texte cassé, dessins dans leur cadre', () => {
  for (const [, l] of tous) for (const { ex, graine } of l) {
    assert.ok(ex.s.length >= 1, graine);
    assert.doesNotMatch(nu(JSON.stringify([ex.q, ex.a, ex.s])), /undefined|NaN|\[object|\[\[|\]\]\w/, graine);
    for (const { faire, pourquoi = '' } of ex.s) for (const phrase of pourquoi.split('<br>')) assert.ok(phrase.length <= 95, `${graine}, « ${faire} » : ${phrase}`);
    for (const svg of JSON.stringify([ex.q, ex.s]).replace(/\\"/g, '"').match(/<svg.*?<\/svg>/g) ?? []) {
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/, graine); assert.match(svg, /aria-label="[^"]+"/, graine);
      const [w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
      for (const [, x, y] of svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)) assert.ok(+x >= 0 && +x <= w && +y >= 8 && +y <= h, `${graine} (${x} ; ${y})`);
    }
  }
});

test('sujets mélangés de SVT : exercices entiers, une seule fois, années différentes', () => {
  const vus = new Set();
  for (const { id } of EXAMENS.filter((x) => x.type === 'melange')) {
    const annees = SUJETS[id].map((p) => p.questions[0].source.slice(4, 8)); assert.equal(new Set(annees).size, annees.length, id); assert.ok(annees.length >= 4, id);
    for (const p of SUJETS[id]) {
      const source = p.questions[0].source, modele = SUJETS[source].find((y) => y.contexte === p.contexte && y.questions[0].q === p.questions[0].q && y.questions[0].a === p.questions[0].a);
      assert.equal(modele?.questions.length, p.questions.length, id); assert.equal(somme(modele.questions), somme(p.questions));
      const cle = `${source} ${modele.titre}`; assert.ok(!vus.has(cle), cle); vus.add(cle);
    }
  }
});

test('sujets KodaExam de SVT : format 2026, énoncés nouveaux, situation à rédiger', () => {
  const vus = new Set(EXAMENS.filter((x) => x.type === 'annales').flatMap(({ id }) => SUJETS[id].flatMap((p) => p.questions.map((x) => enonce(p, x)))));
  for (const { id } of EXAMENS.filter((x) => x.type === 'kodaexam')) {
    assert.deepEqual(SUJETS[id].map((p) => somme(p.questions)), [3, 3.5, 3, 3, 2.5, 5], id);
    assert.ok(new Set(SUJETS[id].flatMap((p) => p.questions).map((x) => x.chapitre)).size >= 5, id);
    for (const p of SUJETS[id]) for (const x of p.questions) { const e = enonce(p, x); assert.ok(!vus.has(e), `${id} : ${e}`); vus.add(e); }
    const [c1, c2] = SUJETS[id][5].questions; assert.ok(c1.redaction.length >= 2 && c2.redaction.length >= 2 && c1.note, id);
  }
});

test('SVT, années passées : les vrais choix, dans le vrai ordre', () => {
  const qcm = (id) => tous.find(([x]) => x === id)[1].map((y) => y.ex).filter((ex) => ex.ordre).map((ex) => 'abcd'[ex.sel[0].indexOf(ex.v[0])]).join('');
  assert.deepEqual(['svt-2017', 'svt-2019', 'svt-2019-2', 'svt-2021', 'svt-2024'].map(qcm), ['accb', 'dcbccbcbb', 'baacbcbacab', 'dccabd', 'bcaca']);
  assert.ok(EXAMENS.every((x) => (x.type === 'annales') === Boolean(x.vrai)));
  assert.equal(108 / 3, 36); assert.equal(250 * 3, 375 * 2);
});

// Les réponses à calculer, refaites depuis l'énoncé.
test('SVT : cycles et énergies refaits à part', () => {
  const lire = (id, mot) => { const q = tous.find(([x]) => x === id)[1].map((y) => y.ex).filter((ex) => (ex.question ?? ex.q).includes(mot)); assert.equal(q.length, 1, `${id} ${mot}`); return q[0].v; };
  const jour = (m1, j, n) => new Date(Date.UTC(2026, m1 - 1, j + n)), date = (d) => [d.getUTCDate(), d.getUTCMonth() + 1];
  assert.deepEqual(lire('svt-2022', 'durée du cycle'), [(Date.UTC(2018, 3, 22) - Date.UTC(2018, 2, 23)) / 864e5]);
  assert.deepEqual([...lire('svt-2022', 'date probable de son ovulation'), 4], date(jour(3, 23, 16)));
  assert.deepEqual([...lire('svt-2022', 'prochaines règles'), 5], date(jour(4, 22, 30)));
  assert.deepEqual([date(jour(5, 4, 12)), date(jour(5, 4, 26))], [[16, 5], [30, 5]]); assert.deepEqual(lire('svt-kodaexam-7', 'dates de son cycle').slice(1, 3), ['le 16 mai', 'le 30 mai']);
  assert.deepEqual([date(jour(6, 5, 16)), date(jour(6, 5, 30))], [[21, 6], [5, 7]]); assert.deepEqual(lire('svt-kodaexam-18', 'Aide ce couple').slice(0, 2), ['le 21 juin', 'le 5 juillet']);
  assert.equal(lire('svt-2026', 'Consigne 1')[1], `${(15500 - 11000).toLocaleString('fr').replace(/\s/g, ' ')} kJ`);
  assert.deepEqual(lire('svt-kodaexam-8', 'énergie totale'), ['2 250 kJ']); assert.equal(110 * 17 + 10 * 38, 2250);
});
