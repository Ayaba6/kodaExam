// Les petits dessins des corrections. Chaque fonction rend un SVG prêt à afficher.
// Encre = ce qui est connu, rouge = ce qu'il faut regarder, vert = le résultat.
const n = (x) => String(+(+x).toFixed(6)).replace('-', '−').replace('.', ',');
export const k = (x) => Math.round(x * 10) / 10; // coordonnées courtes
export const INK = 'var(--ink)', RED = 'var(--red)', OK = 'var(--ok)', SOFT = 'var(--soft)', LINE = 'var(--line)';
export const svg = (l, h, titre, dedans) => `<svg class="fig e-dessin" viewBox="0 0 ${l} ${h}" role="img" aria-label="${titre}">${dedans}</svg>`;
export const texte = (x, y, t, { c = INK, a = 'middle', s = 16, gras } = {}) => `<text x="${k(x)}" y="${k(y)}" text-anchor="${a}" style="fill:${c};font-size:${s}px${gras ? ';font-weight:700' : ''}">${t}</text>`;
export const trait = (x1, y1, x2, y2, c = INK, e = 3, plus = '') => `<path d="M${k(x1)} ${k(y1)}L${k(x2)} ${k(y2)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" ${plus}/>`;
export const boite = (x, y, l, h, t, c = INK, fond = SOFT) => `<rect x="${k(x)}" y="${k(y)}" width="${k(l)}" height="${h}" rx="6" fill="${fond}" stroke="${c}" stroke-width="2.5"/>${texte(x + l / 2, y + h / 2 + 6, t, { c })}`;
export const rond = (x, y, r, c = INK, fond = c) => `<circle cx="${k(x)}" cy="${k(y)}" r="${r}" fill="${fond}" stroke="${c}" stroke-width="2.5"/>`;
export function fleche(x1, y1, x2, y2, c = RED, e = 3) {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${k(x2 - 10 * Math.cos(a + d))} ${k(y2 - 10 * Math.sin(a + d))}`;
  return trait(x1, y1, x2, y2, c, e) + `<path d="M${p(0.5)}L${k(x2)} ${k(y2)}L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// « 500 g → ÷ 1000 → 0,5 kg ». Une ligne par passage : [départ, opération, arrivée, nom].
export const passages = (...lignes) => svg(320, lignes.length * 62, lignes.map((l) => `${l[3] ? l[3] + ' : ' : ''}de ${l[0]} à ${l[2]}, on fait ${l[1]}`).join(' ; '), lignes.map(([a, op, b, nom], i) => {
  const y = i * 62 + 18, g = nom ? 52 : 4, l = nom ? 80 : 104;
  return (nom ? texte(22, y + 24, nom) : '') + boite(g, y, l, 36, a) + fleche(g + l + 6, y + 18, 320 - l - 10, y + 18) + texte((g + l + 316 - l) / 2, y + 8, op, { c: RED }) + boite(316 - l, y, l, 36, b, OK);
}).join(''));

// Divisions successives d'un nombre par 4, 9, 25 ou 49. À droite : ce qui sort de la racine.
export function escalier(N, carres) {
  let r = N;
  const droite = { a: 'end' }, gauche = { a: 'start' }, h = 58 + carres.length * 32;
  const lignes = carres.map((c, i) => { const y = 48 + i * 32, g = texte(74, y, r, droite) + texte(96, y, c, { ...gauche, c: RED }) + fleche(130, y - 5, 164, y - 5, OK, 2) + texte(174, y, `il sort ${Math.sqrt(c)}`, { ...gauche, c: OK }); r /= c; return g; }).join('');
  return svg(250, h, `Divisions de ${N} par ${carres.join(', puis par ')}. Il reste ${r}.`, texte(74, 16, 'nombre', { ...droite, s: 13 }) + texte(96, 16, 'divisé par', { ...gauche, s: 13, c: RED }) + lignes + trait(85, 28, 85, h - 6, INK, 2.5) + texte(74, h - 10, r, { ...droite, gras: true }) + texte(96, h - 10, 'reste sous la racine', { ...gauche, s: 15 }));
}

// Les x d'un côté, les nombres de l'autre.
export const tri = (xs, nombres) => svg(320, 84, `Les x : ${xs.join(' ')}. Les nombres : ${nombres.join(' ')}.`, [[xs, 4, 'Les x'], [nombres, 172, 'Les nombres']].map(([l, x, nom]) => texte(x + 72, 16, nom, { c: RED }) + `<rect x="${x}" y="26" width="144" height="52" rx="8" fill="none" stroke="${INK}" stroke-width="2.5"/>` + l.map((t, i) => boite(x + 8 + i * 66, 34, 62, 36, t)).join('')).join('') + texte(160, 58, '='));

// Une droite graduée. zone = partie coloriée [a, b] (Infinity possible) ; points = [x, 'plein' | 'vide' (nombre exclu) | 'interdit' | 'centre'].
// −1/3 s'écrit en fraction, 0,25 reste à virgule.
const marque = (x) => { for (let q = 1; q < 10; q++) if (Math.abs(x * 100 - Math.round(x * 100)) > 1e-6 && Math.abs(x * q - Math.round(x * q)) < 1e-9) return `${n(Math.round(x * q))}/${q}`; return n(x); };
export function axe(points, zone, legende = '') {
  const xs = [...points.map((p) => p[0]), ...(zone ?? []).filter(Number.isFinite)], e = Math.max(...xs) - Math.min(...xs) || 4, a = Math.min(...xs) - e * 0.3, b = Math.max(...xs) + e * 0.3, X = (x) => 16 + 288 * (x - a) / (b - a);
  const y = legende ? 52 : 26;
  return svg(320, y + 34, `Droite graduée : ${points.map((p) => `${marque(p[0])} ${p[1] === 'interdit' ? 'interdit' : ''}`).join(', ')} ${legende}`, fleche(8, y, 314, y, INK, 2)
    + (zone ? trait(X(Math.max(a, zone[0])), y, zone[1] === Infinity ? 300 : X(zone[1]), y, OK, 8, 'opacity=".55"') : '')
    + (legende ? texte(160, 16, legende, { c: RED, s: 15 }) : '')
    + points.map(([x, t]) => (t === 'interdit' ? trait(X(x) - 8, y - 8, X(x) + 8, y + 8, RED, 4) + trait(X(x) - 8, y + 8, X(x) + 8, y - 8, RED, 4) : t === 'centre' ? rond(X(x), y, 4) : rond(X(x), y, 7, OK, t === 'vide' ? 'var(--paper)' : OK)) + texte(X(x), y + 28, marque(x), { c: t === 'interdit' ? RED : INK })).join(''));
}
// Deux intervalles l'un au-dessus de l'autre, et leur partie commune. Une ligne : [nom, [début, 'plein' | 'vide'], [fin, …]].
export function commun(I, J, [c, d]) {
  const xs = [I, J].flatMap((l) => [l[1][0], l[2][0]]), a = Math.min(...xs), e = Math.max(...xs) - a, X = (x) => 44 + 250 * (x - a) / e;
  return svg(320, 134, `${[I, J].map((l) => `${l[0]} de ${n(l[1][0])} à ${n(l[2][0])}`).join(', ')}, partie commune de ${n(c)} à ${n(d)}`, `<rect x="${k(X(c))}" y="10" width="${k(X(d) - X(c))}" height="94" fill="${OK}" opacity=".22"/>`
    + [I, J].map(([nom, u, v], i) => { const y = 32 + i * 34; return texte(16, y + 6, nom, { c: RED }) + trait(X(u[0]), y, X(v[0]), y, INK, 5) + [u, v].map(([x, t]) => rond(X(x), y, 7, INK, t === 'vide' ? 'var(--paper)' : INK)).join(''); }).join('')
    + fleche(8, 104, 314, 104, INK, 2) + [...new Set(xs)].map((x) => trait(X(x), 99, X(x), 109, INK, 2) + texte(X(x), 128, n(x), { c: x === c || x === d ? OK : INK, s: 15 })).join(''));
}
// Le signe de ax + b de chaque côté de la valeur r où il vaut 0.
export const signes = (r, plusADroite) => svg(320, 82, `${plusADroite ? 'Négatif' : 'Positif'} avant ${marque(r)}, ${plusADroite ? 'positif' : 'négatif'} après`, [[74, !plusADroite], [246, plusADroite]].map(([x, p]) => texte(x, 24, p ? 'positif +' : 'négatif −', { c: p ? OK : RED, gras: true })).join('') + fleche(8, 46, 314, 46, INK, 2) + trait(160, 8, 160, 54, INK, 2.5) + rond(160, 46, 5) + texte(160, 76, marque(r)));

// Deux points à la même distance d'un centre.
export function distances(centre, d) {
  const X = [40, 160, 280];
  return svg(320, 78, `${n(centre - d)} et ${n(centre + d)} sont à la distance ${n(d)} de ${n(centre)}`, trait(10, 44, 310, 44, INK, 2) + fleche(154, 24, 44, 24) + fleche(166, 24, 276, 24) + texte(100, 16, n(d), { c: RED }) + texte(220, 16, n(d), { c: RED }) + rond(160, 44, 4) + rond(40, 44, 7, OK) + rond(280, 44, 7, OK) + [centre - d, centre, centre + d].map((v, i) => texte(X[i], 72, n(v))).join(''));
}

// Table de multiplication de deux parenthèses.
export const produit = (h, g, c) => svg(320, 122, `Produit case par case : ${c.join(' ; ')}`, h.map((t, i) => texte(140 + i * 116, 22, t, { c: RED })).join('') + g.map((t, j) => texte(44, 60 + j * 44, t, { c: RED })).join('') + texte(44, 22, '×') + c.map((t, i) => boite(84 + (i % 2) * 116, 34 + Math.floor(i / 2) * 44, 112, 40, t)).join(''));

// Petit arc qui marque un angle de sommet S, entre les côtés SA et SB.
function arc(S, A, B) {
  const p = ([x, y]) => { const d = Math.hypot(x - S[0], y - S[1]); return `${k(S[0] + 28 * (x - S[0]) / d)} ${k(S[1] + 28 * (y - S[1]) / d)}`; };
  const sens = (A[0] - S[0]) * (B[1] - S[1]) - (A[1] - S[1]) * (B[0] - S[0]) > 0 ? 1 : 0;
  return `M${p(A)}A28 28 0 0 ${sens} ${p(B)}`;
}
// Triangle rectangle. noms = [angle droit, haut, droite] ; vif = côtés en rouge ; cotes = textes ; angle = sommet marqué.
export function rectangle({ noms = ['A', 'B', 'C'], vif = [], cotes = {}, angle }) {
  const c = (i, j) => [noms[i] + noms[j], noms[j] + noms[i]];
  // Quand deux côtés sont connus, le dessin garde les bonnes proportions.
  const nb = (i, j) => parseFloat(String(cotes[noms[i] + noms[j]] ?? cotes[noms[j] + noms[i]] ?? '').replace(',', '.'));
  const hyp = nb(1, 2), v = nb(0, 1) || Math.sqrt(hyp ** 2 - nb(0, 2) ** 2), w = nb(0, 2) || Math.sqrt(hyp ** 2 - nb(0, 1) ** 2), e = v && w ? Math.min(112 / v, 200 / w) : 0;
  const H = e ? Math.max(50, v * e) : 112, L = e ? Math.max(60, w * e) : 200, y0 = 140 - H;
  const P = { [noms[0]]: [60, 140], [noms[1]]: [60, y0], [noms[2]]: [60 + L, 140] };
  const lire = (o, l) => l.map((x) => o[x]).find((x) => x !== undefined) ?? '', rouge = (l) => l.some((x) => vif.includes(x));
  const cote = (l, i, j, x, y, a) => { const [p, q] = [P[noms[i]], P[noms[j]]], r = rouge(l); return trait(...p, ...q, r ? RED : INK, r ? 6 : 3) + texte(x, y, lire(cotes, l), { c: r ? RED : INK, a, s: a === 'end' && String(lire(cotes, l)).length > 7 ? 13 : 15 }); };

  return svg(320, 176, `Triangle ${noms.join('')} rectangle en ${noms[0]}. À regarder : ${vif.join(', ') || 'l\'angle droit'}`, `<path d="M60 124h16v16" fill="none" stroke="${INK}" stroke-width="2"/>`
    + cote(c(0, 1), 0, 1, 54, 144 - H / 2, 'end') + cote(c(0, 2), 0, 2, 60 + L / 2, 160, 'middle') + cote(c(1, 2), 1, 2, 72 + L / 2, 134 - H / 2, 'start')
    + (angle ? `<path d="${arc(P[angle], P[noms[0]], P[angle === noms[1] ? noms[2] : noms[1]])}" fill="none" stroke="${RED}" stroke-width="3"/>` : '')
    + texte(46, 156, noms[0]) + texte(60, y0 - 10, noms[1]) + texte(74 + L, 150, noms[2]));
}

// Thalès : petit triangle en rouge, grand en encre.
export const thales = (L = {}) => svg(320, 190, 'Le petit triangle AMN est dans le grand triangle ABC', `<path d="M150 22L40 168H270Z" fill="none" stroke="${INK}" stroke-width="3"/><path d="M150 22L95 95H210Z" fill="${SOFT}" stroke="${RED}" stroke-width="4"/>` + texte(150, 16, 'A') + texte(82, 98, 'M', { c: RED }) + texte(224, 98, 'N', { c: RED }) + texte(26, 178, 'B') + texte(284, 178, 'C') + texte(152, 114, L.MN ?? '', { c: RED, s: 15 }) + texte(155, 186, L.BC ?? '', { s: 15 }));

// Cercle. genre = 'centre' (angle AOB), 'inscrit' (angle AMB), 'deux', 'jumeaux' (AMB et ANB) ou 'diametre'.
export function cercle(genre, t = {}) {
  const O = [160, 96], A = [100, 146], B = [220, 146], M = [180, 20], N = [112, 34], v = (p, q, r, c) => `<path d="M${p}L${q}L${r}" fill="none" stroke="${c}" stroke-width="3.5"/>`;
  const fond = rond(160, 96, 78, INK, SOFT);
  if (genre === 'diametre') return svg(320, 186, 'AB est un diamètre : l\'angle en M est droit', fond + `<path d="M82 96H238L190 24Z" fill="none" stroke="${INK}" stroke-width="3"/><path d="M177 32l8 12 13-8" fill="none" stroke="${RED}" stroke-width="3"/>` + texte(68, 102, 'A') + texte(252, 102, 'B') + texte(196, 17, 'M') + texte(178, 62, '90°', { c: RED }) + rond(160, 96, 3));
  return svg(320, 186, 'Cercle de centre O, angles qui interceptent l\'arc AB', fond + `<path d="M${A}A78 78 0 0 0 ${B}" fill="none" stroke="${OK}" stroke-width="7"/>`
    + (genre !== 'inscrit' && genre !== 'jumeaux' ? v(A, O, B, genre === 'deux' ? INK : RED) : '') + (genre !== 'centre' ? v(A, M, B, RED) : '') + (genre === 'jumeaux' ? v(A, N, B, INK) : '')
    + rond(...O, 3) + (genre === 'jumeaux' ? '' : texte(160, 86, 'O', { s: 14 })) + texte(84, 160, 'A') + texte(236, 160, 'B') + (genre !== 'centre' ? texte(186, 14, 'M', { c: RED }) : '') + (genre === 'jumeaux' ? texte(100, 28, 'N') : '')
    + (t.centre ? texte(160, 124, t.centre, { s: 15 }) : '') + (t.inscrit ? texte(174, 64, t.inscrit, { c: RED, s: 15 }) : ''));
}

// Solides : pyramide, cône, ou pyramide coupée.
export const pyramide = (c, h) => svg(320, 180, `Pyramide à base carrée de côté ${c}, de hauteur ${h}`, `<path d="M70 150H200L250 114H120Z" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M160 16L70 150M160 16L200 150M160 16L250 114M160 16L120 114" fill="none" stroke="${INK}" stroke-width="2.5"/>` + trait(160, 16, 160, 132, RED, 3, 'stroke-dasharray="6 5"') + texte(168, 104, h, { c: RED, a: 'start' }) + texte(135, 172, c));
// Pyramide SABCD, O au centre de la base. vif : le triangle AOS en rouge.
export const pyramideNommee = (vif, O = 'O') => svg(320, 196, `Pyramide SABCD à base carrée, ${O} est le centre de la base et [S${O}] la hauteur`, `<path d="M60 160H210L264 112H114Z" fill="${SOFT}"/>` + trait(60, 160, 210, 160) + trait(210, 160, 264, 112) + [[60, 160, 114, 112], [114, 112, 264, 112], [60, 160, 264, 112], [114, 112, 210, 160], [162, 20, 114, 112]].map((l) => trait(...l, INK, 1.5, 'stroke-dasharray="5 4"')).join('') + trait(162, 20, 210, 160) + trait(162, 20, 264, 112) + trait(162, 20, 60, 160, vif ? RED : INK, vif ? 5 : 3) + trait(162, 20, 162, 136, vif ? RED : INK, vif ? 5 : 2, vif ? '' : 'stroke-dasharray="5 4"') + (vif ? trait(60, 160, 162, 136, RED, 5) : '') + texte(162, 14, 'S') + texte(46, 172, 'A') + texte(214, 180, 'B') + texte(278, 116, 'C') + texte(102, 108, 'D') + texte(172, 156, O));
export const cone = (r, h) => svg(320, 180, `Cône de rayon ${r}, de hauteur ${h}`, `<ellipse cx="160" cy="138" rx="90" ry="22" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M70 138L160 14L250 138" fill="none" stroke="${INK}" stroke-width="3"/>` + trait(160, 14, 160, 138, RED, 3, 'stroke-dasharray="6 5"') + trait(160, 138, 250, 138, OK, 4) + texte(152, 90, h, { c: RED, a: 'end' }) + texte(204, 153, r, { c: OK, s: 15 }));
export const coupe = (p, g, r = Math.min(0.8, Math.max(0.25, parseFloat(p) / parseFloat(g) || 0.5))) => svg(320, 176, `Petite pyramide de hauteur ${p}, dans une grande de hauteur ${g}`, `<path d="M150 14L60 150H240Z" fill="none" stroke="${INK}" stroke-width="3"/><path d="M150 14L${k(150 - 90 * r)} ${k(14 + 136 * r)}H${k(150 + 90 * r)}Z" fill="${SOFT}" stroke="${RED}" stroke-width="4"/>` + fleche(40, 14, 40, 150, INK, 2) + texte(30, 166, g, { s: 14 }) + fleche(262, 14, 262, 14 + 136 * r, RED, 2) + texte(270, 19 + 68 * r, p, { c: RED, a: 'start', s: 14 }));

// Repère : points {A: [x, y]}, segments [['A', 'B', couleur?]], droites [[a, b, couleur?]].
export function repere(points, segments = [], droites = [], { marches, cercle: rayon } = {}) {
  const bords = rayon ? [-1, 1].map((s) => [rayon[0] + s * rayon[2], rayon[1] + s * rayon[2]]) : [];
  const P = Object.values(points), xs = [0, ...[...P, ...bords].map((p) => p[0])], ys = [0, ...[...P, ...bords].map((p) => p[1]), ...droites.map((d) => d[1])], y0 = Math.min(-2, ...ys) - 1, y1 = Math.max(2, ...ys) + 1;
  let x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1;
  const u = Math.min(300 / (x1 - x0), 210 / (y1 - y0), 34), l = 320, h = u * (y1 - y0) + 20, reste = (300 / u - (x1 - x0)) / 2, m = 10;
  x0 -= reste; x1 += reste; // le quadrillage prend toute la largeur
  const X = (x) => m + u * (x - x0), Y = (y) => 10 + u * (y1 - y);
  const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length;
  let g = '';
  if (u >= 9) { for (let i = Math.ceil(x0); i <= x1; i++) g += trait(X(i), Y(y0), X(i), Y(y1), LINE, 1); for (let j = Math.ceil(y0); j <= y1; j++) g += trait(X(x0), Y(j), X(x1), Y(j), LINE, 1); }
  g += fleche(X(x0), Y(0), X(x1), Y(0), INK, 1.5) + fleche(X(0), Y(y0), X(0), Y(y1), INK, 1.5);
  // Une droite est coupée aux bords du dessin.
  for (const [a, b, c = RED] of droites) { const bouts = [[x0, a * x0 + b], [x1, a * x1 + b], ...(a ? [[(y0 - b) / a, y0], [(y1 - b) / a, y1]] : [])].filter(([x, y]) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9).sort((s, t) => s[0] - t[0]); if (bouts.length > 1) g += trait(X(bouts[0][0]), Y(bouts[0][1]), X(bouts.at(-1)[0]), Y(bouts.at(-1)[1]), c, 3); }
  if (marches) { const [p, q] = marches.map((s) => points[s]); g += trait(X(p[0]), Y(p[1]), X(q[0]), Y(p[1]), OK, 3, 'stroke-dasharray="5 4"') + trait(X(q[0]), Y(p[1]), X(q[0]), Y(q[1]), OK, 3, 'stroke-dasharray="5 4"'); }
  if (rayon) g += rond(X(rayon[0]), Y(rayon[1]), k(u * rayon[2]), OK, 'none');
  for (const [p, q, c = INK, pointe] of segments) g += (pointe ? fleche : trait)(X(points[p][0]), Y(points[p][1]), X(points[q][0]), Y(points[q][1]), c, 3);
  for (const [nom, [x, y]] of Object.entries(points)) {
    // La lettre se met loin des traits : hors de la figure, ou à côté de la droite.
    const plat = P.length < 3 || Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) < 1e-9;
    const seul = plat || droites.length, ecart = (l) => l[0] * x + l[1] - y, proche = [...droites].sort((s, t) => Math.abs(ecart(s)) - Math.abs(ecart(t)))[0];
    let a = proche ? proche[0] : P.length > 1 ? (P[1][1] - P[0][1]) * (P[1][0] - P[0][0]) : 1;
    if (proche && ecart(proche) > 1e-6) a = -a; // point sous la droite : la lettre passe de l'autre côté
    const d = seul ? (a > 0 ? -13 : 13) : x < cx ? -13 : 13, v = seul ? -8 : y < cy ? 18 : -8;
    g += texte(X(x) + d, Math.min(h - 3, Math.max(16, Y(y) + v)), nom, { gras: true }).replace('style="', 'stroke="var(--paper)" stroke-width="4" paint-order="stroke" style="');
  }
  for (const [x, y] of P) g += rond(X(x), Y(y), 4, RED);
  return svg(k(l), k(h), `Repère avec ${Object.entries(points).map(([a, [x, y]]) => `${a} (${n(x)} ; ${n(y)})`).join(', ')}`, g);
}
// Position de deux droites, ou sens d'une droite, sans calcul.
export const pente = (monte) => svg(320, 110, monte ? 'La droite monte' : 'La droite descend', fleche(60, 95, 260, 95, INK, 2) + fleche(70, 105, 70, 8, INK, 2) + (monte ? fleche(84, 82, 236, 20) : fleche(84, 20, 236, 82)));
export const positions = (vif) => svg(320, 96, 'Droites parallèles, perpendiculaires, sécantes', [['parallèles', [[8, 60, 70, 20], [24, 72, 86, 32]]], ['perpendiculaires', [[20, 20, 72, 72], [72, 20, 20, 72]]], ['sécantes', [[8, 60, 86, 30], [30, 72, 60, 14]]]].map(([nom, l], i) => l.map((t) => trait(t[0] + i * 110, t[1], t[2] + i * 110, t[3], i === vif ? RED : INK, i === vif ? 4 : 2)).join('') + texte(48 + i * 110, 92, nom, { c: i === vif ? RED : INK, s: 13 })).join(''));

