// Le prof animé en anglais : il écrit tout, il dit tout, et chaque mot est lu par la bonne voix. Chapitres et examens blancs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS } from '../src/matieres/examens.js';
import { leconDe } from '../src/maths/prof.js';
import { cleDe, paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { direEn } from '../src/en/voix.js';
import { FRANCAIS, LES_DEUX } from '../src/en/lexique.js';
import { COMMUN_EN, PAROLES_EN, RETIENS_EN } from '../src/en/paroles.js';

const { SUJETS, composerSujet } = BLANCS.anglais;
const ids = MATIERES.find((m) => m.id === 'anglais').chapitres.map((c) => c.id);
const chapitres = ids.flatMap((id) => Array.from({ length: 150 }, (_, g) => [id, creer(id, g * 7919 + 13)]));
const examens = Object.keys(SUJETS).flatMap((s) => composerSujet(s).map((q) => [q.id, creer(q.id, q.graine)])).filter(([, ex]) => !ex.sujets); // le writing a sa grille
const dits = new Map(); // morceau → phrase

const corrige = (exercices) => {
  const vus = new Set();
  for (const [id, ex] of exercices) {
    const cle = id + ex.q + ex.a + JSON.stringify(ex.s);
    if (vus.has(cle)) continue;
    vus.add(cle);
    const l = leconDe(id, ex, true);
    for (const p of l) {
      assert.ok(p.dit && p.titre, id);
      assert.doesNotMatch(p.dit, /[^\p{L}\d ,.:'!?-]|undefined|NaN/u, `${id} : ${p.dit}`);
      if (p.morceaux) { assert.equal(p.morceaux.map((x) => x.t).join(' '), p.dit); p.morceaux.forEach((x) => { assert.match(x.t, /[\p{L}\d]/u, p.dit); dits.set(`${x.en}${x.t}`, [x, p.dit]); }); } else assert.ok(p === l[0] || !ex.s, p.dit);
      const sorti = p.traits.find((t) => !((t.x >= 0 || t.dessin) && t.x <= 312 && (t.dessin ? t.y : t.y + 20 * t.e) <= 334));
      if (sorti) assert.fail(`${id} hors de la page : ${ex.q} ${p.dit}`);
    }
    l.reduce((a, p) => { assert.ok(p.page === a || p.page === a + 1); return p.page; }, 1);
    ex.s.forEach((e, i) => assert.ok(l.some((p) => p.titre.startsWith(`Étape ${i + 1} `) && p.traits.some((t) => t.x >= 40)), `${id} : ${e.faire}`));
  }
};
test('le prof écrit et dit toutes les corrections des chapitres d\'anglais', () => corrige(chapitres));
test('le prof écrit et dit toutes les corrections des 40 examens d\'anglais', () => corrige(examens));

// La voix anglaise ne doit pas lire un mot français. Les autres matières servent de dictionnaire.
test('la voix anglaise ne lit pas de mot français', () => {
  const mots = (t) => t.toLowerCase().match(/[\p{L}']+/gu) ?? [], autres = new Set(['fr', 'hg', 'svt'].flatMap((d) => readdirSync(`src/${d}`).filter((f) => f.endsWith('.js')).flatMap((f) => mots(readFileSync(`src/${d}/${f}`, 'utf8')))));
  const anglais = new Set(['annales', 'kodaexam1', 'kodaexam2', 'kodaexam3', 'kodaexam4'].flatMap((f) => (readFileSync(`src/en/${f}.js`, 'utf8').match(/^ {4}'.*',?$/gm) ?? []).filter((x) => !/ : /.test(x)).flatMap(mots)));
  // Ces mots sont dans les deux langues ou dans un exemple anglais des autres matières : ici, ils sont anglais.
  'able accident add causes correct parts progress th impossible information join photos batteries close else ex export fill indirect interrogative keys large let object paper plants pot promise red relations rides sign sources'.split(' ').forEach((x) => anglais.add(x));
  const doute = new Set();
  for (const [{ en, t }, phrase] of dits.values()) if (en) for (const m of mots(t)) if (autres.has(m) && !anglais.has(m) && !LES_DEUX.has(m)) doute.add(`${m} (${phrase})`);
  assert.deepEqual([...doute], []);
  assert.ok([...FRANCAIS].every((m) => !LES_DEUX.has(m)));
});

test('le prof a ses mots pour chaque étape d\'anglais', () => {
  const vus = new Set(), titres = new Set();
  for (const [id, ex] of [...chapitres, ...examens]) for (const e of ex.s) {
    const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
    assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
    vus.add(`${id}/${cleDe(titre)}`); titres.add(cleDe(titre));
    const m = parolesEtape(id, titre, l, p, !!e.dessin);
    assert.ok(m.avant.length < 190 && !/undefined|\bnull\b|\$/.test(`${m.avant}${m.apres ?? ''}`), m.avant);
  }
  for (const [id, t] of Object.entries(PAROLES_EN)) for (const titre of Object.keys(t)) assert.ok(vus.has(`${id}/${titre}`), `${id} : « ${titre} » n'existe pas`);
  for (const t of Object.keys(COMMUN_EN)) assert.ok(titres.has(t), `« ${t} » n'existe pas`);
  for (const t of [RETIENS_EN, PAROLES_EN]) assert.deepEqual(Object.keys(t), ids);
});

test('chaque mot est lu par la bonne voix', () => {
  // [entre crochets] : la voix anglaise.
  for (const [html, attendu] of [
    ['« likes » est au présent simple, avec she.', '[likes] est au présent simple, avec [she.]'],
    ['build est irrégulier : build, built, built.', '[build] est irrégulier: [build, built, built.]'],
    ['The baby = it, donc on ajoute -ies.', '[The baby] c\'est [it,] donc on ajoute I E S.'],
    ['On dit « by car ».', 'On dit [by car.]'], ['Au pluriel, car quarrels a un -s.', 'Au pluriel, car [quarrels] a un S.'],
    ['Complete: “She … (sleep).”', '[Complete: She blank, sleep.]'], ['neither veut dire « non plus ».', '[neither] veut dire non plus.'],
    ['He said that he was tired.', '[He said that he was tired.]'], ['like + -ing : aimer.', '[like] plus I N G: aimer.'], ['3e forme : steal, stole, stolen.', 'troisième forme: [steal, stole, stolen.]'],
  ]) assert.equal(direEn(html).map((x) => (x.en ? `[${x.t}]` : x.t)).join(' '), attendu);
});
