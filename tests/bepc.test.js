// Nouveaux chapitres de maths et sujet type BEPC : chaque réponse est recalculée depuis l'énoncé.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { MATIERES } from '../src/matieres/liste.js';
import { composerSujetBepc, creer } from '../src/matieres/contenu.js';
import { creerQcm, QCM_IDS, SITUATIONS } from '../src/maths/bepc.js';
import { INTEGRATION_IDS } from '../src/maths/integration.js';
import { pointsDe } from '../src/matieres/points.js';
import { tirage } from '../src/maths/generateurs.js';
import { verifier } from '../src/maths/verifier.js';

const brut = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<\/p>/g, ' ').replace(/<\/?(span|p|sub|br)[^>]*>/g, '').replace(/−/g, '-');
const pts = (q) => Object.fromEntries([...q.matchAll(/([A-Z])\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [m[1], [nb(m[2]), nb(m[3])]]));
const nb = (s) => +s.replace(/[ \u202f]/g, '').replace(',', '.');
const nbs = (q) => (q.match(/\d{1,3}(?: \d{3})+(?!\d)|\d+(?:,\d+)?/g) || []).map(nb);
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
// Valeur d'une expression en x (et y) écrite comme dans l'énoncé.
const val = (e, x = 0, y = 0) => {
  const js = e.replace(/ /g, '').replace(/,/g, '.').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/\|([^|]+)\|/g, 'Math.abs($1)').replace(/\[/g, '(').replace(/\]/g, ')').replace(/²/g, '**2')
    .replace(/(\d|\))(?=[xy(M])/g, '$1*').replace(/x/g, '(X)').replace(/y/g, '(Y)').replace(/(^|[(+/*-])-\(/g, '$1-1*(');
  return Function('X', 'Y', `return ${js}`)(x, y);
};
const pres = (a, b, info) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b} : ${info}`);
const egaux = (v, w, info) => { assert.equal(v.length, w.length, info); v.forEach((x, i) => (typeof x === 'number' ? pres(x, w[i], info) : assert.equal(x, w[i], info))); };
const droit = (A, B, C) => { const [c, b, a] = [d2(A, B), d2(A, C), d2(B, C)]; return b + c === a ? 'A' : a + c === b ? 'B' : a + b === c ? 'C' : 'aucun'; };
const barres = (q) => [...q.matchAll(/data-e="(\d+)"/g)].map((m) => +m[1]);

const CONTROLES = {
  denominateur(q, v) {
    if (q.includes('Encadre')) { const [, bas, m, haut, a] = q.match(/On donne ([\d,]+) < √(\d+) < ([\d,]+)\. Encadre (-?\d*)√/), b = +q.match(/\+ (\d+)\.$/)[1], k = a === '' ? 1 : a === '-' ? -1 : +a; const w = [k * nb(bas) + b, k * nb(haut) + b].sort((x, y) => x - y); egaux(v, w, q); assert.ok(nb(bas) ** 2 < +m && nb(haut) ** 2 > +m); return; }
    const e = q.match(/Écris (.+?) sans/)[1]; pres(val(e), v[0] * Math.sqrt(v[1]) + (v[2] ?? 0), q);
    for (let d = 2; d * d <= v[1]; d++) assert.ok(v[1] % (d * d), q);
  },
  absolue(q, v) {
    if (q.startsWith('Écris')) return pres(val(q.match(/(\|.+\|)/)[1]), val(v[0].replace(/−/g, '-')), q);
    const [, e, b] = q.match(/(\|.+\|) [=≤] (\d+)/); assert.ok(v[0] < v[1]); v.forEach((x) => pres(val(e, x), +b, q));
    return assert.ok(val(e, (v[0] + v[1]) / 2) < +b);
  },
  rationnelles(q, v) {
    const [, haut, bas] = q.match(/f\(x\) = (.+) \/ (\[.+?\])[.,]/);
    if (q.includes('définie')) { assert.ok(v[0] < v[1]); v.forEach((x) => pres(val(bas, x), 0, q)); } else if (q.includes('Simplifie')) [20, 31].forEach((x) => pres(val(haut, x) / val(bas, x), (x + v[0]) / (x + v[1]), q));
    else { pres(val(haut, v[0]), 0, q); assert.notEqual(val(bas, v[0]), 0); }
  },
  trigo(q, v) {
    const k = nbs(q);
    if (q.includes('AB =')) { const [ab, ac, bc] = k; assert.equal(ab * ab + ac * ac, bc * bc); pres(v[0], q.includes('cos B') ? ab / bc : ac / bc, q); } else if (q.includes('mesure')) { const [d, bc, , s, , c] = k; pres(v[0], bc * (q.includes('Calcule AB') ? c : s), q); assert.ok(Math.abs(Math.sin(d * Math.PI / 180) - s) < 0.0051 && Math.abs(Math.cos(d * Math.PI / 180) - c) < 0.0051, q); } else pres(v[0] ** 2 + k[0] ** 2, 1, q);
  },
  angles(q, v) { const k = nbs(q)[0]; egaux(v, q.includes('diamètre') ? [90, 90 - k] : q.includes('AOB mesure') ? [k / 2] : [2 * k, k], q); },
  solides(q, v) { const k = nbs(q); egaux(v, q.includes('cône') ? [k[2] * k[0] ** 2 * k[1] / 3] : q.includes('coupe') ? [k[1] * (k[2] / k[0]) ** 3, k[1] - k[1] * (k[2] / k[0]) ** 3] : [k[0] ** 2 * k[1] / 3], q); },
  droites(q, v) {
    const p = pts(q);
    if (p.B) [p.A, p.B].forEach(([x, y]) => pres(v[0] * x + v[1], y, q));
    else if (p.A) { const m = val(q.match(/y = (.+?), dans/)[1], 1) - val(q.match(/y = (.+?), dans/)[1], 0); q.includes('perpendiculaire') ? pres(m * v[0], -1, q) : pres(m, v[0], q); pres(v[0] * p.A[0] + v[1], p.A[1], q); } else { const e = q.match(/équation (.+?) = 0/)[1]; [0, 3].forEach((x) => pres(val(e, x, v[0] * x + v[1]), 0, q)); }
  },
  cercle(q, v) { const { A, B, C } = pts(q); if (v.length === 4) egaux(v, [d2(A, B), d2(A, C), d2(B, C), droit(A, B, C)], q); else [A, B, C].forEach((p) => pres(d2(p, v), v[2] ** 2, q)); },
  classes(q, v, x) { const e = barres(x.q), t = e.reduce((a, b) => a + b, 0); assert.equal(t, 20); if (v.length === 1) pres(v[0], (5 * e[0] + 15 * e[1] + 25 * e[2] + 35 * e[3]) / t, q); else { const i = v[0] / 10; assert.ok(e.every((y, k) => k === i || y < e[i])); egaux(v, [10 * i, 10 * i + 10, 100 * (e[2] + e[3]) / t], q); } },
};

for (const id of Object.keys(CONTROLES)) test(`réponses recalculées : ${id}`, () => {
  for (let g = 0; g < 3000; g++) { const x = creer(id, g * 7919 + 3), tout = brut(JSON.stringify([x.q, x.a, x.s])); CONTROLES[id](brut(x.q), x.v, x); assert.ok(!/undefined|NaN|\+ -|- -|\+ 0\b(?!,| =|\))|(?<![\d,])1x|--/.test(tout), tout); }
});

test('questions à choix : une seule bonne réponse, recalculée', () => {
  const nombre = { racines: (q, o) => Math.abs(val(q.split(' est')[0]) - val(o)) < 1e-9, absolue: (q, o) => Math.abs(val(q.split(' est')[0]) - val(o)) < 1e-9,
    polynomes: (q, o) => [2, 5, 11].every((x) => val(q.split(' est')[0], x) === val(o, x)),
    equations: (q, o) => o.slice(1, -1).split(';').every((x) => val(q.match(/de (.+) = 0/)[1], +x) === 0),
    affines: (q, o) => { const e = q.match(/= (.+) est/)[1]; return o === (val(e, 1) > val(e, 0) ? 'croissante' : 'décroissante'); },
    repere: (q, o) => { const { A, B } = pts(q), [I] = Object.values(pts(`I${o}`)); return I[0] * 2 === A[0] + B[0] && I[1] * 2 === A[1] + B[1]; },
    droites: (q, o) => { const [m, k] = [...q.matchAll(/y = (-?[\d/]+) ?x/g)].map((x) => { const [a, b = 1] = x[1].split('/'); return a / b; }); return o === (m === k ? 'parallèles' : Math.abs(m * k + 1) < 1e-9 ? 'perpendiculaires' : 'sécantes, mais pas perpendiculaires'); },
    trigo: (q, o) => { const L = { AB: 3, AC: 4, BC: 5 }, [, f, a] = q.match(/(cos|sin|tan) ([BC])/), t = a === 'B' ? Math.atan(4 / 3) : Math.atan(3 / 4), [n, d] = o.split(' / '); return Math.abs(Math[f](t) - L[n] / L[d]) < 1e-9; },
    angles: (q, o) => parseInt(o, 10) * 2 === nbs(q)[0], solides: (q, o) => +o === nbs(q)[0] ** 3,
    stats: (q, o) => { const l = [...q.matchAll(/(\d+) élèves? (?:ont|a) (\d+)/g)].map((m) => [+m[1], +m[2]]).sort((a, b) => b[0] - a[0]); return l[0][0] > l[1][0] && +o === l[0][1]; },
    pythagore: (q, o) => { const [ab, ac, bc] = nbs(q).map((x) => x * x); return { A: ab + ac === bc, B: ab + bc === ac, C: ac + bc === ab }[o]; } };
  assert.deepEqual(QCM_IDS.filter((id) => !nombre[id]), []);
  for (const id of QCM_IDS) for (let g = 0; g < 1000; g++) {
    const x = creerQcm(id, ...tirage(g * 31 + 1)), bons = x.sel[0].filter((o) => nombre[id](brut(x.q), brut(o)));
    assert.deepEqual(bons, x.v, `${id} ${x.q} ${x.sel[0]}`);
    assert.ok(!/undefined|NaN|\+ −|− −/.test(JSON.stringify(x)), x.q);
  }
});

test('exercices de 4 points : les quatre réponses sont recalculées', () => {
  const R2 = {
    triangle: (c) => { const p = pts(c), { A, B, C } = p, s = droit(A, B, C), [u, v] = ['A', 'B', 'C'].filter((x) => x !== s).map((x) => p[x]), S = p[s], I = [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; return [[d2(A, B), d2(A, C), d2(B, C)], [`Rectangle en ${s}`], [...I, Math.sqrt(d2(u, v)) / 2], [2 * I[0] - S[0], 2 * I[1] - S[1]]]; },
    village: (c) => { const { E, F, M } = pts(c), m = (F[1] - E[1]) / (F[0] - E[0]); return [[m, E[1] - m * E[0]], [100 * Math.sqrt(d2(E, M))], [(E[0] + M[0]) / 2, (E[1] + M[1]) / 2], [-1 / m, M[1] + M[0] / m]]; },
    location: (c, p) => { const [a, f, b] = nbs(c), x0 = nbs(brut(p[1].q))[0], x1 = nbs(brut(p[3].q))[0], A = a * x1, B = b * x1 + f; assert.notEqual(A, B); return [[a, b, f], [a * x0, b * x0 + f], [f / (a - b)], [A < B ? 'La formule A' : 'La formule B']]; },
    recolte: (c, p) => { const [T, x, y, S] = nbs(c), b = (S - x * T) / (y - x), besoin = nbs(brut(p[3].q))[0] - S; return [[T - b, b], [100 * (T - b) / T], [S / T], [Math.ceil(besoin / y)]]; },
    grenier: (c) => { const [r, H, h] = nbs(c), l = Math.hypot(r, h), t = 3.14 * r * r * h / 3; return [[l], [h / l], [t], [t + 3.14 * r * r * H]]; },
  };
  for (const nom of Object.keys(SITUATIONS)) { const vus = new Set(); for (let g = 0; g < 1500; g++) {
    const { contexte, parties } = SITUATIONS[nom](...tirage(g * 17 + 5)), w = R2[nom](brut(contexte), parties); vus.add(contexte);
    assert.equal(parties.length, 4);
    parties.forEach((p, k) => {
      egaux(p.v, w[k], `${nom} ${k} ${contexte}`);
      const x = creer(p.chapitre, `s:${nom}:${g * 17 + 5}:${k}`);
      assert.deepEqual(x.v, p.v); assert.ok(x.q.includes(p.q) && x.q.includes(contexte) && x.s.length >= 2);
      assert.equal(verifier(x, x.v.map((y) => String(y).replace('.', ','))).etat, 'juste');
      assert.ok(!/undefined|NaN|\+ −|− −|\d\.\d{3,}|\+ 0\b(?!,| =|\))/.test(JSON.stringify([p.q, p.a, p.s]).replace(/<svg.*?<\/svg>/g, '')), JSON.stringify(p));
    });
  } assert.ok(vus.size >= 10, `${nom} : ${vus.size}`); }
});

test('situations d\'intégration : calcul et conclusion retrouvés depuis l\'histoire seule', () => {
  const RI = {
    soiree: ([a, b, S, T, N]) => { const y = (S - a * T) / (b - a); return [y, y >= N]; },
    tuyau: ([L, l, p, B]) => { const C = p * Math.hypot(L, l); return [C, B >= C]; },
    briques: ([r, h, un, k, N, pi]) => { assert.equal(un * pi, 3.14); const V = pi * r * r * h / 3; return [V, V * k >= N]; },
    velo: ([prix, t, A, s, N]) => { const p = prix - prix * t / 100; return [p, A + s * N, A + s * N >= p]; },
    mangues: ([min, total, ...l]) => { let e = 0, S = 0; for (let i = 0; i < l.length; i += 2) { e += l[i]; S += l[i] * l[i + 1]; } assert.equal(e, total); return [S / e, S / e >= min]; },
    arbre: ([D, b, o, O]) => [b * O / o, b * O / o >= D],
  };
  assert.deepEqual(Object.keys(RI), INTEGRATION_IDS);
  for (const nom of INTEGRATION_IDS) { const vus = new Set(), fins = { Oui: 0, Non: 0 }; for (let g = 0; g < 2000; g++) {
    const x = creer('racines', `i:${nom}:${g * 17 + 5}`), w = RI[nom](nbs(brut(x.contexte))), fin = x.v.at(-1), n = x.v.length - 1;
    vus.add(x.contexte); fins[fin]++;
    egaux(x.v, [...w.slice(0, -1), w.at(-1) ? 'Oui' : 'Non'], x.contexte);
    assert.ok(x.v.slice(0, n).every((v) => v > 0) && nbs(brut(x.contexte)).every((v) => v > 0), x.contexte);
    // La correction et la réponse rédigée donnent le résultat et la même conclusion.
    const ecrit = x.v.slice(0, n).map((v) => String(+v.toFixed(6)).replace('.', ',')), tout = brut(x.redaction.join(' ')).replace(/(\d) (?=\d{3})/g, '$1');
    ecrit.forEach((v) => assert.ok(tout.includes(v), `${v} dans ${tout}`));
    assert.ok(x.s.at(-1).calcul[0].startsWith(fin) && /\bne\b|n'a pas/.test(x.redaction.at(-1)) === (fin === 'Non'), x.redaction.at(-1));
    assert.ok(!/undefined|NaN|\d\.\d|\+ −|− −/.test(JSON.stringify([x.q, x.a, x.s, x.redaction]).replace(/<svg.*?<\/svg>/g, '')), x.q);
    // 4 points si tout est juste, 3 si seule la conclusion est fausse, 0 pour une conclusion devinée.
    const autre = fin === 'Oui' ? 'Non' : 'Oui', note = (r) => pointsDe(x, r, verifier);
    assert.deepEqual([[...ecrit, fin], [...ecrit, autre], [...ecrit], [...ecrit.map(() => '7777'), fin], ['', '', ''], []].map(note), [4, 3, 3, 0, 0, 0]);
  } assert.ok(vus.size >= 20 && fins.Oui > 400 && fins.Non > 400, `${nom} ${vus.size} ${JSON.stringify(fins)}`); }
  const simple = creer('racines', 3); assert.deepEqual([pointsDe(simple, simple.v.map(String), verifier, 2), pointsDe(simple, ['1', '1'], verifier, 2)], [2, 0]);
});

test('le sujet type fait 20 points, 6 + 6 + 4 + 4, et se relit à l\'identique', () => {
  const m = MATIERES[0], ids = m.chapitres.map((c) => c.id), couverts = new Set();
  for (let i = 0; i < 300; i++) {
    const s = composerSujetBepc(m);
    assert.deepEqual([0, 1, 2, 3, 4].map((g) => s.filter((x) => x.groupe === g).reduce((t, x) => t + (creer(x.id, x.graine).points ?? 1), 0)), [6, 6, 4, 0, 4]);
    assert.equal(new Set(s.slice(0, 12).map((x) => x.id)).size, 12);
    assert.ok(s.slice(12, 16).every((x) => x.id !== s[16].id) && creer(s[16].id, s[16].graine).chapitre === s[16].id);
    assert.ok(s.some((x) => x.id === 'rationnelles') && s.every((x) => ids.includes(x.id)));
    const t = JSON.parse(JSON.stringify(s)); s.forEach((x, k) => { couverts.add(x.id); assert.equal(creer(x.id, x.graine).q, creer(t[k].id, t[k].graine).q); });
    assert.ok(s.slice(0, 6).every((x) => creer(x.id, x.graine).qcm));
  }
  assert.equal(couverts.size, ids.length);
});
