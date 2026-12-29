// Le prof animé en SVT : il écrit tout, il dit tout, et il dit vrai. Chapitres et examens blancs.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS } from '../src/matieres/examens.js';
import { leconDe } from '../src/maths/prof.js';
import { cleDe, paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { direSvt } from '../src/svt/voix.js';
import { COMMUN_SVT, PAROLES_SVT, RETIENS_SVT } from '../src/svt/paroles.js';

const { SUJETS, composerSujet } = BLANCS.svt;
const ids = MATIERES.find((m) => m.id === 'svt').chapitres.map((c) => c.id);
const chapitres = ids.flatMap((id) => Array.from({ length: 150 }, (_, g) => [id, creer(id, g * 7919 + 13)]));
const examens = Object.keys(SUJETS).flatMap((s) => composerSujet(s).map((q) => [q.id, creer(q.id, q.graine)]));

const corrige = (exercices) => {
  // Deux tirages peuvent donner la même question : une fois suffit.
  const vus = new Set();
  for (const [id, ex] of exercices) {
    const cle = id + ex.q + ex.a + JSON.stringify(ex.s);
    if (vus.has(cle)) continue;
    vus.add(cle);
    const l = leconDe(id, ex, true);
    for (const p of l) {
      assert.ok(p.dit && p.titre, id);
      assert.doesNotMatch(p.dit, /[^\p{L}\d ,.:'!?-]|undefined|NaN/u, `${id} : ${p.dit}`);
      const sorti = p.traits.find((t) => !((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334));
      if (sorti) assert.fail(`${id} hors de la page : ${ex.q} ${p.dit}`);
    }
    l.reduce((a, p) => { assert.ok(p.page === a || p.page === a + 1); return p.page; }, 1);
    ex.s.forEach((e, i) => assert.ok(l.some((p) => p.titre.startsWith(`Étape ${i + 1} `) && p.traits.some((t) => t.x >= 40)), `${id} : ${e.faire}`));
  }
};
test('le prof écrit et dit toutes les corrections des chapitres de SVT', () => corrige(chapitres));
test('le prof écrit et dit toutes les corrections des 40 examens de SVT', () => corrige(examens));

test('le prof a ses mots pour chaque étape de SVT', () => {
  const vus = new Set(), titres = new Set();
  for (const [id, ex] of [...chapitres, ...examens]) for (const e of ex.s) {
    const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
    assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
    vus.add(`${id}/${cleDe(titre)}`); titres.add(cleDe(titre));
    const m = parolesEtape(id, titre, l, p, !!e.dessin), source = `${titre} ${l.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
    for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok(source.includes(n), `${id} : ${n} dans « ${m.avant} ${m.apres} »`);
    m.lignes.forEach((x, k) => assert.deepEqual(x.match(/\d+/g), l[k].match(/\d+/g), `${id} : ${x}`));
    assert.ok(m.avant.length < 190 && !/undefined|\bnull\b|\$/.test(`${m.avant}${m.apres ?? ''}`), m.avant);
  }
  // Aucune phrase écrite pour rien.
  for (const [id, t] of Object.entries(PAROLES_SVT)) for (const titre of Object.keys(t)) assert.ok(vus.has(`${id}/${titre}`), `${id} : « ${titre} » n'existe pas`);
  for (const t of Object.keys(COMMUN_SVT)) assert.ok(titres.has(t), `« ${t} » n'existe pas`);
  for (const t of [RETIENS_SVT, PAROLES_SVT]) assert.deepEqual(Object.keys(t), ids);
});

test('la voix lit bien les écritures de SVT', () => {
  for (const [html, attendu] of [
    ['donneur AB⁺, receveur A⁻', 'donneur A B plus, receveur A moins'], ['du sang Rh⁺', 'du sang Rhésus plus'], ['Le 14e jour', 'Le quatorzième jour'], ['le 21e, le 19e et le 3e', 'le vingt et unième, le dix-neuvième et le troisième'],
    ['2/3 de la masse', 'deux tiers de la masse'], ['5 040 mL, soit environ 5 L', '5040 millilitres, soit environ 5 litres'], ['10 × 38 = 380 kJ', '10 fois 38 égale 380 kilojoules'], ['1,7 g/L', '1,7 gramme par litre'], ['37 °C', '37 degrés'], ['Amidon → glucose', 'Amidon, puis glucose'], ['La vitamine B₁', 'La vitamine B 1'],
  ]) assert.equal(direSvt(html), attendu);
});
