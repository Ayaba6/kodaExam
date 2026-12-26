import test from 'node:test';
import assert from 'node:assert/strict';
import { composerSujetBepc, creer } from '../src/matieres/contenu.js';
import { leconDe, leconRacines } from '../src/maths/prof.js';
import { paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { dire } from '../src/maths/voix.js';
import { MATIERES } from '../src/matieres/liste.js';

test('le prof dit et trouve la même chose que la correction', () => {
  let vus = 0;
  for (let g = 0; g < 600; g++) {
    const ex = creer('racines', g), n = [...ex.q.matchAll(/"r">(\d+)</g)].map((x) => +x[1]);
    if (!/^Calcule/.test(ex.q) || n.length !== 2 || !/\+/.test(ex.q)) continue;
    vus++;
    const l = leconRacines(...n), texte = l.map((x) => x.dit).join(' ');
    assert.match(texte, new RegExp(`La réponse est ${ex.v[0]} racine de ${ex.v[1]}\\.`), ex.q);
    for (const [, a, b, c] of texte.matchAll(/(\d+) divisé par (\d+), ça fait (\d+)/g)) assert.equal(a / b, +c);
    for (const [, a, l2] of texte.matchAll(/(\d+) divisé par ([^ç]*), ça ne tombe/g)) for (const b of l2.match(/\d+/g)) assert.notEqual(a % b, 0);
    for (const [, a, c] of texte.matchAll(/(\d+(?: fois \d+)+), ça fait (\d+)/g)) assert.equal(a.split(' fois ').reduce((x, y) => x * y, 1), +c);
    assert.doesNotMatch(JSON.stringify(l), /undefined|NaN|null/);
    // Rien ne sort de la page de 320 sur 334.
    for (const p of l) for (const t of p.traits) assert.ok(t.x >= 0 && t.x < 300 && t.y >= 0 && t.y <= 306, `${ex.q} ${t.x} ${t.y}`);
  }
  assert.ok(vus > 50);
});

test('le prof sait écrire et dire toutes les corrections de maths', () => {
  const ids = MATIERES[0].chapitres.map((c) => c.id), exercices = ids.flatMap((id) => Array.from({ length: 250 }, (_, g) => [id, creer(id, g)]));
  for (let i = 0; i < 25; i++) for (const s of composerSujetBepc(MATIERES[0])) exercices.push([s.id, creer(s.id, s.graine)]);
  const absents = new Set(exercices.filter(([id, ex]) => !leconDe(id, ex, true)).map(([id]) => id));
  assert.deepEqual([...absents], []);
  for (const [id, ex] of exercices) {
    const l = leconDe(id, ex, true), page = [];
    for (const p of l) {
      assert.ok(p.dit && p.titre, id);
      assert.doesNotMatch(p.dit, /[^\p{L}\p{N} ,.:'!?-]|undefined|NaN/u, `${id} : ${p.dit}`);
      const sorti = p.traits.find((t) => !((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334));
      if (sorti) assert.fail(`${id} hors de la page : ${ex.q} ${p.dit} ${sorti.x} ${sorti.y}`);
      (page[p.page] ??= []).push(p);
    }
    // Les pages se suivent, et les calculs de la correction sont tous dits.
    l.reduce((a, p) => { assert.ok(p.page === a || p.page === a + 1); return p.page; }, 1);
    if (id !== 'racines') assert.ok(l.length > ex.s.reduce((n, e) => n + e.calcul.length, 0));
  }
});

test('le prof a ses mots pour chaque étape, et ils disent vrai', () => {
  const exercices = MATIERES[0].chapitres.flatMap(({ id }) => Array.from({ length: 300 }, (_, g) => [id, creer(id, g)]));
  for (let i = 0; i < 40; i++) for (const s of composerSujetBepc(MATIERES[0])) exercices.push([s.id, creer(s.id, s.graine)]);
  for (const [id, ex] of exercices) {
    if (id === 'racines') continue;
    for (const e of ex.s) {
      const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
      assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
      const m = parolesEtape(id, titre, l, p, !!e.dessin), source = `${titre} ${l.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
      // Le prof ne cite que des nombres de la correction (0, 1, 2, 3, 100 et 180 servent dans les règles).
      for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok([...source, '0', '1', '2', '3', '100', '180'].includes(n), `${id} : ${n} dans « ${m.avant} ${m.apres} »`);
      m.lignes.forEach((x, k) => assert.deepEqual(x.match(/\d+/g), l[k].match(/\d+/g), `${id} : ${x}`));
      for (const x of [m.avant, m.apres ?? '']) assert.ok(x.length < 190 && !/undefined|\bnull\b|\$/.test(x), x);
      if (/négatif/.test(p) && /ordre s'inverse/.test(p)) assert.match(m.apres, /négatif/);
    }
  }
});

test('la voix lit bien les écritures de maths', () => {
  const r = (x) => `<span class="rac">√<span class="r">${x}</span></span>`;
  for (const [html, attendu] of [
    [`${r(96)} = 4${r(6)}`, 'racine de 96 égale 4 racine de 6'], [`(${r(13)} − 3)`, 'racine de 13, moins 3'], ['AC² = 10² − 6²', 'A C au carré égale 10 au carré moins 6 au carré'],
    ['1,73 &lt; x &lt; 1,74', 'x est entre 1,73 et 1,74'], ['S = [−4 ; +∞[', 'Les solutions vont de moins 4 à plus l\'infini'], ['f(−2) = −5', 'f de moins 2 égale moins 5'],
    ['(3x − 2)² = 4', '3 x moins 2, le tout au carré, égale 4'], ['V = 18 cm³', 'V égale 18 centimètres cubes'], ['AM / AB', 'A M sur A B'], ['x<sub>B</sub> − x<sub>A</sub>', 'x de B moins x de A'],
    ['2 &lt; 4, donc 1 &lt; 2', '2 est plus petit que 4, donc 1 est plus petit que 2'], ['(9 − (−11))² + 4', '9 moins, moins 11, le tout au carré, plus 4'], ['40 km', '40 kilomètres'], ['ABDC', 'A B D C'], ['tan B', 'tangente B'],
  ]) assert.equal(dire(html), attendu);
});
