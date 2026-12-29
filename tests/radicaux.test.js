// Chapitre 2 de maths : la réponse est contrôlée en calculant la valeur de l'énoncé, sans refaire le raisonnement du générateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { RADICAUX } from '../src/maths/radicaux.js';
import { dire } from '../src/maths/voix.js';

const brut = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<br>/g, ' ; ').replace(/<[^>]+>/g, '').replace(/−/g, '-');
const valeur = (e) => Function(`return ${e.replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/(\d|\))(?=\(|Math)/g, '$1*').replace(/²/g, '**2').replace(/×/g, '*')}`)();
const proche = (a, b, info) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)), `${info} : ${a} et ${b}`);
const simplifiee = (b) => [4, 9, 25, 49].every((c) => b % c);
const tirages = (id) => Array.from({ length: 2500 }, (_, g) => { const x = creer(id, g * 7919 + 3); return [x, brut(x.q)]; });

test('sommes de trois racines : même valeur, racine simplifiée', () => {
  let nombres = 0;
  for (const [x, q] of tirages('sommes-racines')) {
    const A = q.match(/^A = (.+?)\. Écris/)[1], [a, b, c = 0] = x.v;
    proche(valeur(A), a * Math.sqrt(b) + c, q); assert.ok(simplifiee(b) && b > 1 && a, q);
    assert.equal(A.match(/√/g).length, 3); if (x.v.length === 3) { nombres++; assert.ok(c, q); }
  }
  assert.ok(nombres > 400);
});

test('développer avec des racines : même valeur que l\'énoncé', () => {
  const formes = new Set();
  for (const [x, q] of tirages('developper-racines')) {
    const e = q.match(/(?:Calcule|réduis) (.+?)\.(?: |$)/)[1], v = x.v;
    proche(valeur(e), v.length === 1 ? v[0] : v.length === 2 ? v[0] * Math.sqrt(v[1]) : v[0] + v[1] * Math.sqrt(v[2]), q);
    assert.ok(v.every(Boolean) && (v.length === 1 || simplifiee(v.at(-1))), `${q} ${v}`);
    formes.add(x.s.map((s) => s.faire).join());
  }
  assert.equal(formes.size, 4);
});

test('comparer des racines : le signe, les entiers et les barres sont bons', () => {
  const vus = { signe: 0, entier: 0, barres: 0 };
  for (const [x, q] of tirages('comparer-racines')) {
    if (q.startsWith('Compare')) {
      vus.signe++;
      const [, a, b] = q.match(/^Compare (\S+) et (\S+)\. /);
      assert.equal(x.v[2], valeur(a) < valeur(b) ? '<' : '>', q); proche(valeur(a) ** 2, x.v[0], q); proche(valeur(b) ** 2, x.v[1], q); assert.notEqual(x.v[0], x.v[1]);
    } else if (q.startsWith('Encadre')) { vus.entier++; const N = +q.match(/√(\d+)/)[1]; assert.ok(x.v[0] ** 2 < N && N < x.v[1] ** 2 && x.v[1] === x.v[0] + 1, q); } else {
      vus.barres++;
      const X = valeur(q.match(/√\((.+?)\)²/)[1]), propositions = x.sel[0].map((c) => valeur(brut(c)));
      proche(valeur(brut(x.v[0])), Math.sqrt(X * X), q);
      assert.equal(propositions.filter((p) => Math.abs(p - Math.abs(X)) < 1e-9).length, 1, q);
    }
  }
  for (const [k, n] of Object.entries(vus)) assert.ok(n > 400, k);
});

test('équations x² = k : les solutions vérifient l\'équation, et leur nombre est bon', () => {
  const comptes = new Set();
  for (const [x, q] of tirages('carre-egal')) {
    const [, g, d] = q.match(/([-\dx² +]+?) = (-?\d+)/), f = (y) => Function('x', `return ${g.replace(/(\d)x/g, '$1*x').replace(/²/g, '**2')}`)(y) - +d;
    if (x.qcm) { const zero = f(0), attendu = zero < 0 ? 'Deux solutions' : zero ? 'Aucune solution' : 'Une seule solution'; assert.equal(x.v[0], attendu, q); comptes.add(attendu); continue; }
    const racine = x.a.includes('b ='), s = racine ? [x.v[0] * Math.sqrt(x.v[1]), -x.v[0] * Math.sqrt(x.v[1])] : x.v;
    for (const y of s) assert.ok(Math.abs(f(y)) < 1e-9, `${q} ${y}`);
    proche(s[0], -s[1], q); assert.ok(!racine || (simplifiee(x.v[1]) && x.v[0] > 1), q);
  }
  assert.equal(comptes.size, 3);
});

test('le chapitre 2 a ses six leçons, et la voix lit les racines écrites simplement', () => {
  assert.equal(RADICAUX.length, 4);
  assert.deepEqual(MATIERES[0].programme[0].chapitres[1].lecons.map((l) => l.id), ['racines', 'sommes-racines', 'developper-racines', 'denominateur', 'comparer-racines', 'carre-egal']);
  assert.equal(dire('3 − √5'), '3 moins racine de 5'); assert.equal(dire('S = ∅'), 'L\'ensemble des solutions est vide'); assert.equal(dire('S = {0}'), 'La seule solution est 0');
});
