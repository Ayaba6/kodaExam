// Les corrigés des vraies feuilles de français et d'anglais : un par année, sans numéro en double, avec les points de l'épreuve.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { BLANCS } from '../src/matieres/examens.js';
import { lireCorrige } from '../src/matieres/corrige.js';

for (const matiere of ['francais', 'anglais']) test(`corrigés de la vraie feuille : ${matiere}`, () => {
  for (const { id, type, corrige } of BLANCS[matiere].EXAMENS) {
    if (type !== 'annales') { assert.equal(corrige, undefined); continue; }
    const { parties, remarques } = lireCorrige(corrige), sujet = BLANCS[matiere].SUJETS[id];
    assert.ok(remarques.length, id);
    // Une partie du corrigé a les points de la même partie dans l'appli. La dictée n'est pas corrigée ici.
    const attendus = sujet.filter((p) => p.titre !== 'Dictée').map((p) => Math.round(p.questions.reduce((t, q) => t + q.points, 0)));
    assert.deepEqual(parties.map((p) => p.points), id === 'en-2025' ? attendus.slice(0, 2) : attendus, id);
    for (const p of parties) {
      assert.equal(new Set(p.lignes.map(([n]) => n)).size, p.lignes.length, `${id} ${p.titre}`);
      for (const [n, r] of p.lignes) { assert.ok(n && r, `${id} ${p.titre} ${n}`); assert.equal(r.split('<b>').length, r.split('</b>').length, `${id} ${n}`); assert.doesNotMatch(r, /undefined|\|/); }
      // Les points de chaque question font le total de la partie.
      const points = p.lignes.map(([, r]) => +(r.match(/^\((\d+) pts?/)?.[1] ?? 0)), somme = points.reduce((t, x) => t + x, 0);
      // Deux vraies feuilles ont une erreur d'addition en vocabulaire : 22 points en 2023, 19 en 2022.
      const faux = p.titre.includes('Vocabulaire') ? { 'fr-2023-1': 22, 'fr-2022-1': 19 }[id] : undefined;
      if (somme) assert.equal(somme, faux ?? p.points, `${id} ${p.titre} : ${somme}`);
    }
  }
});
