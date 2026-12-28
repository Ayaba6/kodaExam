// Les examens blancs de physique-chimie : barème, réponses refaites à part, corrections et prof animé.
import test from 'node:test';
import assert from 'node:assert/strict';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS } from '../src/matieres/examens.js';
import { pointsDe } from '../src/maths/integration.js';
import { cleDe, paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { leconDe } from '../src/maths/prof.js';
import { ecrite, verifier } from '../src/maths/verifier.js';
import { PAROLES_EXAMENS } from '../src/pc/parolesExamens.js';

const { EXAMENS, SUJETS, composerSujet, POINTS_CHOISIS } = BLANCS.pc, m = MATIERES.find((x) => x.id === 'pc');
const tous = Object.keys(SUJETS).map((id) => [id, composerSujet(id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const ecrites = (ex) => ex.v.map((v) => String(ecrite(v)).replace('.', ',')), pres = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

test('40 examens de PC, et le nombre annoncé est le nombre de sujets prêts', () => {
  assert.equal(EXAMENS.length, 40); assert.equal(new Set(EXAMENS.map((x) => x.id)).size, 40);
  for (const { id } of MATIERES.filter((x) => x.bepc)) assert.equal(Object.keys(BLANCS[id].SUJETS).length, MATIERES.find((x) => x.id === id).sujets, id);
  for (const id of [...Object.keys(SUJETS), ...POINTS_CHOISIS]) assert.ok(EXAMENS.some((x) => x.id === id), id);
  assert.ok(EXAMENS.filter((x) => x.type === 'annales').every((x) => SUJETS[x.id]));
});

test('chaque sujet de PC vaut 20 points : 10 en chimie et 10 en physique, et les bonnes réponses les donnent tous', () => {
  const ids = m.chapitres.map((c) => c.id), vus = new Set();
  for (const [id, l] of tous) {
    for (const nom of ['Chimie', 'Physique']) assert.equal(SUJETS[id].filter((p) => p.titre.startsWith(nom)).flatMap((p) => p.questions).reduce((t, q) => t + q.points, 0), 10, `${id} ${nom}`);
    for (const { sous, questions } of SUJETS[id]) assert.equal(questions.reduce((t, q) => t + q.points, 0), +sous.match(/(\d+(?:,\d+)?) points/)[1].replace(',', '.'), `${id} ${sous}`);
    for (const { id: chapitre, ex } of l) {
      vus.add(chapitre); assert.ok(ids.includes(chapitre), chapitre);
      if (ex.trace) { assert.ok(ex.s.some((e) => e.dessin) && !ex.v.length, ex.q); continue; }
      assert.deepEqual([...ex.a.matchAll(/\{(\d)\}/g)].map((x) => +x[1]), ex.v.map((_, i) => i), ex.q);
      if (ex.bareme) assert.deepEqual([ex.bareme.reduce((t, b) => t + b[0], 0), ex.bareme.reduce((t, b) => t + b[1], 0)], [ex.v.length, ex.points], ex.q);
      for (const [i, choix] of Object.entries(ex.sel ?? {})) { assert.ok(choix.includes(ex.v[i]) && new Set(choix).size === choix.length, ex.q); if (!ex.qcm) assert.ok(choix.every((c) => !/[<{]/.test(c)), ex.q); }
      assert.equal(pointsDe(ex, ecrites(ex), verifier), ex.points, ex.q);
      assert.equal(pointsDe(ex, [], verifier), 0); assert.equal(pointsDe(ex, ex.v.map(() => '777'), verifier), 0);
      if (ex.qcm) assert.equal(ex.sel[0].length, 4, ex.q);
    }
  }
  assert.deepEqual([...vus].sort(), [...ids].sort());
});

test('PC : la bonne réponse d\'une question à choix est à toutes les places', () => {
  for (const [id, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`);
  }
});

test('le prof écrit, dit et explique chaque correction des sujets de PC', () => {
  const vus = new Set();
  for (const [, l] of tous) for (const { id, ex, graine } of l) {
    assert.doesNotMatch(JSON.stringify([ex.q, ex.a, ex.s]).replace(/<svg.*?<\/svg>/g, ''), /undefined|NaN|\d\.\d|\[object/, graine);
    for (const e of ex.s) {
      const titre = simple(e.faire), c = e.calcul.map(simple), p = simple(e.pourquoi || '');
      assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`); vus.add(cleDe(titre));
      const x = parolesEtape(id, titre, c, p, !!e.dessin); for (const t of [x.avant, x.apres ?? '']) assert.ok(t.length < 190, t);
    }
    for (const svg of JSON.stringify([ex.q, ex.s]).replace(/\\"/g, '"').match(/<svg.*?<\/svg>/g) ?? []) {
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/, graine);
      const [w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
      for (const [, x, y] of svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)) assert.ok(+x >= 0 && +x <= w && +y >= 8 && +y <= h, `${graine} (${x} ; ${y})`);
    }
    const pages = leconDe(id, ex, true);
    for (const p of pages) {
      assert.ok(p.dit); assert.doesNotMatch(p.dit, /[^\p{L}\d ,.:'!?-]|undefined|NaN/u, `${graine} : ${p.dit}`);
      for (const t of p.traits) assert.ok((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334, `${graine} hors de la page : ${p.dit}`);
    }
    ex.s.forEach((e, i) => assert.ok(pages.some((p) => p.titre.startsWith(`Étape ${i + 1} `) && p.traits.some((t) => t.x >= 40)), `${graine} : ${e.faire}`));
  }
  for (const t of Object.keys(PAROLES_EXAMENS)) assert.ok(vus.has(t), `« ${t} » n'existe pas`);
});

test('sujets mélangés de PC : questions des années passées, une seule fois, rien d\'orphelin', () => {
  const vues = new Set(), l = Object.keys(SUJETS).filter((id) => id.startsWith('pc-melange')); assert.equal(l.length, 10);
  assert.ok(Object.keys(SUJETS).every((id) => /^pc-(?:melange|kodaexam)/.test(id) || CALCULS[id]));
  for (const id of l) {
    const annees = new Set(), exos = SUJETS[id].filter((p) => p.contexte);
    assert.deepEqual([exos.length, SUJETS[id].length], [3, 5], id);
    for (const p of SUJETS[id]) p.questions.forEach((x, i) => {
      annees.add(x.source.slice(3, 7));
      const modele = SUJETS[x.source].find((y) => y.contexte === p.contexte && y.questions.some((z) => z.q === x.q && z.points === x.points)); assert.ok(modele, `${id} ${x.q}`);
      const cle = `${x.source} ${p.contexte ?? ''} ${x.q}`; assert.ok(!vues.has(cle), cle); vues.add(cle);
      // « Dans cette même réaction » : la question d'avant doit être là aussi.
      if (/même (?:réaction|expérience|schéma|lentille|corps)|Dans cette (?:même )?(?:réaction|expérience)|Dans ce montage, l'anode|Pour ce dépôt|cette équation|cette (?:combustion|réaction)|les 60 cm³|dans le jus de citron/.test(x.q) && !x.q.startsWith('On brûle') && !p.contexte) {
        const avant = p.questions[i - 1], rang = modele.questions.findIndex((z) => z.q === x.q); assert.ok(avant?.source === x.source && avant.q === modele.questions[rang - 1].q, `${id} : ${x.q}`);
      }
    });
    assert.ok(annees.size >= 6, `${id} ${annees.size}`);
    assert.ok(new Set(SUJETS[id].flatMap((p) => p.questions).map((x) => x.chapitre)).size >= 8, id);
  }
});

// Chaque réponse à calculer, refaite ici depuis l'énoncé. g = 10 N/kg, 4 200 J pour 1 kg et 1 °C.
const g = 10, c = 4200, min = 60;
const CALCULS = {
  'pc-2017': { 'la masse d\'oxyde de zinc': [195 / 65 * 81], 'la masse de carbone': [195 / 65 * 6], 'intensités I₁ et I₂': [24 / 20, 24 / 30], 'intensité I du': [24 / 20 + 24 / 30], 'résistance équivalente R': [20 * 30 / (20 + 30)], 'angles avec la normale': [90 - 40, 90 - 40] },
  'pc-2018': { 'd\'alumine obtenue': [34 * 116 / 58], 'd\'aluminium nécessaire': [18 * 116 / 58], '40 dioptries': [100 / 40], 'chaleur reçue': [4 * c * (60 - 30)], 'puissance électrique': [4 * c * 30 / (30 * min)], 'la tension aux bornes du chauffe-eau': [4 * c * 30 / (30 * min) / 1.4], 'travail du poids de': [1.5 * g * 3.2], '0,8 s': [1.5 * g * 3.2 / 0.8], '8 m/s': [1.5 * 8 ** 2 / 2] },
  'pc-2018-2': { 'volume d\'air contenu': [3 / (1 / 5)], 'masse de cet air': [15 * 1.2], 'l\'autre gaz': ['diazote', 15 * 4 / 5], 'calcule la résistance du dipôle D': [8 / 0.2], 'Calcule R′': [100 - 8 / 0.2], 'la distance focale de cette lentille': [10 / 2], 'sa vergence': [100 / 5] },
  'pc-2019': { 'n\'a pas réagi': ['dioxygène', 40 - 50 / 2], 'Complète les égalités': [2 * 3600, 4500], 'Mesure la distance focale': [4 * 4 / (4 + 4)], 'la vergence': [100 / 2], 'consomment-elles': [3 + 3], 'I₁ et I₂ dans': [3 / 6, 3 / 6], 'donné par la batterie': [6 / 6] },
  'pc-2019-2': { '90 cm³': [90 / 2], '8,9 g/cm³': [5 * 8.9], '2 mm': [5 / 0.2], 'chaleur reçue': [0.6 * c * (75 - 25)], 'électrique consommée': [300 * 10 * min], 'rendement': [100 * 0.6 * c * 50 / (300 * 600)], 'distance focale': [2], 'sa vergence': [100 / 2], 'taille de l\'image': [2 * (2 * 6 / (6 - 2)) / 6] },
  'pc-2020': { '4 L de propane': [4 * 5], 'volume d\'air': [4 * 5 * 5], 'la résistance du dipôle': [8 / 0.08], 'travail fourni par le maçon': [150 * 6], 'Calcule sa puissance': [150 * 6 / 15], '75 %': [150 * 6 / 5 / 0.75], 'pour une montée': [150 * 6 / 0.75] },
  'pc-2021': { 'électriquement neutre': [1, 3, 1, 2], 'les 60 cm³': [60 / 2], 'de magnésium nécessaire': [72 * 32 / 160], 'de fer obtenue': [112 * 32 / 160], 'tension U′ aux': [15 * 40 / 100], 'le poids du sac': [40 * g], 'valeur de la force F': [40 * g], '12 m': [40 * g * 12] },
  'pc-2022': { '10,5 g/cm³': [42 / 10.5], 'épaisseur du dépôt': [10 * 42 / 10.5 / 80], 'FF′': [8 / 2], 'la vergence de': [100 / 4], '100 km': [4 / 50 * 100], 'en kilojoules puis': [8 * 36000, 8 * 36000 * 1000], '25 %': [8 * 36000 / 4], 'équivalente à R₁': [20 + 40], 'intensité I du': [12 / (60 * 30 / (60 + 30))], 'intensité I₂': [12 / 30], 'intensité I₁': [12 / 60] },
  'pc-2023': { '11 atomes': [3, 8], 'formule développée d\'un': [5, 12], '500 mA': [500 * 36 / 100], 'Cr₂O₃ utilisée': [152 * 81 / 54], 'chrome obtenue': [104 * 81 / 54], 'alumine obtenue': [102 * 81 / 54], 'quelle hauteur': [15 + 5], 'travail utile': [4500 * g * 20], 'puissance utile': [4500 * g * 20 / (30 * min)], '80 %': [4500 * g * 20 / 1800 / 0.8], 'en kilojoules': [4500 * g * 20 / 0.8 / 1000], 'angle de réflexion': [35] },
  'pc-2024': { 'numéro atomique': [12, 12 - 2, 9, 9 + 1], 'Deux gaz restent': [80 / 5 - 24 / 2, 80 * 4 / 5], 'cinétique de la boule': [2 * 6 ** 2 / 2], 'augmentation de son': [2 * g * 1.2, 2 * g * 1.2], 'taille de l\'image': [4 * (18 - 12) / 12], 'puis calcule la vergence': [12 * 6 / (12 + 6), 100 * (1 / 12 + 1 / 6)] },
  'pc-2025': { 'la masse de B est 60 g': [45 + 70 - 60], 'intensité de 2 A': [2 / 3 * 150], 'mètres par seconde': [72 / 3.6], 'puissance de cette force': [2000 * 20], '2 km': [2000 * 2000], 'résistance de la bouilloire': [200 / 4], 'chaleur reçue': [0.8 * c * (70 - 30)], 'électrique consommée': [200 * 4 * 4 * min], 'rendement': [100 * 0.8 * c * 40 / (800 * 240)] },
  'pc-2026': { '80 % du zinc': [40 * 0.8], '8 mg': [40 * 0.8 * 1000 / 8], 'puissance utile de la grue': [4000 * 2], '20 minutes': [4000 * 2 * 20 * min], '10 000 W': [100 * 8000 / 10000], 'plus petit compteur': [5 * 20 + 3 * 100 + 150 + 120, '5 A', 30 * (100 * 5 + 300 * 8 + 150 * 10 + 120 * 5) / 1000, 30 * 5 * 90, 'Oui', 'Oui'] },
};

test('PC : chaque réponse à calculer est refaite depuis l\'énoncé', () => {
  for (const [id, l] of tous.filter(([x]) => CALCULS[x])) {
    const table = Object.entries(CALCULS[id]), utiles = new Set();
    for (const { ex } of l) {
      const q = ex.question ?? ex.q, nombres = ex.v.some((v) => typeof v === 'number');
      if (ex.trace || !nombres || ex.note?.startsWith('Écris 1 quand') || /→|Trouve la formule brute et|Quel est cet alcane|est-il un alcane|contient 12 atomes/.test(q + ex.a)) continue;
      const trouve = table.filter(([cle]) => q.includes(cle)); assert.equal(trouve.length, 1, `${id} : ${q} → ${trouve.map((x) => x[0])}`);
      const [cle, v] = trouve[0]; utiles.add(cle);
      assert.ok(v.length === ex.v.length && v.every((x, i) => (typeof x === 'number' ? pres(ex.v[i], x) : x === ex.v[i])), `${id} ${q} : ${v} ≠ ${ex.v}`);
    }
    assert.deepEqual(table.map((x) => x[0]).filter((k) => !utiles.has(k)), [], id);
  }
});

test('PC : alcanes trouvés, et équations équilibrées avec les nombres demandés', () => {
  let n = 0, alcanes = 0;
  const P = '₀₁₂₃₄₅₆₇₈₉', lire = (cote) => { const t = {}; for (const bout of cote.split(' + ')) { const [, k = 1, f] = bout.trim().match(/^(?:(\d+) )?(.+)$/); if (f === 'e⁻') { t['±'] = (t['±'] ?? 0) - k; continue; }
    const ch = f.match(/([²³]?)([⁺⁻])$/); if (ch) t['±'] = (t['±'] ?? 0) + k * ({ '²': 2, '³': 3 }[ch[1]] ?? 1) * (ch[2] === '⁺' ? 1 : -1);
    for (const [, e, i] of f.replace(/[²³]?[⁺⁻]$/, '').matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) t[e] = (t[e] ?? 0) + k * (i ? +[...i].map((x) => P.indexOf(x)).join('') : 1); } return Object.fromEntries(Object.entries(t).filter((x) => x[1]).sort()); };
  for (const [, l] of tous) for (const { ex } of l) {
    if (/C\{0\}H\{1\}/.test(ex.a)) { alcanes++; assert.equal(ex.v[1], 2 * ex.v[0] + 2); }
    if (ex.trace || ex.qcm || !ex.a.includes('→')) continue;
    for (const ligne of ex.a.split('<br>').filter((x) => x.includes(' → '))) {
      const plein = ligne.replace(/\{(\d)\}/g, (_, i) => ex.v[i]).replace(/^.* : /, ''); if (!/→/.test(plein)) continue;
      const [a, b] = plein.split(' → '); assert.deepEqual(lire(a), lire(b), plein); n++;
    }
  }
  assert.ok(n >= 25 && alcanes >= 5, `${n} équations, ${alcanes} alcanes`);
});

// Les sujets créés. Pour les modèles, le nombre est relu dans l'énoncé ; les autres réponses sont refaites dans l'ordre du sujet.
const MODELES = [
  [/numéro atomique .* est (\d+)\. Celui .* est (\d+)/, null],
  [/molécule d'un alcane contient (\d+) atomes d'hydrogène/, (h) => [(h - 2) / 2, h]], [/alcane a (\d+) atomes en tout/, (x) => [(x - 2) / 3, 2 * (x - 2) / 3 + 2]],
  [/donne (\d+) molécules de dioxyde/, (k) => [k, 2 * k + 2]], [/donne (\d+) molécules d'eau/, (k) => [k - 1, 2 * k]], [/contient (\d+) atomes de carbone/, (k) => [k, 2 * k + 2]],
  [/([\d,]+) (?:cm³|L) de gaz en tout/, (x) => [2 * x / 3, x / 3]], [/(?:recueille|avec|obtient) ([\d,]+) (?:cm³|L) de dihydrogène/, (x) => [x / 2]], [/(?:recueille|avec|obtient) ([\d,]+) (?:cm³|L) de dioxygène/, (x) => [2 * x]],
  [/cathode d'un électrolyseur d'eau, on mesure (\d+)/, (x) => [x / 2]], [/anode d'un électrolyseur d'eau, on mesure (\d+)/, (x) => [2 * x]],
  [/contient (\d+) L d'air\. Quel volume de dioxygène/, (x) => [x / 5]], [/contient (\d+) L d'air\. Quel volume de diazote/, (x) => [x * 4 / 5]], [/utilise ([\d,]+) L de dioxygène\. Quel volume d'air/, (x) => [5 * x]], [/masse de (\d+) L d'air/, (x) => [x * 1.2]],
];
const image = (f, o, h) => [[100 / f], [h * f / (o - f), f * o / (o - f)]];
const KODAEXAM = [
  [[240 * 54 / 160], [240 * 112 / 160], [1.2 * 0.5], [100 / 50], [12 / 60, 12 / 40], [12 / 60 + 12 / 40], [60 * 40 / (60 + 40)], [24 * g, 24 * g * 10 / 40]],
  [[44.5 / 8.9], [10 * 44.5 / 8.9 / 100], [50 * 0.2], [2 * g], [2 * g * 1.8, 'moteur'], [2 * 6 ** 2 / 2], [2 * 800 + 4 * 25 + 2 * 80 + 120, 1980 / 220]],
  [[2 * 20], [70 - 2 * 20], [450 / g], [100 / 10], [1.5 * c * (70 - 30)], [500 * 10 * min], [100 * 1.5 * c * 40 / (500 * 600)], [30 * 50 * g, 30 * 50 * g * 8, 30 * 50 * g * 8 / 400 / min]],
  [[4, 10, 'butane'], [4 * 13 / 2], [5 * 4 * 13 / 2], [120 * 15], ...image(2.5, 7.5, 4), [6 * 90 + 2 * 1000 + 10 * 10, 2640 / 220]],
  [[3, 8], [240 * 12 / 160], [240 * 128 / 160], [5 * 30 / 50], [40 / 2, 100 / 20], [1800 * g * 40], [1800 * g * 40 / (20 * min)], [600 / 0.75], [5 * 1500, 5 * (60 - 10) * 6 * 30 / 1000, 2 * 45 * 100]],
  [[29.2 / 7.3], [10 * 29.2 / 7.3 / 40], [4 * 3 ** 2 / 2], [25, 2 * 25], [90 + 30], [24 / (90 + 30)], [24 * 30 / (90 + 30)], [6000 * g * 12, 6000 * g * 12 / 300 / min]],
  [[36 / 2], [6 * 0.5], [10 * 36000], [90 - 25, 90 - 25], [2 * (90 - 25)], [20 * c * (65 - 25), 20 * c * 40 / 1400 / min]],
  [[25 / 5], [25 * 4 / 5], [25 * 1.2], [12 / 48], [60 * g], [60 * g * 12 / 48], [60 * g * 10], [8 * 15 + 5 * 60 + 3 * 60, 3 * 150]],
  [[152 * 36 / 304], [152 * 208 / 304], [500 / 2], [100 / 12.5], [10 / 0.4], [0.6 * 10 / 0.4], [120 * g, 120 * g / 2]],
  [[21 / 10.5], [10 * 21 / 10.5 / 25], [30 * 60 / 90], [1.5, 3], [10 * 4 ** 2 / 2], [10 * g * 0.6], [10 * g * 0.6, 'résistant'], [25 / 2, 100 / 12.5]],
  [[6, 14], [100 / 5, 100 * 4 / 5], [20 / 2], [100 - 20 / 2], [5 * g * 12], [100 / 200], [6 / 12, 18 / 12], [24 / 12], [24 * 5], [360 * 5 / 60, 360 * 5 / 60 - 28]],
  [[2, 6, 'éthane'], [6 * 7 / 2], [5 * 6 * 7 / 2], [100 * 300 / 400], [9 - 3.5], ...image(5, 15, 4), [800 + 10 * 40 + 300 + 4 * 75, 1.5 * 6]],
  [[75 * 54 / 225], [75 * 177 / 225], [2 * c * (50 - 20)], [200 * 3 / 120], [5 * 36000], [5 * 36000 * 0.3], [44 / 2, 220 / 22]],
  [[9.65 / 19.3], [10 * 9.65 / 19.3 / 10], [6000 / 40], [10 + 20], [18 / 30, 18 / 60], [18 * 90 / 1800], [100 * 1728 / 2304, 900 * 40 * min, 100 * 1728000 / (900 * 40 * min)]],
  [['perdu', 3, 'gagné', 2], [50 * 0.6], [50 * 0.6 * 1000 / 5 / 60], [2 * 65 / 100], [90 - 20, 90 - 20], [10 * c * (45 - 25)], [10 * c * 20 / (20 * min)], [700 / 200], [8000 * g * 45, 8000 * g * 45 / 60]],
  [[116 * 24 / 232], [116 * 168 / 232], [22 + 33 + 45], [100 / 4], [6000 * 0.5], [6000 * 0.5 * 2 * min], [100 * 3000 / 4000], [220 / 20, 220 / 20 / 0.5]],
  [[6, 14, 'hexane'], [2 * 19 / 2], [5 * 2 * 19 / 2], [9 / 0.3], [40, 2 * 30], [40 * c * 70 / 1000, 40 * c * 70 / 1000 / 0.4, 40 * c * 70 / 1000 / 0.4 / 49000]],
  [[21.6 / 7.2], [10 * 21.6 / 7.2 / 30], [3 * c * (80 - 30)], [100 / 40], [15 + 25], [20 / (15 + 25)], [15 * 0.5, 25 * 0.5], [54 / 3.6, 1000 * (54 / 3.6) ** 2 / 2]],
];
// La conclusion de chaque situation, avec la limite donnée par l'énoncé.
const CONCLUSIONS = [240 * 10 / 40 <= 70, 1980 / 220 <= 10, 120000 / 400 <= 4 * 60, 2640 / 220 <= 10, 9000 >= 7500, 720000 / 300 <= 45 * 60, 3360000 / 1400 <= 30 * 60, 450 >= 600, 1200 / 2 <= 500, 100 / 12.5 === 8, 30 <= 28, 1800 <= 2000 && 9 <= 10, 220 / 22 <= 8, 80 > 75, 60000 <= 50000, 220 / 20 <= 12, 0.6 <= 0.5, 112500 <= 100000];

test('sujets Kodaexam de PC : format 2026, questions nouvelles, réponses refaites', () => {
  const l = tous.filter(([id]) => id.startsWith('pc-kodaexam')), texte = (p, x) => `${p.contexte ?? ''} ${x.q}`.replace(/\s+/g, ' '); assert.equal(l.length, 18);
  const enonces = (id) => SUJETS[id].flatMap((p) => p.questions.map((x) => texte(p, x) + (/^(?:Vrai ou faux|Dans chaque solution)/.test(x.q) ? x.a : ''))), vus = new Set(Object.keys(SUJETS).filter((id) => /^pc-\d/.test(id)).flatMap(enonces));
  l.forEach(([id, questions], n) => {
    assert.deepEqual(SUJETS[id].map((p) => p.questions.reduce((s, x) => s + x.points, 0)), [6, 4, 4, 3, 3], id);
    assert.ok(new Set(questions.map((x) => x.id)).size >= 9, id);
    for (const e of enonces(id)) { assert.ok(!vus.has(e), `${id} : ${e}`); vus.add(e); }
    const reste = [...KODAEXAM[n]];
    for (const { ex } of questions) {
      const q = simple(ex.question ?? ex.q);
      if (ex.trace || ex.qcm || !ex.v.some((v) => typeof v === 'number') || ex.a.includes('→')) continue;
      if (/autant de charges plus/.test(q)) {
        for (const [, i, p, j, m] of ex.a.matchAll(/\{(\d)\} (\S+) \+ \{(\d)\} ([^\s)]+)\)/g)) { const ch = (s) => ({ '²': 2, '³': 3 }[s.at(-2)] ?? 1), [x, y] = [ex.v[i], ex.v[j]]; assert.equal(x * ch(p), y * ch(m), ex.a); assert.ok(![2, 3].some((k) => x % k === 0 && y % k === 0), ex.a); }
        continue;
      }
      const modele = MODELES.find(([r]) => r.test(q)); let v;
      if (modele) { const x = q.match(modele[0]).slice(1).map((y) => +y.replace(',', '.')); v = modele[1] ? modele[1](...x) : [x[0], x[0] - { Na: 1, K: 1, Ca: 2, Al: 3, Li: 1, Zn: 2 }[ex.a.match(/^[A-Z][a-z]?/)[0]], x[1], x[1] + { O: 2, S: 2, Cl: 1, N: 3, Br: 1, I: 1 }[ex.a.match(/(?:>|\n)([A-Z][a-z]?) : \{2\}/)[1]]]; }
      else { v = reste.shift(); assert.ok(v, `${id} : ${q}`); if (/Prouve-le/.test(q)) v = [...v, CONCLUSIONS[n] ? 'Oui' : 'Non', 'Oui']; }
      assert.ok(v.length === ex.v.length && v.every((x, i) => (typeof x === 'number' ? pres(ex.v[i], x) : x === ex.v[i])), `${id} ${q} : ${v} ≠ ${ex.v}`);
    }
    assert.deepEqual(reste, [], id);
  });
});
