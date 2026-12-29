// Chapitre 1 de maths : chaque réponse est contrôlée en essayant des nombres dans l'énoncé, sans refaire le calcul du générateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES, place } from '../src/matieres/liste.js';
import { REELS } from '../src/maths/reels.js';
import { dire } from '../src/maths/voix.js';

const brut = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').replace(/−/g, '-');
const nb = (s) => (/∞/.test(s) ? (s.startsWith('-') ? -Infinity : Infinity) : +s.replace(',', '.'));
const compare = { '<': (a, b) => a < b, '≤': (a, b) => a <= b, '>': (a, b) => a > b, '≥': (a, b) => a >= b };
// « ]-2 ; 5] » devient un test : ce nombre est-il dedans ?
const dans = (t) => { const [, g, a, b, d] = t.match(/([[\]]) ?([-+\d,∞]+) ; ([-+\d,∞]+) ?([[\]])/); return (x) => (g === '[' ? x >= nb(a) : x > nb(a)) && (d === ']' ? x <= nb(b) : x < nb(b)); };
const formules = {};
const valeur = (e, x) => (formules[e] ??= Function('x', `return ${e.replace(/\|([^|]+)\|/g, 'Math.abs($1)').replace(/(\d)x/g, '$1*x').replace(/-x/g, '-1*x').replace(/,/g, '.')}`))(x);
const remplir = (x) => brut(x.a.replace(/\{(\d)\}/g, (_, i) => String(x.v[i]).replace('.', ',')));
const essais = Array.from({ length: 161 }, (_, i) => (i - 80) / 4);
const tirages = (id, n = 2500) => Array.from({ length: n }, (_, g) => { const x = creer(id, g * 7919 + 3); return [x, brut(x.q)]; });

test('intervalles : mêmes nombres dans l\'énoncé et dans la réponse', () => {
  const vus = {};
  for (const [x, q] of tirages('intervalles')) {
    const r = remplir(x), info = `${q} -> ${r}`;
    let attendu, trouve;
    if (q.startsWith('I =')) { const [i, j] = q.match(/[[\]][^[\]]+[[\]]/g).map(dans); attendu = (y) => i(y) && j(y); trouve = dans(r); vus.commun = 1; } else {
      const cadre = q.match(/(-?\d+) ([<≤]) (.+?) ([<≤]) (-?\d+)/), seule = q.match(/tels que x ([<≤>≥]) (-?\d+)/), rep = r.match(/^(-?\d+) ([<≤]) x ([<≤]) (-?\d+)$/);
      if (rep) { attendu = dans(q); trouve = (y) => compare[rep[2]](+rep[1], y) && compare[rep[3]](y, +rep[4]); vus.inverse = 1; } else if (cadre) { attendu = (y) => compare[cadre[2]](+cadre[1], valeur(cadre[3], y)) && compare[cadre[4]](valeur(cadre[3], y), +cadre[5]); trouve = dans(r); vus[cadre[3] === 'x' ? 'cadre' : 'expression'] = 1; } else { attendu = (y) => compare[seule[1]](y, +seule[2]); trouve = dans(r); vus.seule = 1; assert.match(r, /-∞|\+∞/); assert.doesNotMatch(r, /\[ ?-∞|\+∞ ?\]/, info); }
    }
    for (const y of essais) assert.equal(trouve(y), attendu(y), `${info} pour x = ${y}`);
    assert.ok(essais.some(attendu), info);
  }
  assert.equal(Object.keys(vus).length, 5);
});

test('encadrements : les bornes trouvées sont exactement les bonnes', () => {
  const vus = new Set();
  for (const [x, q] of tirages('encadrements')) {
    const [[a, b], [c, d]] = [...q.matchAll(/(-?[\d,]+) [<≤] (?:x|y|L|l) [<≤] (-?[\d,]+)/g)].map((m) => [nb(m[1]), nb(m[2])]), op = q.includes('x + y') ? 'somme' : q.includes('x - y') ? 'difference' : 'produit';
    const coins = [[a, c], [a, d], [b, c], [b, d]].map(([u, w]) => (op === 'somme' ? u + w : op === 'difference' ? u - w : u * w));
    assert.ok(a < b && c < d && (op !== 'produit' || (a > 0 && c > 0)), q);
    assert.ok(Math.abs(x.v[0] - Math.min(...coins)) < 1e-9 && Math.abs(x.v[1] - Math.max(...coins)) < 1e-9, `${q} ${x.v}`);
    assert.equal(new Set(q.match(/[<≤]/g)).size, 1); assert.ok(brut(x.a).includes(q.match(/[<≤]/)[0]));
    vus.add(op + q.includes('champ'));
  }
  assert.equal(vus.size, 4);
});

test('sans les barres : les deux écritures donnent la même valeur que A', () => {
  let distances = 0, avecReste = 0;
  for (const [x, q] of tirages('sans-barres')) {
    if (q.includes('distance')) { distances++; const [a, b] = q.match(/-?\d+/g).map(Number); assert.equal(x.v[0], Math.abs(a - b), q); continue; }
    const A = q.match(/A = (.+?)\. Écris/)[1], [r, a, b, c, d] = x.v;
    if (!A.endsWith('|')) avecReste++;
    for (const y of essais) assert.ok(Math.abs(valeur(A, y) - (y >= r ? a * y + b : c * y + d)) < 1e-9, `${q} ${x.v} pour x = ${y}`);
    assert.ok(Math.abs(a * r + b - c * r - d) < 1e-9 && a !== c, q);
    // Chaque écriture de la correction est vraie de son côté.
    for (const l of x.s.at(-1).calcul.map(brut)) { const [, s, v, e] = l.match(/^Si x ([≤≥]) (-?[\d,]+) : A = (.+)$/); for (const y of essais) if (compare[s](y, nb(v))) assert.ok(Math.abs(valeur(e, y) - valeur(A, y)) < 1e-9, `${q} ${l}`); }
  }
  assert.ok(distances > 300 && avecReste > 300);
});

test('la voix lit bien les encadrements au milieu d\'une phrase', () => {
  assert.equal(dire('On donne 5 < x < 9 et 3,5 < y < 6,5.').trim(), 'On donne x est entre 5 et 9 et y est entre 3,5 et 6,5.');
  assert.equal(dire('Écris les réels x tels que −9 ≤ x ≤ 0 en intervalle.').trim(), 'Écris les réels x tels que x est entre moins 9 et 0 en intervalle.');
});

test('le programme : 19 chapitres, chaque leçon à une seule place', () => {
  const m = MATIERES[0], chapitres = m.programme.flatMap((x) => x.chapitres);
  assert.deepEqual(m.programme.map((x) => x.chapitres.length), [5, 8, 6]);
  assert.deepEqual(chapitres[0].lecons.map((l) => l.id), ['intervalles', 'encadrements', 'absolue', 'sans-barres']);
  assert.equal(REELS.length, 3);
  for (const { id } of m.chapitres) { const p = place(m, id); assert.equal(chapitres[p.n - 1].lecons[p.rang - 1].id, id); }
  assert.equal(place(MATIERES[1], 'pc-ohm'), null);
});
