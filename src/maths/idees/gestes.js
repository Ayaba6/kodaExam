// Les modèles de dessins à toucher que plusieurs matières se partagent.
import { chemin, l, main, nb, r, rond, t } from './traits.js';

// Une petite glissière avec son nom à gauche.
export const rail = (v, min, max, y, nom) => t(8, y + 5, nom, 'petit', 'start') + r(112, y - 4, 188, 8, 'rail') + main(122 + (168 * (v - min)) / (max - min), y);
const lireRail = (x, min, max) => min + ((x - 122) / 168) * (max - min);
export const rails = (a, [a0, a1], b, [b0, b1], limite) => (x, y, d) => (d[1] < limite ? { [a]: lireRail(x, a0, a1) } : { [b]: lireRail(x, b0, b1) });
// Une glissière d'étapes, sans nombres.
export const pas = (k, n, y = 164) => r(30, y - 4, 260, 8, 'rail') + Array.from({ length: n }, (_, i) => rond(38 + (244 * i) / (n - 1), y, 3, 'point')).join('') + main(38 + (244 * k) / (n - 1), y);

// « Touche et découvre » : un dessin, des endroits [nom, x, y, rôle]. Le point rouge va au plus proche du doigt.
export const explorer = (dedans, lieux, { depart = 0, intro, missions, nom = 'endroit du dessin' }) => ({
  depart: { n: depart }, reglages: { n: [0, lieux.length - 1, 1, nom] }, sens: 'libre',
  toucher: (x, y) => ({ n: lieux.reduce((m, [, a, b], i) => (Math.hypot(a - x, b - y) < Math.hypot(lieux[m][1] - x, lieux[m][2] - y) ? i : m), 0) }),
  dessin: ({ n }) => (typeof dedans === 'function' ? dedans(n) : dedans) + lieux.map(([, x, y], i) => (i === n ? '' : rond(x, y, 3.5, 'point'))).join('') + main(lieux[n][1], lieux[n][2]) + t(160, 184, lieux[n][0], 'gras rouge'),
  lire: ({ n }) => `<b>${lieux[n][0]}.</b> ${lieux[n][3]}`,
  intro: intro.map(([d, dire, n]) => ({ d, dire, vers: { n } })),
  missions: missions.map(([dire, n, bravo]) => ({ dire, ok: (v) => v.n === n, bravo })),
});

const duree = (dire) => Math.ceil((0.9 + dire.length * 0.068) * 2) / 2; // le temps de lire la phrase
export const demo = (...l) => l.map(([dire, vers]) => ({ d: duree(dire), dire, vers }));
export const visiter = (dedans, lieux, { intro, ...reste }) => explorer(dedans, lieux, { nom: 'endroit de la carte', depart: reste.missions[0][1] ? 0 : 1, ...reste, intro: intro.map(([dire, n]) => [duree(dire), dire, n]) });
// Des cartes à ranger : cases = [nom, sens], cartes = [ligne 1, ligne 2, rang de la case, bravo]. Le point part de la carte.
export const ranger = (cases, cartes, dire = 'Range cette carte dans la bonne case.') => {
  const w = 304 / cases.length, X = (k) => 8 + w * (k - 0.5);
  return {
    depart: { k: 0 }, reglages: { k: [0, cases.length, 1, 'case choisie'] }, sens: 'libre',
    toucher: (x, y) => ({ k: y < 104 ? 0 : Math.min(cases.length, Math.max(1, Math.ceil((x - 8) / w))) }),
    dessin: ({ k }, m) => { const [a, b, bon] = cartes[m]; return (k ? r(24, 8, 272, 62, k === bon ? 'aire' : 'rougetrait') : r(24, 8, 272, 62, 'rail') + r(24, 8, 272, 62, 'trait')) + t(160, b ? 34 : 45, a, 'gras') + (b ? t(160, 57, b, 'gras') : '') + cases.map(([nom], i) => r(10 + w * i, 112, w - 4, 36, i + 1 === k ? 'f1' : 'case') + t(X(i + 1), 135, nom, i + 1 === k ? 'petit blanc' : 'petit')).join('') + (k ? main(X(k), 168) : l(160, 98, 160, 106, 'tirets') + main(160, 88)); },
    lire: ({ k }) => (k ? `<b>${cases[k - 1][0]}.</b> ${cases[k - 1][1]}` : 'Glisse le point rouge jusqu\'à une case.'),
    intro: demo(['Lis la carte. Puis choisis sa case.', { k: cartes[0][2] === 1 ? 2 : 1 }], ['La phrase du bas dit ce que veut dire la case.', { k: 0 }]),
    missions: cartes.map(([, , bon, bravo]) => ({ dire, ok: ({ k }) => k === bon, bravo })),
  };
};
// De petits dessins, posés autour du point (x, y).
export const homme = (x, y, e = 1, c = 'trait') => `<g transform="translate(${nb(x).replace(',', '.')} ${nb(y).replace(',', '.')}) scale(${e})">${rond(0, -16, 6, c)}${chemin('M0 -10V6M-8 -4L0 -7L8 -4M-7 18L0 6L7 18', c)}</g>`;

