// Un professeur ajoute un chapitre ou une leçon : l'élève ne le voit qu'une fois prêt, et rien de ce qu'il a déjà fait ne bouge.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEBUTS, gratuit, MATIERES, matiereDe, NOMS, NOUVELLES, titrer } from '../src/matieres/liste.js';
import { charger, retoucher } from '../src/matieres/lots.js';
import { composerExamen, cours, creer, exemple, nouvelleGraine } from '../src/matieres/contenu.js';
import { ajouterChapitre, ajouterLecon, chapitresDe, remettre, renommer, retirer } from '../src/prof/rangement.js';
import { MEMO_VIDE, parcours, parties } from '../src/lib/parcours.js';
import { lieuDe, voyage } from '../src/lib/voyage.js';
import { leconDe } from '../src/maths/prof.js';
import { verifier } from '../src/maths/verifier.js';

await Promise.all(MATIERES.map((m) => charger(m.id)));
const exo = (n) => ({ id: `x${n}`, q: `Question ${n} ?`, mots: n === 2 ? 'mot' : '', s: ['Je pense.', 'C\'est un.'], ...(n === 3 ? { reponses: ['un', '1'] } : { choix: ['un', 'deux', 'trois'] }) });
const lecon = { idee: 'Une <b>idée</b>.', regles: ['Une règle.'], ajouts: [exo(1), exo(2), exo(3)] };
const poser = (l) => { titrer(l); retoucher(l); }, etat = () => JSON.stringify(MATIERES.map((m) => [m.chapitres, parties(m), m.parties, m.programme, m.rangs]));
const origine = etat();

for (const m of MATIERES) test(`${m.nom} : une leçon et un chapitre ajoutés`, () => {
  const [a, b, c] = ['naaaa1', 'nbbbb1', 'ncccc1'].map((x) => `${DEBUTS[m.id]}-${x}`), titres = `titres-${m.id}`, l0 = chapitresDe(m), total = m.chapitres.length, lieux = parties(m).map((_, n) => lieuDe(m, n));
  let d = ajouterLecon({}, { id: a, t: '  Ma   leçon ', dans: l0[0].cle });
  d = ajouterChapitre(d, { id: b, t: 'Début', chapitre: 'Mon chapitre', apres: l0[0].cle });
  d = ajouterLecon(d, { id: c, t: 'Suite', dans: b });
  poser({ [titres]: d });
  assert.equal(m.chapitres.length, total); // pas encore écrite : cachée
  assert.deepEqual([chapitresDe(m)[0].lecons.at(-1).id, chapitresDe(m)[1].t, chapitresDe(m)[1].lecons.map((x) => x.id), NOUVELLES[a].prete, NOMS[a], matiereDe(a)], [a, 'Mon chapitre', [b, c], false, 'Ma leçon', m]);
  poser({ [titres]: d, [a]: lecon, [b]: lecon, [c]: { ...lecon, ajouts: [exo(1)] } });
  assert.equal(m.chapitres.length, total + 2);
  const p = parties(m);
  assert.deepEqual([p[0].lecons.at(-1).id, p[1].t, p[1].lecons.map((x) => x.id), gratuit(a)], [a, 'Mon chapitre', [b], false]);
  assert.deepEqual(p.flatMap((x) => x.lecons), m.chapitres);
  // Les lieux des anciennes parties ne bougent pas.
  assert.deepEqual(p.map((_, n) => lieuDe(m, n)).filter((_, n) => n !== 1), lieux);
  assert.ok(voyage([]).cartes.length);
  // Le cours, l'exemple et les exercices fonctionnent, comme ceux d'origine.
  assert.equal(cours(a).idee, 'Une &lt;b&gt;idée&lt;/b&gt;.');
  for (let i = 0, vus = new Set(); i < 12; i++) { const g = nouvelleGraine(a, vus), x = creer(a, g); assert.match(g, /^p:x[123]:\d+$/); assert.equal(verifier(x, x.v).etat, 'juste'); assert.ok(leconDe(a, x).length); }
  assert.ok(exemple(a).s.length && creer(a, 5).q && creer(a, 'p:parti:4').q && composerExamen(m).length === 10);
  // Retirer la première leçon garde le chapitre ; tout se remet.
  let r = retirer(d, b);
  poser({ [titres]: r, [b]: lecon, [c]: lecon });
  assert.deepEqual([chapitresDe(m)[1].t, chapitresDe(m)[1].cle, parties(m)[1].lecons.map((x) => x.id), NOMS[b], NOUVELLES[b].retire], ['Mon chapitre', c, [c], 'Début', true]);
  r = remettre(r, b); poser({ [titres]: r, [b]: lecon, [c]: lecon });
  assert.deepEqual(parties(m)[1].lecons.map((x) => x.id), [c, b]);
  r = renommer(renommer(r, m, 'chapitres', c, 'Autre'), m, 'lecons', b, 'Nom'); r = renommer(r, m, 'chapitres', l0[0].cle, 'Premier'); poser({ [titres]: r, [b]: lecon, [c]: lecon });
  assert.deepEqual([parties(m)[1].t, NOMS[b], parties(m)[0].t], ['Autre', 'Nom', 'Premier']);
  poser({}); assert.equal(etat(), origine);
});

test('une fiche abîmée, ou qui vise une autre matière, ne change rien', () => {
  poser({ 'titres-svt': { ajouts: [null, { id: 'svt-os', t: 'Vol' }, { id: 'pc-naaaa1', t: 'Vol' }, { id: 'svt-nzzzz1' }, { id: 'svt-n"><b', t: 'x' }] }, 'titres-pc': { ajouts: 'non' } });
  assert.equal(etat(), origine); assert.ok(!NOUVELLES['svt-os']); poser({});
});

test('une leçon ajoutée ne fait pas perdre un défi réussi', () => {
  const m = MATIERES.find((x) => x.id === 'svt'), p0 = parties(m)[0], memo = { ...MEMO_VIDE, defis: [p0.lecons.at(-1).id] };
  poser({ 'titres-svt': ajouterLecon({}, { id: 'svt-naaaa1', t: 'Plus', dans: p0.lecons[0].id }), 'svt-naaaa1': lecon });
  const p = parcours(m, p0.lecons.flatMap((c) => Array(3).fill({ chapitre: c.id, type: 'exercice', reussi: true })), memo);
  assert.deepEqual([p.parties[0].finie, p.ici.id], [true, 'svt-naaaa1']);
  poser({});
});
