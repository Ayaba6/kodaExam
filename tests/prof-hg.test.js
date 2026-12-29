// Le prof animé en histoire-géographie : il écrit tout, il dit tout, et il dit vrai. Chapitres et examens blancs.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS } from '../src/matieres/examens.js';
import { leconDe } from '../src/maths/prof.js';
import { cleDe, paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { direHg } from '../src/hg/voix.js';
import { COMMUN_HG, PAROLES_HG, RETIENS_HG } from '../src/hg/paroles.js';

const { SUJETS, composerSujet } = BLANCS.hg;
const ids = MATIERES.find((m) => m.id === 'hg').chapitres.map((c) => c.id);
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
test('le prof écrit et dit toutes les corrections des chapitres d\'histoire-géographie', () => corrige(chapitres));
test('le prof écrit et dit toutes les corrections des 40 examens d\'histoire-géographie', () => corrige(examens));

test('le prof a ses mots pour chaque étape d\'histoire-géographie', () => {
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
  for (const [id, t] of Object.entries(PAROLES_HG)) for (const titre of Object.keys(t)) assert.ok(vus.has(`${id}/${titre}`), `${id} : « ${titre} » n'existe pas`);
  for (const t of Object.keys(COMMUN_HG)) assert.ok(titres.has(t), `« ${t} » n'existe pas`);
  for (const t of [RETIENS_HG, PAROLES_HG]) assert.deepEqual(Object.keys(t), ids);
});

test('la voix lit bien les écritures d\'histoire-géographie', () => {
  for (const [html, attendu] of [
    ['Au XIXe siècle', 'Au dix-neuvième siècle'], ['le 1er mars 1919', 'le premier mars 1919'], ['Ménélik II', 'Ménélik 2'], ['1915-1916', '1915 à 1916'], ['La CEDEAO et la RDA', 'La Cédéao et la R D A'], ['le franc CFA', 'le franc C F A'],
    ['Voici la récolte. (Chiffres inventés pour l\'exercice.)<table class="tab"><tr><td>Mil</td><td>40</td></tr></table>Fais le graphique.', 'Voici la récolte. Regarde le tableau. Fais le graphique.'], ['La plus peuplée au km² est Baoré', 'La plus peuplée au kilomètre carré est Baoré'],
    ['274 000 km²', '274000 kilomètres carrés'], ['1 km²', '1 kilomètre carré'], ['408 000 / 3 000 = 136 hab./km²', '408000 divisé par 3000 égale 136 habitants par kilomètre carré'], ['1,5 t/ha', '1,5 tonne par hectare'], ['une carte au 1/500 000', 'une carte au 1 sur 500000'], ['43 − 10 = 33 ‰', '43 moins 10 égale 33 pour mille'], ['Balance = exportations − importations', 'Balance égale exportations moins importations'],
  ]) assert.equal(direHg(html), attendu);
});