export const rouge = (x) => `<tspan class="rouge">${x}</tspan>`;
// La largeur d'un texte à 15 px, pour dessiner sa case.
export const large = (s) => [...s].reduce((n, c) => n + (/[iljI'.,:!|]/.test(c) ? 4.8 : /[ftr ]/.test(c) ? 5.8 : /[mwMW—…]/.test(c) ? 13 : /\p{Lu}/u.test(c) ? 10 : 8.7), 0);
// Une phrase en une, deux ou trois lignes de groupes : [mots, nom, rôle]. Sans nom, le groupe ne se touche pas. Le point est sous le groupe.
export const phrase = (rangs, reste) => {
  const Y = { 1: [58], 2: [14, 82], 3: [4, 56, 108] }[rangs.length], cases = rangs.flatMap((rang, i) => {
    const w = rang.map(([m]) => large(m) + 14), total = w.reduce((a, b) => a + b + 5, -5);
    let x = 160 - total / 2;
    return rang.map(([m, nom, role], k) => { const c = { m, nom, role, x, y: Y[i], w: w[k] }; x += w[k] + 5; return c; });
  }), utiles = cases.filter((c) => c.nom);
  return { ...visiter((n) => cases.map((c) => r(c.x, c.y, c.w, 30, c === utiles[n] ? 'surligne' : c.nom ? 'case' : 'doux') + t(c.x + c.w / 2, c.y + 21, c.m, c === utiles[n] ? 'gras' : '')).join(''), utiles.map((c) => [c.nom, c.x + c.w / 2, c.y + 43, c.role]), { nom: 'groupe de mots', ...reste }), cases };
};
// Une phrase qui change quand on glisse : [titre, lignes de la phrase, explication, dessin].
export const etats = (liste, { intro, missions, nom = 'étape' }) => ({
  depart: { k: missions[0][1] ? 0 : 1 }, reglages: { k: [0, liste.length - 1, 1, nom] }, toucher: (x) => ({ k: ((x - 38) / 244) * (liste.length - 1) }),
  dessin: ({ k }) => { const [titre, lignes, , dessin] = liste[k], y = dessin ? 128 : lignes.length > 1 ? 74 : 86; return t(160, 28, titre, 'gros t1') + (dessin ?? '') + lignes.map((x, i) => t(160, y + 25 * i, x, 'gras')).join('') + pas(k, liste.length, 166); },
  lire: ({ k }) => liste[k][2],
  intro: demo(...intro.map(([dire, k]) => [dire, { k }])), missions: missions.map(([dire, n, bravo]) => ({ dire, ok: ({ k }) => k === n, bravo })),
});
// Deux réglages : a en haut, b en bas. a et b : [nom affiché, combien de choix, nom lu]. Une mission : [consigne, rang de a, rang de b, bravo].
export const deux = (a, b, dessin, lire, { intro, missions }) => ({
  depart: { a: 0, b: 0 }, reglages: { a: [0, a[1] - 1, 1, a[2]], b: [0, b[1] - 1, 1, b[2]] }, toucher: rails('a', [0, a[1] - 1], 'b', [0, b[1] - 1], 154),
  dessin: (v) => dessin(v) + rail(v.a, 0, a[1] - 1, 138, a[0]) + rail(v.b, 0, b[1] - 1, 170, b[0]), lire,
  intro: demo(...intro), missions: missions.map(([dire, x, y, bravo]) => ({ dire, ok: (v) => v.a === x && v.b === y, bravo })),
});
export const titre = (x, y = 28) => t(160, y, x, 'gros t1');
export const enfant = (x, h, nom, c) => r(x - 15, 146 - 22 * h + 18, 30, 22 * h - 18, c) + rond(x, 146 - 22 * h + 8, 9, 'trait') + t(x, 162, nom, 'petit');
