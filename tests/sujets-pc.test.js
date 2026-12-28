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
  assert.ok(Object.keys(SUJETS).every((id) => id.startsWith('pc-melange') || CALCULS[id]));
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
