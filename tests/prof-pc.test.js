// Le prof animé en physique-chimie : il écrit tout, il dit tout, et il dit vrai.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { leconDe } from '../src/maths/prof.js';
import { paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { direPc } from '../src/pc/voix.js';
import { PAROLES_PC, RETIENS_PC } from '../src/pc/paroles.js';

const ids = MATIERES.find((m) => m.id === 'pc').chapitres.map((c) => c.id);
const exercices = ids.flatMap((id) => Array.from({ length: 250 }, (_, g) => [id, creer(id, g * 7919 + 13)]));

test('le prof écrit et dit toutes les corrections de physique-chimie', () => {
  for (const [id, ex] of exercices) {
    const l = leconDe(id, ex, true);
    for (const p of l) {
      assert.ok(p.dit && p.titre, id);
      // Ni signe de calcul, ni petit chiffre : la voix ne reçoit que des mots et des nombres.
      assert.doesNotMatch(p.dit, /[^\p{L}\d ,.:'!?-]|undefined|NaN/u, `${id} : ${p.dit}`);
      const sorti = p.traits.find((t) => !((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334));
      if (sorti) assert.fail(`${id} hors de la page : ${ex.q} ${p.dit}`);
    }
    l.reduce((a, p) => { assert.ok(p.page === a || p.page === a + 1); return p.page; }, 1);
    // Chaque étape laisse une trace écrite, même la leçon à se rappeler.
    ex.s.forEach((e, i) => assert.ok(l.filter((p) => p.titre.startsWith(`Étape ${i + 1} `) && p.traits.some((t) => t.x >= 40)).length, `${id} : ${e.faire}`));
  }
});

test('le prof a ses mots pour chaque étape de physique-chimie', () => {
  const vus = new Set();
  for (const [id, ex] of exercices) for (const e of ex.s) {
    const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
    assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
    vus.add(`${id}/${titre}`);
    const m = parolesEtape(id, titre, l, p, !!e.dessin), source = `${titre} ${l.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
    for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok(source.includes(n), `${id} : ${n} dans « ${m.avant} ${m.apres} »`);
    m.lignes.forEach((x, k) => assert.deepEqual(x.match(/\d+/g), l[k].match(/\d+/g), `${id} : ${x}`));
    for (const x of [m.avant, m.apres ?? '']) assert.ok(x.length < 190 && !/undefined|\bnull\b|\$/.test(x), x);
  }
  // Aucune phrase écrite pour rien.
  for (const [id, t] of Object.entries(PAROLES_PC)) for (const titre of Object.keys(t)) assert.ok(vus.has(`${id}/${titre}`), `${id} : « ${titre} » n'existe pas`);
  assert.deepEqual(Object.keys(RETIENS_PC), ids);
});

test('la voix lit bien les écritures de physique-chimie', () => {
  for (const [html, attendu] of [
    ['P = 3 600 N', 'P égale 3600 newtons'], ['g = 1,6 N/kg', 'g égale 1,6 newton par kilogramme'], ['m = 800 g', 'm égale 800 grammes'], ['v = 108 km/h', 'v égale 108 kilomètres à l\'heure'],
    ['𝒫 = W / t', 'la puissance égale W divisé par t'], ['On cherche la puissance 𝒫.', 'On cherche la puissance.'], ['Un poids se donne en newtons (N).', 'Un poids se donne en newtons.'], ['ρ = 19,3 g/cm³', 'rô égale 19,3 grammes par centimètre cube'],
    ['R = 100 Ω et R′ = 1 Ω', 'R égale 100 ohms et R prime égale 1 ohm'], ['U₂ = U − U₁', 'U 2 égale U moins U 1'], ['Us = 2 V', 'U S égale 2 volts'], ['C = 4 δ', 'C égale 4 dioptries'], ['m = 1,2 g/L', 'm égale 1,2 gramme par litre'],
    ['4 Al + 3 O₂ → 2 Al₂O₃', '4 A L plus 3 O 2 donne 2 A L 2 O 3'], ['3 Fe + 2 O₂ → Fe₃O₄', '3 F E plus 2 O 2 donne F E 3 O 4'], ['C₄H₁₀ : le butane', 'C 4 H 10, le butane'], ['C<sub>n</sub>H<sub>2n+2</sub>', 'C N, H 2 N plus 2'],
    ['Cu²⁺ + 2 e⁻ → Cu', 'C U 2 plus, plus 2 électrons donne C U'], ['SO₄²⁻', 'S O 4, 2 moins'], ['Au³⁺ + 3 Cl⁻', 'A U 3 plus, plus 3 C L moins'], ['Au³⁺ + 3 e⁻ → Au.', 'A U 3 plus, plus 3 électrons donne A U.'], ['Au déplacement des ions', 'Au déplacement des ions'], ['Aux 2e et 3e temps', 'Aux deuxième et troisième temps'], ['36 × 100 = 3600 F', '36 fois 100 égale 3600 francs'],
  ]) assert.equal(direPc(html), attendu);
});
