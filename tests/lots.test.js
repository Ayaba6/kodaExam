// L'appli reste légère : ouvrir un écran ne doit pas charger le contenu de toutes les matières.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS, charger, CONTENU, pret } from '../src/matieres/lots.js';

// Les fichiers chargés tout de suite avec celui-ci. import('…') n'en fait pas partie : il attend.
function avec(fichier, vus = new Set()) {
  if (vus.has(fichier)) return vus;
  vus.add(fichier);
  for (const [, de] of readFileSync(fichier, 'utf8').matchAll(/^(?:import|export)\b[^;]*?from '(\.[^']+)'/gm)) avec(join(dirname(fichier), de), vus);
  return vus;
}
const poids = (l) => [...l].reduce((t, f) => t + readFileSync(f).length, 0);

test('aucun écran ne charge le contenu d\'une matière sans attendre son lot', () => {
  const contenu = /[\\/](cours|chapitres\d*|annales\d*|kodaexam\w*|textes|idees|paroles(Maths|Examens)?|sujets|trimestre\d|lot)\.js$/;
  for (const page of ['main', 'pages/Chapitre', 'pages/Examen', 'pages/Erreurs', 'pages/Professeur', 'pages/Programme', 'pages/Entrainement', 'pages/Tour', 'pages/Defi', 'pages/Admin']) {
    const l = [...avec(join('src', `${page}.jsx`))].filter((f) => contenu.test(f) && !/maths[\\/]paroles\.js$|lib[\\/]lot\.js$/.test(f));
    assert.deepEqual(l, [], page);
  }
  assert.ok(poids(avec(join('src', 'main.jsx'))) < 260000, 'le départ est trop lourd');
});

test('une matière se charge seule, et une seule fois', async () => {
  const pc = MATIERES.find((m) => m.id === 'pc');
  assert.ok(!pret('pc'));
  const attente = charger('pc');
  assert.equal(charger('pc'), attente);
  await attente;
  assert.ok(pret('pc') && pc.chapitres.every((c) => CONTENU[c.id]) && BLANCS.pc.EXAMENS.length === 40);
  for (const m of MATIERES) if (m !== pc) assert.ok(!pret(m.id) && !CONTENU[m.chapitres[0].id], m.id);
});
