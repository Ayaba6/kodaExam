// Les examens blancs de français : barème, réponses acceptées, places des bonnes réponses, dictées, grilles et textes.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { MATIERES } from '../src/matieres/liste.js';
import { BLANCS, relireBlanc } from '../src/matieres/examens.js';
import { pointsDe } from '../src/matieres/points.js';
import { normaliser, verifier } from '../src/maths/verifier.js';

const { EXAMENS, FAMILLES, SUJETS, composerSujet } = BLANCS.francais, m = MATIERES.find((x) => x.id === 'francais');
const tous = EXAMENS.map((e) => [e, composerSujet(e.id).map((q) => ({ ...q, ex: creer(q.id, q.graine) }))]);
const somme = (l) => Math.round(l.reduce((t, x) => t + x, 0) * 100) / 100, nu = (t) => t.replace(/<[^>]+>/g, '');

test('40 examens de français, tous prêts', () => {
  assert.equal(new Set(EXAMENS.map((x) => x.id)).size, m.sujets);
  assert.deepEqual(Object.keys(SUJETS).sort(), EXAMENS.map((x) => x.id).sort());
  assert.deepEqual(FAMILLES.map(([t]) => EXAMENS.filter((x) => x.type === t).length), [12, 10, 18]);
  assert.equal(relireBlanc('fr-2025-1', 0).q, SUJETS['fr-2025-1'][0].questions[0].q);
});

test('français : les points de chaque partie sont ceux du BEPC', () => {
  for (const [{ id, total }] of tous) {
    const points = SUJETS[id].map((p) => somme(p.questions.map((q) => q.points)));
    assert.deepEqual(points, total === 60 ? [6, 10, 10, 4, 10, 20] : SUJETS[id][0].titre === 'Dictée' ? [20, 20, 20, 10, 30] : [30, 30, 40], id);
    assert.equal(somme(points), total, id);
  }
});

test('français : les bonnes réponses donnent tous les points, les mauvaises aucun', () => {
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
        const s = ex.v.map(String); s[i] = `${forme.toUpperCase().toLowerCase()}.`; assert.equal(pointsDe(ex, s, verifier), ex.points, forme);
        assert.equal(pointsDe(ex, ex.v.map((_, k) => (k === i ? forme : 'zzz')), verifier), ex.bareme[i][1], forme);
      }
    });
    assert.equal(pointsDe(ex, ex.v, verifier), ex.points, ex.q); assert.equal(pointsDe(ex, [], verifier), 0); assert.equal(pointsDe(ex, ex.v.map(() => 'zzz'), verifier), 0);
    if (ex.qcm) assert.equal(ex.sel[0].length, 4, ex.q);
  }
});

