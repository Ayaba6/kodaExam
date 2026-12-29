// Les cours animés : courts, lisibles, complets, et personne ne parle sans être sur la scène.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ANIMES, PAQUETS, places } from '../src/anime/index.js';
import { DECORS } from '../src/anime/outils.js';
import { MATIERES, matiereDe } from '../src/matieres/liste.js';
import { paquet } from '../src/anime/ecrire.js';
import { voixDe } from '../src/lib/parler.js';

const GENS = ['awa', 'issa', 'prof'], HUMEURS = ['content', 'surpris', 'pense', 'triste', 'rit'], POSES = ['repos', 'explique', 'montre', 'bravo', 'pense', 'oups'];
const ids = MATIERES.flatMap((m) => m.chapitres).map((c) => c.id);
const dites = (s) => [[s.dit, s.voix], ...(s.q ? [[s.q.oui, s.q.ouiVoix], [s.q.non, s.q.nonVoix]] : [])];

test('chaque leçon écrite est servie, une seule fois', async () => {
  for (const [p, ids] of PAQUETS) assert.deepEqual(Object.keys(paquet((await p()).default)), ids.split(' '));
});

for (const [id, charger] of Object.entries(ANIMES)) test(`cours animé : ${id}`, async () => {
  const film = (await charger()).default, dire = film.aDire && await voixDe(matiereDe(id).id), { scenes, objets, retiens } = film;
  assert.ok(ids.includes(id));
  assert.ok(scenes.length >= 6 && scenes.length <= 16, 'nombre de scènes');
  assert.ok(scenes.filter((s) => s.q).length >= 2, 'au moins deux questions');
  assert.ok(scenes.reduce((n, s) => n + 1.6 + s.dit.length * 0.07, 0) <= 100, 'trop long');
  assert.ok(scenes[0].decor);
  const servis = new Set(film.aDire ? Object.keys(objets) : retiens.map(([o]) => o));
  scenes.forEach((s, n) => {
    const l = places(film, n), ou = `scène ${n + 1} : ${s.dit}`;
    assert.ok(l[s.qui]?.la, `${s.qui} parle sans être là, ${ou}`);
    assert.ok(GENS.includes(s.qui) || objets[s.qui].visage, ou);
    if (s.decor) assert.ok(film.decors?.[s.decor] ?? DECORS[s.decor], s.decor);
    for (const [h, p] of [[s.humeur, s.pose], ...Object.values(s.autres ?? {})]) assert.ok((!h || HUMEURS.includes(h)) && (!p || POSES.includes(p)), ou);
    for (const x of Object.keys(s.autres ?? {})) assert.ok(l[x]?.la, `${x} réagit sans être là, ${ou}`);
    for (const [x, p] of Object.entries(s.va ?? {})) {
      servis.add(x);
      assert.ok(GENS.includes(x) || objets[x], `${x} n'existe pas, ${ou}`);
      if (p && objets[x]?.texte) assert.ok(objets[x].texte * p[2] >= 10.5, `${x} écrit trop petit (${(objets[x].texte * p[2]).toFixed(1)}), ${ou}`);
      if (p) assert.ok(p[0] >= 24 && p[0] <= 296 && (p[1] ?? 205) >= 14 && (p[1] ?? 205) <= 205, `${x} hors de la scène, ${ou}`); else assert.ok(places(film, n - 1)[x]?.la, `${x} part sans être là, ${ou}`);
    }
    for (const [dit, voix] of dites(s)) {
      const lu = dire ? [dire(dit)].flat().map((x) => x.t ?? x).join(' ') : voix ?? dit;
      assert.ok(dit.length <= 85, `trop long à lire (${dit.length}) : ${dit}`);
      assert.doesNotMatch(lu, /[√×÷=+²³<>/]|undefined/, `la voix ne sait pas lire : ${dit} → ${lu}`);
    }
    if (s.q) assert.ok(s.q.choix.length >= 2 && s.q.choix.length <= 3 && s.q.choix[s.q.bon] && new Set(s.q.choix).size === s.q.choix.length, ou);
  });
  // Les emojis d'avant 2019 seulement : les vieux téléphones n'ont pas les autres.
  for (const o of Object.keys(objets)) for (const c of o) { const k = c.codePointAt(0); assert.ok(!(k >= 0x1f7e0 && k < 0x1f900) && !(k >= 0x1fa00) && !(k >= 0x1f6fa && k < 0x1f700) && !(k >= 0x1f6d5 && k < 0x1f6e0) && !'🤿🤌🤍🤎🤏🥱🥲🥷🥸🥹🦣🦤🦥🦦🦧🦨🦩🦪🦮🦯🦺🦻🦼🦽🦾🦿🧃🧄🧅🧆🧇🧈🧉🧊🧋🧍🧎🧏'.includes(c), `emoji trop récent ${c}`); }
  assert.equal(retiens.length, 3);
  for (const [o, t] of retiens) assert.ok(objets[o] && t.length <= 100, t);
  for (const o of Object.keys(objets)) assert.ok(servis.has(o), `${o} ne sert à rien`);
});
