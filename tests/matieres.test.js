// Contrôle le contenu des matières, sans refaire confiance aux générateurs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './tout.js';
import { MATIERES, gratuit, matiereDe } from '../src/matieres/liste.js';
import { CONTENU, composerExamen, creer, nouvelleGraine } from '../src/matieres/contenu.js';
import { CHAPITRES } from '../src/maths/generateurs.js';
import { ecrite, normaliser, verifier } from '../src/maths/verifier.js';

const ids = MATIERES.flatMap((m) => m.chapitres.map((c) => c.id));
const net = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, '').replace(/−/g, '-');
// Nombres écrits à la française : « 1 200 », « 0,5 »
const nombres = (s) => (net(s).match(/\d{1,3}(?: \d{3})+(?!\d)|\d+(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const pres = (a, b, info) => assert.ok(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), `${a} ≠ ${b} : ${info}`);

test('la liste et le contenu correspondent', () => {
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), Object.keys(CONTENU).sort());
  CHAPITRES.forEach((c) => assert.equal(MATIERES[0].chapitres.find((x) => x.id === c.id).t, c.t));
  assert.equal(ids.filter(gratuit).length, MATIERES.length);
  assert.equal(matiereDe('pc-ohm').id, 'pc');
  const sql = readFileSync(new URL('../supabase/migrations/0002_matieres_paiements.sql', import.meta.url), 'utf8');
  MATIERES.forEach((m) => assert.ok(sql.includes(`('${m.id}')`), m.id));
});

test('cours et exercices sont complets', () => {
  for (const id of ids) {
    ['idee', 'regles', 'exemple', 'pieges'].forEach((k) => assert.ok(CONTENU[id].cours?.[k]?.length, `${id} ${k}`));
    const enonces = new Set();
    for (let g = 0; g < 1500; g++) {
      const x = creer(id, g * 7919 + 13);
      enonces.add(x.q);
      const tout = JSON.stringify([x.q, x.a, x.s, x.v.map(ecrite)]);
      assert.ok(!/undefined|NaN|null|\d\.\d{3,}/.test(tout.replace(/<svg.*?<\/svg>/gs, '')), `${id} : ${tout}`);
      assert.ok(x.s.length >= 2, `${id} : ${x.q}`);
      if (x.qcm) { assert.equal(new Set(x.sel[0]).size, x.sel[0].length, x.q); assert.ok(x.sel[0].includes(x.v[0]) && x.sel[0].length >= 3, x.q); }
      else assert.equal((x.a.match(/\{\d\}/g) || []).length, x.v.length, x.q);
      // Une réponse à écrire doit figurer dans l'explication.
      if (x.txt) assert.ok(normaliser(x.s.flatMap((e) => [...e.calcul, e.pourquoi ?? '']).join(' ')).includes(normaliser(x.v[0])), `${x.q} : ${x.v[0]}`);
      const bon = x.v.map((v) => (typeof v === 'number' ? String(ecrite(v)).replace('.', ',') : v));
      assert.equal(verifier(x, bon).etat, 'juste', x.q);
      if (x.qcm) x.sel[0].filter((o) => o !== x.v[0]).forEach((o) => assert.equal(verifier(x, [o]).etat, 'faux'));
    }
    assert.ok(enonces.size >= 7, `${id} : ${enonces.size} énoncés`);
  }
});