test('français : la bonne réponse d\'une question à choix est à toutes les places', () => {
  for (const [{ id }, l] of tous) {
    const places = l.filter(({ ex }) => ex.qcm).map(({ ex }) => ex.sel[0].indexOf(ex.v[0])), n = [0, 1, 2, 3].map((k) => places.filter((p) => p === k).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${id} ${places}`);
  }
});

// Un passage cité dans la compréhension doit être vraiment dans le texte, et un mot en gras aussi.
test('français : les mots en gras et les passages cités sont dans le texte', () => {
  const plat = (t) => normaliser(nu(t.replace(/<br>|<\/p>/g, ' '))).replace(/\s+/g, ' ');
  for (const [{ id }] of tous) for (const p of SUJETS[id]) {
    const texte = plat(p.contexte ?? '');
    for (const x of p.questions) {
      if (/^Donne la nature et la fonction/.test(x.q)) for (const [, mot] of x.a.matchAll(/<b>(.*?)<\/b>/g)) assert.ok(p.contexte.includes(`<b>${mot}</b>`), `${id} ${mot}`);
      if (p.titre !== 'Compréhension' || x.trace) continue;
      const cites = [...x.s.map((e) => `${e.calcul} ${e.pourquoi ?? ''}`).join(' ').matchAll(/«\s*([^»]{14,}?)\s*»/g)].map((c) => c[1]);
      for (const c of cites) assert.ok(texte.includes(plat(c).replace(/[,:]$/, '')), `${id} : ${c}`);
    }
  }
});

test('français : rédactions avec plan, exemple de copie et grille qui fait le total', () => {
  for (const [{ id }, l] of tous) for (const { ex } of l.filter((q) => q.ex.sujets)) {
    assert.ok([1, 2].includes(ex.sujets.length), id);
    for (const s of ex.sujets) {
      assert.equal(somme(s.grille.map((g) => g[1])), ex.points, `${id} ${s.titre}`); assert.ok(s.grille.every(([n, p, aide]) => n && p > 0 && aide), s.titre);
      assert.ok(s.plan.length >= 4 && m.chapitres.some((c) => c.id === s.chapitre), s.titre);
      const mots = s.modele.join(' ').split(/\s+/).filter((w) => /[a-zà-ÿ]/i.test(w)).length, [mini, maxi] = ex.points === 20 ? [190, 260] : ex.points === 30 ? [130, 230] : [45, 100];
      assert.ok(mots >= mini && mots <= maxi, `${id} ${s.titre} : ${mots} mots`);
    }
  }
});

test('français : dictées en morceaux courts, mots difficiles présents dans le texte', () => {
  const dictees = tous.flatMap(([, l]) => l.filter((q) => q.ex.dictee).map((q) => q.ex));
  assert.equal(dictees.length, 14); assert.equal(new Set(dictees.map((d) => d.dictee[0])).size, 7);
  for (const d of dictees) {
    const texte = d.dictee.join(' '), mots = texte.split(' ').length;
    assert.ok(mots >= 60 && mots <= 110, `${d.q} : ${mots} mots`); assert.ok(d.dictee.every((x) => x.split(' ').length <= 12), d.q);
    for (const c of d.s[1].calcul) for (const mot of c.match(/<b>(.*?)<\/b>/)[1].split(', ')) assert.ok(texte.toLowerCase().includes(mot.toLowerCase()), `${d.q} : ${mot}`);
  }
});

test('français : corrections courtes, sans texte cassé, énoncés jamais repris', () => {
  const textes = new Set(EXAMENS.map(({ id }) => SUJETS[id].find((p) => p.contexte).contexte)); assert.equal(textes.size, 30);
  for (const [, l] of tous) for (const { ex, graine } of l) {
    assert.doesNotMatch(JSON.stringify([ex.q, ex.a, ex.s, ex.sujets ?? '']), /undefined|NaN|\[object|null/, graine);
    for (const { faire, pourquoi = '' } of ex.s) assert.ok(nu(pourquoi).length <= 95, `${graine}, « ${faire} » : ${pourquoi}`);
  }
});

test('français : un sujet mélangé vient de plusieurs années, sans question en double', () => {
  const vues = {};
  for (const { id, type } of EXAMENS) {
    const l = SUJETS[id].flatMap((p) => p.questions.map((q) => [p.titre, q]));
    if (type !== 'melange') continue;
    assert.ok(l.every(([, q]) => /^fr-\d{4}-[12]$/.test(q.source)), id); assert.ok(new Set(l.map(([, q]) => q.source)).size >= 3, id);
    assert.equal(new Set(l.map(([, q]) => q.q + q.a)).size, l.length, id);
    for (const [partie, q] of l) if (['Grammaire', 'Vocabulaire'].includes(partie)) { const c = q.source + q.q + q.a; vues[c] = (vues[c] ?? 0) + 1; }
  }
  assert.ok(Object.values(vues).every((n) => n <= 3), 'question trop répétée');
});

test('français : les questions des sujets KodaExam ne sont dans aucun autre examen', () => {
  const cle = (q) => q.sujets ? q.sujets.map((s) => s.consigne ?? s.modele.join()).join() + q.q : q.q + q.a + JSON.stringify(q.sel ?? ''), ailleurs = new Set(EXAMENS.filter((x) => x.type === 'annales').flatMap(({ id }) => SUJETS[id].flatMap((p) => p.questions.map(cle))));
  const ici = EXAMENS.filter((x) => x.type === 'kodaexam').flatMap(({ id }) => SUJETS[id].flatMap((p) => p.questions.map(cle)));
  assert.deepEqual(ici.filter((c, i) => ailleurs.has(c) || ici.indexOf(c) !== i), []);
});
