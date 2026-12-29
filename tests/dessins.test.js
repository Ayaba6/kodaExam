// Les dessins des corrections : aucun nombre cassé, tout le texte dans le cadre, des phrases courtes.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { QCM_IDS, SITUATIONS } from '../src/maths/bepc.js';
import { INTEGRATION_IDS } from '../src/maths/integration.js';

function verifier(nom, exercice) {
  let dessins = 0;
  for (const { faire, pourquoi = '', dessin } of exercice.s) {
    for (const phrase of pourquoi.split('<br>')) assert.ok(phrase.replace(/<[^>]+>/g, '').length <= 60, `${nom}, « ${faire} » : phrase trop longue : ${phrase}`);
    if (!dessin) continue;
    dessins++;
    assert.doesNotMatch(dessin, /NaN|undefined|Infinity|null/, `${nom}, « ${faire} »`);
    assert.match(dessin, /role="img" aria-label="[^"]+"/, `${nom} : dessin sans description`);
    const [l, h] = dessin.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
    for (const [, x, y] of dessin.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)) assert.ok(+x >= 0 && +x <= l && +y >= 8 && +y <= h, `${nom}, « ${faire} » : texte hors du cadre (${x} ; ${y})`);
  }
  return dessins;
}

test('dessins des chapitres de maths et de physique-chimie', () => {
  for (const id of MATIERES.slice(0, 2).flatMap((m) => m.chapitres.map((c) => c.id))) {
    let total = 0;
    for (let g = 0; g < 500; g++) total += verifier(id, creer(id, g * 7919));
    assert.ok(total > 0, `${id} n'a aucun dessin`);
  }
});

test('dessins du sujet type BEPC', () => {
  for (const s of INTEGRATION_IDS) for (let g = 0; g < 200; g++) verifier(s, creer('racines', `i:${s}:${g}`));
  for (const q of QCM_IDS) for (let g = 0; g < 60; g++) verifier(q, creer(q, `q:${q}:${g}`));
  for (const s of Object.keys(SITUATIONS)) for (let g = 0; g < 60; g++) for (let rang = 0; rang < 4; rang++) verifier(s, creer('racines', `s:${s}:${g}:${rang}`));
});
