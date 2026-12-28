// Les examens blancs : barème, réponses recalculées à part, corrections et prof animé.
import test from 'node:test';
import assert from 'node:assert/strict';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { pointsDe } from '../src/maths/integration.js';
import { paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { leconDe } from '../src/maths/prof.js';
import { composerSujet, EXAMENS, SUJETS } from '../src/maths/sujets.js';
import { ecrite, verifier } from '../src/maths/verifier.js';

const brut = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, '').replace(/−/g, '-').replace(/&lt;/g, '<');
const tous = Object.keys(SUJETS).map((id) => [id, composerSujet(id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const ecrites = (ex) => ex.v.map((v) => String(ecrite(v)).replace('.', ','));

test('40 examens, sans doublon, et chaque sujet prêt est dans la liste', () => {
  assert.equal(EXAMENS.length, 40);
  assert.equal(new Set(EXAMENS.map((x) => x.id)).size, 40);
  assert.deepEqual(['annales', 'melange', 'kodaexam'].map((t) => EXAMENS.filter((x) => x.type === t).length), [20, 10, 10]);
  for (const id of Object.keys(SUJETS)) assert.ok(EXAMENS.some((x) => x.id === id), id);
});

test('chaque sujet vaut 20 points, et les bonnes réponses les donnent tous', () => {
  const ids = MATIERES[0].chapitres.map((c) => c.id);
  for (const [id, l] of tous) {
    assert.equal(l.reduce((t, { ex }) => t + ex.points, 0), 20, id);
    for (const { sous, questions } of SUJETS[id]) assert.equal(questions.reduce((t, q) => t + q.points, 0), +sous.match(/(\d+) points/)[1], `${id} ${sous}`);
    for (const { id: chapitre, ex } of l) {
      assert.ok(ids.includes(chapitre), chapitre);
      if (ex.trace) { assert.ok(ex.s.some((e) => e.dessin) && !ex.v.length); continue; }
      const cases = [...ex.a.matchAll(/\{(\d)\}/g)].map((m) => +m[1]).sort();
      assert.deepEqual(cases, ex.v.map((_, i) => i), ex.q);
      if (ex.bareme) assert.deepEqual([ex.bareme.reduce((t, b) => t + b[0], 0), ex.bareme.reduce((t, b) => t + b[1], 0)], [ex.v.length, ex.points], ex.q);
      assert.equal(pointsDe(ex, ecrites(ex), verifier), ex.points, ex.q);
      assert.equal(pointsDe(ex, [], verifier), 0);
      assert.equal(pointsDe(ex, ex.v.map(() => '777'), verifier), 0);
      // Seul le dernier morceau est juste : on a seulement ses points.
      if (ex.bareme) { const [n, p] = ex.bareme.at(-1); assert.equal(pointsDe(ex, ecrites(ex).map((v, i) => (i < ex.v.length - n ? '777' : v)), verifier), p); }
      if (ex.qcm) assert.equal(new Set(ex.sel[0]).size, 4, ex.q);
    }
  }
});

test('le prof sait corriger chaque question des sujets', () => {
  for (const [, l] of tous) for (const { id, ex } of l) {
    assert.doesNotMatch(JSON.stringify([ex.q, ex.a, ex.s]).replace(/<svg.*?<\/svg>/g, ''), /undefined|NaN|\+ −|− −|\d\.\d|(?<![\d,])1x/, ex.q);
    for (const e of ex.s) {
      const titre = simple(e.faire), c = e.calcul.map(simple), p = simple(e.pourquoi || '');
      assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
      assert.ok(p.length <= 60, p);
      const m = parolesEtape(id, titre, c, p, !!e.dessin), source = `${titre} ${c.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
      for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok([...source, '0', '1', '2', '3', '100', '180'].includes(n), `${titre} : ${n} dans « ${m.avant} ${m.apres} »`);
      if (e.dessin) {
        assert.doesNotMatch(e.dessin, /NaN|undefined|Infinity|null/);
        const [w, h] = e.dessin.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
        for (const [, x, y] of e.dessin.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)) assert.ok(+x >= 0 && +x <= w && +y >= 8 && +y <= h, `${titre} (${x} ; ${y})`);
      }
    }
    for (const p of leconDe(id, ex)) {
      assert.doesNotMatch(p.dit, /[^\p{L}\p{N} ,.:'!?-]|undefined|NaN/u, p.dit);
      for (const t of p.traits) assert.ok((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334, `${ex.q} ${p.dit}`);
    }
  }
});

test('d\'après 2025, 1er tour : réponses retrouvées depuis les énoncés', () => {
  const [, l] = tous.find(([id]) => id === '2025-1'), pres = (a, b, i) => assert.ok(Math.abs(a - b) < 1e-9, `question ${i} : ${a} ≠ ${b}`);
  const js = (e) => e.replace(/ /g, '').replace(/²/g, '**2').replace(/(\d|\))(?=[x(])/g, '$1*').replace(/x/g, '(x)').replace(/(^|\()-/g, '$1-1*');
  const val = (e, x) => Function('x', `return ${js(e)}`)(x), seul = (i, juge) => { const { ex } = l[i]; assert.deepEqual(ex.sel[0].filter((o) => juge(brut(o))), ex.v, brut(ex.q)); };
  // 1 : la pente, avec deux points de chaque droite.
  seul(0, (o) => { const [, a, b] = o.match(/^(-?\d*)x ([+-] \d*)y/), nb = (t) => { const u = t.replace(/ /g, ''); return /\d/.test(u) ? +u : +`${u}1`; }; return Math.abs(-nb(a) / nb(b) - 2 / 5) < 1e-9; });
  seul(1, (o) => (o.includes('√') ? Math.sqrt(+o.slice(1)) : +o) === Math.hypot(4 + 2, -3 - 5));
  seul(2, (o) => o.match(/\{(.+)\}/)[1].split(' ; ').every((v) => { const [a, b = 1] = v.split('/'), x = a / b; return Math.abs((x - 6) * (-4 * x + 5)) < 1e-9; }));
  seul(3, (o) => Math.abs(Function(`return ${o.replace(/(\d)√/g, '$1*√').replace(/√(\d+)/g, 'Math.sqrt($1)')}`)() - (Math.sqrt(5) - 2) / (Math.sqrt(5) + 2)) < 1e-9);
  const lignes = [...l[4].ex.q.matchAll(/<td>(.+?)<\/td><td>(\d+)<\/td>/g)].map((m) => [m[1], +m[2]]).sort((a, b) => b[1] - a[1]);
  assert.equal(lignes.length, 6); assert.ok(lignes[0][1] > lignes[1][1]); assert.deepEqual(l[4].ex.v, [lignes[0][0]]);
  const v = l.map((q) => q.ex.v);
  assert.match(brut(l[5].ex.q), /15 engins et 36 roues/); assert.deepEqual(v[5], [15, 2, 3, 36, 9, 6]); assert.ok(9 + 6 === 15 && 2 * 9 + 3 * 6 === 36);
  pres(-2 / 3 * v[6][0] + 4, 0, 7);
  pres(v[7][0] * Math.sqrt(3) / 2, 7 * Math.sqrt(3), 8);
  pres(v[8][1] ** 2 + (3 * Math.sqrt(2)) ** 2, (3 * Math.sqrt(6)) ** 2, 9);
  const P = brut(l[9].ex.q).match(/P\(x\) = (.+?)\. Écris/)[1], [a, b, c] = v[9];
  for (const x of [-3, 0, 2, 7]) pres(val(P, x), (2 * x + a) * (b * x + c), 10);
  assert.deepEqual([v[10], v[11]], [[73], [3, -1]]); assert.ok(2 * 3 - 1 === 5 && -1 + 4 === 3);
  const [A, B, C] = [[-2, 3], [4, 3], [-2, -5]], I = v[16], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  assert.deepEqual([v[13], v[14]], [[d(A, B), d(A, C)], [B[0] - A[0], B[1] - A[1], C[0] - A[0], C[1] - A[1], 0]]);
  [A, B, C].forEach((p) => pres(d(p, I), v[17][0], 18));
  const f = (x) => Math.abs(x / 2 + 1) + Math.abs(x / 2 - 2), m = v[19];
  for (const x of [-9, -2]) pres(f(x), m[0] * x + m[1], 20);
  for (const x of [-2, 0, 4]) pres(f(x), m[2], 20);
  for (const x of [4, 11]) pres(f(x), m[3] * x + m[4], 20);
  assert.ok(f(-9) > f(-3) && f(5) < f(9)); assert.deepEqual(v[20], ['décroissante', 'croissante']);
  assert.deepEqual(v[21], [-4, -2, 4, 6].map(f));
});