test('les calculs de physique et de géographie sont justes', () => {
  const vus = new Set();
  const cas = [
    [/poulie fixe/, (k) => [k[0] * 10, k[0] * 10]],
    [/hauteur avec une poulie mobile/, (k) => [k[0] * 10 / 2, k[0] * 10 * k[1]]],
    [/poulie mobile/, (k) => [k[0] * 10, k[0] * 10 / 2]],
    [/Un treuil/, (k) => [k[2] * k[0] / k[1]]],
    [/se déplace à/, (k) => [0.5 * k[0] * k[1] ** 2]],
    [/km\/h/, (k) => [k[1] / 3.6, 0.5 * k[0] * (k[1] / 3.6) ** 2]],
    [/énergie potentielle de pesanteur/, (k) => [k[0] * k[1] * 10]],
    [/Une pierre/, (k) => [k[0] * k[1] * 10]],
    [/Un moteur reçoit/, (k) => [100 * k[1] / k[0]]],
    [/litres de carburant/, (k) => [k[0] * k[1] * k[2] / 100]],
    [/Une grue/, (k) => [k[0] * 10 * k[1], k[0] * 10 * k[1] * 100 / k[2]]],
    [/Une machine/, (k) => [k[0] * k[1], k[0] * k[1] * k[2] / 100]],
    [/en dérivation\. L'intensité du courant principal/, (k) => [k[0] - k[1]]],
    [/Deux lampes sont montées en série/, (k) => [k[0] - k[1]]],
    [/ampèremètre/, (k) => [k[0] * k[2] / k[1]]],
    [/diviseur de tension/, (k) => [k[2] / (k[0] + k[1]) * k[1]]],
    [/On chauffe/, (k) => [k[0] / 1000 * 4200 * (k[2] - k[1])]],
    [/De combien de degrés/, (k) => [k[1] / 4200 / k[0]]],
    [/chauffe-eau/, (k) => [k[0] * 4200 * (k[2] - k[1]), k[0] * 4200 * (k[2] - k[1]) / (k[3] * 60)]],
    [/thermoplongeur/, (k) => [k[1] * 4200 * (k[3] - k[2]), 100 * k[1] * 4200 * (k[3] - k[2]) / (k[0] * k[4] * 60)]],
    [/angle d'incidence/, (k) => [90 - k[0], 90 - k[0]]],
    [/puis son épaisseur/, (k) => [k[0] / k[2], k[0] / k[2] / k[1]]],
    [/On veut recouvrir un objet/, (k) => [k[0] * k[1] * k[2]]],
    [/volume de dioxygène à l'anode/, (k) => [k[0] / 2]],
    [/volume de dihydrogène à la cathode/, (k) => [k[0] * 2]],
    [/On enflamme/, (k) => { const u = Math.min(k[0] / 2, k[1]); return [u, k[0] - 2 * u + k[1] - u]; }],
    [/atomes en tout/, (k) => { const c = (k[0] - 2) / 3; return [c, k[0] - c]; }],
    [/atomes d'hydrogène/, (k) => [(k[0] - 2) / 2, k[0]]],
    // Combustion de CₙH₂ₙ₊₂ : il faut (3n + 1) / 2 volumes de dioxygène.
    [/On brûle complètement/, (k, q) => { const n = ['méthane', 'éthane', 'propane', 'butane'].findIndex((x) => new RegExp(`[ ']${x}`).test(q)) + 1; return [k[0] * (3 * n + 1) / 2, k[0] * (3 * n + 1) / 2 * 5]; }],
    [/réagissent avec/, (k) => [k[3] * k[1] / k[0], k[3] * k[2] / k[0]]],
    [/puis le volume de diazote/, (k) => [k[0] / 5, k[0] * 4 / 5]],
    [/puis la masse de cet air/, (k) => [k[0] * 5, k[0] * 5 * 1.2]],
    [/masse de ([\d,]+) kg\. Calcule son poids/, (k) => [k[0] * 10]],
    [/masse de (\d+) g\./, (k) => [k[0] / 1000 * 10]],
    [/Le poids d'un objet/, (k) => [k[0] / 10]],
    [/astronaute/, (k) => [k[0], k[0] * 1.6]],
    [/charrette/, (k) => [k[0] * k[1]]],
    [/seau/, (k) => [k[0] * 10 * k[1]]],
    [/Un moteur/, (k) => [k[0] / k[1]]],
    [/motopompe/, (k) => [k[0] * k[1] * 60]],
    [/de résistance .* Ω est traversé/, (k) => [k[0] * k[1]]],
    [/Calcule sa résistance/, (k) => [k[0] / k[1]]],
    [/l'intensité du courant en ampères/, (k) => [k[0] / k[1]]],
    [/mA/, (k) => [k[0] * k[1] / 1000]],
    [/^Deux conducteurs.*série/, (k) => [k[0] + k[1]]],
    [/dérivation/, (k) => [1 / (1 / k[0] + 1 / k[1])]],
    [/Un générateur/, (k) => [k[1] + k[2], k[0] / (k[1] + k[2])]],
    [/puissance électrique/, (k) => [k[0] * k[1]]],
    [/énergie consommée en kWh\.$/, (k) => [k[0] * k[1] / 1000]],
    [/Une école/, (k) => [k[0] * k[1] * k[2] * k[3] / 1000, k[0] * k[1] * k[2] * k[3] / 1000 * k[4]]],
    [/Calcule sa vergence/, (k) => [100 / k[0]]],
    [/distance focale en centimètres/, (k) => [100 / k[0]]],
    [/grandissement/, (k) => [k[1] / k[0]]],
    [/cycles réguliers/, (k) => [k[0] - 14]],
    [/Une province/, (k) => [k[0] / k[1]]],
    [/taux de natalité est/, (k) => [k[0] - k[1], (k[0] - k[1]) / 10]],
    [/naissances dans l'année/, (k) => [k[1] / k[0] * 1000]],
    [/Un département/, (k) => [k[0] * k[1]]],
    [/distance réelle en km/, (k) => [k[1] / 100000 * k[2]]],
    [/Quelle distance les sépare/, (k) => [k[0] * 100000 / k[2]]],
    [/Trouve l'échelle/, (k) => [k[0] * 100000 / k[1]]],
  ];
  for (const id of ids.filter((x) => /^(pc|hg|svt)-/.test(x) && !['pc-chimie', 'pc-ions'].includes(x))) for (let g = 0; g < 3000; g++) {
    const x = creer(id, g * 104729 + 7);
    if (x.qcm) continue;
    const q = net(x.q), i = cas.findIndex(([r]) => r.test(q));
    assert.ok(i >= 0, `énoncé sans contrôle : ${q}`);
    vus.add(i);
    cas[i][1](nombres(q), q).forEach((v, k) => pres(x.v[k], v, q));
  }
  assert.equal(vus.size, cas.length);
});

test('les équations chimiques sont équilibrées, avec les plus petits nombres', () => {
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a), vues = new Set();
  for (let g = 0; g < 600; g++) {
    const x = creer('pc-chimie', g * 31 + 5), [gauche, droite] = x.a.split('→');
    const total = (cote) => { const r = {}; for (const [, i, m] of cote.matchAll(/\{(\d)\} ([A-Za-z₀-₉]+)/g)) for (const [, e, n] of m.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) r[e] = (r[e] || 0) + x.v[i] * (+[...n].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') || 1); return r; };
    assert.deepEqual(Object.entries(total(gauche)).sort(), Object.entries(total(droite)).sort(), x.q);
    assert.equal(x.v.reduce(pgcd), 1);
    assert.match(verifier(x, x.v.map((v) => String(v * 2))).message, /plus petits/);
    vues.add(x.q);
  }
  assert.equal(vues.size, 12);
});

test('les ions : autant de charges + que de charges −, avec les plus petits nombres', () => {
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a), charge = (s) => +('⁰¹²³⁴'.indexOf(s.match(/([²³])?[⁺⁻]$/)[1] ?? '¹')), vues = new Set();
  for (let g = 0; g < 1500; g++) {
    const x = creer('pc-ions', g * 31 + 5);
    if (x.qcm) continue;
    const [a, b] = x.a.replace(/\{\d\} /g, '').split(' + ');
    assert.ok(a.endsWith('⁺') && b.endsWith('⁻'), x.a);
    assert.equal(x.v[0] * charge(a), x.v[1] * charge(b), x.q);
    assert.equal(pgcd(...x.v), 1);
    vues.add(x.q);
  }
  assert.equal(vues.size, 12);
});

test('oxydoréductions : équations équilibrées, l\'oxydant perd l\'oxygène', () => {
  const chiffre = (s) => +[...s].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') || 1, vues = new Set();
  const lire = (cote) => cote.split(' + ').map((t) => { const [, k, m] = t.trim().match(/^(\d+)? ?(\S+)$/); return [+(k ?? 1), m]; });
  const total = (cote) => { const r = {}; for (const [k, m] of lire(cote)) for (const [, e, n] of m.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) r[e] = (r[e] || 0) + k * chiffre(n); return Object.entries(r).sort(); };
  for (let g = 0; g < 3000; g++) for (const id of ['pc-oxydation', 'pc-alcanes']) {
    const x = creer(id, g * 31 + 5), eq = [x.q.match(/réaction (.*) \?$/)?.[1], ...x.s.flatMap((e) => e.calcul)].find((t) => t?.includes('→'));
    if (!eq) continue;
    const [g1, d1] = eq.split('→');
    assert.deepEqual(total(g1), total(d1), eq);
    vues.add(eq);
    if (id === 'pc-oxydation') { const metal = !/O/.test(x.v[0]), carbone = x.v[0] === 'CO'; assert.equal(/le réducteur/.test(x.q), metal || carbone, x.q); assert.ok(g1.includes(x.v[0]), x.q); }
  }
  assert.equal(vues.size, 11);
});

test('un examen a 10 questions différentes et couvre le plus de chapitres possible', () => {
  for (const m of MATIERES) for (let i = 0; i < 40; i++) {
    const e = composerExamen(m);
    assert.equal(e.length, 10);
    assert.equal(new Set(e.map((s) => creer(s.id, s.graine).q)).size, 10, m.id);
    assert.equal(new Set(e.map((s) => s.id)).size, Math.min(10, m.chapitres.length));
  }
  const vus = new Set();
  for (let i = 0; i < 7; i++) nouvelleGraine('fr-figures', vus);
  assert.equal(vus.size, 7);
});

test('réponses écrites : casse, apostrophes et point sont tolérés, pas les accents', () => {
  const x = { v: ['mangé'], txt: { 0: ['mangé', 'n\'a pas mangé'] } };
  assert.equal(verifier(x, [' Mangé. ']).etat, 'juste');
  assert.equal(verifier(x, ['N’a  pas mangé']).etat, 'juste');
  assert.match(verifier(x, ['mange']).message, /accents/);
  assert.equal(verifier(x, ['mangés']).etat, 'faux');
});
