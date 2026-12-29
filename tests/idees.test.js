import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { caler, FILMS, IDEES, image, positions } from '../src/maths/idees/index.js';
import { MATIERES } from '../src/matieres/liste.js';

const nu = (h) => h.replace(/<\/?[a-z][^>]*>/g, '');
const toutes = (idee) => positions(idee);

test('chaque leçon des six matières a son idée à toucher', () => {
  assert.deepEqual(Object.keys(IDEES).sort(), MATIERES.filter((m) => m.sujets).flatMap((m) => m.chapitres).map((c) => c.id).sort());
});

test('tous les dessins et toutes les phrases sont propres, partout', () => {
  for (const [id, idee] of Object.entries(IDEES)) for (const v of toutes(idee)) for (let m = 0; m < idee.missions.length; m++) {
    const d = idee.dessin(v, m), p = idee.lire(v, m), ou = `${id} ${JSON.stringify(v)} mission ${m + 1}`;
    assert.ok(!/NaN|undefined|Infinity|null|\d\.\d{4}/.test(d + p), `${ou} : ${(d + p).match(/.{30}(NaN|undefined|Infinity|null|\d\.\d{4}).{10}/)}`);
    assert.ok(!/-\d/.test(nu(p)) && !/>[^<]*(-\d|\d\.\d)[^<]*</.test(d), `${ou} : signe moins ou virgule mal écrits`);
    assert.ok(d.includes('class="main"') || id === 'trigo-cotes', `${ou} : rien à toucher`);
    assert.ok(nu(p).length <= 120, `${ou} : phrase trop longue, ${nu(p)}`);
  }
});

test('chaque mission est possible, et jamais déjà réussie', () => {
  for (const [id, idee] of Object.entries(IDEES)) {
    const l = toutes(idee), fin = caler(idee, idee.intro.reduce((v, p) => ({ ...v, ...p.vers }), idee.depart));
    assert.ok(idee.missions.length >= 2, id);
    // L'élève peut passer la démonstration tout de suite.
    let avants = [fin, caler(idee, idee.depart)];
    idee.missions.forEach((m, i) => {
      const suivants = [];
      for (const avant of avants) {
        assert.ok(!m.ok(avant, avant), `${id}, mission ${i + 1} déjà réussie en ${JSON.stringify(avant)}`);
        const ok = l.filter((v) => m.ok(v, avant));
        assert.ok(ok.length, `${id}, mission ${i + 1} impossible depuis ${JSON.stringify(avant)}`);
        suivants.push(...ok);
      }
      avants = [...new Map(suivants.map((v) => [JSON.stringify(v), v])).values()];
    });
  }
});

test('la démonstration est courte et laisse le temps de lire', () => {
  for (const [id, { intro, missions }] of Object.entries(IDEES)) {
    assert.ok(intro.reduce((s, p) => s + p.d, 0) <= 15, id);
    for (const { d, dire } of intro) assert.ok(d >= 0.8 + nu(dire).length * 0.068, `${id}, trop vite : ${nu(dire)} (${(0.8 + nu(dire).length * 0.068).toFixed(1)})`);
    for (const m of missions) assert.ok(nu(m.dire).length <= 85 && nu(m.bravo).length <= 95, `${id} : ${nu(m.dire)} / ${nu(m.bravo)}`);
  }
});

// Le doigt posé sur le point rouge doit rendre la valeur affichée : sinon le dessin saute sous le doigt.
test('le point rouge est bien là où le doigt le prend', () => {
  for (const [id, idee] of Object.entries(IDEES)) {
    if (id === 'trigo-cotes') continue;
    for (const v of toutes(idee)) {
      const mains = [...idee.dessin(v, 0).matchAll(/cx="([-\d.]+)" cy="([-\d.]+)" r="9" class="main"/g)].map((m) => [+m[1], +m[2]]);
      for (const [x, y] of mains) {
        const n = caler(idee, { ...v, ...idee.toucher(x, y, [x, y], v) });
        assert.deepEqual(n, v, `${id} ${JSON.stringify(v)} touché en ${x} ; ${y}`);
        assert.ok(x >= 4 && x <= 316 && y >= 2 && y <= 188, `${id} ${JSON.stringify(v)} : point hors du dessin`);
      }
    }
  }
});

test('les films sont courts, lisibles et propres à chaque instant', () => {
  for (const [id, film] of Object.entries(FILMS)) {
    assert.ok(IDEES[id], id);
    assert.ok(film.phrases.reduce((s, p) => s + p.d, 0) <= 36, `${id} trop long`);
    film.phrases.forEach((p, n) => {
      assert.ok(p.d >= 0.8 + nu(p.dire).length * 0.068, `${id}, trop vite : ${nu(p.dire)} (${(0.8 + nu(p.dire).length * 0.068).toFixed(1)})`);
      for (const [quand] of p.morceaux ?? []) assert.ok(quand < p.d - 1.5, `${id}, morceau trop tard : ${p.dire}`);
      for (let t = 0; t <= p.d; t += 0.25) {
        const h = image(id, film, n, t);
        // La feuille est blanche au tout premier instant, jamais après.
        assert.ok((h || (n === 0 && t === 0)) && !/NaN|undefined|Infinity|\d\.\d{4}/.test(h), `${id} phrase ${n + 1} à ${t} s`);
        assert.ok(!/>[^<]*(-\d|\d\.\d)[^<]*</.test(h), `${id} phrase ${n + 1} : nombre mal écrit ${h.match(/>[^<]*(-\d|\d\.\d)[^<]*</)}`);
        assert.ok(!/class="(main|halo)"/.test(h) || film.style === 'construit', id);
      }
    });
  }
});

// « fin » est le pas d'arrondi : trop grand, le film montrerait une autre étape que celle de la phrase.
test('à la fin de chaque phrase, un film qui bouge montre ce qui est annoncé', () => {
  for (const [id, { style, phrases, fin }] of Object.entries(FILMS)) if (style === 'bouge') for (const { dire, vers } of phrases) for (const [k, a] of Object.entries(vers)) assert.ok(Math.abs(Math.round(a / fin[k]) * fin[k] - a) < 1e-6, `${id} : ${k} n'arrive pas à ${a} (${dire})`);
});