// Achats : [nom, cahiers, stylos, total].
export const achats = (lignes) => svg(320, lignes.length * 58, lignes.map((l) => `${l[0]} : ${l[1]} cahiers, ${l[2]} stylos, ${l[3]} francs`).join(' ; '), lignes.map(([nom, c, s, t], i) => {
  const y = i * 58 + 8, pas = Math.min(24, 180 / (c + s));
  return texte(2, y + 26, nom, { a: 'start', s: 15 }) + Array.from({ length: c }, (_, j) => `<rect x="${k(48 + j * pas)}" y="${y + 6}" width="${k(pas - 5)}" height="28" rx="2" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>`).join('') + Array.from({ length: s }, (_, j) => trait(48 + (c + j) * pas + pas / 2, y + 8, 48 + (c + j) * pas + pas / 2, y + 32, RED, 4)).join('') + texte(318, y + 26, `= ${t} F`, { a: 'end', s: 15 });
}).join(''));

// Diagramme en barres : effectif de chaque valeur, une barre en rouge.
export function barres(valeurs, eff, vif = [], legende = '') {
  const l = 300 / valeurs.length, m = Math.max(...eff);
  return svg(320, 134, `${legende} ${valeurs.map((v, i) => `${v} : ${eff[i]}`).join(', ')}`, valeurs.map((v, i) => { const h = 84 * eff[i] / m, c = vif.includes(i) ? RED : INK; return `<rect x="${k(14 + i * l)}" y="${k(106 - h)}" width="${k(l - 10)}" height="${k(h)}" fill="${SOFT}" stroke="${c}" stroke-width="3"/>` + texte(10 + i * l + l / 2, 100 - h, eff[i], { c, s: 14 }) + texte(10 + i * l + l / 2, 126, v, { s: l <= 50 && valeurs.some((x) => `${x}`.length > 6) ? 12 : l < 50 ? 14 : 15 }); }).join(''));
}
// Un bâton et un arbre, avec leurs ombres qui partent du même point S.
export const ombre = (baton, petite, grande) => svg(320, 196, `Le bâton AB de ${baton} a une ombre SA de ${petite}. L'arbre CD a une ombre SC de ${grande}.`, trait(30, 140, 270, 20, INK, 2, 'stroke-dasharray="6 5"') + trait(30, 140, 270, 140) + trait(110, 140, 110, 100, RED, 6) + trait(270, 140, 270, 20, OK, 7) + texte(18, 146, 'S') + texte(110, 160, 'A') + texte(104, 90, 'B') + texte(284, 156, 'C') + texte(286, 24, 'D') + texte(118, 126, baton, { a: 'start', c: RED, s: 15 }) + texte(260, 90, '?', { a: 'end', c: OK }) + texte(64, 160, petite, { s: 15 }) + trait(30, 170, 270, 170, INK, 1.5) + texte(150, 188, `ombre de l'arbre : ${grande}`, { s: 15 }));
// Une partie d'un total, dessinée avec des cases.
export function cases(partie, total) {
  const par = total > 25 ? 25 : total > 20 ? 25 : 20, c = 312 / par, lignes = Math.ceil(total / par);
  return svg(320, k(lignes * (c + 3) + 6), `${partie} cases coloriées sur ${total}`, Array.from({ length: total }, (_, i) => `<rect x="${k(4 + (i % par) * c)}" y="${k(4 + Math.floor(i / par) * (c + 3))}" width="${k(c - 2)}" height="${k(c - 2)}" rx="2" fill="${i < partie ? RED : SOFT}" stroke="${INK}" stroke-width="1.5"/>`).join(''));
}
// Deux quantités comparées par la longueur des barres.
export const comparer = (a, b) => svg(320, 104, `${a[0]} : ${a[2]} ; ${b[0]} : ${b[2]}`, [a, b].map(([nom, v, t], i) => { const petit = v <= Math.min(a[1], b[1]), y = i * 52; return texte(4, y + 14, `${nom} : ${t}`, { a: 'start', c: petit ? OK : INK, s: 15 }) + `<rect x="4" y="${y + 20}" width="${k(310 * v / Math.max(a[1], b[1]))}" height="20" rx="3" fill="${SOFT}" stroke="${petit ? OK : INK}" stroke-width="3"/>`; }).join(''));

