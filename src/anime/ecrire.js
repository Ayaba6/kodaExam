// Le format court des cours animés. Un paquet est un long texte ; chaque leçon commence par « == id ».
//   # tableau                     le décor (il vide la scène)
//   [🌿  +  💧  →  🍬 // mot]      ce qu'on voit : images séparées par deux espaces, lignes séparées par //
//   awa*: Phrase dite.            qui parle ; * rit, ! surpris, ? pense, ~ triste ; un objet de la scène peut parler
//   ? *juste / faux               une question, puis « + » si c'est juste et « - » si c'est faux
//   $nom 90x60 = M0 0H9 ; A@3,4   un dessin de la leçon (chemins, étiquettes, couleurs)
//   = objet  phrase               les trois images à retenir
// Une image : un emoji ; « mot » sur une étiquette (r: b: v: j: o: la colorent) ; ~mot sans étiquette ; f:haut|bas une fraction ; (mot) une boule vivante ; $nom un dessin.
import { BLANC, NOIR } from './outils.js';

const VIF = { r: '#ff5a6e', b: '#5b8cff', v: '#3ccf7f', j: '#ffc933', o: '#b98cff', w: BLANC, n: NOIR, m: '#a5682f', g: '#8791a8', p: '#e9b48f', c: '#7fd4ff', k: '#222b45' };
const CARTE = { r: ['#ffdfe3', '#b5152b'], b: ['#dce6ff', '#1c3ac0'], v: ['#d6f5e3', '#0b6b50'], j: ['#fff0b8', '#7a4f00'], o: ['#ecdfff', '#5b22a0'] };
const GENS = ['awa', 'issa', 'prof'], HUMEUR = { '*': 'rit', '!': 'surpris', '?': 'pense', '~': 'triste' }, GESTE = { rit: 'bravo', surpris: 'oups', pense: 'pense', triste: 'repos' };
const net = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mot = (x, y, t, s, c, r = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}" ${r}>${net(t)}</text>`;
const large = (t, s) => [...t].reduce((n, c) => n + (/[ilj.,:;'’|! ]/.test(c) ? 0.34 : /[mwMW→⇔]/.test(c) ? 0.9 : /[A-Z√=+×−≤≥]/.test(c) ? 0.68 : 0.57), 0) * s;
// Une phrase longue tient sur deux lignes ; un calcul reste entier.
function couper(t, s) {
  if (large(t, s) < 176 || !/\p{L}{3}/u.test(t)) return [t];
  const l = t.split(' ');
  let mieux = [t], ecart = Infinity;
  for (let i = 1; i < l.length; i++) { const x = [l.slice(0, i).join(' '), l.slice(i).join(' ')], e = Math.abs(large(x[0], s) - large(x[1], s)); if (e < ecart && !/^[:;!?=+×−]/.test(x[1]) && !/\d \d/.test(`${x[0].at(-1)} ${x[1][0]}`)) { ecart = e; mieux = x; } }
  return mieux;
}
const image = (t) => /^[\p{Extended_Pictographic}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}]+$/u.test(t);

// Sur le tableau, le trait est blanc ; ailleurs, il est foncé.
function dessin(t, craie) {
  return `<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${t.split(' ; ').map((x) => {
    if (x[0] === '<') return x;
    const [, plein, k, d] = x.match(/^(?:([A-Z]):|([a-z]):)?(.*)$/s), c = VIF[plein?.toLowerCase() ?? k ?? (craie ? 'w' : 'n')];
    const e = d.match(/^(.+)@(-?[\d.]+),(-?[\d.]+)(?:,([\d.]+))?$/);
    if (e) return `<g stroke="none">${image(e[1]) ? mot(+e[2], +e[3] + (e[4] ?? 22) * 0.36, e[1], e[4] ?? 22, NOIR) : mot(+e[2], +e[3] + (e[4] ?? 15) * 0.35, e[1], e[4] ?? 15, c)}</g>`;
    const o = d.match(/^o ?(-?[\d.]+),(-?[\d.]+),([\d.]+)(?:,([\d.]+))?$/);
    const peint = plein ? `fill="${c}" stroke="none"` : `stroke="${c}"`;
    return o ? `<ellipse cx="${o[1]}" cy="${o[2]}" rx="${o[3]}" ry="${o[4] ?? o[3]}" ${peint}/>` : `<path d="${d}" ${peint}/>`;
  }).join('')}</g>`;
}

// Un objet : son dessin, sa taille, et son visage s'il parle.
function objet(t, dessins, parle, craie) {
  if (t[0] === '$') { const d = dessins[t.slice(1)]; if (!d) throw new Error(`dessin inconnu ${t}`); return { ...d, svg: dessin(d.svg, craie), visage: parle ? [0, 0, 0.9] : undefined, ton: 1.4 }; }
  if (t[0] === '(' && t.at(-1) === ')') {
    const [, k = 'j', m] = t.slice(1, -1).match(/^(?:([a-z]):)?(.*)$/), w = Math.max(44, large(m, 18) + 18);
    return { w, h: 60, svg: `<rect x="${-w / 2}" y="-29" width="${w}" height="58" rx="17" fill="${VIF[k]}" stroke="${NOIR}" stroke-width="1.5"/>${mot(0, -8, m, 18, 'kn'.includes(k) ? BLANC : NOIR)}`, visage: [0, 9, 0.8], ton: 0.8 + (t.length * 7 + t.codePointAt(1)) % 9 / 10 };
  }
  if (image(t) && !/^[→←↑↓↔]$/.test(t)) { const n = [...new Intl.Segmenter().segment(t)].length, s = parle ? 62 : 44; return { w: n * s * 1.18, h: s * 1.1, svg: mot(0, s * 0.36, t, s, NOIR), visage: parle ? [0, 2, 0.95] : undefined, ton: 1.45, dit: parle }; }
  if (/^[→←↑↓↔]$/.test(t)) {
    const a = { '→': 0, '↔': 0, '↓': 90, '←': 180, '↑': 270 }[t];
    return { w: a % 180 ? 30 : 46, h: a % 180 ? 42 : 28, effet: 'pousse', svg: `<g transform="rotate(${a})" stroke="${NOIR}" stroke-width="1.5" stroke-linejoin="round"><path d="${t === '↔' ? 'M-20 0L-8 -11V-4H8V-11L20 0L8 11V4H-8V11Z' : 'M-18 -4H4V-12L20 0L4 12V4H-18Z'}" fill="#ffc933"/></g>` };
  }
  if (/^[+=×−:≠?!<>≤≥]$/.test(t)) return { w: 22, h: 30, svg: mot(0, 10, t, 30, craie ? BLANC : NOIR, craie ? '' : `stroke="${BLANC}" stroke-width="5" paint-order="stroke"`) };
  if (t.startsWith('f:')) {
    const [a, b] = t.slice(2).split('|'), w = Math.max(large(a, 20), large(b, 20)) + 8, c = craie ? BLANC : NOIR;
    return { w: w + 4, h: 54, texte: 20, svg: `${mot(0, -8, a, 20, c)}<path d="M${-w / 2} 1H${w / 2}" stroke="${c}" stroke-width="2.5"/>${mot(0, 21, b, 20, c)}` };
  }
  if (t[0] === '~') {
    const [, k, m] = t.match(/^~(?:([a-z]):)?(.*)$/), l = couper(m, 22), halo = craie || k === 'w' ? '' : `stroke="${k === 'j' ? NOIR : BLANC}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"`;
    return { w: Math.max(...l.map((x) => large(x, 22))) + 6, h: 32 + 26 * (l.length - 1), texte: 22, svg: l.map((x, i) => mot(0, 8 + 26 * (i - (l.length - 1) / 2), x, 22, k ? VIF[k] : craie ? BLANC : NOIR, halo)).join('') };
  }
  const [, k, m] = t.match(/^(?:([rbvjo]):)?(.*)$/s), l = couper(m, 16), w = Math.max(...l.map((x) => large(x, 16))) + 20, h = 30 + 19 * (l.length - 1), [fond, c] = CARTE[k] ?? [BLANC, NOIR];
  return { w: w + 6, h: h + 4, texte: 16, svg: `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="${fond}" stroke="${c}" stroke-width="1.5"/>${l.map((x, i) => mot(0, 5.6 + 19 * (i - (l.length - 1) / 2), x, 16, c)).join('')}` };
}

// Range les images dans la place libre, à côté de la personne qui parle.
function ranger(lignes, objets, [x0, x1, y0, y1]) {
  // Un dessin et une ligne de texte : côte à côte si le dessin y gagne.
  if (lignes.length === 2 && lignes.every((l) => l.length === 1) && lignes[0][0][0] === '$') {
    const [a, b] = lignes.map(([n]) => objets[n]), dessus = Math.min((x1 - x0) / Math.max(a.w, b.w), (y1 - y0 - 8) / (a.h + b.h)), cote = Math.min((x1 - x0) / (a.w + b.w + 7), (y1 - y0) / a.h);
    if (cote > dessus * 1.08) return ranger([[lignes[0][0], lignes[1][0]]], objets, [x0, x1, y0, y1]);
  }
  const L = x1 - x0, H = y1 - y0, espace = 7, places = {};
  const rangs = lignes.map((l) => l.map((n) => [n, objets[n]])).map((l) => ({ l, w: l.reduce((s, [, o]) => s + o.w, 0) + espace * (l.length - 1), h: Math.max(...l.map(([, o]) => o.h)) }));
  const seul = rangs.length === 1 ? 1.9 : 1.5;
  rangs.forEach((r) => { r.e = Math.min(seul, L / r.w); });
  const total = rangs.reduce((s, r) => s + r.h * r.e, 0) + 8 * (rangs.length - 1), k = Math.min(1, H / total);
  let y = y0 + (H - total * k) / 2;
  for (const r of rangs) {
    const e = r.e * k;
    let x = (x0 + x1) / 2 - (r.w * e) / 2;
    for (const [n, o] of r.l) { places[n] = [Math.round(x + (o.w * e) / 2), Math.round(y + (r.h * e) / 2), Math.round(e * 100) / 100]; x += (o.w + espace) * e; }
    y += r.h * e + 8 * k;
  }
  return places;
}

// Des dessins pour toutes les leçons : ceux que les vieux téléphones n'ont pas en emoji.
const AFRIQUE = 'M-32 -54L-4 -62L26 -52L38 -34L50 -14L68 -14Q62 8 42 26L40 46L18 68L2 72L-8 48L-12 20L-20 6L-46 4L-64 -12L-58 -36Z';
const COMMUNS = {
  afrique: { w: 145, h: 145, svg: `J:${AFRIQUE} ; J:M58 32L66 40L58 60L52 56Z ; ${AFRIQUE}` },
  hache: { w: 60, h: 60, svg: 'M:M-22 22L12 -20L18 -15L-15 27Z ; G:M4 -26Q22 -30 28 -10Q18 -12 8 -6Z ; m:M-22 22L12 -20L18 -15L-15 27Z ; g:M4 -26Q22 -30 28 -10Q18 -12 8 -6Z' },
  goutte: { w: 40, h: 54, svg: 'R:M0 -26C6 -12 18 -2 18 9A18 17 0 0 1 -18 9C-18 -2 -6 -12 0 -26Z' },
  pansement: { w: 60, h: 34, svg: 'P:M-20 -12H20Q30 -12 30 0Q30 12 20 12H-20Q-30 12 -30 0Q-30 -12 -20 -12Z ; W:M-10 -9H10V9H-10Z ; m:M-20 -12H20Q30 -12 30 0Q30 12 20 12H-20Q-30 12 -30 0Q-30 -12 -20 -12Z' },
  bf: { w: 78, h: 54, svg: '<rect x="-36" y="-24" width="72" height="24" fill="#d7263d"/><rect x="-36" width="72" height="24" fill="#0b8f4d"/><path d="M0 -13L3.4 -4.2L12.6 -3.8L5.4 2L7.9 11L0 5.8L-7.9 11L-5.4 2L-12.6 -3.8L-3.4 -4.2Z" fill="#ffc933"/>' },
};

export function lecon(source) {
  const lignes = source.split('\n').map((l) => l.trim()).filter(Boolean), dessins = { ...COMMUNS }, objets = {}, scenes = [], retiens = [];
  const nus = lignes.filter((l) => !/^[$[#?+=-]/.test(l) || /^\$\S+[!?*~]?: /.test(l)).map((l) => l.match(/^(\S+?|\(.*?\))([!?*~])?: (.*)$/));
  const parlent = new Set(nus.map((m) => m?.[1]));
  let decor, neuf = null, scene = [], avant = {}, craie = false;
  const nommer = (ls) => { const vu = {}; return ls.map((l) => l.map((t) => { vu[t] = (vu[t] ?? 0) + 1; const n = `${t}${vu[t] > 1 ? `#${vu[t]}` : ''}${craie ? '' : ' '}`; objets[n] ??= objet(t, dessins, parlent.has(t), craie); return n; })); };
  for (const l of lignes) {
    const d = l.match(/^\$(\S+) (\d+)x(\d+) = (.*)$/);
    if (d) { dessins[d[1]] = { w: +d[2], h: +d[3], svg: d[4] }; continue; }
    if (l[0] === '#') { neuf = l.slice(2); if (neuf !== decor) { decor = neuf; scene = []; craie = decor === 'tableau'; } else neuf = null; continue; }
    if (l[0] === '[') { scene = l === '[]' ? [] : l.slice(1, -1).split(' // ').map((r) => r.trim().split(/ {2,}/)).map((r) => (r[0][0] === '~' ? r.map((x) => (/^(?:[rbvjo]|f):|^[~$(]|^[→←↑↓↔+=×−:≠?!<>≤≥]$/.test(x) || image(x) ? x : `~${x}`)) : r)); continue; }
    if (l.startsWith('? ')) { const c = l.slice(2).split(' / '), bon = c.findIndex((x) => x[0] === '*'); scenes.at(-1).q = { choix: c.map((x) => x.replace(/^\*/, '')), bon, oui: 'Oui, bravo !', non: 'Pas encore. Regarde bien l\'image, puis essaie encore.' }; continue; }
    if (l.startsWith('+ ')) { scenes.at(-1).q.oui = l.slice(2); continue; }
    if (l.startsWith('- ')) { scenes.at(-1).q.non = l.slice(2); continue; }
    if (l.startsWith('= ')) { const [t, ...p] = l.slice(2).split(/ {2,}/), n = `${t} `, garde = craie; objets[n] ??= objet(t, dessins, parlent.has(t), false); craie = garde; retiens.push([n, p.join(' '), Math.max(objets[n].w, objets[n].h) / 2 + 5]); continue; }
    const m = l.match(/^(\S+?|\(.*?\))([!?*~])?: (.*)$/);
    if (!m) throw new Error(`ligne illisible : ${l}`);
    const [, qui, h, dit] = m, humain = GENS.includes(qui), humeur = HUMEUR[h] ?? 'content', noms = nommer(scene);
    const zone = humain ? [decor === 'tableau' ? 98 : 92, decor === 'tableau' ? 306 : 312, decor === 'tableau' ? 22 : 16, decor === 'tableau' ? 142 : 176] : decor === 'tableau' ? [98, 306, 22, 142] : [16, 304, 14, 186];
    const ici = noms.length ? ranger(noms, objets, zone) : {};
    if (humain) ici[qui] = [46];
    const va = { ...Object.fromEntries(Object.keys(avant).filter((x) => !ici[x]).map((x) => [x, null])), ...ici };
    for (const x of Object.keys(va)) if (va[x] && avant[x] && String(va[x]) === String(avant[x])) delete va[x];
    const nom = humain ? qui : `${qui}${craie ? '' : ' '}`;
    scenes.push({ ...(neuf && { decor: neuf }), qui: nom, humeur, pose: GESTE[humeur] ?? (qui === 'prof' ? 'montre' : 'explique'), dit, va });
    avant = ici; neuf = null;
  }
  return { objets, scenes, retiens, aDire: true };
}

// Un paquet de leçons : { id: texte }.
export const paquet = (source) => Object.fromEntries(source.split(/^== /m).slice(1).map((s) => { const i = s.indexOf('\n'); return [s.slice(0, i).trim(), s.slice(i)]; }));
