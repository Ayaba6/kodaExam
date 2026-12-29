// Les examens blancs d'anglais : barème, réponses acceptées, places des bonnes réponses, citations du texte, grilles et modèles.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS, relireBlanc } from '../src/matieres/examens.js';
import { pointsDe } from '../src/matieres/points.js';
import { normaliser, verifier } from '../src/maths/verifier.js';

const { EXAMENS, FAMILLES, SUJETS, composerSujet } = BLANCS.anglais, m = MATIERES.find((x) => x.id === 'anglais');
const tous = EXAMENS.map((e) => [e, composerSujet(e.id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const somme = (l) => Math.round(l.reduce((t, x) => t + x, 0) * 100) / 100, nu = (t) => t.replace(/<[^>]+>/g, ' ');
const plat = (t) => normaliser(nu(t)).replace(/\s+/g, ' ');

test('examens d\'anglais : 40, tous prêts', () => {
  assert.equal(new Set(EXAMENS.map((x) => x.id)).size, m.sujets);
  assert.deepEqual(Object.keys(SUJETS).sort(), EXAMENS.map((x) => x.id).sort());
  assert.deepEqual(FAMILLES.map(([t]) => EXAMENS.filter((x) => x.type === t).length), [7, 10, 23]);
  assert.equal(relireBlanc('en-2025', 0).question, SUJETS['en-2025'][0].questions[0].q);
});

test('anglais : les points de chaque partie sont ceux du BEPC', () => {
  const PLANS = { 'en-2026': [6, 4, 4, 6], 'en-2024': [8, 3, 5, 4], 'en-melange-5': [8, 3, 5, 4], 'en-melange-7': [6, 4, 4, 6] };
  for (const { id } of EXAMENS) {
    assert.deepEqual(SUJETS[id].map((p) => p.titre), ['Comprehension', 'Vocabulary', 'Grammar', 'Writing']);
    assert.deepEqual(SUJETS[id].map((p) => somme(p.questions.map((q) => q.points))), PLANS[id] ?? (id.startsWith('en-kodaexam') && +id.slice(12) < 19 ? PLANS['en-2026'] : undefined) ?? [8, 2, 6, 4], id);
  }
});

test('anglais : les bonnes réponses donnent tous les points, les mauvaises aucun', () => {
  const ids = m.chapitres.map((c) => c.id);
  for (const [{ id }, l] of tous) for (const { id: chapitre, ex } of l) {
    assert.ok(ids.includes(chapitre), chapitre);
    if (ex.trace) continue;
    assert.deepEqual([...ex.a.matchAll(/\{(\d)\}/g)].map((x) => +x[1]), ex.v.map((_, i) => i), ex.q);
    if (ex.bareme) assert.deepEqual([ex.bareme.length, somme(ex.bareme.map((b) => b[1]))], [ex.v.length, ex.points], ex.q);
    ex.v.forEach((v, i) => {
      assert.ok(!!ex.sel?.[i] !== !!ex.txt?.[i], `${id} ${ex.q} ${i}`);
      if (ex.sel?.[i]) assert.ok(ex.sel[i].includes(v) && new Set(ex.sel[i]).size === ex.sel[i].length && ex.sel[i].length > 1, `${ex.q} ${ex.sel[i]}`);
      else for (const forme of ex.txt[i]) {
        const s = ex.v.map(String); s[i] = `${forme.toLowerCase()}?`; assert.equal(pointsDe(ex, s, verifier), ex.points, forme);
        assert.equal(pointsDe(ex, ex.v.map((_, k) => (k === i ? forme : 'zzz')), verifier), ex.bareme[i][1], forme);
      }
    });
    assert.equal(pointsDe(ex, ex.v, verifier), ex.points, ex.q); assert.equal(pointsDe(ex, [], verifier), 0); assert.equal(pointsDe(ex, ex.v.map(() => 'zzz'), verifier), 0);
    if (ex.qcm) assert.equal(ex.sel[0].length, 4, ex.q);
  }
});

test('anglais : la bonne réponse d\'une question à choix est à toutes les places', () => {
  for (const [{ id }, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`);
  }
});

test('anglais : les passages cités et les mots à trouver sont dans le bon paragraphe du texte', () => {
  for (const { id } of EXAMENS) for (const p of SUJETS[id]) {
    const entier = plat(p.contexte), paragraphes = p.contexte.split('</p>').map((x) => plat(x.replace(/<h3>.*<\/h3>/, '')));
    for (const x of p.questions) {
      if (p.titre === 'Comprehension' && !x.trace) for (const [, c] of x.s.map((e) => `${e.calcul} ${e.pourquoi ?? ''}`).join(' ').matchAll(/«\s*([^»]{14,}?)\s*»/g)) assert.ok(entier.includes(plat(c)), `${id} : ${c}`);
      if (x.txt && /from the text|in the text/i.test(x.q)) x.a.split(/\{\d\}/).slice(0, -1).forEach((debut, i) => {
        const n = +debut.match(/\(paragraph (\d)/)[1]; assert.ok(x.txt[i].some((f) => ` ${paragraphes[n - 1].replace(/[^a-z']+/g, ' ')} `.includes(` ${normaliser(f)} `)), `${id} : ${x.txt[i]}`);
      });
    }
  }
});

test('anglais : grilles qui font le total, modèles de la bonne longueur', () => {
  for (const [{ id }, l] of tous) for (const { ex } of l.filter((q) => q.ex.sujets)) for (const s of ex.sujets) {
    assert.equal(somme(s.grille.map((g) => g[1])), ex.points, `${id} ${s.titre}`); assert.ok(s.grille.every(([n, p, aide]) => n && p > 0 && aide), s.titre);
    assert.ok(s.plan.length >= 3 && m.chapitres.some((c) => c.id === s.chapitre), s.titre);
    if (!ex.mots) continue;
    const n = s.modele.join(' ').split(/\s+/).filter((w) => /[a-z]/i.test(w)).length;
    assert.ok(n >= ex.mots[0] && n <= ex.mots[1], `${id} : ${n} mots`);
  }
});

test('anglais : corrections courtes, sans texte cassé, énoncés jamais repris', () => {
  assert.equal(new Set(EXAMENS.map(({ id }) => SUJETS[id][0].contexte)).size, 30);
  const q = tous.filter(([e]) => e.type !== 'melange').flatMap(([, l]) => l.map(({ ex }) => ex.question + (ex.a ?? '') + (ex.sujets?.[0].modele ?? ''))); assert.equal(new Set(q).size, q.length);
  for (const [, l] of tous) for (const { ex, graine } of l) {
    assert.doesNotMatch(JSON.stringify([ex.q, ex.a, ex.s, ex.sujets ?? '']), /undefined|NaN|\[object|null/, graine);
    for (const { faire, pourquoi = '' } of ex.s) assert.ok(nu(pourquoi).length <= 95, `${graine}, « ${faire} » : ${pourquoi}`);
  }
});

test('anglais : un sujet mélangé vient d\'au moins cinq années, sans notion ni question en double', () => {
  const vues = {}, lectures = [];
  for (const { id, type } of EXAMENS) {
    if (type !== 'melange') continue;
    const l = SUJETS[id].flatMap((p) => p.questions), grammaire = SUJETS[id][2].questions, base = SUJETS[id][0].questions[0].source;
    assert.ok(l.every((q) => /^en-\d{4}$/.test(q.source)), id); assert.ok(new Set(l.map((q) => q.source)).size >= 5, id);
    assert.equal(new Set(l.map((q) => q.q + q.a)).size, l.length, id); assert.ok(grammaire.every((q) => q.source !== base), id);
    assert.ok(new Set(grammaire.map((q) => q.chapitre)).size >= grammaire.length - 1, id);
    for (const q of grammaire) vues[q.q + q.a] = (vues[q.q + q.a] ?? 0) + 1;
    lectures.push(JSON.stringify(SUJETS[id][0].questions));
  }
  assert.ok(Object.values(vues).every((n) => n <= 2), 'question trop répétée');
  assert.ok(new Set(lectures).size >= 10);
});

test('anglais : aucune phrase ne revient dans deux sujets Kodaexam', () => {
  const phrases = EXAMENS.filter((x) => x.type !== 'melange').flatMap(({ id }) => SUJETS[id].flatMap((p) => p.questions.filter((q) => !q.trace).flatMap((q) => (q.qcm ? [q.q] : q.a.split(/\{\d\}/)).map((t) => nu(t).replace(/^\s*[a-z]\)/, '').trim()).filter((t) => t.split(' ').length > 4))));
  assert.deepEqual(phrases.filter((t, i) => phrases.indexOf(t) !== i), []);
});