/* Physique-chimie */
// Le triangle des formules : haut = gauche × droite. On cache avec le doigt ce qu'on cherche.
export const formule = (haut, gauche, droite, cherche) => {
  const c = (x) => (x === cherche ? RED : INK), cache = (x, y, s) => (s === cherche ? `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${RED}" stroke-width="3"/>` : '');
  return svg(320, 134, `Triangle de formule : ${haut} en haut, ${gauche} et ${droite} en bas. On cherche ${cherche}.`, `<path d="M90 8L20 124H160Z" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M55 66H125M90 66V124" stroke="${INK}" stroke-width="2.5"/>` + texte(90, 54, haut, { c: c(haut), s: 19 }) + texte(66, 104, gauche, { c: c(gauche), s: 19 }) + texte(114, 104, droite, { c: c(droite), s: 19 }) + cache(90, 48, haut) + cache(66, 98, gauche) + cache(114, 98, droite)
    + texte(180, 50, `Cache ${cherche} :`, { a: 'start', s: 15 }) + texte(180, 80, cherche === haut ? `${haut} = ${gauche} × ${droite}` : `${cherche} = ${haut} / ${cherche === gauche ? droite : gauche}`, { a: 'start', c: RED, s: 18 }));
};
export const poids = (m, P) => svg(320, 130, `Objet de masse ${m}, attiré vers le bas par son poids ${P}`, trait(40, 122, 280, 122, INK, 3) + boite(120, 10, 80, 44, m) + fleche(160, 56, 160, 114) + texte(172, 92, `Poids ${P}`, { c: RED, a: 'start' }));
export const tirer = (F, d) => svg(320, 104, `Une force de ${F} tire une charrette sur ${d}`, trait(8, 72, 312, 72, INK, 3) + boite(24, 26, 74, 32, '') + rond(42, 63, 8, INK, SOFT) + rond(80, 63, 8, INK, SOFT) + fleche(100, 42, 178, 42) + texte(140, 32, F, { c: RED }) + fleche(24, 90, 296, 90, OK, 2) + texte(230, 64, d, { c: OK }));
export const puits = (F, h) => svg(320, 150, `Un seau remonte de ${h} avec une force de ${F}`, `<path d="M120 30V140H200V30" fill="none" stroke="${INK}" stroke-width="3"/>` + boite(142, 104, 36, 28, '') + fleche(160, 102, 160, 40) + texte(212, 74, F, { c: RED, a: 'start' }) + fleche(100, 138, 100, 32, OK, 2) + texte(90, 90, h, { c: OK, a: 'end' }));
export const circuit = (serie, a, b) => svg(320, 130, `${a} et ${b} ${serie ? 'en série : un seul chemin' : 'en dérivation : deux chemins'}`, serie
  ? `<path d="M40 40H280V110H40Z" fill="none" stroke="${INK}" stroke-width="3"/>` + boite(66, 24, 80, 32, a, INK, 'var(--paper)') + boite(174, 24, 80, 32, b, INK, 'var(--paper)') + `<circle cx="160" cy="110" r="16" fill="var(--paper)" stroke="${INK}" stroke-width="3"/>` + texte(160, 116, 'G') + fleche(148, 40, 171, 40)
  : `<path d="M70 26H250V76H70ZM40 51H70M250 51H280V112H40V51" fill="none" stroke="${INK}" stroke-width="3"/>` + boite(115, 10, 90, 32, a, INK, 'var(--paper)') + boite(115, 60, 90, 32, b, INK, 'var(--paper)') + `<circle cx="160" cy="112" r="15" fill="var(--paper)" stroke="${INK}" stroke-width="3"/>` + texte(160, 118, 'G') + fleche(74, 26, 104, 26) + fleche(74, 76, 104, 76));
