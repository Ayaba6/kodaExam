// Ce que dit le prof à chaque étape, pour toutes les leçons de maths.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { composerSujetBepc, creer } from '../src/matieres/contenu.js';
import { paroleDe, parolesEtape } from '../src/maths/paroles.js';
import { simple } from '../src/maths/ecriture.js';
import { INTEGRATION_IDS } from '../src/maths/integration.js';
import { MATIERES } from '../src/matieres/liste.js';

test('le prof a ses mots pour chaque étape, et ils disent vrai', () => {
  const exercices = MATIERES[0].chapitres.flatMap(({ id }) => Array.from({ length: 300 }, (_, g) => [id, creer(id, g)]));
  for (const nom of INTEGRATION_IDS) for (let g = 0; g < 150; g++) { const ex = creer('racines', `i:${nom}:${g}`); exercices.push([ex.chapitre, ex]); }
  for (let i = 0; i < 40; i++) for (const s of composerSujetBepc(MATIERES[0])) exercices.push([s.id, creer(s.id, s.graine)]);
  for (const [id, ex] of exercices) {
    if (id === 'racines') continue;
    for (const e of ex.s) {
      const titre = simple(e.faire), l = e.calcul.map(simple), p = simple(e.pourquoi || '');
      assert.ok(paroleDe(id, titre), `${id} : pas de parole pour « ${titre} »`);
      const m = parolesEtape(id, titre, l, p, !!e.dessin), source = `${titre} ${l.join(' ')} ${p}`.match(/\d+(?:,\d+)?/g) ?? [];
      // Le prof ne cite que des nombres de la correction (0, 1, 2, 3, 100 et 180 servent dans les règles).
      for (const n of `${m.avant} ${m.apres ?? ''}`.match(/\d+(?:,\d+)?/g) ?? []) assert.ok([...source, '0', '1', '2', '3', '100', '180'].includes(n), `${id} : ${n} dans « ${m.avant} ${m.apres} »`);
      m.lignes.forEach((x, k) => assert.deepEqual(x.match(/\d+/g), l[k].match(/\d+/g), `${id} : ${x}`));
      for (const x of [m.avant, m.apres ?? '']) assert.ok(x.length < 190 && !/undefined|\bnull\b|\$/.test(x), x);
      if (/négatif/.test(p) && /ordre s'inverse/.test(p)) assert.match(m.apres, /négatif/);
    }
  }
});
