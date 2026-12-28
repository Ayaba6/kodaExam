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
    for (const { sous, questions } of SUJETS[id]) assert.equal(questions.reduce((t, q) => t + q.points, 0), +sous.match(/(\d+(?:,\d+)?) points/)[1].replace(',', '.'), `${id} ${sous}`);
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

test('la bonne réponse d\'une question à choix est à toutes les places', () => {
  const total = [0, 0, 0, 0];
  for (const [id, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`); n.forEach((x, k) => { total[k] += x; });
  }
  assert.ok(Math.max(...total) - Math.min(...total) <= 8, String(total));
});

test('sujets mélangés : questions des années passées, jamais deux fois la même, et tout le programme', () => {
  const vues = new Set(), melanges = Object.keys(SUJETS).filter((id) => id.startsWith('melange'));
  assert.equal(melanges.length, 10);
  for (const id of melanges) {
    const [un, deux, ...exos] = SUJETS[id], premiere = [...un.questions, ...deux.questions];
    assert.ok(un.questions.length === 6 && un.questions.every((x) => x.qcm) && deux.questions.every((x) => !x.qcm) && exos.length === 2, id);
    assert.equal(new Set(premiere.map((x) => x.chapitre)).size, premiere.length, `${id} : un chapitre revient`);
    assert.ok(new Set([...premiere, ...exos.flatMap((p) => p.questions)].map((x) => x.source.slice(0, 4))).size >= 6, id);
    for (const p of SUJETS[id]) for (const x of p.questions) {
      const modele = SUJETS[x.source].find((y) => y.questions.some((z) => z.q === x.q && z.a === x.a && z.points === x.points));
      assert.ok(modele && modele.contexte === p.contexte, `${id} ${x.q}`);
      const cle = `${x.source} ${p.contexte ?? ''} ${x.q}`; assert.ok(!vues.has(cle), cle); vues.add(cle);
    }
  }
  const chapitres = new Set(melanges.flatMap((id) => composerSujet(id).map((x) => x.id)));
  assert.ok(chapitres.size >= 40, String(chapitres.size));
});

test('le prof sait corriger chaque question des sujets', () => {
  for (const [, l] of tous) for (const { id, ex } of l) {
    assert.doesNotMatch(JSON.stringify([ex.q, ex.a, ex.s]).replace(/<svg.*?<\/svg>/g, ''), /undefined|NaN|\+ −|− −|\d\.\d|(?<![\d,])1x/, ex.q);
    for (const e of ex.s) {
      const titre = simple(e.faire), c = e.calcul.map(simple), p = simple(e.pourquoi || '');
      assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
      assert.ok(p.length <= 60, p);
      const m = parolesEtape(id, titre, c, p, !!e.dessin), source = `${titre} ${c.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
      for (const n of `${m.avant} ${m.apres ?? ''}`.replace('par 4, 9, 25 ou 49', '').match(/\d+(?:,\d+)?/g) ?? []) assert.ok([...source, '0', '1', '2', '3', '100', '180'].includes(n), `${titre} : ${n} dans « ${m.avant} ${m.apres} »`);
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

/* Les autres années : chaque réponse est recalculée depuis l'énoncé, sans passer par les gabarits. */
const FR = '(-?\\d+(?:,\\d+)?(?:/\\d+)?)', COUPLE = `\\(${FR} ; ${FR}\\)`, num = (t) => { const [a, b = 1] = t.replace(',', '.').split('/'); return a / b; };
const texte = (s) => brut(s.replace(/<br>/g, ' ⏎ ').replace(/<\/t[dh]>/g, ' | ')).replace(/\s+/g, ' ').replace(/√ /g, '√').trim();
// Une expression de maths en JavaScript.
const jsDe = (e) => e.replace(/\[/g, '(').replace(/\]/g, ')').replace(/\|([^|]+)\|/g, 'Math.abs($1)').replace(/(\d),(\d)/g, '$1.$2').replace(/√(\d+)/g, 'R($1)').replace(/²/g, '**2').replace(/³/g, '**3')
  .replace(/ (?=[xy(R])/g, (_, i, s) => (/[\d)]/.test(s[i - 1]) ? '*' : ' ')).replace(/([\dxy)])(?=[xyR(]|Math)/g, '$1*').replace(/(\d)\.\*/g, '$1.').replace(/(^|\()-(?=[^)]*\*\*2)/g, '$1-1*').replace(/×/g, '*');
const calc = (e, x = 0, y = 0) => { try { return Function('x', 'y', 'R', 'Math', `return ${jsDe(e.trim())}`)(x, y, Math.sqrt, Math); } catch { throw new Error(`${e} → ${jsDe(e)}`); } };
const meme = (a, b) => [-3.3, -1.7, 0.4, 2.6, 7.1].every((x) => Math.abs(calc(a, x) - calc(b, x)) < 1e-6 * Math.max(1, Math.abs(calc(a, x))));
const remplir = (a, v) => v.reduce((s, x, i) => s.replace(new RegExp(`(\\+ )?\\{${i}\\}`), (_, p) => (p ? `+ (${x})` : `(${x})`)), a);
// Droite ax + by + c = 0, ou y = ax + b : ses coefficients [a, b], lus en deux points.
const droiteDe = (e) => { const [g, d] = e.split('=').map((s) => s.trim()), F = (x, y) => calc(g, x, y) - calc(d, x, y), c = F(0, 0), a = F(1, 0) - c, b = F(0, 1) - c; return [-a / b, -c / b]; };
const paires = (t) => Object.fromEntries([...t.matchAll(new RegExp(`([A-Z])${COUPLE}`, 'g'))].map((m) => [m[1], [num(m[2]), num(m[3])]]));
const statistiques = (t) => { const l = [...t.matchAll(/\[(\d+) ; (\d+)\[ \| (\d+) \|/g)].map((m) => m.slice(1).map(Number)); if (!l.length) return null; const T = l.reduce((s, x) => s + x[2], 0); let c = 0; return { l, T, ce: l.map((x) => (x[0] + x[1]) / 2), cu: l.map((x) => (c += x[2])), m: l.reduce((s, x) => s + (x[0] + x[1]) / 2 * x[2], 0) / T }; };

// Des nombres essayés un par un : de −10 à 10, de 0,05 en 0,05.
const PAS = Array.from({ length: 401 }, (_, i) => (i - 200) / 20);

// Rend true (juste), false (faux) ou undefined (à vérifier dans la liste à la main).
function recalcule(q, a, v, ctx, choix) {
  let m; const P = { O: [0, 0], ...paires(ctx), ...paires(q) }, pres = (l, w = v) => l.length === w.length && l.every((x, i) => (typeof x === 'number' ? Math.abs(x - w[i]) < 1e-9 : x === w[i]));
  const vect = (s) => [P[s[1]][0] - P[s[0]][0], P[s[1]][1] - P[s[0]][1]], dd = (s) => vect(s)[0] ** 2 + vect(s)[1] ** 2, mil = (s) => [0, 1].map((i) => (P[s[0]][i] + P[s[1]][i]) / 2), seul = (juge) => { const l = choix.map(texte).filter(juge); return l.length === 1 && l[0] === texte(v[0]); };
  if ((m = q.match(/⏎ ([^⏎]+) = (-?\d+) ⏎ ([^⏎=]+) = (-?\d+)/)) && /système/.test(q)) return calc(m[1], ...v) === +m[2] && calc(m[3], ...v) === +m[4];
  if ((m = q.match(/^Factorise (?:f\(x\)|\w\(x\) = (.+?))(?: avec .+)?\.$/))) return meme(m[1] ?? ctx.match(/f\(x\) = (.+?) et g/)[1], remplir(a.split(' = ')[1], v));
  if ((m = q.match(/^Développe (?:h\(x\) = )?(.+?) avec l'identité/))) return meme(m[1], remplir(a.replace('h(x) = ', ''), v));
  if ((m = q.match(/factorisée de (.+?) \?/))) return seul((o) => meme(m[1], o));
  if ((m = q.match(/^Écris A = (.+?) sous la forme a√(\d+)/))) return Math.abs(calc(m[1]) - v[0] * Math.sqrt(m[2])) < 1e-9;
  if ((m = q.match(/^Écris (.+?) sans racine carrée au dén/))) return Math.abs(calc(m[1]) - (v[0] * Math.sqrt(v[1]) + v[2])) < 1e-9;
  if (v.length === 6 && /sans les barres/.test(q)) { const e = q.match(/f\(x\) = (.+?)\. Montre/)[1], [g, d] = a.match(/Si (-?\d) ≤ x ≤ (-?\d)/).slice(1).map(Number); return [[g - 4, 0], [g, 0], [g, 2], [d, 2], [d, 4], [d + 4, 4]].every(([x, i]) => Math.abs(calc(e, x) - v[i] * x - v[i + 1]) < 1e-9); }
  if (/sans les barres/.test(q)) { const e = (q.match(/^(?:A|g\(x\)) = (.+?)\. Écris/) ?? ctx.match(/f\(x\) = (.+?)\.$/))[1]; if (v.length === 5 && /Entre|≤ x ≤/.test(a)) { const [g, d] = a.match(/Si (-?\d) ≤ x ≤ (-?\d)/).slice(1).map(Number); return [g, g - 4].every((x) => calc(e, x) === v[0] * x + v[1]) && [g, d].every((x) => calc(e, x) === v[2]) && [d, d + 4].every((x) => calc(e, x) === v[3] * x + v[4]); }
    const s = /^Si x ≥/.test(a) ? 1 : -1; return [0, 3].every((k) => Math.abs(calc(e, v[0] + s * k) - (v[1] * (v[0] + s * k) + v[2])) < 1e-9 && Math.abs(calc(e, v[0] - s * k) - (v[3] * (v[0] - s * k) + v[4])) < 1e-9); }
  if ((m = q.match(/([kPfhtQ]\(x\)|A) = (.+?)(?: avec |\. (?:Quelle est (?:sa|la) forme|Développe|Réduis|Ordonne)| sous la forme d'un)/))) return choix ? seul((o) => meme(m[2], o)) : meme(m[2], remplir(a.split(' = ')[1], v));
  if ((m = q.match(/^Résous dans ℝ : (.+?) = (.+?)\.$/))) return Math.abs(calc(m[1], v[0]) - calc(m[2], v[0])) < 1e-9;
  if (/f\(x\) = g\(x\)/.test(q)) { const [, f, g] = ctx.match(/f\(x\) = (.+?) et g\(x\) = (.+?)\.$/); return v[0] < v[1] && v.every((x) => Math.abs(calc(f, x) - calc(g, x)) < 1e-9); }
  if (choix && /ensemble de définition/.test(q)) { const bas = q.match(/ \/ (\[.+?\])/)[1], z = PAS.filter((x) => Math.abs(calc(bas, x)) < 1e-9); return seul((o) => pres(z, o.match(/\{(.+)\}/)[1].split(' ; ').map(num))); }
  if (/n'est(?:-elle)? pas définie|n'est-elle pas|ensemble de définition/.test(q)) { const bas = `${ctx} ${q}`.match(/ \/ (\[.+?\]|\([^)]+\))(?=\.| )/g).at(-1).slice(3); return v.every((x, i) => Math.abs(calc(bas, x)) < 1e-9 && (!i || v[i - 1] < x)); }
  if (/Simplifie|image/.test(q) && !/isom|symétrie|translation|croissante/.test(q)) { const e = `${q} ${ctx}`.match(/[fghqQ]\(x\) = (.+? \/ (?:\[.+?\]|\([^)]+\)))(?=[ .,]|$)/)?.[1]; if (e) {
    if (/Simplifie/.test(q)) return meme(e, remplir(a.split(' = ')[1], v));
    if (choix) { const x = num(q.match(/image de (-?\d+)/)[1]); return seul((o) => Math.abs(num(o) - calc(e, x)) < 1e-9); }
    const x = [...q.split(/image/).slice(1).join().replace(/par \w/g, '').matchAll(/-?\d+(?:,\d+)?/g)].map((y) => calc(e, num(y[0]) + 1e-12)); return x.every((y, i) => (Math.abs(y) > 1e6 || (typeof v[i] === 'string' && /\[\(x - 3\)/.test(e)) ? v[i] === 'n\'existe pas' : Math.abs(y - v[i]) < 1e-6)); } }
  if ((m = q.match(/antécédent de (-?\d+) par/)) && !/^h\(x\)/.test(q)) { const e = ctx.match(/f\(x\) = (.+? \/ .+?)\.$/)?.[1] ?? '(3x + 2) / (x + 5)'; return Math.abs(calc(e, v[0]) - m[1]) < 1e-9; }
  // 2018, 2024 (2nd tour) et 2026
  const nombres = (t) => t.match(/-?\d+(?:,\d+)?(?:\/\d+)?/g).map(num);
  if ((m = q.match(/A = (.+?)\. Lequel de ces nombres/))) return seul((o) => Math.abs(calc(o) - calc(m[1])) < 1e-9);
  if ((m = q.match(/égaux \?$/)) && choix) { const y = q.match(/u\(x \+ (\d+) ; (\d+)\) et v\((\d+) ; (\d+) - (\d+)y\)/).slice(1).map(Number); return seul((o) => { const [X, Y] = nombres(o); return X + y[0] === y[2] && y[3] - y[4] * Y === y[1]; }); }
  if ((m = q.match(/u\((.+?) ; (-?\d+)\) et v\((-?\d+) ; (.+?)\)\. Trouve les nombres a et b/))) return calc(m[1].replace('a', 'x'), v[0]) === +m[3] && calc(m[4].replace('b', 'x'), v[1]) === +m[2];
  if ((m = q.match(/réels x tels que (-?\d+) (<|≤) (.+?) (<|≤) (-?\d+)\. Quelle égalité/))) { const T = (a1, s, b1) => (s === '<' ? a1 < b1 : a1 <= b1), dans = (x) => T(+m[1], m[2], calc(m[3], x)) && T(calc(m[3], x), m[4], +m[5]); return seul((o) => { const [, g, a1, b1, d] = o.match(/E = ([[\]])(.+?) ; (.+?)([[\]])/); return PAS.every((x) => dans(x) === (T(num(a1), g === '[' ? '≤' : '<', x) && T(x, d === ']' ? '≤' : '<', num(b1)))); }); }
  if ((m = q.match(/tel que (-?\d+) < (.+?) < (\S+)\. Quel est l'encadrement de y/))) return seul((o) => { const [a1, , b1] = [num(o.split(' < ')[0]), 0, num(o.split(' < ')[2])]; return PAS.every((y) => (calc(m[2], 0, y) > +m[1] && calc(m[2], 0, y) < num(m[3])) === (a1 < y && y < b1)); });
  if ((m = q.match(/tel que (-?\d+) ≤ x ≤ (-?\d+)\. Dans quel intervalle se trouve (-\d+)x/))) return seul((o) => pres([+m[1] * m[3], +m[2] * m[3]].sort((x, y) => x - y), nombres(o)));
  if ((m = q.match(/points est sur la droite d'équation (.+?) = 0/))) return seul((o) => calc(m[1], ...nombres(o)) === 0);
  if (/inéquation h\(x\) ≤ 0/.test(q)) { const e = q.match(/^h\(x\) = (.+?) quand/)[1], T = { '≤': (x, y) => x <= y, '>': (x, y) => x > y, '<': (x, y) => x < y, '≥': (x, y) => x >= y }; return PAS.every((x) => (calc(e, x) <= 0) === (T[v[0]](x, v[1]) || T[v[2]](x, v[3]))); }
  if ((m = q.match(/^h\(x\) = (.+?) quand h est définie\. Trouve l'antécédent de (\S+) par/))) return Math.abs(calc(m[1], v[0]) - num(m[2])) < 1e-9;
  if (/équation g\(x\) = 0/.test(q)) { const g = ctx.match(/et g\(x\) = (.+?)\.$/)[1]; return v[0] < v[1] && v.every((x) => Math.abs(calc(g, x)) < 1e-9); }
  if ((m = q.match(/^Résous dans ℝ : (.+?) ≤ (.+?)$/))) return PAS.every((x) => (calc(m[1], x) <= calc(m[2], x)) === (v[0] === '≥' ? x >= v[1] : x <= v[1]));
  if ((m = q.match(/translation de vecteur (\w\w)\./)) && /image de (\w) par/.test(q) && P.C) { const w = vect(m[1]), c = P[q.match(/image de (\w) par/)[1]]; return pres([c[0] + w[0], c[1] + w[1]]); }
  if (/Valeur|Note|Âge \(ans\) \| Cousins/.test(q) && (m = [...q.matchAll(/(\d+) \| (\d+) \|/g)]).length) { const T = m.reduce((t, x) => t + +x[2], 0), M = m.reduce((t, x) => t + x[1] * x[2], 0) / T; return /total/.test(q) ? pres([T]) : choix ? seul((o) => Math.abs(num(o) - M) < 1e-9) : pres([M]); }
  if ((m = q.match(/rectangle en \w\. (\w\w) = (.+?) cm et (\w\w) = (.+?) cm\. Calcule (\w\w)\.$/))) return Math.abs(calc(m[2]) ** 2 - calc(m[4]) ** 2 - (/√/.test(a) ? v[0] : v[0] ** 2)) < 1e-9;
  if ((m = q.match(/rectangle en \w\. (\w\w) = (\S+√\d+) cm et (\w\w) = (\S+√\d+) cm\. Calcule sin/))) return Math.abs(calc(m[4]) / calc(m[2]) - v[0]) < 1e-9;
  if ((m = q.match(/f\((\d+\/\d+)\) = (\d+)\. Trouve/))) return pres([m[2] / num(m[1])]);
  if ((m = q.match(/Quel est le coefficient|équation -x \+ (\d+)y = (\d+)√(\d+)\. A/)) && m[1]) return m[1] - m[2] === v[0];
  if ((m = q.match(/signe de (\d+) - (√\d+)/))) return pres([m[1] ** 2, calc(m[2]) > +m[1] ? 'négatif' : 'positif']);
  // Repère, vecteurs, droites
  if (/coordonnées des vecteurs/.test(q)) return pres([...a.matchAll(/([A-Z]{2}) \( \{/g)].flatMap((x) => vect(x[1])));
  if ((m = q.match(new RegExp(`u${COUPLE} et v${COUPLE}\\. Ces vecteurs sont-ils orthogonaux`)))) { const [x, y, z, t] = m.slice(1).map(num), S = x * z + y * t; return pres([S, S ? 'ne sont pas' : 'sont']); }
  if (/orthogonaux|perpendiculaires\.$/.test(q) && /x × x'/.test(a)) { const [s, t] = q.match(/([A-Z]{2})\)? et \(?([A-Z]{2})/).slice(1), u = vect(s), w = vect(t), z = u[0] * w[0] + u[1] * w[1]; return v.length === 5 ? pres([...u, ...w, z]) : pres([z, 'sont']); }
  if (/^Calcule les distances/.test(q)) return /CI/.test(q) ? undefined : [...a.matchAll(/([A-Z]{2}) = (√?)\{/g)].every((x, i) => Math.abs(dd(x[1]) - (x[2] ? v[i] : v[i] ** 2)) < 1e-9);
  if ((m = q.match(/^Dans un repère orthonormé.+la distance (\w\w)/))) return v[0] === dd(m[1]);
  if ((m = q.match(/milieu \w de \[(\w\w)\]/)) && /Calcule/.test(q)) return pres(mil(m[1]));
  if ((m = q.match(/(?:coordonnées du|donne [^.]+\. Quelles sont les coordonnées du) vecteur (\w\w)/))) { const w = vect(m[1]); return choix ? seul((o) => { const y = o.match(COUPLE); return num(y[1]) === w[0] && num(y[2]) === w[1]; }) : pres(w); }
  if ((m = q.match(/(\w) est le symétrique de (\w) par rapport à (\w)/))) { const c = P[m[3]] ?? mil(q.match(/milieu de \[(\w\w)\]/)?.[1] ?? 'EG'); return pres([0, 1].map((i) => 2 * c[i] - P[m[2]][i])); }
  if ((m = q.match(/centre (\w)\.$/)) && /circonscrit/.test(q)) { const T = q.match(/triangle (\w)(\w)(\w)/).slice(1), c = v.slice(-2), r = T.map((x) => (P[x][0] - c[0]) ** 2 + (P[x][1] - c[1]) ** 2); return r.every((x) => Math.abs(x - r[0]) < 1e-9) && (v.length === 2 || Math.abs(v[0] / 4 - r[0]) < 1e-9); }
  if (/^Quelle est la nature exacte du triangle/.test(q)) { const T = q.match(/triangle (\w)(\w)(\w)/).slice(1), S = v[0].at(-1), [x, y] = T.filter((z) => z !== S), iso = dd(S + x) === dd(S + y), rect = dd(S + x) + dd(S + y) === dd(x + y); return v[0] === `${[rect && 'rectangle', iso && 'isocèle'].filter(Boolean).join(' et ')} en ${S}`; }
  if ((m = q.match(/Montre que le triangle (\w)(\w)(\w) est rectangle en (\w)/))) { const [x, y] = m.slice(1, 4).filter((z) => z !== m[4]); return pres([dd(x + y), dd(m[4] + x) + dd(m[4] + y), 'est']); }
  if ((m = q.match(/l'équation y = ax \+ b de la droite \((\w\w)\)\./))) return [...m[1]].every((x) => Math.abs(v[0] * P[x][0] + v[1] - P[x][1]) < 1e-9);
  if ((m = q.match(/passe par ([A-Z]).+(perpendiculaire|parallèle) à (\(\w\w?\))/)) || (m = q.match(/tangente à ce cercle au point (\w) : elle est (perpendiculaire) à (\(\w\w\))/)) || ((m = q.match(/est (perpendiculaire|parallèle) à \(D\) et passe par ([A-Z])/)) && (m = [0, m[2], m[1], '(D)']))) {
    const M = { E: [2, 1], I: [1.5, 1.5] }, X = (x) => P[x] ?? M[x], s = m[3].slice(1, -1), k = s === 'D' ? droiteDe(`${ctx} ${q}`.match(/équation (y = [^.,]+?)(?:[.,]|$)/)[1])[0] : (X(s[1])[1] - X(s[0])[1]) / (X(s[1])[0] - X(s[0])[0]), p = X(m[1]);
    return Math.abs(m[2] === 'parallèle' ? v[0] - k : v[0] * k + 1) < 1e-9 && Math.abs(v[0] * p[0] + v[1] - p[1]) < 1e-9; }
  if ((m = q.match(/\. \(D\) (.+?) et \(L\) (.+?)\. Montre qu'elles sont (perp|parall)/)) && !/pour/.test(q)) { const [x, y] = [droiteDe(m[1])[0], droiteDe(m[2])[0]]; return m[3] === 'parall' ? pres([x, y, 'sont']) && Math.abs(x - y) < 1e-9 : Math.abs(x * y + 1) < 1e-9 && pres([x, y, -1]); }
  if ((m = q.match(/coefficient directeur de la droite d'équation (.+?) \?/))) return seul((o) => Math.abs(num(o) - droiteDe(m[1])[0]) < 1e-9);
  if ((m = q.match(/d'équation (.+?)\. Lequel de ces vecteurs/))) { const k = droiteDe(m[1])[0]; return seul((o) => { const y = o.match(COUPLE); return Math.abs(num(y[2]) - k * num(y[1])) < 1e-9; }); }
  if ((m = q.match(/Lequel de ces couples est solution de l'(?:inéquation|équation) (.+?) ([=<>]) (-?\d+) \?/))) return seul((o) => { const y = o.match(COUPLE), z = calc(m[1], num(y[1]), num(y[2])); return m[2] === '=' ? z === +m[3] : m[2] === '<' ? z < +m[3] : z > +m[3]; });
  if ((m = q.match(new RegExp(`On donne u${COUPLE} et v${COUPLE}\\. .*coordonnées de u \\+ v`)))) { const w = [num(m[1]) + num(m[3]), num(m[2]) + num(m[4])]; return choix ? seul((o) => { const y = o.match(COUPLE); return num(y[1]) === w[0] && num(y[2]) === w[1]; }) : pres(w); }
  if (/^On donne A.+sont-ils alignés/.test(q)) { const [u, w] = [vect('AB'), vect('AC')]; return pres([...u, ...w, u[0] * w[1] === u[1] * w[0] ? 'sont' : 'ne sont pas']); }
  if ((m = q.match(/^(\w{3}) est un triangle tel que (\w\w) = (.+?), (\w\w) = (.+?) et (\w\w) = (.+?)\. Montre/))) { const l = [[m[2], m[3]], [m[4], m[5]], [m[6], m[7]]].map(([s, t]) => [s, Math.round(calc(t) ** 2)]).sort((x, y) => y[1] - x[1]); return l[0][1] === l[1][1] + l[2][1] && pres([l[0][1], l[1][1] + l[2][1], [...m[1]].find((x) => !l[0][0].includes(x))]); }
  if ((m = q.match(/linéaire telle que f\((-?\d+|√\d+)\) = (-?\d+(?:\/\d+)?)/))) { const k = calc(m[2]) / calc(m[1]); return choix ? seul((o) => Math.abs(calc(o, 1) - k) < 1e-9) : pres([k]); }
  if ((m = q.match(/f\(-2\) = (-?\d+) et f\(0\) = (-?\d+)/))) return pres([(m[2] - m[1]) / 2, +m[2]]);
  // Géométrie sans repère
  if ((m = q.match(/L'angle au centre AOB mesure (\d+)°/))) return seul((o) => parseFloat(o) === m[1] / 2);
  if ((m = q.match(/L'angle AMB mesure (\d+)°/))) return pres([+m[1], 'le même arc']);
  if ((m = q.match(/(?:arête|carré de) (\d+) cm.*milieu.*Calcule (?:BI|DE)/))) return v[0] ** 2 * v[1] === m[1] ** 2 * 1.25;
  if ((m = q.match(/triangle rectangle en (\w)\. .*? = ([\d√,]+)(?: cm)?(?:, l'angle \w mesure \d+°)? et (sin|cos|tan) (?:\d+°|\w) = (√?\d+(?: ?\/ ?\d)?)\./))) { const t = calc(m[4]), [cote, S] = [calc(m[2]), 0], d = m[1], cherche = (q.match(/Calcule (\w\w)\.|longueur (\w\w) \?/)).slice(1).find(Boolean), donne = q.match(/en \w\. (\w\w) =/)[1], h = !donne.includes(d); const w = h ? cote * t : cherche.includes(d) ? cote / t : cote / t; return S === 0 && (choix ? seul((o) => Math.abs(calc(o.replace(' cm', '')) - w) < 1e-9) : Math.abs(calc(remplir(a, v).split(' = ')[1].replace(' cm', '').replace(/\)√/, ')*√')) - w) < 1e-9); }
  // Statistiques
  const s = statistiques(`${ctx} ${q}`);
  if (s) { if (/population/.test(q)) return undefined; if (/centre de chaque/.test(q)) return pres(s.ce); if (/cumulés/.test(q)) return pres(s.cu); if (/cumulées/.test(q)) return pres(s.cu); if (/fréquence/.test(q)) return s.l.every((x, i) => Math.abs(x[2] / s.T * 100 - v[i]) < 1e-9); if (/modale/.test(q)) return pres(s.l.toSorted((x, y) => y[2] - x[2])[0].slice(0, 2)); if (/moyen/.test(q)) return pres([s.m]); if (/total/.test(q)) return pres([s.T]); if ((m = q.match(/au moins (\d+)/))) return pres([s.l.filter((x) => x[0] >= m[1]).reduce((t, x) => t + x[2], 0) / s.T * 100]); }
  return undefined;
}
// Les réponses que le programme ne sait pas relire : vérifiées une à une, à la main.
const A_LA_MAIN = {
  '2026-1 n°3': ['NP / MP'],
  '2026-1 n°5': ['-(√3 / 5) x'],
  '2026-1 n°7': [4],
  '2026-1 n°8': [9],
  '2026-1 n°10': ['décroissante', 'croissante'],
  '2026-1 n°19': [50, 65, 'A'],
  '2026-2 n°10': [10],
  '2026-2 n°15': [9, 'Non'],
  '2024-2 n°3': ['RS = 7 cm'],
  '2024-2 n°4': ['√7 / 3'],
  '2024-2 n°5': ['KH² = KL × KM'],
  '2024-2 n°6': ['ab + 12 = 0'],
  '2024-2 n°7': [-6, 3, -3],
  '2024-2 n°11': [95, 900],
  '2024-2 n°13': ['histogramme'],
  '2024-2 n°14': ['l\'âge'],
  '2024-2 n°15': [40],
  '2024-2 n°16': [14, 15],
  '2024-2 n°17': [37.5],
  '2024-2 n°18': [14.5],
  '2024-2 n°20': ['rectangle en M', 'un diamètre'],
  '2024-2 n°21': [5],
  '2024-2 n°22': [1, 2],
  '2024-2 n°23': [30],
  '2018-1 n°3': ['5/12'],
  '2018-1 n°4': ['3 / √3'],
  '2018-1 n°5': ['3 cm'],
  '2018-1 n°11': [0.6, 0.6, 'sont'],
  '2018-2 n°6': [4, -6],
  '2018-2 n°13': ['rectangle en D'],
  '2018-2 n°14': [13],
  '2018-2 n°19': [40],
  '2018-2 n°21': [10, 'est'],
  '2018-2 n°22': ['un carré'],
  '2018-2 n°23': [220, 75000],
  '2018-2 n°25': [140, 80],
  '2025-2 n°1': ['7 < x + y < 13'],
  '2025-2 n°3': [']2 ; +∞['],
  '2025-2 n°5': ['f est décroissante'],
  '2025-2 n°10': [-3, -5],
  '2025-2 n°11': ['Une symétrie centrale garde les aires'],
  '2025-2 n°13': ['les élèves de cette classe'],
  '2025-2 n°22': [2, 2],
  '2024-1 n°2': ['6√2 cm'],
  '2024-1 n°3': ['0,8'],
  '2024-1 n°4': [']-∞ ; 5/3]'],
  '2024-1 n°5': ['12'],
  '2024-1 n°6': ['(-1 ; -1)'],
  '2024-1 n°9': [17],
  '2024-1 n°10': [6, 2],
  '2024-1 n°12': [9],
  '2024-1 n°13': ['les 72 élèves'],
  '2024-1 n°14': ['Contes'],
  '2024-1 n°15': [50, 135, 100, 75],
  '2023-1 n°1': ['-7x'],
  '2023-1 n°3': ['17'],
  '2023-1 n°9': [0.6],
  '2023-1 n°11': [102, 51],
  '2023-1 n°12': ['IKN et IML'],
  '2023-1 n°13': [4, 38],
  '2023-1 n°14': [0, 10],
  '2023-1 n°18': [2, 7],
  '2023-2 n°2': ['√3 x - 2'],
  '2023-2 n°5': ['3AB + CD = 0'],
  '2023-2 n°10': [-4 / 3, 0.75, -1],
  '2023-2 n°12': [12],
  '2023-2 n°14': ['décroissante', 'constante', 'croissante'],
  '2023-2 n°16': [0],
  '2023-2 n°20': [3, 2, 5],
  '2023-2 n°21': [5 / 6],
  '2022-1 n°1': ['f(-6) < f(2)'],
  '2022-1 n°4': ['-√5 x'],
  '2022-1 n°6': ['(5 ; -2)'],
  '2022-1 n°11': [3],
  '2022-1 n°12': [65, 65],
  '2022-1 n°13': [0.75, 60000, 80000],
  '2022-2 n°1': ['3x + 5 < x - 4'],
  '2022-2 n°11': ['rectangle en A'],
  '2022-2 n°13': [3, 7, 8, 2],
  '2022-2 n°14': [11.8],
  '2022-2 n°22': [11 / 3],
  '2021-1 n°2': ['IKN et IML'],
  '2021-1 n°7': [0.7],
  '2021-1 n°8': [-2],
  '2021-1 n°22': [5, 9, 2],
  '2021-1 n°23': [-0.17, -0.16],
  '2021-2 n°2': ['13 ≤ xy ≤ 42,5'],
  '2021-2 n°3': ['x - 3y + 5 = 0'],
  '2021-2 n°5': ['BC(-3 ; 1) et BD(6 ; -2)'],
  '2021-2 n°9': [0.4, 0.4, 'sont'],
  '2021-2 n°11': [3],
  '2021-2 n°12': [0.7],
  '2021-2 n°18': ['[FH]', 'un parallélogramme'],
  '2021-2 n°19': [400, 64000],
  '2021-2 n°21': [280, 120],
  '2020-1 n°1': ['E = ]-∞ ; -3/4['],
  '2020-1 n°4': ['(-1 ; 8)'],
  '2020-1 n°7': ['négatif', 'décroissante'],
  '2020-1 n°9': [1, 3.5],
  '2020-1 n°10': [3],
  '2020-2 n°1': ['17,5 < xy < 58,5'],
  '2020-2 n°2': ['h(x) = 9x'],
  '2020-2 n°6': [1.25, -7, 13],
  '2020-2 n°8': [40, 40, 'sont'],
  '2020-2 n°9': [-0.75, 4 / 3, -1],
  '2020-2 n°10': [0.6],
  '2020-2 n°11': [37],
  '2020-2 n°13': [-3],
  '2020-2 n°17': [2, -1],
  '2020-2 n°18': [40, 40, 10],
  '2020-2 n°19': [10],
  '2019-1 n°1': ['(8 ; 12)'],
  '2019-1 n°2': ['deux points'],
  '2019-1 n°3': ['AID'],
  '2019-1 n°8': [3, 13],
  '2019-1 n°9': ['Une symétrie centrale garde les aires'],
  '2019-1 n°12': [1 / 3],
  '2019-1 n°13': [40, 50, 30, 60, 20],
  '2019-1 n°14': [0.2, 0.25, 0.15, 0.3, 0.1],
  '2019-1 n°15': [0.2, 0.45, 0.6, 0.9, 1],
  '2019-1 n°16': [5, 15, 25, 35, 45],
  '2019-1 n°17': [30, 40],
  '2019-1 n°18': [23.5],
  '2019-1 n°21': [3, 'est'],
  '2019-2 n°2': ['4 - 5x'],
  '2019-2 n°10': ['L\'image d\'une droite est une droite'],
  '2019-2 n°15': [-6, -6, 'sont'],
  '2019-2 n°17': ['un trapèze rectangle'],
  '2019-2 n°18': [3],
  '2019-2 n°19': [-2],
  '2019-2 n°21': ['rectangle en B', 'un diamètre'],
  '2019-2 n°22': [12],
  '2019-2 n°23': [5 / 3],
  '2019-2 n°24': [0.6],
  '2019-2 n°25': [53, 54],
  '2017-1 n°6': [7.2],
  '2017-1 n°9': ['Une translation garde les angles'],
  '2017-1 n°10': [2500, 4500, 5000, 6000, 10000, 9000, 15000, 12000],
  '2017-1 n°11': [500, 300, 3000],
  '2017-1 n°13': [15],
  '2017-1 n°17': ['l\'hypoténuse'],
  '2017-1 n°18': [50],
  '2017-1 n°20': ['la tangente'],
  '2017-2 n°4': [-1, 4],
  '2017-2 n°5': [3, '['],
  '2017-2 n°6': ['[', -4, 1, '['],
  '2017-2 n°7': ['[', -2, 5, ']'],
  '2017-2 n°8': [9, -1],
  '2017-2 n°13': [0, 3],
  '2017-2 n°15': [0, 3, 5],
  '2017-2 n°16': [30],
  '2017-2 n°17': ['M', 'un diamètre'],
  '2017-2 n°18': [4],
  '2017-2 n°19': [8],
  '2017-2 n°20': [20, 5],
  '2017-2 n°21': [35, 15],
};
test('années 2017 à 2026 : chaque réponse est retrouvée depuis l\'énoncé', () => {
  let n = 0; const reste = [];
  for (const id of Object.keys(SUJETS).filter((x) => /^\d/.test(x) && x !== '2025-1')) {
    let k = 0;
    for (const { contexte = '', questions } of SUJETS[id]) for (const x of questions) {
      k++; if (x.trace) continue;
      const q = texte(x.q), juste = recalcule(q, texte(x.a), x.v, texte(contexte), x.qcm && x.sel[0]), cle = `${id} n°${k}`;
      if (juste === undefined) reste.push([cle, x.v.map((y) => (typeof y === 'string' ? texte(y) : y)), q]); else { n++; assert.ok(juste, `${cle} : ${q} → ${x.v}`); }
    }
  }
  for (const [cle, v, q] of reste) assert.deepEqual(v, A_LA_MAIN[cle], `${cle} : ${q}`);
  assert.equal(reste.length, Object.keys(A_LA_MAIN).length);
  assert.equal(n, 213);
});

// Sujets Kodaexam : les questions que la machine ne sait pas relire, refaites à la main. Sujet, puis numéro de question.
const KODA = {
  1: { 1: ['16 < xy < 44'], 3: ['BM'], 5: ['15/8'], 7: [11, 6], 10: [2, 6], 11: [0.8, 0.8, 'sont'], 12: [25], 16: ['rectangle en A'], 18: [2.5], 20: [18, 'Non'] },
  2: { 5: ['AOB = 132° et ANB = 66°'], 6: ['16 cm'], 7: [65, 19, 5], 8: [3, 5], 9: [-2], 10: [12, 10, 'n\'est pas'], 11: [100], 12: [5, 130], 13: ['les élèves de 3e interrogés'], 17: [13, 42, 'Non'] },
  3: { 1: ['-18'], 2: ['entre 8 et 9'], 3: ['7 - 2x'], 4: ['m = 9'], 5: ['0,6'], 6: ['[10 ; 15['], 7: [4, 7], 8: [-14, 16], 11: [20], 12: [58, 116], 19: [24, 'Oui'] },
  4: { 5: ['6√3 cm'], 6: ['deux points'], 8: [18, 32], 10: [10.8, 75], 11: [12], 12: [90, 44], 14: ['décroissante', 'croissante'], 15: [6, 4, 4, 6], 17: [12.56, 12, 'Oui'] },
  5: { 5: ['Une rotation garde les angles'], 6: ['26 élèves et 52 %'], 7: [11, 12], 8: [-8, -4], 10: [1, 1], 11: [6], 12: [9], 18: ['un carré'], 19: [100000, 95000, 'Oui'] },
  6: { 1: ['E = ]-∞ ; 5/2['], 3: [']1 ; +∞['], 4: ['13'], 5: ['12 cm'], 6: ['10 cm'], 7: [-13, 6], 8: [-4, 8], 9: [8], 11: [15], 12: [4, -1], 14: ['rectangle en M', 'un diamètre'], 15: [4], 16: [1, 2], 17: [30], 18: [38, 'Oui'] },
  7: { 1: ['18√7'], 2: [']-∞ ; 9/4]'], 3: ['ab + 10 = 0'], 4: ['x - 2y - 2 = 0'], 5: ['12 habitants'], 6: ['565,2 cm³'], 7: [5, 7], 8: [12, 5, -25], 9: [2, 'n\'est pas'], 10: [1, 7], 11: [5, -3], 12: [38.5], 13: [2, 0], 15: [-3, 3, 6], 16: [25, 13, 29, 'Non'] },
  8: { 1: ['4 - √6'], 4: ['(2 ; 3)'], 5: ['sin B = 0,96'], 6: ['un losange'], 7: ['[', 1, 3, '['], 8: [350, 175], 9: [20.5], 11: [90, 40], 12: [7, 73, 17.5], 15: [4, 'est'], 18: [50, 80, 120, 'Non'] },
  9: { 4: ['-6x + 8y - 5 = 0'], 5: ['AM = 16 cm et MB = 12 cm'], 6: ['25 cm'], 9: [2500], 10: [6], 11: [4, -1, 1, 4, 'sont'], 12: [9, 2], 16: [2, 1, 3], 17: [0.75], 18: [2], 19: [0.08, 4, 5, 'Oui'] },
  10: { 1: ['19 - 6√10'], 2: ['f(-5) < f(1)'], 3: ['BC(2 ; -3) et BD(-4 ; 6)'], 4: ['N(3 ; 5)'], 5: ['12 cm²'], 6: ['4x + 3 < 0'], 8: [6], 10: [2, 1], 11: [0.2916666666666667], 12: [2, 'sécante'], 13: ['histogramme'], 14: [4, 10, 16, 10], 15: [10, 15], 16: [65], 17: [11.5], 18: [6, 3, 12, 7, 'Non'] },
};
test('sujets Kodaexam : format de 2026, nombres nouveaux, tout le programme, et chaque réponse retrouvée', () => {
  const cles = (id) => SUJETS[id].flatMap((p) => p.questions.map((x) => `${p.contexte ?? ''} ${x.q} ${x.sel?.[0] ? [...x.sel[0]].sort() : ''}`)), avant = new Set(Object.keys(SUJETS).filter((id) => !id.startsWith('koda')).flatMap(cles)), vus = new Set(), chapitres = new Set();
  let auto = 0;
  for (let n = 1; n <= 10; n++) {
    const id = `kodaexam-${n}`, [un, deux, exo, situation] = SUJETS[id], premiere = [...un.questions, ...deux.questions];
    assert.ok(un.questions.length === 6 && un.questions.every((x) => x.qcm) && deux.questions.length === 6 && deux.questions.every((x) => !x.qcm), id);
    assert.deepEqual(SUJETS[id].map((p) => p.questions.reduce((t, x) => t + x.points, 0)), [6, 6, 4, 4], id);
    assert.equal(new Set(premiere.map((x) => x.chapitre)).size, 12, `${id} : un chapitre revient`);
    assert.ok(situation.questions.length === 1 && situation.questions[0].redaction && ['Oui', 'Non'].includes(situation.questions[0].v.at(-1)), id);
    for (const c of cles(id)) { assert.ok(!avant.has(c) && !vus.has(c), `${id} : déjà vu, ${c}`); if (!c.includes('Place les points')) vus.add(c); }
    let k = 0;
    for (const { contexte = '', questions } of [un, deux, exo, situation]) for (const x of questions) {
      k++; chapitres.add(x.chapitre); if (x.trace) continue;
      const v = x.v.map((y) => (typeof y === 'string' ? texte(y) : y));
      if (KODA[n][k]) assert.deepEqual(v, KODA[n][k], `${id} n°${k} : ${x.q}`);
      else { assert.equal(recalcule(texte(x.q), texte(x.a), x.v, texte(contexte), x.qcm && x.sel[0]), true, `${id} n°${k} : ${x.q} → ${v}`); auto++; }
    }
  }
  assert.equal(auto + Object.values(KODA).reduce((t, o) => t + Object.keys(o).length, 0), Object.keys(SUJETS).filter((id) => id.startsWith('koda')).flatMap((id) => composerSujet(id)).filter((q) => !creer(q.id, q.graine).trace).length);
  assert.deepEqual(MATIERES[0].chapitres.map((c) => c.id).filter((c) => !chapitres.has(c)), []);
});