export const lentille = (f) => svg(320, 124, `Lentille convergente, distance focale ${f}`, trait(8, 60, 312, 60, INK, 1.5) + fleche(130, 60, 130, 8, INK, 3) + fleche(130, 60, 130, 112, INK, 3) + trait(14, 26, 130, 26, RED) + trait(14, 94, 130, 94, RED) + trait(130, 26, 290, 82, RED) + trait(130, 94, 290, 38, RED) + rond(227, 60, 4, OK) + texte(118, 78, 'O') + texte(227, 48, 'F′', { c: OK }) + fleche(132, 104, 225, 104, OK, 2) + texte(184, 122, f, { c: OK, s: 15 }));
export const agrandir = (o, i) => svg(320, 140, `Objet de ${o} cm, image de ${i} cm`, fleche(80, 116, 80, 116 - 104 * o / i, INK, 4) + fleche(220, 116, 220, 12, RED, 4) + texte(80, 134, `objet : ${o} cm`, { s: 15 }) + texte(220, 134, `image : ${i} cm`, { s: 15, c: RED }));
// Les atomes comptés des deux côtés : [symbole, à gauche, à droite].
export function atomes(lignes) {
  let y = 26, g = texte(98, 14, 'À gauche', { s: 14 }) + texte(244, 14, 'À droite', { s: 14 });
  for (const [e, a, b] of lignes) {
    const h = Math.ceil(Math.max(a, b) / 9) * 14 + 6, ok = a === b, pts = (nb, x) => Array.from({ length: nb }, (_, i) => rond(x + (i % 9) * 14, y + 7 + Math.floor(i / 9) * 14, 5, ok ? OK : RED)).join('');
    g += texte(12, y + 13, e, { gras: true }) + pts(a, 36) + pts(b, 184); y += h + 6;
  }
  return svg(320, y, lignes.map(([e, a, b]) => `${e} : ${a} à gauche, ${b} à droite`).join(' ; '), g + trait(168, 20, 168, y - 6, LINE, 2));
}
// Deux droites qui se croisent : même prix pour x = valeur.
export const croisement = (x, unite) => svg(320, 150, `Les deux prix sont égaux pour ${n(x)} ${unite}`, fleche(36, 124, 310, 124, INK, 2) + fleche(40, 130, 40, 6, INK, 2) + trait(40, 124, 270, 14, RED) + trait(40, 88, 280, 40, INK) + trait(169, 68, 169, 124, OK, 2, 'stroke-dasharray="5 4"') + rond(169.4, 62.1, 6, OK) + texte(284, 18, 'A', { c: RED }) + texte(294, 46, 'B') + texte(169, 144, `${n(x)} ${unite}`, { c: OK }) + texte(48, 16, 'prix', { a: 'start', s: 14 }));

/* Physique-chimie, suite */
// Poulie fixe : F = P. Poulie mobile : deux brins portent la charge, F = P / 2.
export const poulie = (mobile, F, P) => mobile
  ? svg(320, 176, `Poulie mobile : on tire vers le haut avec ${F}, la charge pèse ${P}`, trait(60, 8, 220, 8, INK, 5) + trait(100, 8, 100, 78) + rond(130, 78, 30, INK, SOFT) + trait(160, 78, 160, 60) + fleche(160, 60, 160, 18) + texte(172, 42, F, { c: RED, a: 'start' }) + trait(130, 78, 130, 118) + boite(100, 118, 60, 26, '') + fleche(130, 146, 130, 172, OK) + texte(172, 164, P, { c: OK, a: 'start' }))
  : svg(320, 176, `Poulie fixe : on tire vers le bas avec ${F}, la charge pèse ${P}`, trait(60, 8, 220, 8, INK, 5) + trait(140, 8, 140, 44) + rond(140, 44, 30, INK, SOFT) + trait(110, 44, 110, 100) + boite(82, 100, 56, 30, '') + fleche(110, 132, 110, 168, OK) + texte(98, 158, P, { c: OK, a: 'end' }) + trait(170, 44, 170, 90) + fleche(170, 90, 170, 134) + texte(182, 120, F, { c: RED, a: 'start' }));
