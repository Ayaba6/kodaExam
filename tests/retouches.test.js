// Les corrections des professeurs, posées par-dessus nos cours.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MATIERES, NOMS, titreOrigine, titrer } from '../src/matieres/liste.js';
import { ASTUCES, charger, CONTENU, retoucher } from '../src/matieres/lots.js';
import { METHODES } from '../src/matieres/methodes.js';
import { cours, creer, exemple, nouvelleGraine } from '../src/matieres/contenu.js';
import { enHtml, enTexte, pareil, source } from '../src/matieres/retouches.js';
import { retoucherFilm } from '../src/anime/retoucher.js';
import { verifier } from '../src/maths/verifier.js';
import { leconDe } from '../src/maths/prof.js';

const tables = { CONTENU, METHODES, ASTUCES };
await Promise.all(MATIERES.map((m) => charger(m.id)));
const ids = MATIERES.flatMap((m) => m.chapitres.map((c) => c.id));

test('un professeur ne peut pas écrire de HTML', () => {
  for (const x of ['<img src=x onerror=alert(1)>', '[gras: <script>a</script>]', '[dessin 1]" onload="x', '[vecteur: "><svg onload=x>]', '&lt;b&gt;']) {
    const h = enHtml(x);
    assert.equal(h.replace(/<\/?(?:b|u|i|sub|br)>|<span class="(?:vec|rac|r)">|<\/span>/g, '').match(/[<>"]/), null, h);
  }
  assert.equal(enHtml('a < b & c'), 'a &lt; b &amp; c');
  assert.equal(enHtml(']a ; b[ et [DC]'), ']a ; b[ et [DC]');
});

test('tous nos textes passent en écriture simple, et reviennent pareils', () => {
  const pareil = (h) => h.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/&(#160|nbsp);/g, '\u00a0').replace(/\s+/g, ' ').trim();
  for (const id of ids) {
    const s = source(id, tables);
    for (const [t, h] of s.fideles) {
      assert.ok(!/<\/?(?:span|svg|sub|b|i|u|br)\b/.test(t), `${id} : ${t}`);
      assert.equal(pareil(enHtml(t, s.dessins)), pareil(h), id);
    }
  }
  assert.equal(enTexte('<b>a<sub>1</sub></b><br>x'), '[gras: a[indice: 1]]\nx');
});

test('le cours, la méthode et l\'astuce changent, puis reviennent', () => {
  for (const id of ids) {
    const avant = JSON.stringify([cours(id), ASTUCES[id], creer(id, 5)]), s = source(id, tables);
    retoucher({ [id]: { idee: 'Une idée < neuve.', regles: ['Un.', 'Deux [gras: mots].'], pieges: ['Piège.'], astuce: 'Pense à moi.', methodes: s.methodes.map((m) => ({ quand: 'Quand ?', etapes: m.etapes.map((_, i) => `Geste ${i + 1}`) })) } });
    const c = cours(id);
    assert.deepEqual([c.idee, c.regles[1], c.pieges, ASTUCES[id], c.methodes[0].quand, c.methodes[0].etapes[0]], ['Une idée &lt; neuve.', 'Deux <b>mots</b>.', ['Piège.'], 'Pense à moi.', 'Quand ?', 'Geste 1'], id);
    // Le prof animé sait encore corriger.
    for (let g = 1; g < 4; g++) leconDe(id, creer(id, g), true);
    retoucher({});
    assert.equal(JSON.stringify([cours(id), ASTUCES[id], creer(id, 5)]), avant, id);
  }
});

test('un exercice corrigé garde sa place, un exercice caché ne sort plus', () => {
  for (const id of ids) {
    const s = source(id, tables);
    if (!s.exercices) continue;
    const graines = Array.from({ length: 40 }, (_, i) => i + 1), avant = graines.map((g) => creer(id, g).q), q0 = CONTENU[id].g.liste[0].q, q1 = CONTENU[id].g.liste[1].q;
    retoucher({ [id]: { exercices: { 0: { q: 'Nouvelle question ?', s: ['Regarde bien.', 'Donc oui.'], choix: ['Oui', 'Non', 'Peut-être'] }, 1: null } } });
    graines.forEach((g, i) => {
      const ex = creer(id, g);
      if (avant[i] === q0) { assert.equal(ex.q, 'Nouvelle question ?'); assert.equal(ex.v[0], 'Oui'); assert.equal(verifier(ex, ['Oui']).etat, 'juste'); leconDe(id, ex, true); }
      else if (avant[i] === q1) assert.notEqual(ex.q, q1); else assert.equal(ex.q, avant[i]);
    });
  }
  retoucher({});
});

test('un exercice ajouté sort dans toutes les matières, et une vieille graine ne casse rien', () => {
  const ajouts = [{ id: 'a1', q: 'Combien font 2 < 3 ?', s: ['Compte sur tes doigts.', 'Compare.', 'Regarde encore.', 'Relis.', 'Encore.', 'C\'est vrai.'], reponses: ['vrai', 'oui'] }, { id: 'a2', q: 'Choisis.', mots: 'choisis', s: ['Parce que.'], choix: ['A', 'B'] }, { id: 'a3', q: 'Choisis encore.', s: ['Parce que.'], choix: ['C', 'D'] }];
  for (const id of ids) {
    retoucher({ [id]: { ajouts, auto: false } });
    const ex = creer(id, 'p:a1:7');
    assert.equal(ex.q, 'Combien font 2 &lt; 3 ?');
    assert.equal(verifier(ex, ['Oui']).etat, 'juste');
    assert.equal(verifier(ex, ['non']).etat, 'faux');
    assert.ok(ex.s.every((e) => e.faire));
    for (const g of ['p:a1:7', 'p:a2:7', 'p:a3:7']) leconDe(id, creer(id, g), true);
    assert.equal(exemple(id).q, ex.q);
    const vus = new Set();
    for (let i = 0; i < 9; i++) assert.match(String(nouvelleGraine(id, vus)), /^p:a[123]:/);
    retoucher({ [id]: { ajouts } });
    const l = Array.from({ length: 200 }, () => typeof nouvelleGraine(id));
    assert.ok(l.includes('string') && l.includes('number'), id);
    retoucher({});
    assert.ok(creer(id, 'p:a1:7').q, id);
  }
});

test('une retouche abîmée laisse le cours d\'origine', () => {
  const avant = JSON.stringify([cours('svt-os'), creer('svt-os', 3)]);
  for (const r of [{ idee: 4 }, { regles: 'x' }, { regles: [] }, { methodes: 3 }, { exercices: { 0: { q: 'x' } } }, { ajouts: [{ id: 'a' }] }, { ajouts: 7 }, { exercices: { 0: { q: 'x', s: 'y', choix: 'abc' } } }]) {
    retoucher({ 'svt-os': r });
    assert.equal(JSON.stringify([cours('svt-os'), creer('svt-os', 3)]), avant, JSON.stringify(r));
  }
  retoucher({});
});

test('la base peut ranger les mots autrement', () => {
  assert.ok(pareil({ a: 1, b: [{ c: 2, d: null }] }, { b: [{ d: null, c: 2 }], a: 1 }));
  for (const [a, b] of [[{ a: 1 }, { a: 2 }], [{ a: 1 }, { b: 1 }], [[1, 2], [2, 1]], [{ a: null }, {}], [{ 0: 'x' }, ['x']]]) assert.ok(!pareil(a, b));
});

test('l\'appli et la base rangent chaque leçon dans la même matière', () => {
  const debut = { pc: 'pc', svt: 'svt', hg: 'hg', fr: 'francais', en: 'anglais' }; // comme matiere_de dans 0006_professeur.sql
  for (const m of MATIERES) for (const c of m.chapitres) { assert.equal(debut[c.id.match(/^(\w+)-/)?.[1]] ?? 'maths', m.id, c.id); assert.match(c.id, /^[a-z0-9-]{1,40}$/); }
});

test('les titres changent et reviennent', () => {
  const svt = MATIERES.find((m) => m.id === 'svt'), maths = MATIERES.find((m) => m.id === 'maths');
  titrer({ 'titres-svt': { lecons: { 'svt-os': 'Mes os' }, chapitres: { [svt.chapitres[0].id]: 'Bouger' } }, 'titres-maths': { chapitres: { racines: 'Les racines' }, lecons: { racines: 'La racine' } } });
  assert.deepEqual([NOMS['svt-os'], svt.parties[0][0], maths.programme[0].chapitres[1].t, maths.programme[0].chapitres[1].lecons[0].t, maths.chapitres.find((c) => c.id === 'racines').t], ['Mes os', 'Bouger', 'Les racines', 'La racine', 'La racine']);
  assert.equal(titreOrigine('maths', 'chapitres', 'racines'), 'Racine carrée');
  titrer({});
  assert.deepEqual([svt.parties[0][0], NOMS.racines], ['Le corps en mouvement', 'Racines carrées']);
});

test('les phrases d\'un cours animé changent, pas ses dessins', () => {
  const film = { objets: { a: 1 }, scenes: [{ dit: 'Un', voix: 'un un', va: {} }, { dit: 'Deux', q: { choix: ['x', 'y'], bon: 0, oui: 'Oui', non: 'Non' } }], retiens: [['a', 'Mot', 5]] };
  const f = retoucherFilm(film, { scenes: { 0: { dit: 'Uno' }, 1: { choix: ['X', ''], oui: 'Bravo' } }, retiens: { 0: 'Mots' } });
  assert.deepEqual([f.scenes[0].dit, f.scenes[0].voix, f.scenes[1].dit, f.scenes[1].q.choix, f.scenes[1].q.oui, f.scenes[1].q.non, f.retiens[0]], ['Uno', undefined, 'Deux', ['X', 'y'], 'Bravo', 'Non', ['a', 'Mots', 5]]);
  assert.equal(retoucherFilm(film, undefined), film);
});
