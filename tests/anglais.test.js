// Contrôle les 36 chapitres d'anglais : étapes, verbes irréguliers, choix.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { CONTENU, creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { METHODES } from '../src/matieres/methodes.js';
import { TEMPS } from '../src/en/temps.js';
import { PHRASES } from '../src/en/phrases.js';
import { NOMS } from '../src/en/noms.js';
import { MOTS } from '../src/en/mots.js';
import { LIRE_ECRIRE } from '../src/en/textes.js';
import { verifier } from '../src/maths/verifier.js';

const EN = { ...TEMPS, ...PHRASES, ...NOMS, ...MOTS, ...LIRE_ECRIRE };
const ids = MATIERES.find((m) => m.id === 'anglais').chapitres.map((c) => c.id);

test('36 chapitres, et chaque correction a toutes les étapes de sa méthode', () => {
  assert.equal(ids.length, 36);
  assert.equal(Object.keys(EN).length, 31);
  for (const [id, { cours, questions }] of Object.entries(EN)) {
    assert.ok(questions.length >= 8, id);
    assert.ok(cours.pieges.length >= 2 && cours.exemple.length >= 3, id);
    for (const x of questions) assert.equal(x.s.length, METHODES[id][x.m ?? 0].etapes.length, `${id} : ${x.q}`);
  }
});

// base, past simple, participe passé
const VERBES = 'be was been|become became become|begin began begun|bring brought brought|build built built|buy bought bought|come came come|cost cost cost|cut cut cut|do did done|drink drank drunk|eat ate eaten|fall fell fallen|find found found|give gave given|go went gone|grow grew grown|have had had|hit hit hit|know knew known|leave left left|lose lost lost|make made made|put put put|ring rang rung|run ran run|see saw seen|sell sold sold|send sent sent|sing sang sung|speak spoke spoken|steal stole stolen|swim swam swum|take took taken|teach taught taught|think thought thought|win won won|write wrote written'.split('|').map((l) => l.split(' '));
test('les verbes irréguliers cités ont les bonnes formes', () => {
  let vus = 0;
  for (const id of ids) {
    const lecon = JSON.stringify(CONTENU[id].cours), corrections = Array.from({ length: 200 }, (_, g) => JSON.stringify(creer(id, g * 7919 + 1).s)).join(' ');
    for (const [, a, b, c] of `${lecon} ${corrections}`.matchAll(/(?<![a-z', ] ?)\b([a-z]+), ([a-z]+), ([a-z]+)\b(?=[.;"\\ <])/g)) {
      const v = VERBES.find(([base]) => base === a);
      if (!v || a === 'have' || a === 'do' && b !== 'did') continue;
      vus++;
      assert.deepEqual([a, b, c], v, id);
    }
  }
  assert.ok(vus >= 20, `${vus}`);
});

test('les guillemets anglais tapés au téléphone sont acceptés', () => {
  let trouve = 0;
  for (let g = 0; g < 400; g++) {
    const x = creer('en-reported', g * 7919 + 13);
    if (!x.q.includes('direct speech: He said that he was hungry')) continue;
    trouve++;
    assert.equal(verifier(x, ['He said, “I am hungry.”']).etat, 'juste');
    assert.equal(verifier(x, ['He said, “I’m hungry”']).etat, 'juste');
    assert.equal(verifier(x, ['He said, “I was hungry”']).etat, 'faux');
  }
  assert.ok(trouve);
});