export const treuil = (r, L, F, P) => svg(320, 180, `Treuil : tambour de rayon ${r}, manivelle de ${L}. Force ${F}, charge ${P}`, rond(130, 70, 34, INK, SOFT) + trait(130, 70, 130, 36, OK, 3) + texte(120, 26, r, { c: OK, a: 'end' }) + trait(130, 70, 236, 70, INK, 6) + rond(236, 70, 6) + texte(186, 58, L, { s: 15 }) + fleche(236, 80, 236, 128) + texte(248, 120, F, { c: RED, a: 'start' }) + trait(96, 70, 96, 122) + boite(70, 122, 52, 28, '') + fleche(134, 122, 134, 158, OK) + texte(144, 154, P, { c: OK, a: 'start' }));
// Un objet qui roule, ou un objet en hauteur.
export const roule = (m, v) => svg(320, 96, `Un objet de ${m} se déplace à ${v}`, trait(8, 84, 312, 84, INK, 3) + boite(40, 30, 96, 36, m) + rond(62, 74, 9, INK, SOFT) + rond(114, 74, 9, INK, SOFT) + fleche(144, 48, 224, 48) + texte(232, 54, v, { c: RED, a: 'start' }));
export const hauteur = (m, h) => svg(320, 140, `Un objet de ${m} à une hauteur de ${h}`, trait(30, 132, 290, 132, INK, 3) + boite(80, 8, 90, 34, m) + trait(125, 46, 125, 128, INK, 2, 'stroke-dasharray="6 5"') + fleche(200, 128, 200, 26, OK, 2.5) + texte(212, 84, h, { c: OK, a: 'start' }));
// Énergie reçue = énergie utile + énergie perdue. part = rendement entre 0 et 1.
export const rendement = (part, utile = 'utile') => { const l = 300 * part, t = `${n(part * 100)} %`; return svg(320, 104, `Sur toute l'énergie reçue, ${t} est utile, le reste est perdu`, texte(10, 14, 'Énergie reçue : 100 %', { a: 'start', s: 15 }) + `<rect x="10" y="22" width="300" height="22" rx="3" fill="${SOFT}" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="54" width="${k(l)}" height="22" rx="3" fill="${SOFT}" stroke="${OK}" stroke-width="3"/><rect x="${k(10 + l)}" y="54" width="${k(300 - l)}" height="22" rx="3" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>` + texte(10, 98, `${utile} : ${t}`, { a: 'start', c: OK, s: 15 }) + texte(310, 98, 'perdue', { a: 'end', c: RED, s: 15 })); };
// Un temps du moteur : 1 admission, 2 compression, 3 explosion, 4 échappement.
export function piston(temps) {
  const bas = temps === 1 || temps === 3, y = bas ? 104 : 66, nom = ['Admission', 'Compression', 'Explosion', 'Échappement'][temps - 1];
  const soupape = (x, ouverte) => trait(x, ouverte ? 24 : 12, x, ouverte ? 46 : 34, ouverte ? RED : INK, 3) + trait(x - 12, ouverte ? 46 : 34, x + 12, ouverte ? 46 : 34, ouverte ? RED : INK, 5);
  return svg(320, 190, `Temps ${temps} : ${nom}. Le piston ${bas ? 'descend' : 'monte'}.`, `<path d="M60 170V32H150V170" fill="none" stroke="${INK}" stroke-width="4"/><rect x="63" y="${y}" width="84" height="30" rx="3" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>` + trait(105, y + 30, 105, 184, INK, 5) + soupape(82, temps === 1) + soupape(128, temps === 4)
    + (temps === 3 ? `<path d="M105 38l5 11 12-4-6 11 9 8-12 1-2 12-7-10-11 5 4-12-9-7 12-2z" fill="${RED}"/>` : '') + (bas ? fleche(180, 70, 180, 130) : fleche(180, 130, 180, 70)) + texte(200, 74, `Temps ${temps}`, { a: 'start', gras: true }) + texte(200, 98, nom, { a: 'start', c: RED }) + texte(200, 122, bas ? 'Il descend' : 'Il monte', { a: 'start', s: 14 }));
}
// L'aiguille d'un ampèremètre : elle montre a divisions sur N.
export const cadran = (a, N, calibre) => { const t = Math.PI * (1 - a / N), p = (r, u) => [160 + r * Math.cos(u), 128 - r * Math.sin(u)]; return svg(320, 150, `L'aiguille montre ${a} divisions sur ${N}, calibre ${calibre}`, `<path d="M60 128A100 100 0 0 1 260 128Z" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>` + Array.from({ length: 11 }, (_, i) => trait(...p(88, Math.PI * i / 10), ...p(98, Math.PI * i / 10), INK, 2)).join('') + fleche(160, 128, ...p(80, t)) + rond(160, 128, 5) + texte(46, 132, '0') + texte(278, 132, N) + texte(160, 146, `calibre ${calibre}`, { s: 15 })); };
export const thermometre = (a, b) => { const Y = (t) => 128 - t * 1.1, ecart = Math.max(0, 20 - (Y(a) - Y(b))) / 2; return svg(320, 160, `L'eau passe de ${a} °C à ${b} °C`, `<rect x="92" y="8" width="16" height="126" rx="8" fill="${SOFT}" stroke="${INK}" stroke-width="2.5"/>` + rond(100, 142, 14, INK, RED) + trait(100, 136, 100, Y(b), RED, 7) + trait(110, Y(a), 126, Y(a), INK, 2) + trait(110, Y(b), 126, Y(b), RED, 2) + texte(132, Y(a) + 6 + ecart, `${a} °C au départ`, { a: 'start' }) + texte(132, Y(b) + 6 - ecart, `${b} °C à la fin`, { a: 'start', c: RED }) + fleche(76, Y(a), 76, Y(b), OK, 3) + texte(66, (Y(a) + Y(b)) / 2 + 6, `+ ${b - a}`, { a: 'end', c: OK })); };
// Miroir plan : a = angle entre le rayon et le miroir, en degrés.
export function miroir(a) {
  const u = a * Math.PI / 180, r = Math.min(120, 96 / Math.sin(u)), x = r * Math.cos(u), y = r * Math.sin(u);
  const lettre = (s) => { const v = (90 + s * (90 - a) / 2) * Math.PI / 180; return [160 + 62 * Math.cos(v), 124 - 58 * Math.sin(v)]; };
  return svg(320, 146, `Un rayon arrive sur un miroir plan à ${a} degrés du miroir et repart de l'autre côté de la normale`, trait(30, 122, 290, 122, INK, 5) + Array.from({ length: 13 }, (_, i) => trait(40 + i * 20, 134, 48 + i * 20, 124, INK, 1.5)).join('') + trait(160, 120, 160, 12, OK, 2, 'stroke-dasharray="6 5"') + fleche(160 - x, 120 - y, 160 - x / 2, 120 - y / 2) + trait(160 - x / 2, 120 - y / 2, 160, 120, RED) + fleche(160, 120, 160 + x, 120 - y) + texte(...lettre(1), 'i', { gras: true }) + texte(...lettre(-1), 'r', { gras: true }));
}
const TEINTES = { blanche: '#fff', blanc: '#fff', rouge: '#d3202f', verte: '#1f8f3d', vert: '#1f8f3d', bleue: '#2350d8', bleu: '#2350d8', jaune: '#f2c200', noir: '#1c1c1c' };
// Une lumière éclaire un objet : la couleur qu'on voit.
export const eclairer = (lumiere, objet, vu) => { const rect = (x, c) => `<rect x="${x}" y="26" width="66" height="50" rx="8" fill="${TEINTES[c]}" stroke="${INK}" stroke-width="2.5"/>`; return svg(320, 104, `Un objet ${objet} éclairé en lumière ${lumiere} paraît ${vu}`, texte(47, 16, 'lumière', { s: 14 }) + texte(160, 16, 'objet', { s: 14 }) + texte(273, 16, 'on voit', { s: 14 }) + rect(14, lumiere) + rect(127, objet) + rect(240, vu) + fleche(86, 51, 120, 51, INK) + fleche(199, 51, 233, 51, INK) + texte(47, 96, lumiere, { s: 15 }) + texte(160, 96, objet, { s: 15 }) + texte(273, 96, vu, { s: 15, c: RED })); };
export const prisme = () => svg(320, 130, 'Un prisme décompose la lumière blanche, du rouge au violet', trait(10, 84, 118, 64, INK, 4) + `<path d="M150 14L96 112H204Z" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>` + ['#d3202f', '#f07b1a', '#f2c200', '#1f8f3d', '#2350d8', '#7a2bb8'].map((c, i) => trait(180, 66 + i * 1.5, 262, 38 + i * 13, c, 5)).join('') + texte(44, 60, 'blanche', { s: 14 }) + texte(292, 40, 'rouge', { s: 14 }) + texte(292, 112, 'violet', { s: 14 }));
// Le test à la soude : un tube avec son précipité.
export const precipite = (ion, couleur) => { const c = { bleu: '#2f6fe0', verdâtre: '#6f9a6a', blanc: '#fff', rouille: '#b5541c' }[couleur]; return svg(320, 140, `Avec la soude, l'ion ${ion} donne un précipité ${couleur}`, `<path d="M70 14V104A22 22 0 0 0 114 104V14" fill="none" stroke="${INK}" stroke-width="3"/><path d="M73 84V104A19 19 0 0 0 111 104V84Z" fill="${c}" stroke="${INK}" stroke-width="1.5"/>` + fleche(92, 16, 92, 62) + texte(130, 34, 'on verse la soude', { a: 'start', c: RED, s: 15 }) + texte(130, 74, `ion ${ion}`, { a: 'start', gras: true }) + texte(130, 104, `précipité ${couleur}`, { a: 'start' })); };
// Des ions qui s'équilibrent : autant de + que de −.
export const charges = (a, qa, b, qb) => svg(320, 104, `${a} ions de charge plus ${qa} et ${b} ions de charge moins ${qb}`, [[a, qa, RED, '+', 24], [b, qb, INK, '−', 74]].map(([nb, q, c, s, y]) => Array.from({ length: nb }, (_, i) => boite(40 + i * (q * 22 + 18), y - 16, q * 22 + 8, 34, '', c) + Array.from({ length: q }, (_, j) => texte(55 + i * (q * 22 + 18) + j * 22, y + 8, s, { c, s: 22, gras: true })).join('')).join('') + texte(310, y + 6, `${nb * q} ${s}`, { a: 'end', c })).join(''));
// Dépôt d'un métal par électrolyse : l'objet est à la cathode.
export const depot = (metal) => svg(320, 170, `Électrolyse : l'objet est à la cathode, reliée à la borne moins ; la tige de ${metal} est à l'anode, reliée à la borne plus`, `<path d="M70 74V158H250V74" fill="none" stroke="${INK}" stroke-width="3"/><path d="M72 92H248V156H72Z" fill="${SOFT}"/><path d="M110 104V22H146M210 104V22H174" fill="none" stroke="${INK}" stroke-width="2.5"/>` + rond(160, 22, 14, INK, 'var(--paper)') + texte(160, 28, 'G') + trait(110, 80, 110, 142, OK, 9) + trait(210, 80, 210, 142, RED, 9) + fleche(192, 120, 130, 120, INK, 2.5) + texte(160, 112, 'ions', { s: 14 }) + texte(134, 14, '−', { gras: true }) + texte(186, 14, '+', { gras: true }) + texte(96, 50, 'cathode', { a: 'end', c: OK, s: 15 }) + texte(96, 66, 'objet', { a: 'end', c: OK, s: 14 }) + texte(224, 50, 'anode', { a: 'start', c: RED, s: 15 }) + texte(224, 66, metal, { a: 'start', c: RED, s: 14 }));
export const couche = (S, e) => svg(320, 104, `Une couche de surface ${S} et d'épaisseur ${e}`, `<path d="M40 52L90 16H250L200 52Z" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M40 52H200V66H40ZM200 52L250 16V30L200 66Z" fill="${SOFT}" stroke="${RED}" stroke-width="3"/>` + texte(145, 40, `S = ${S}`, { s: 15 }) + texte(120, 92, `épaisseur e = ${e}`, { c: RED }));
// Les deux gaz de l'électrolyse de l'eau : deux fois plus de dihydrogène.
export const gaz = (h, o) => svg(320, 160, `Dihydrogène : ${h}. Dioxygène : ${o}. Il y a deux fois plus de dihydrogène.`, [[92, 72, OK, 'H₂', h, 'cathode (−)'], [198, 36, RED, 'O₂', o, 'anode (+)']].map(([x, v, c, nom, t, e]) => `<rect x="${x}" y="22" width="34" height="${v}" fill="${SOFT}"/><path d="M${x} 118V26A17 17 0 0 1 ${x + 34} 26V118" fill="none" stroke="${INK}" stroke-width="3"/>` + trait(x, 22 + v, x + 34, 22 + v, c, 3) + texte(x + 17, 16 + v, nom, { c, s: 15, gras: true }) + texte(x + 17, 136, t, { c }) + texte(x + 17, 154, e, { s: 14 })).join(''));
// Un alcane : les C en ligne, les H autour.
export const molecule = (nb) => { const p = Math.min(46, 250 / nb), x0 = 160 - p * (nb - 1) / 2, s = Math.min(18, p * 0.55), d = p * 0.3; return svg(320, 112, `Molécule avec ${nb} atomes de carbone et ${2 * nb + 2} atomes d'hydrogène`, Array.from({ length: nb }, (_, i) => { const x = x0 + i * p; return trait(x, 30, x, 42, INK, 2) + trait(x, 66, x, 78, INK, 2) + texte(x, 24, 'H', { s }) + texte(x, 60, 'C', { s, c: RED, gras: true }) + texte(x, 94, 'H', { s }) + (i ? trait(x - p + d, 54, x - d, 54, INK, 2) : ''); }).join('') + texte(x0 - p, 60, 'H', { s }) + texte(x0 + p * nb, 60, 'H', { s }) + trait(x0 - p + d, 54, x0 - d, 54, INK, 2) + trait(x0 + p * (nb - 1) + d, 54, x0 + p * nb - d, 54, INK, 2)); };
// L'oxygène passe de l'oxydant au réducteur.
export const transfert = (oxydant, reducteur) => svg(320, 100, `L'oxygène passe de ${oxydant}, l'oxydant, à ${reducteur}, le réducteur`, boite(8, 30, 90, 38, oxydant, RED) + boite(222, 30, 90, 38, reducteur, OK) + fleche(106, 49, 214, 49, INK) + texte(160, 38, 'atomes O', { s: 15 }) + texte(53, 90, 'oxydant', { c: RED, s: 15 }) + texte(267, 90, 'réducteur', { c: OK, s: 15 }));
// Tableau de proportionnalité : [noms], [ligne de l'énoncé], [ligne cherchée].
export const tableau = (noms, a, b) => { const l = 304 / noms.length; return svg(320, 100, `Tableau : ${noms.map((x, i) => `${x} ${a[i]} puis ${b[i]}`).join(', ')}`, noms.map((x, i) => { const g = 8 + i * l; return `<rect x="${k(g)}" y="28" width="${k(l)}" height="33" fill="${SOFT}" stroke="${INK}" stroke-width="2"/><rect x="${k(g)}" y="61" width="${k(l)}" height="33" fill="none" stroke="${INK}" stroke-width="2"/>` + texte(g + l / 2, 18, x, { s: 15 }) + texte(g + l / 2, 51, a[i]) + texte(g + l / 2, 84, b[i], { c: b[i] === '?' ? RED : INK, gras: b[i] === '?' }); }).join('')); };
// L'air : une part de dioxygène pour quatre parts de diazote.
export const air = (part, tout) => svg(320, 90, `L'air partagé en cinq parts de ${part} : une de dioxygène, quatre de diazote`, Array.from({ length: 5 }, (_, i) => boite(12 + i * 60, 24, 56, 38, i ? 'N₂' : 'O₂', i ? INK : RED)).join('') + texte(40, 16, part, { c: RED, s: 15 }) + texte(160, 84, `air : ${tout}`, { s: 15 }));

