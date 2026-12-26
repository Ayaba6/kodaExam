// Les petits dessins des corrections. Chaque fonction rend un SVG prêt à afficher.
// Encre = ce qui est connu, rouge = ce qu'il faut regarder, vert = le résultat.
const n = (x) => String(+(+x).toFixed(6)).replace('-', '−').replace('.', ',');
const k = (x) => Math.round(x * 10) / 10; // coordonnées courtes
const INK = 'var(--ink)', RED = 'var(--red)', OK = 'var(--ok)', SOFT = 'var(--soft)', LINE = 'var(--line)';
const svg = (l, h, titre, dedans) => `<svg class="fig e-dessin" viewBox="0 0 ${l} ${h}" role="img" aria-label="${titre}">${dedans}</svg>`;
const texte = (x, y, t, { c = INK, a = 'middle', s = 16, gras } = {}) => `<text x="${k(x)}" y="${k(y)}" text-anchor="${a}" style="fill:${c};font-size:${s}px${gras ? ';font-weight:700' : ''}">${t}</text>`;
const trait = (x1, y1, x2, y2, c = INK, e = 3, plus = '') => `<path d="M${k(x1)} ${k(y1)}L${k(x2)} ${k(y2)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" ${plus}/>`;
const boite = (x, y, l, h, t, c = INK, fond = SOFT) => `<rect x="${k(x)}" y="${k(y)}" width="${k(l)}" height="${h}" rx="6" fill="${fond}" stroke="${c}" stroke-width="2.5"/>${texte(x + l / 2, y + h / 2 + 6, t, { c })}`;
const rond = (x, y, r, c = INK, fond = c) => `<circle cx="${k(x)}" cy="${k(y)}" r="${r}" fill="${fond}" stroke="${c}" stroke-width="2.5"/>`;
function fleche(x1, y1, x2, y2, c = RED, e = 3) {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${k(x2 - 10 * Math.cos(a + d))} ${k(y2 - 10 * Math.sin(a + d))}`;
  return trait(x1, y1, x2, y2, c, e) + `<path d="M${p(0.5)}L${k(x2)} ${k(y2)}L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// « 500 g → ÷ 1000 → 0,5 kg ». Une ligne par passage : [départ, opération, arrivée, nom].
export const passages = (...lignes) => svg(320, lignes.length * 62, lignes.map((l) => `${l[3] ? l[3] + ' : ' : ''}de ${l[0]} à ${l[2]}, on fait ${l[1]}`).join(' ; '), lignes.map(([a, op, b, nom], i) => {
  const y = i * 62 + 18, g = nom ? 52 : 4, l = nom ? 80 : 104;
  return (nom ? texte(22, y + 24, nom) : '') + boite(g, y, l, 36, a) + fleche(g + l + 6, y + 18, 320 - l - 10, y + 18) + texte((g + l + 316 - l) / 2, y + 8, op, { c: RED }) + boite(316 - l, y, l, 36, b, OK);
}).join(''));

// Un nombre coupé en deux facteurs, dont un carré parfait.
export const facteurs = (N, c, m) => svg(320, 112, `${N} est égal à ${c * c} fois ${m}`, boite(120, 6, 80, 34, N) + trait(148, 42, 96, 70, INK, 2) + trait(172, 42, 224, 70, INK, 2) + boite(36, 72, 120, 34, `${c * c} = ${c} × ${c}`, RED) + texte(170, 95, '×') + boite(184, 72, 80, 34, m));

// Les x d'un côté, les nombres de l'autre.
export const tri = (xs, nombres) => svg(320, 84, `Les x : ${xs.join(' ')}. Les nombres : ${nombres.join(' ')}.`, [[xs, 4, 'Les x'], [nombres, 172, 'Les nombres']].map(([l, x, nom]) => texte(x + 72, 16, nom, { c: RED }) + `<rect x="${x}" y="26" width="144" height="52" rx="8" fill="none" stroke="${INK}" stroke-width="2.5"/>` + l.map((t, i) => boite(x + 8 + i * 66, 34, 62, 36, t)).join('')).join('') + texte(160, 58, '='));

// Une droite graduée. zone = partie coloriée [a, b] (Infinity possible) ; points = [x, 'plein' | 'vide' (nombre exclu) | 'interdit' | 'centre'].
export function axe(points, zone, legende = '') {
  const xs = [...points.map((p) => p[0]), ...(zone ?? []).filter(Number.isFinite)], e = Math.max(...xs) - Math.min(...xs) || 4, a = Math.min(...xs) - e * 0.3, b = Math.max(...xs) + e * 0.3, X = (x) => 16 + 288 * (x - a) / (b - a);
  const y = legende ? 52 : 26;
  return svg(320, y + 34, `Droite graduée : ${points.map((p) => `${n(p[0])} ${p[1] === 'interdit' ? 'interdit' : ''}`).join(', ')} ${legende}`, fleche(8, y, 314, y, INK, 2)
    + (zone ? trait(X(Math.max(a, zone[0])), y, zone[1] === Infinity ? 300 : X(zone[1]), y, OK, 8, 'opacity=".55"') : '')
    + (legende ? texte(160, 16, legende, { c: RED, s: 15 }) : '')
    + points.map(([x, t]) => (t === 'interdit' ? trait(X(x) - 8, y - 8, X(x) + 8, y + 8, RED, 4) + trait(X(x) - 8, y + 8, X(x) + 8, y - 8, RED, 4) : t === 'centre' ? rond(X(x), y, 4) : rond(X(x), y, 7, OK, t === 'vide' ? 'var(--paper)' : OK)) + texte(X(x), y + 28, n(x), { c: t === 'interdit' ? RED : INK })).join(''));
}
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
  const cote = (l, i, j, x, y, a) => { const [p, q] = [P[noms[i]], P[noms[j]]], r = rouge(l); return trait(...p, ...q, r ? RED : INK, r ? 6 : 3) + texte(x, y, lire(cotes, l), { c: r ? RED : INK, a, s: 15 }); };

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
export const cone = (r, h) => svg(320, 180, `Cône de rayon ${r}, de hauteur ${h}`, `<ellipse cx="160" cy="138" rx="90" ry="22" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M70 138L160 14L250 138" fill="none" stroke="${INK}" stroke-width="3"/>` + trait(160, 14, 160, 138, RED, 3, 'stroke-dasharray="6 5"') + trait(160, 138, 250, 138, OK, 4) + texte(152, 90, h, { c: RED, a: 'end' }) + texte(204, 153, r, { c: OK, s: 15 }));
export const coupe = (p, g, r = Math.min(0.8, Math.max(0.25, parseFloat(p) / parseFloat(g) || 0.5))) => svg(320, 176, `Petite pyramide de hauteur ${p}, dans une grande de hauteur ${g}`, `<path d="M150 14L60 150H240Z" fill="none" stroke="${INK}" stroke-width="3"/><path d="M150 14L${k(150 - 90 * r)} ${k(14 + 136 * r)}H${k(150 + 90 * r)}Z" fill="${SOFT}" stroke="${RED}" stroke-width="4"/>` + fleche(40, 14, 40, 150, INK, 2) + texte(30, 166, g, { s: 14 }) + fleche(262, 14, 262, 14 + 136 * r, RED, 2) + texte(270, 19 + 68 * r, p, { c: RED, a: 'start', s: 14 }));

// Repère : points {A: [x, y]}, segments [['A', 'B', couleur?]], droites [[a, b, couleur?]].
export function repere(points, segments = [], droites = [], { marches } = {}) {
  const P = Object.values(points), xs = [0, ...P.map((p) => p[0])], ys = [0, ...P.map((p) => p[1]), ...droites.map((d) => d[1])], y0 = Math.min(-2, ...ys) - 1, y1 = Math.max(2, ...ys) + 1;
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
  for (const [p, q, c = INK] of segments) g += trait(X(points[p][0]), Y(points[p][1]), X(points[q][0]), Y(points[q][1]), c, 3);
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
  return svg(320, 134, `${legende} ${valeurs.map((v, i) => `${v} : ${eff[i]}`).join(', ')}`, valeurs.map((v, i) => { const h = 84 * eff[i] / m, c = vif.includes(i) ? RED : INK; return `<rect x="${k(14 + i * l)}" y="${k(106 - h)}" width="${k(l - 10)}" height="${k(h)}" fill="${SOFT}" stroke="${c}" stroke-width="3"/>` + texte(10 + i * l + l / 2, 100 - h, eff[i], { c, s: 14 }) + texte(10 + i * l + l / 2, 126, v, { s: l < 50 ? 14 : 15 }); }).join(''));
}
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
