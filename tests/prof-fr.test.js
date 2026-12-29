// Le prof animé en français : il écrit tout, il dit tout, et il dit vrai. Chapitres et examens blancs.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS } from '../src/matieres/examens.js';
import { leconDe } from '../src/maths/prof.js';
import { cleDe, paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { direFr } from '../src/fr/voix.js';
import { COMMUN_FR, PAROLES_FR, RETIENS_FR } from '../src/fr/paroles.js';

const { SUJETS, composerSujet } = BLANCS.francais;
const ids = MATIERES.find((m) => m.id === 'francais').chapitres.map((c) => c.id);
const chapitres = ids.flatMap((id) => Array.from({ length: 150 }, (_, g) => [id, creer(id, g * 7919 + 13)]));
const examens = Object.keys(SUJETS).flatMap((s) => composerSujet(s).map((q) => [q.id, creer(q.id, q.graine)])).filter(([, ex]) => !ex.sujets && !ex.dictee); // rédactions et dictées ont leur grille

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
test('le prof écrit et dit toutes les corrections des chapitres de français', () => corrige(chapitres));
test('le prof écrit et dit toutes les corrections des 40 examens de français', () => corrige(examens));

test('le prof a ses mots pour chaque étape de français', () => {
  const vus = new Set(), titres = new Set();
  for (const [id, ex] of [...chapitres, ...examens]) for (const e of ex.s) {
    const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
    assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
    vus.add(`${id}/${cleDe(titre)}`); titres.add(titre.startsWith('«') ? '«' : cleDe(titre));
    const m = parolesEtape(id, titre, l, p, !!e.dessin), source = `${titre} ${l.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
    for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok(source.includes(n), `${id} : ${n} dans « ${m.avant} ${m.apres} »`);
    m.lignes.forEach((x, k) => assert.deepEqual(x.match(/\d+/g), l[k].match(/\d+/g), `${id} : ${x}`));
    assert.ok(m.avant.length < 190 && !/undefined|\bnull\b|\$/.test(`${m.avant}${m.apres ?? ''}`), m.avant);
  }
  // Aucune phrase écrite pour rien.
  for (const [id, t] of Object.entries(PAROLES_FR)) for (const titre of Object.keys(t)) assert.ok(vus.has(`${id}/${titre}`), `${id} : « ${titre} » n'existe pas`);
  for (const t of Object.keys(COMMUN_FR)) assert.ok(titres.has(t), `« ${t} » n'existe pas`);
  for (const t of [RETIENS_FR, PAROLES_FR]) assert.deepEqual(Object.keys(t), ids);
});

test('la voix lit bien les écritures de français', () => {
  for (const [html, attendu] of [
    ['Complète avec « ces » ou « ses » : « Il range … affaires. »', 'Complète avec ces, C E S, ou ses, S E S, Il range mot à trouver, affaires.'],
    ['« a » ou « à » ?', 'a, A, ou à, A accent grave ?'], ['Le COI, avec « à »', 'Le C O I, avec à'], ['« l\' » est COD', 'L apostrophe est C O D'], ['Si j\'… un vélo', 'Si je mot à trouver, un vélo'],
    ['port- + -aient', 'port plus A I E N T'], ['CC de temps', 'complément circonstanciel de temps'], ['« c\'est… qui »', 'c\'est, qui'], ['vous … (envoyer) la lettre', 'vous mot à trouver, avec envoyer, la lettre'], ['« de » + infinitif', 'de, suivi de l\'infinitif'], ['En 6e', 'En sixième'],
  ]) assert.equal(direFr(html), attendu);
});