/* Maths : vecteurs, triangles, cercles, régions du plan (programme de 3e) */
const chemin = (d, c = INK, e = 3, fond = 'none', plus = '') => `<path d="${d}" fill="${fond}" stroke="${c}" stroke-width="${e}" stroke-linejoin="round" ${plus}/>`;
// Des vecteurs mis bout à bout. noms = points dans l'ordre. En vert : du premier au dernier.
export function chaine(noms) {
  const P = [[30, 104], [120, 30], [220, 84], [294, 24]].slice(0, noms.length), fin = P.at(-1), ferme = noms.length > 2 && noms[0] === noms.at(-1);
  if (ferme) P[P.length - 1] = P[0];
  return svg(320, 134, `Chemin ${noms.join(', puis ')}`, P.slice(1).map((p, i) => fleche(...P[i], ...p, INK)).join('') + (ferme ? '' : fleche(...P[0], ...fin, OK, 4)) + noms.slice(0, ferme ? -1 : undefined).map((x, i) => texte(P[i][0] + (i ? 0 : -14), P[i][1] + (P[i][1] > 80 ? 24 : -9), x, { gras: true })).join(''));
}
// Parallélogramme. fleches = [['A', 'B', couleur]].
export function parallelogramme(noms, fleches = []) {
  const P = Object.fromEntries(noms.map((x, i) => [x, [[50, 118], [210, 118], [270, 34], [110, 34]][i]])), C = { rouge: RED, vert: OK, encre: INK };
  return svg(320, 152, `Parallélogramme ${noms.join('')}`, chemin(`M${noms.map((x) => P[x].join(' ')).join('L')}Z`, INK, 2, SOFT) + fleches.map(([a, b, c]) => fleche(...P[a], ...P[b], C[c], 5)).join('') + noms.map((x, i) => texte(P[x][0] + [-16, 16, 16, -16][i], P[x][1] + (i < 2 ? 20 : -8), x, { gras: true })).join(''));
}
// Triangle ABC rectangle en A, avec la hauteur [AH]. cotes = { AB, AC, BC, AH, BH, CH } ; vif = segments en rouge.
export function hauteurTriangle(cotes = {}, vif = []) {
  const A = [115.2, 24], B = [30, 137.6], C = [266, 137.6], H = [115.2, 137.6], c = (x) => (vif.includes(x) ? RED : INK), t = (x, ...p) => (cotes[x] ? texte(...p, cotes[x], { c: c(x), s: 15 }) : ''), l = (x, p, q) => trait(...p, ...q, c(x), vif.includes(x) ? 5 : 3);
  return svg(320, 186, `Triangle ABC rectangle en A, H est le pied de la hauteur issue de A. ${Object.entries(cotes).map(([a, b]) => `${a} : ${b}`).join(', ')}`, chemin(`M${A}L${B}L${C}Z`, INK, 3, SOFT) + l('AB', A, B) + l('AC', A, C) + l('BC', B, C) + l('BH', B, H) + l('CH', H, C) + l('AH', A, H) + chemin('M115 124h13v13', INK, 2) + chemin('M107 35l10 8 9-11', INK, 2)
    + texte(115, 16, 'A') + texte(14, 146, 'B') + texte(284, 146, 'C') + texte(115, 156, 'H') + t('AB', 48, 78) + t('AC', 222, 74) + t('BC', 150, 180) + t('AH', 146, 104) + t('BH', 70, 156) + t('CH', 190, 156));
}
// Projection orthogonale de [AB] sur la droite (D) : H et K sont les projetés.
export const projection = (AB, HK) => svg(320, 160, `Le segment AB se projette sur la droite D en HK. AB : ${AB}, HK : ${HK}`, trait(10, 130, 300, 130, INK, 2.5) + trait(60, 96, 240, 24, INK, 4) + trait(60, 96, 60, 130, INK, 2, 'stroke-dasharray="5 4"') + trait(240, 24, 240, 130, INK, 2, 'stroke-dasharray="5 4"') + trait(60, 130, 240, 130, RED, 6) + chemin('M60 120h10v10M240 120h-10v10', INK, 2) + texte(46, 92, 'A') + texte(254, 24, 'B') + texte(60, 152, 'H') + texte(240, 152, 'K') + texte(296, 122, '(D)', { s: 14 }) + texte(136, 48, AB, { s: 15 }) + texte(150, 152, HK, { c: RED, s: 15 }));
// Distance de M à une droite : MH est perpendiculaire à (D).
export const distanceDroite = (MA, AH, MH) => svg(320, 160, `MH est la distance de M à la droite D. MA : ${MA}, AH : ${AH}, MH : ${MH}`, trait(10, 130, 306, 130, INK, 2.5) + trait(110, 24, 110, 130, RED, 5) + trait(110, 24, 240, 130, INK, 3) + chemin('M110 118h12v12', INK, 2) + texte(110, 16, 'M') + texte(110, 152, 'H') + texte(240, 152, 'A') + texte(298, 122, '(D)', { s: 14 }) + texte(100, 82, MH, { c: RED, a: 'end', s: 15 }) + texte(188, 70, MA, { a: 'start', s: 15 }) + texte(174, 152, AH, { s: 15 }));
// Thalès en papillon : (BM) et (CN) se coupent en A.
export const papillon = (L = {}) => svg(320, 200, 'Les droites BM et CN se coupent en A. MN et BC sont parallèles.', chemin('M160 84L112 28H208Z', RED, 4, SOFT) + chemin('M160 84L250 176H70Z', INK, 3) + texte(178, 90, 'A') + texte(100, 24, 'N', { c: RED }) + texte(220, 24, 'M', { c: RED }) + texte(56, 184, 'B') + texte(264, 184, 'C') + texte(160, 20, L.MN ?? '', { c: RED, s: 15 }) + texte(160, 194, L.BC ?? '', { s: 15 }) + texte(194, 62, L.AM ?? '', { c: RED, a: 'start', s: 15 }) + texte(104, 128, L.AB ?? '', { a: 'end', s: 15 }) + texte(126, 62, L.AN ?? '', { c: RED, a: 'end', s: 15 }) + texte(216, 128, L.AC ?? '', { a: 'start', s: 15 }));
// Le marigot : B sur l'autre rive, C, A et N sur la rive, M plus bas. (BC) et (MN) sont perpendiculaires à la rive.
export const marigot = (BC, MN, CA, AN) => svg(320, 196, 'Les droites (BM) et (CN) se coupent en A. Les angles C et N sont droits.', '<rect x="8" y="24" width="304" height="104" fill="var(--soft)"/>' + trait(8, 128, 312, 128, INK, 2) + chemin('M52 24V128H212Z', INK, 3) + chemin('M212 128H252V154Z', RED, 4, SOFT) + chemin('M52 114h14v14M252 138h-10v-10', INK, 2)
  + texte(38, 20, 'B') + texte(38, 146, 'C') + texte(208, 148, 'A') + texte(264, 122, 'N', { c: RED }) + texte(254, 174, 'M', { c: RED }) + texte(44, 82, BC, { a: 'end', s: 15 }) + texte(130, 148, CA, { s: 15 }) + texte(232, 120, AN, { c: RED, s: 15 }) + texte(262, 148, MN, { c: RED, a: 'start', s: 15 }) + texte(200, 60, 'marigot', { s: 14 }));
