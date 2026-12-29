// Les examens blancs d'histoire-géographie : barème, choix, places des bonnes réponses, calculs refaits et textes des corrections.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS, relireBlanc } from '../src/matieres/examens.js';
import { pointsDe } from '../src/matieres/points.js';
import { verifier } from '../src/maths/verifier.js';

const { EXAMENS, FAMILLES, SUJETS, composerSujet } = BLANCS.hg, m = MATIERES.find((x) => x.id === 'hg');
const tous = Object.keys(SUJETS).map((id) => [id, composerSujet(id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const somme = (l) => Math.round(l.reduce((t, q) => t + q.points, 0) * 100) / 100, nu = (t) => t.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ');
const enonce = (p, x) => `${p.contexte ?? ''} ${x.q} ${x.a ?? ''}`;

test('40 examens d\'histoire-géographie, tous prêts : 4 années passées, 6 mélangés, 30 KodaExam', () => {
  assert.equal(new Set(EXAMENS.map((x) => x.id)).size, 40); assert.equal(m.sujets, 40);
  assert.deepEqual(Object.keys(SUJETS).sort(), EXAMENS.map((x) => x.id).sort());
  assert.deepEqual(FAMILLES.map(([t]) => EXAMENS.filter((x) => x.type === t).length), [4, 6, 30]);
  assert.equal(relireBlanc('hg-2025', 0).q, SUJETS['hg-2025'][0].questions[0].q);
});

test('histoire 10 points, géographie 10 points, et les bonnes réponses les donnent tous', () => {
  const ids = m.chapitres.map((c) => c.id), vus = new Set();
  for (const [id, l] of tous) {
    for (const lettre of ['A', 'B']) assert.equal(somme(SUJETS[id].filter((p) => p.titre.startsWith(`${lettre}.`)).flatMap((p) => p.questions)), 10, `${id} ${lettre}`);
    for (const { sous, questions } of SUJETS[id]) assert.equal(somme(questions), +sous.match(/^([\d,]+) points/)[1].replace(',', '.'), `${id} ${sous}`);
    for (const { id: chapitre, ex } of l) {
      vus.add(chapitre); assert.ok(ids.includes(chapitre), chapitre);
      if (ex.trace) { assert.ok(ex.s.some((e) => e.dessin) && !ex.v.length, ex.q); continue; }
      assert.ok(ex.v.length <= 10, ex.q);
      assert.deepEqual([...ex.a.matchAll(/\{(\d)\}/g)].map((x) => +x[1]), ex.v.map((_, i) => i), ex.q);
      if (ex.bareme) assert.deepEqual([ex.bareme.reduce((t, b) => t + b[0], 0), Math.round(ex.bareme.reduce((t, b) => t + b[1], 0) * 100) / 100], [ex.v.length, ex.points], ex.q);
      for (const [i, choix] of Object.entries(ex.sel ?? {})) assert.ok(choix.includes(ex.v[i]) && new Set(choix).size === choix.length && choix.length > 1 && (ex.qcm || choix.every((c) => !/[<{]/.test(c))), `${ex.q} ${choix}`);
      assert.equal(pointsDe(ex, ex.v.map(String), verifier), ex.points, ex.q); assert.equal(pointsDe(ex, [], verifier), 0);
      assert.equal(pointsDe(ex, ex.v.map(() => '777'), verifier), 0);
      if (ex.qcm) assert.equal(ex.sel[0].length, 4, ex.q);
    }
  }
  assert.deepEqual([...vus].sort(), [...ids].sort());
});

test('histoire-géographie : la bonne réponse d\'une question à choix est à toutes les places', () => {
  for (const [id, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm && !ex.ordre).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`);
  }
});

test('histoire-géographie : corrections courtes, sans texte cassé, dessins dans leur cadre', () => {
  for (const [, l] of tous) for (const { ex, graine } of l) {
    assert.ok(ex.s.length >= 1, graine);
    assert.doesNotMatch(nu(JSON.stringify([ex.q, ex.a, ex.s])), /undefined|NaN|\[object|\[\[|\]\]\w|\d[.,]\d{3,}/, graine);
    for (const { faire, pourquoi = '' } of ex.s) for (const phrase of pourquoi.split('<br>')) assert.ok(phrase.length <= 95, `${graine}, « ${faire} » : ${phrase}`);
    for (const svg of JSON.stringify([ex.q, ex.s]).replace(/\\"/g, '"').match(/<svg.*?<\/svg>/g) ?? []) {
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/, graine); assert.match(svg, /aria-label="[^"]+"/, graine);
      const [w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
      for (const [, x, y] of svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)) assert.ok(+x >= 0 && +x <= w && +y >= 8 && +y <= h, `${graine} (${x} ; ${y})`);
    }
  }
});

test('sujets mélangés d\'histoire-géographie : plusieurs années, une question deux fois au plus', () => {
  const vus = {};
  for (const { id } of EXAMENS.filter((x) => x.type === 'melange')) {
    const l = SUJETS[id].flatMap((p) => p.questions.map((x) => [p, x]));
    assert.ok(new Set(l.map(([, x]) => x.source)).size >= 3, id); assert.equal(new Set(l.map(([p, x]) => enonce(p, x))).size, l.length, id);
    for (const [p, x] of l) {
      assert.ok(SUJETS[x.source].some((s) => s.contexte === p.contexte && s.questions.some((y) => y.q === x.q && y.a === x.a && y.points === x.points)), `${id} ${x.q}`);
      const c = `${x.source} ${x.q}`; vus[c] = (vus[c] ?? 0) + 1; assert.ok(vus[c] <= 2, c);
    }
  }
});

test('sujets KodaExam d\'histoire-géographie : deux formats, énoncés nouveaux, réponses à rédiger', () => {
  const vus = new Set(EXAMENS.filter((x) => x.type === 'annales').flatMap(({ id }) => SUJETS[id].flatMap((p) => p.questions.map((x) => enonce(p, x)))));
  EXAMENS.filter((x) => x.type === 'kodaexam').forEach(({ id }, i) => {
    assert.deepEqual(SUJETS[id].map((p) => somme(p.questions)), i % 2 ? [3, 7, 3, 7] : [7, 3, 10], id);
    assert.ok(new Set(SUJETS[id].flatMap((p) => p.questions).map((x) => x.chapitre)).size >= 6, id);
    assert.ok(SUJETS[id].flatMap((p) => p.questions).filter((x) => x.redaction?.length).length >= 5, id);
    for (const p of SUJETS[id]) for (const x of p.questions) { const e = enonce(p, x); assert.ok(!vus.has(e), `${id} : ${e}`); vus.add(e); }
  });
});

test('histoire-géographie, années passées : les vrais choix et les vrais nombres', () => {
  const qcm = (id) => tous.find(([x]) => x === id)[1].map((y) => y.ex).filter((ex) => ex.ordre).map((ex) => 'abcd'[ex.sel[0].indexOf(ex.v[0])]).join('');
  assert.deepEqual(['hg-2022', 'hg-2025', 'hg-2026'].map(qcm), ['dbba', 'ba', 'db']);
  const h = tous.find(([x]) => x === 'hg-2026')[1].at(-1).ex; assert.match(nu(h.q).replace(/\s/g, ' '), /723 172.*683 183.*247 157.*129 225/);
});

// Les calculs, refaits depuis l'énoncé.
test('histoire-géographie : balances, densités, accroissements, cartes et bilans refaits à part', () => {
  const n = {}, nombres = (t) => [...t.matchAll(/\d[\d\s]*(?:,\d+)?/g)].map((x) => +x[0].replace(/\s/g, '').replace(',', '.'));
  for (const [id, l] of tous.filter(([id]) => id.includes('kodaexam'))) for (const { ex } of l.filter(({ ex }) => /inventés/.test(ex.question ?? ex.q) && !ex.trace)) {
    const x = nombres(ex.question ?? ex.q), [a, b] = ex.v.map((v) => (typeof v === 'number' ? v : Number.isNaN(+v) ? v : +v)), t = ex.question ?? ex.q;
    const [genre, attendu] = /balance/.test(t) ? ['balance', [Math.abs(x[0] - x[1]), x[0] < x[1] ? 'déficitaire' : 'excédentaire']] : /densités/.test(t) ? ['densité', [x[0] / x[1], x[2] / x[3]]]
      : /natalité/.test(t) ? ['accroissement', [x[0] - x[1], (x[0] - x[1]) / 10]] : /carte au 1/.test(t) ? ['carte', [x[1] * x[2] / 1e5, x[1] * x[3] / 1e5]] : ['bilan', [x[0] / x[1], x[0] < x[2] ? 'déficitaire' : 'excédentaire']];
    assert.deepEqual([a, b], attendu, `${id} ${t}`); n[genre] = (n[genre] ?? 0) + 1;
  }
  assert.ok(Object.keys(n).length === 5 && Object.values(n).reduce((a, b) => a + b, 0) === 24, JSON.stringify(n));
});