// Partager [AB] en q parts égales, M au bout de p parts.
export function partage(q, p) {
  const X = (i) => 30 + 260 * i / q, bas = 40, D = (i) => [30 + 190 * i / q, bas + 100 * i / q];
  return svg(320, 162, `Segment AB partagé en ${q} parts égales, M au bout de ${p}`, trait(30, bas, 290, bas, INK, 3) + trait(30, bas, X(p), bas, RED, 6) + trait(30, bas, 238, bas + 110, INK, 2) + Array.from({ length: q }, (_, i) => trait(...D(i + 1), X(i + 1), bas, i + 1 === q ? INK : LINE, 2, i + 1 === q ? '' : 'stroke-dasharray="5 4"') + rond(...D(i + 1), 3)).join('') + texte(20, 32, 'A') + texte(300, 32, 'B') + rond(X(p), bas, 4, RED) + texte(X(p), 28, 'M', { c: RED }));
}
// Quadrilatère inscrit : les angles B et D sont opposés.
export const inscrit4 = (b, d) => svg(320, 196, `Quadrilatère ABCD sur un cercle. Angle B : ${b}, angle D : ${d}`, rond(160, 98, 80, INK, SOFT) + chemin('M86 128L128 25L236 74L190 172Z', INK, 3) + texte(70, 136, 'A') + texte(122, 18, 'B', { c: RED }) + texte(252, 74, 'C') + texte(196, 192, 'D', { c: RED }) + texte(136, 56, b, { c: RED, s: 15 }) + texte(184, 152, d, { c: RED, s: 15 }));
// Triangle isocèle fait de deux rayons.
export const deuxRayons = (o, a) => svg(320, 190, `Triangle OAB, OA et OB sont deux rayons. Angle O : ${o}, angles A et B : ${a}`, rond(160, 92, 78, INK, SOFT) + chemin('M160 92L100 142H220Z', RED, 3.5) + rond(160, 92, 3) + texte(160, 82, 'O') + texte(84, 156, 'A') + texte(236, 156, 'B') + texte(160, 118, o, { s: 14 }) + texte(130, 137, a, { c: RED, s: 13 }) + texte(190, 137, a, { c: RED, s: 13 }));
// Une droite et un cercle : d = distance du centre à la droite, r = rayon.
export function droiteCercle(d, r, L = {}) {
  const e = 100 / Math.max(d, r * 1.1), R = r * e, y = 14 + R + d * e, cy = 14 + R, m = d < r ? Math.sqrt(R * R - (d * e) ** 2) : 0, h = Math.max(y, cy + R) + 26;
  return svg(320, k(h), `Cercle de rayon ${n(r)}, droite à la distance ${n(d)} du centre`, rond(150, cy, k(R), INK, SOFT) + trait(10, y, 310, y, RED, 4) + (L.corde ? trait(150, cy, 150 + m, y, INK, 3) + texte(150 - m, y + 20, 'A') + texte(150 + m, y + 20, 'B') : '') + trait(150, cy, 150, y, OK, 3, 'stroke-dasharray="5 4"') + rond(150, cy, 3) + texte(138, cy - 2, 'O') + texte(150, y + 20, 'H') + texte(144, (cy + y) / 2 + 8, `d = ${n(d)}`, { c: OK, s: 14, a: 'end' }).replace('style="', 'stroke="var(--paper)" stroke-width="4" paint-order="stroke" style="') + (d < r && !L.corde ? rond(150 - m, y, 4, RED) + rond(150 + m, y, 4, RED) : ''));
}
// Tangente en T, issue de P.
export const tangente = (OT, PT, OP) => svg(320, 176, `La droite PT est tangente au cercle de centre O. OT : ${OT}, PT : ${PT}, OP : ${OP}`, rond(90, 82, 66, INK, SOFT) + chemin('M90 82L118 142L288 62.7Z', INK, 3) + trait(118, 142, 288, 62.7, RED, 5) + chemin('M112 129l13-6 6 13', INK, 2) + rond(90, 82, 3) + texte(76, 78, 'O') + texte(116, 164, 'T') + texte(302, 62, 'P') + texte(94, 124, OT, { a: 'end', s: 15 }) + texte(214, 126, PT, { c: RED, s: 15 }) + texte(196, 62, OP, { s: 15 }));
// Diagramme circulaire : une part en rouge.
export function camembert(degres, t) {
  const a = degres * Math.PI / 180, p = [160 + 70 * Math.sin(a), 80 - 70 * Math.cos(a)], m = [160 + 40 * Math.sin(a / 2), 86 - 40 * Math.cos(a / 2)];
  return svg(320, 160, `Diagramme circulaire, une part de ${n(degres)} degrés`, rond(160, 80, 70, INK, SOFT) + `<path d="M160 80L160 10A70 70 0 ${degres > 180 ? 1 : 0} 1 ${k(p[0])} ${k(p[1])}Z" fill="${RED}" fill-opacity=".25" stroke="${RED}" stroke-width="3"/>` + texte(...m, t, { s: 14, gras: true }));
}
// Une région du plan. ineg = [a, b, c, s] pour ax + by + c s 0. En vert : les points qui vont.
export function region(ineg, points = {}) {
  const M = 6, X = (x) => 160 + x * 17, Y = (y) => 108 - y * 17, W = 8.8;
  let poly = [[-W, -M], [W, -M], [W, M], [-W, M]];
  for (const [a, b, c, s] of ineg) {
    const v = ([x, y]) => (s === '<' || s === '≤' ? -1 : 1) * (a * x + b * y + c), sortie = [];
    poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = v(p), w = v(q); if (u >= 0) sortie.push(p); if (u * w < 0) sortie.push([p[0] + (q[0] - p[0]) * u / (u - w), p[1] + (q[1] - p[1]) * u / (u - w)]); });
    poly = sortie;
  }
  let g = '';
  for (let i = -8; i <= 8; i++) g += trait(X(i), Y(-M), X(i), Y(M), LINE, 1);
  for (let j = -M; j <= M; j++) g += trait(X(-W), Y(j), X(W), Y(j), LINE, 1);
  if (poly.length > 2) g += `<path d="M${poly.map(([x, y]) => `${k(X(x))} ${k(Y(y))}`).join('L')}Z" fill="${OK}" opacity=".25"/>`;
  g += fleche(X(-W), Y(0), X(W), Y(0), INK, 1.5) + fleche(X(0), Y(-M), X(0), Y(M), INK, 1.5);
  for (const [a, b, c] of ineg) { const b2 = b ? [[-W, (a * W - c) / b], [W, (-a * W - c) / b]] : [], a2 = a ? [[(b * M - c) / a, -M], [(-b * M - c) / a, M]] : [], l = [...b2, ...a2].filter(([x, y]) => Math.abs(x) <= W + 1e-9 && Math.abs(y) <= M + 1e-9).sort((p, q) => p[0] - q[0] || p[1] - q[1]); if (l.length > 1) g += trait(X(l[0][0]), Y(l[0][1]), X(l.at(-1)[0]), Y(l.at(-1)[1]), RED, 3); }
  for (const [nom, [x, y]] of Object.entries(points)) g += rond(X(x), Y(y), 4) + texte(X(x) + 11, Y(y) - 7, nom, { gras: true });
  return svg(320, 216, `Région du plan, solutions en vert. ${Object.entries(points).map(([a, [x, y]]) => `${a} (${n(x)} ; ${n(y)})`).join(', ')}`, g);
}
// Une fonction en deux morceaux : [x, y] au départ, au changement, à la fin. vif = morceau en rouge (0 ou 1).
export function morceaux([p, q, r], vif, legende = ['', '']) {
  const X = (x) => 40 + 250 * (x - p[0]) / (r[0] - p[0]), h = Math.max(p[1], q[1], r[1]), Y = (y) => 124 - 104 * y / h, S = [p, q, r].map(([x, y]) => [X(x), Y(y)]);
  return svg(320, 158, `Deux segments : de ${n(p[0])} à ${n(q[0])}, puis de ${n(q[0])} à ${n(r[0])}`, fleche(30, 124, 312, 124, INK, 2) + fleche(40, 132, 40, 8, INK, 2) + trait(S[1][0], S[1][1], S[1][0], 124, INK, 2, 'stroke-dasharray="5 4"') + [0, 1].map((i) => trait(...S[i], ...S[i + 1], i === vif ? RED : INK, i === vif ? 6 : 3)).join('') + texte(X(q[0]), 146, n(q[0])) + texte(X(p[0]) + 8, 146, n(p[0])) + texte(306, 146, legende[0], { a: 'end', s: 14 }) + texte(50, 16, legende[1], { a: 'start', s: 14 }));
}
// Pavé droit avec la diagonale de la base et celle du solide.
export const pave = (a, b, c, d) => svg(320, 180, `Pavé droit de longueur ${a}, de largeur ${b}, de hauteur ${c}, diagonale ${d}`, chemin('M60 60H220V150H60ZM60 60L104 24H264L220 60M264 24V114L220 150', INK, 3) + chemin('M104 24V114H264M104 114L60 150', INK, 1.5, 'none', 'stroke-dasharray="5 4"') + trait(60, 150, 264, 114, OK, 3) + trait(60, 150, 264, 24, RED, 4) + texte(140, 170, a) + texte(266, 146, b) + texte(284, 74, c) + texte(142, 88, d, { c: RED, gras: true }));
// Le même pavé avec ses lettres, I milieu de [DC]. vif : le triangle ADI en rouge.
export const paveMilieu = (vif) => svg(320, 184, 'Pavé droit ABCDEFGH, I est le milieu de [DC]', (vif ? chemin('M60 150H220L242 132Z', RED, 4, SOFT) : '') + chemin('M60 60H220V150H60ZM60 60L104 24H264L220 60M264 24V114L220 150', INK, 3) + chemin('M104 24V114H264M104 114L60 150', INK, 1.5, 'none', 'stroke-dasharray="5 4"') + trait(60, 150, 242, 132, RED, vif ? 4 : 2.5, 'stroke-dasharray="6 5"') + rond(242, 132, 4, RED)
  + [['A', 48, 164], ['D', 226, 170], ['C', 278, 120], ['B', 114, 106], ['E', 46, 62], ['F', 208, 78], ['G', 276, 24], ['H', 98, 18]].map(([t, x, y]) => texte(x, y, t)).join('') + texte(256, 148, 'I', { c: RED }));
// Un sablier : deux cônes opposés par le sommet S. vif : les deux longueurs parallèles.
export const sablier = (vif) => svg(320, 216, 'Deux cônes de même sommet S. I et K sont les centres des bases, B et A sont sur les bords', '<ellipse cx="160" cy="34" rx="60" ry="12" fill="none" stroke="var(--ink)" stroke-width="3"/><ellipse cx="160" cy="178" rx="100" ry="16" fill="none" stroke="var(--ink)" stroke-width="3"/>' + chemin('M100 34L260 178M220 34L60 178', INK, 3) + trait(160, 34, 160, 178, INK, 2, 'stroke-dasharray="6 5"')
  + trait(100, 34, 160, 34, vif ? RED : INK, vif ? 4 : 2) + trait(160, 178, 260, 178, vif ? RED : INK, vif ? 4 : 2) + rond(160, 34, 3) + rond(160, 88, 4) + rond(160, 178, 3) + [['B', 86, 40], ['I', 160, 16], ['S', 178, 93], ['K', 160, 212], ['A', 274, 184]].map(([t, x, y]) => texte(x, y, t)).join(''));
// Cercle de diamètre [AB], et M avec AM = rayon.
export const demiCercle = () => svg(320, 186, 'M est sur le cercle de diamètre [AB], et AM est égal au rayon', rond(160, 96, 78, INK, SOFT) + chemin('M82 96H238L121 28.5Z', INK, 3) + chemin('M115 38.9l10.4 6 6-10.4', RED, 3) + trait(82, 96, 121, 28.5, RED, 4) + rond(160, 96, 3) + texte(68, 102, 'A') + texte(252, 102, 'B') + texte(112, 22, 'M'));
// Une figure et son image : mêmes longueurs, mêmes angles.
export const jumelles = (u, v) => svg(320, 130, `Les triangles ${u.join('')} et ${v.join('')} ont les mêmes mesures`, chemin('M20 104H110L46 30Z', INK, 3, SOFT) + chemin('M200 104H290L226 30Z', RED, 3, SOFT) + fleche(126, 66, 182, 66, OK) + [[u, 0, INK], [v, 180, RED]].map(([s, d, c]) => texte(46 + d, 22, s[0], { c }) + texte(18 + d, 124, s[1], { c }) + texte(112 + d, 124, s[2], { c })).join(''));

/* Examens blancs */
// Cube ABCDEFGH, I au milieu de [AE]. vif : le triangle ABI en rouge. Sans milieu : le cube seul.
export function cube({ milieu = true, vif } = {}) {
  const P = { A: [70, 170], B: [190, 170], C: [190, 62], D: [70, 62], E: [116, 128], F: [236, 128], G: [236, 20], H: [116, 20], I: [93, 149] }, s = (a, b, c = INK, e = 3, plus) => trait(...P[a], ...P[b], c, e, plus);
  return svg(320, 196, `Cube ABCDEFGH${milieu ? ', I est le milieu de l\'arête AE' : ''}`, ['AB', 'BC', 'CD', 'DA', 'BF', 'FG', 'GC', 'GH', 'HD'].map((x) => s(...x)).join('') + ['AE', 'EF', 'EH'].map((x) => s(...x, INK, 1.5, 'stroke-dasharray="5 4"')).join('')
    + (vif ? s('A', 'B', RED, 5) + s('A', 'I', RED, 5) + s('I', 'B', RED, 5) : milieu ? s('I', 'B') : '') + (milieu ? rond(...P.I, 4, RED) + texte(80, 148, 'I', { c: RED }) : '')
    + [['A', -14, 8], ['B', 14, 14], ['C', -12, 18], ['D', -14, 4], ['E', 14, -6], ['F', 14, 6], ['G', 14, 4], ['H', -14, 4]].map(([x, u, v]) => texte(P[x][0] + u, P[x][1] + v, x)).join(''));
}
// Trapèze KNML : les diagonales se coupent en I. vif : les triangles IKN et IML.
export const trapeze = (vif) => svg(320, 176, 'Trapèze KNML, les diagonales KM et NL se coupent en I', (vif ? `<path d="M110 26H220L161.9 63.900ZM30 150H280L161.9 63.900Z" fill="${RED}" opacity=".18"/>` : '') + trait(110, 26, 220, 26) + trait(220, 26, 280, 150) + trait(280, 150, 30, 150) + trait(30, 150, 110, 26) + trait(110, 26, 280, 150, INK, 2) + trait(220, 26, 30, 150, INK, 2) + texte(100, 22, 'K') + texte(232, 22, 'N') + texte(292, 162, 'M') + texte(18, 162, 'L') + texte(162, 54, 'I', { c: RED }));
// Diagramme circulaire complet : [nom, angle].
export function secteurs(parts) {
  let a = 0;
  const p = (r, t) => [104 + r * Math.sin(t), 90 - r * Math.cos(t)], F = ['var(--soft)', 'var(--paper)'];
  return svg(320, 180, `Diagramme circulaire : ${parts.map(([x, d]) => `${x} ${d} degrés`).join(', ')}`, parts.map(([, d], i) => {
    const u = a, v = a + d * Math.PI / 180, m = p(50, (u + v) / 2); a = v;
    return `<path d="M104 90L${p(80, u).map(k).join(' ')}A80 80 0 ${d > 180 ? 1 : 0} 1 ${p(80, v).map(k).join(' ')}Z" fill="${F[i % 2]}" stroke="${INK}" stroke-width="2.5"/>` + texte(m[0], m[1] + 5, `${d}°`, { s: 14 }) + texte(...p(92, (u + v) / 2).map((x, j) => (j ? Math.min(x + 5, 178) : x)), i + 1, { c: RED, s: 14 });
  }).join('') + parts.map(([x], i) => texte(208, 60 + i * 24, `${i + 1} ${x}`, { a: 'start', s: 14 })).join(''));
}
// Cercle de diamètre [AB], M et N sur le cercle : les angles en B et en N interceptent l'arc AM.
export const diametreDouble = (t = {}) => svg(320, 186, 'Cercle de diamètre AB, avec M et N sur le cercle', rond(160, 92, 76, INK, SOFT) + trait(84, 92, 236, 92) + trait(84, 92, 190, 22) + trait(236, 92, 190, 22) + trait(84, 92, 205, 153, INK, 2) + trait(190, 22, 205, 153, INK, 2) + (t.vif ? `<path d="M84 92A76 76 0 0 1 190 22" fill="none" stroke="${OK}" stroke-width="7"/>` : '') + rond(160, 92, 3) + texte(160, 108, 'O', { s: 14 }) + texte(70, 98, 'A') + texte(250, 98, 'B') + texte(196, 15, 'M') + texte(214, 170, 'N') + texte(184, 134, t.N ?? '', { c: RED, s: 14 }) + texte(214, 86, t.B ?? '', { c: RED, s: 14 }));
// Histogramme : des rectangles collés. bornes = une de plus que les effectifs.
export function histogramme(bornes, eff, nomY = 'Effectifs', vif) {
  const l = 250 / eff.length, m = Math.max(...eff);
  return svg(320, 172, `Histogramme : ${eff.map((e, i) => `de ${n(bornes[i])} à ${n(bornes[i + 1])} : ${n(e)}`).join(', ')}`, texte(8, 14, nomY, { a: 'start', s: 14 }) + trait(34, 22, 34, 146, INK, 2) + trait(34, 146, 308, 146, INK, 2) + eff.map((e, i) => { const h = 100 * e / m; return `<rect x="${k(44 + i * l)}" y="${k(146 - h)}" width="${k(l)}" height="${k(h)}" fill="${SOFT}" stroke="${i === vif ? RED : INK}" stroke-width="2.5"/>` + texte(44 + (i + 0.5) * l, 140 - h, n(e), { s: 14, c: i === vif ? RED : INK }); }).join('') + bornes.map((b, i) => texte(44 + i * l, 165, n(b), { s: 14 })).join(''));
}
// Deux tarifs : A(x) = a x et B(x) = c x + d, de 0 à X. e = l'égalité.
export function tarifs(a, c, d, X, e) {
  const H = Math.max(a * X, c * X + d), x = (v) => 44 + 240 * v / X, y = (v) => 150 - 130 * v / H;
  return svg(320, 180, `Deux droites : A passe par l'origine, B part de ${d}. Elles se coupent pour ${e} séances.`, fleche(38, 150, 312, 150, INK, 2) + fleche(44, 158, 44, 6, INK, 2) + trait(x(0), y(0), x(X), y(a * X), RED) + trait(x(0), y(d), x(X), y(c * X + d), INK) + trait(x(e), y(a * e), x(e), 150, OK, 2, 'stroke-dasharray="5 4"') + rond(x(e), y(a * e), 5, OK) + texte(x(e), 170, e, { c: OK }) + texte(x(X), 170, X) + texte(x(X) + 14, y(a * X) + 5, 'A', { c: RED }) + texte(x(X) + 14, y(c * X + d) + 5, 'B') + texte(38, y(d) + 5, d, { a: 'end', s: 13 }) + texte(56, 16, 'prix (F)', { a: 'start', s: 14 }));
}
// Carré ABCD, E au milieu de [BC]. vif : le triangle DCE en rouge.
export const carreMilieu = (vif) => svg(320, 176, 'Carré ABCD, E est le milieu du côté BC', `<rect x="96" y="22" width="126" height="126" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>` + trait(96, 148, 222, 85, vif ? RED : INK, vif ? 5 : 3) + (vif ? trait(96, 148, 222, 148, RED, 5) + trait(222, 148, 222, 85, RED, 5) : '') + rond(222, 85, 4, RED) + texte(82, 24, 'A') + texte(236, 24, 'B') + texte(236, 162, 'C') + texte(82, 162, 'D') + texte(238, 90, 'E', { c: RED }));
