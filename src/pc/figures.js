// Les figures des examens de physique-chimie : à lire dans l'énoncé, ou à comparer avec sa feuille.
// Encre = ce qui est donné, rouge = ce qu'il faut regarder, vert = le résultat.
import { boite, fleche, INK, LINE, OK, RED, rond, SOFT, svg, texte, trait } from '../matieres/dessins.js';

const n = (x) => String(+x.toFixed(3)).replace('.', ',');
const fil = (d, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
const pointe = (x, y, sens, c = RED) => (sens === 'd' ? fleche(x - 12, y, x, y, c) : sens === 'g' ? fleche(x + 12, y, x, y, c) : sens === 'b' ? fleche(x, y - 12, x, y, c) : fleche(x, y + 12, x, y, c));
// Un dipôle posé sur un fil : le fond cache le fil.
const appareil = (x, y, t, c = INK) => rond(x, y, 17, c, SOFT) + texte(x, y + 6, t, { c });
const pile = (x, y) => `<rect x="${x - 6}" y="${y - 18}" width="12" height="36" fill="var(--paper, #fff)" stroke="none"/>` + trait(x - 6, y - 16, x - 6, y + 16) + trait(x + 6, y - 8, x + 6, y + 8, INK, 5);

// Une lentille convergente à l'échelle : objet AB de hauteur h à o cm, distance focale f.
// montrer : 'objet' (énoncé), 'rayons' (objet, rayons et image), 'foyers' (les foyers trouvés avec les rayons).
export function lentille({ f, o, h, montrer = 'rayons', foyers = true, noms: [P, Q] = ['A', 'B'] }) {
  const i = (f * o) / (o - f), hi = (h * i) / o, large = o + Math.max(i, f) + 1.2, e = Math.min(300 / large, 34), X = (cm) => 10 + (o + 0.5 + cm) * e;
  const haut = Math.max(h * e, 34) + 26, bas = Math.max(montrer === 'objet' ? 0 : hi * e, 34) + 30, Y = haut;
  const axe = trait(4, Y, 316, Y, INK, 1.5), verre = fleche(X(0), Y, X(0), Y - haut + 8, INK, 3) + fleche(X(0), Y, X(0), Y + bas - 14, INK, 3) + texte(X(0) + 11, Y + 17, 'O', { s: 14 });
  const F = foyers ? rond(X(-f), Y, 3.5, RED) + texte(X(-f), Y + 19, 'F', { c: RED, s: 15 }) + rond(X(f), Y, 3.5, RED) + texte(X(f), Y - 9, 'F′', { c: RED, s: 15 }) : '';
  const objet = fleche(X(-o), Y, X(-o), Y - h * e, INK, 4) + texte(X(-o) - 2, Y + 19, P, { s: 15 }) + texte(X(-o), Y - h * e - 7, Q, { s: 15 });
  if (montrer === 'objet') return svg(320, haut + bas, `Une lentille convergente. L'objet AB mesure ${n(h)} cm. Il est à ${n(o)} cm du centre optique O.${foyers ? ` Les foyers F et F′ sont à ${n(f)} cm de O.` : ''}`, axe + verre + F + objet);
  const rayons = trait(X(-o), Y - h * e, X(0), Y - h * e, RED, 2) + trait(X(0), Y - h * e, X(i), Y + hi * e, RED, 2) + trait(X(-o), Y - h * e, X(i), Y + hi * e, RED, 2);
  const image = fleche(X(i), Y, X(i), Y + hi * e, OK, 4) + texte(X(i), Y - 9, `${P}′`, { c: OK, s: 15 }) + texte(X(i), Y + hi * e + 18, `${Q}′`, { c: OK, s: 15 });
  return svg(320, haut + bas, `L'image A′B′ mesure ${n(hi)} cm. Elle est à ${n(i)} cm de O, de l'autre côté, et renversée.`, axe + verre + F + rayons + objet + image);
}

// La lentille et ses foyers, avec un rayon qui passe par F ou par O.
export function rayon({ f, par = 'F', monte }) {
  const e = Math.min(34, 120 / (f + 1)), X = (cm) => 160 + cm * e, Y = 80, t = 14, p = t / (f * e), x0 = 12;
  const verre = trait(4, Y, 316, Y, INK, 1.5) + fleche(160, Y, 160, 14, INK, 3) + fleche(160, Y, 160, 146, INK, 3) + texte(171, Y + 17, 'O', { s: 14 });
  const foyers = rond(X(-f), Y, 3.5, INK) + texte(X(-f), Y - 9, 'F', { s: 15 }) + rond(X(f), Y, 3.5, INK) + texte(X(f), Y - 9, 'F′', { s: 15 });
  if (par === 'O') return svg(320, 160, 'Le rayon passe par le centre optique O. Il continue tout droit.', verre + (monte ? fleche(20, Y + 46, 90, Y + 23) + fleche(90, Y + 23, 240, Y - 26.3) + trait(240, Y - 26.3, 300, Y - 46, RED, 3) : trait(20, Y - 46, 300, Y + 46, RED, 3) + pointe(90, Y - 23, 'd') + pointe(240, Y + 26, 'd')));
  return svg(320, 160, `Les foyers sont à ${n(f)} cm de O. Le rayon passe par F, puis il sort parallèle à l'axe.`, verre + foyers + trait(x0, Y - (X(-f) - x0) * p * 2.2, 160, Y + (160 - X(-f)) * p * 2.2, RED, 3) + trait(160, Y + f * e * p * 2.2, 306, Y + f * e * p * 2.2, RED, 3) + pointe(250, Y + f * e * p * 2.2, 'd'));
}

const hachures = (x1, x2, y) => Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, i) => trait(x1 + 10 + i * 12, y, x1 + 2 + i * 12, y + 9, INK, 1.5)).join('');
// Miroir posé à plat : le rayon vient de S et touche le miroir en I, avec l'angle a (en degrés) entre le rayon et le miroir.
export function miroirPlat(a, complet) {
  const r = (a * Math.PI) / 180, L = 118 / Math.max(Math.cos(r), 0.75), X = L * Math.cos(r), Y = L * Math.sin(r), y = 118;
  const base = trait(14, y, 306, y, INK, 4) + hachures(14, 306, y) + trait(160 - X, y - Y, 160, y, INK, 3) + rond(160 - X, y - Y, 4) + texte(160 - X - 12, y - Y + 2, 'S') + texte(160, y + 28, 'I') + texte(100, y - 8, `${a}°`, { s: 15 });
  return complet
    ? svg(320, 152, `Le rayon réfléchi fait aussi un angle de ${a}° avec le miroir`, base + trait(160, y, 160, 10, INK, 1.5, 'stroke-dasharray="6 5"') + texte(172, 18, 'normale', { a: 'start', s: 14 }) + fleche(160, y, 160 + X, y - Y) + texte(222, y - 8, `${a}°`, { c: RED, s: 15 }))
    : svg(320, 152, `Un rayon part de S et arrive en I sur un miroir. Il fait un angle de ${a}° avec le miroir.`, base);
}
// Miroir debout : la lampe A, le point I, l'angle d'incidence i. etape : 0 énoncé, 1 rayons, 2 image.
export function miroirDebout(i, etape = 0) {
  const r = (i * Math.PI) / 180, d = 100, m = 160, I = 108, A = [m + d, I - d * Math.tan(r)], B = [m + d, I + d * Math.tan(r)];
  const mur = trait(m, 10, m, 206, INK, 4) + Array.from({ length: 16 }, (_, k) => trait(m, 18 + k * 12, m - 9, 24 + k * 12, INK, 1.5)).join('') + texte(m - 18, I + 6, 'I') + rond(m, I, 4) + rond(...A, 4) + texte(A[0] + 14, A[1] + 5, 'A');
  const normale = trait(m, I, 300, I, INK, 1.5, 'stroke-dasharray="6 5"');
  if (!etape) return svg(320, 216, 'Un miroir plan debout, le point I sur le miroir et la lampe A à droite', mur);
  if (etape === 1) return svg(320, 216, `Le rayon va de A à I, puis repart de l'autre côté de la normale, avec le même angle de ${i}°`, mur + normale + trait(...A, m, I, INK, 3) + pointe((A[0] + m) / 2, (A[1] + I) / 2, 'g', INK) + fleche(m, I, ...B) + texte(m + 52, I - 8, `${i}°`, { s: 15 }) + texte(m + 52, I + 22, `${i}°`, { c: RED, s: 15 }));
  return svg(320, 216, 'L\'image A′ est de l\'autre côté du miroir, à la même distance', mur + trait(m - d, A[1], ...A, OK, 2, 'stroke-dasharray="6 5"') + rond(m - d, A[1], 4, OK) + texte(m - d - 14, A[1] + 5, 'A′', { c: OK }));
}

// La caractéristique d'un dipôle : points [I, U], graduations sur les axes.
export function courbe(points, { nx, ny, pasx, pasy, lire }) {
  const X = (x) => 46 + (x / pasx) * (236 / nx), Y = (y) => 176 - (y / pasy) * (150 / ny), [x, y] = points.at(-1);
  const grille = Array.from({ length: nx }, (_, i) => trait(X((i + 1) * pasx), 176, X((i + 1) * pasx), 22, LINE, 1) + texte(X((i + 1) * pasx), 193, n((i + 1) * pasx), { s: 13 })).join('') + Array.from({ length: ny }, (_, i) => trait(46, Y((i + 1) * pasy), 286, Y((i + 1) * pasy), LINE, 1) + texte(38, Y((i + 1) * pasy) + 5, n((i + 1) * pasy), { a: 'end', s: 13 })).join('');
  return svg(320, 214, `Caractéristique : une droite qui passe par l'origine et par le point ${n(x)} ${lire[0]}, ${n(y)} V`, grille + fleche(46, 176, 312, 176, INK, 2) + fleche(46, 180, 46, 8, INK, 2) + texte(312, 210, `I (${lire[0]})`, { a: 'end', s: 14 }) + texte(56, 16, 'U (V)', { a: 'start', s: 14 }) + texte(36, 192, '0', { s: 13 })
    + trait(X(0), Y(0), X(x), Y(y), RED, 3) + points.map((p) => rond(X(p[0]), Y(p[1]), 3.5, RED)).join(''));
}
// Le montage qui sert à tracer une caractéristique.
export const montage = () => svg(320, 206, 'Un générateur de tension réglable, un ampèremètre en série avec le dipôle D, un voltmètre aux bornes de D', fil('M160 34H40V132H280V34Z') + fil('M112 132V178H208V132', RED)
  + boite(92, 16, 136, 36, 'G réglable') + appareil(280, 84, 'A', RED) + boite(130, 115, 60, 34, 'D') + appareil(160, 178, 'V', RED));

const boiteR = (x, y, t) => boite(x - 28, y - 16, 56, 32, t);
// Deux résistances en dérivation sur un générateur.
export const derivation = (a, b) => svg(320, 190, `${a} et ${b} en dérivation aux bornes d'un générateur`, fil('M160 28H30V110H78M242 110H290V28H160M78 110V76H242V110M78 110V152H242V110') + pile(160, 28) + boiteR(160, 76, a) + boiteR(160, 152, b)
  + pointe(66, 28, 'g') + texte(76, 18, 'I', { c: RED }) + pointe(112, 76, 'd') + texte(104, 64, 'I₁', { c: RED }) + pointe(112, 152, 'd') + texte(104, 176, 'I₂', { c: RED }));
// R₁ et R₂ en série, et R₃ en dérivation avec elles.
export const mixte = () => svg(320, 156, 'Entre A et B, il y a deux branches : R₁ puis R₂ en haut, R₃ en bas', fil('M8 78H60M260 78H312M60 78V36H260V78M60 78V120H260V78') + rond(20, 78, 4) + texte(20, 66, 'A') + rond(300, 78, 4) + texte(300, 66, 'B') + boiteR(124, 36, 'R₁') + boiteR(204, 36, 'R₂') + boiteR(164, 120, 'R₃')
  + pointe(52, 78, 'd') + texte(44, 66, 'I', { c: RED }) + pointe(90, 36, 'd') + texte(80, 22, 'I₁', { c: RED }) + pointe(110, 120, 'd') + texte(98, 146, 'I₂', { c: RED }));
export const diviseur = () => svg(320, 206, 'Un générateur, deux résistances R et R′ en série, un voltmètre V aux bornes de l\'ensemble, un voltmètre V′ aux bornes de R′', fil('M40 100V20H200V186H40V100M110 20V186M200 104H280V186H200') + `<g transform="rotate(90 40 100)">${pile(40, 100)}</g>` + boite(172, 40, 56, 40, 'R') + boite(172, 124, 56, 40, 'R′') + appareil(110, 102, 'V') + appareil(280, 146, 'V′'));
// Trois lampes : toutes en série, ou L₁ et L₂ en série avec L₃ en dérivation.
export const lampes = (U, serie, u) => {
  const l = (x, y, t, v) => rond(x, y, 17, RED, SOFT) + trait(x - 11, y - 11, x + 11, y + 11, INK, 1.5) + trait(x - 11, y + 11, x + 11, y - 11, INK, 1.5) + texte(x, y + 36, `${t} (${v} V)`, { s: 14 });
  return serie
    ? svg(320, 164, `Générateur de ${U} V avec les trois lampes en série`, fil('M160 28H30V108H290V28Z') + pile(160, 28) + texte(188, 18, `${U} V`, { a: 'start', c: OK }) + l(80, 108, 'L₁', u[0]) + l(160, 108, 'L₂', u[1]) + l(240, 108, 'L₃', u[2]))
    : svg(320, 238, `Générateur de ${U} V : L₁ et L₂ en série dans une branche, L₃ seule dans l'autre`, fil('M160 28H30V178H290V28ZM30 96H290') + pile(160, 28) + texte(188, 18, `${U} V`, { a: 'start', c: OK }) + l(100, 96, 'L₁', u[0]) + l(220, 96, 'L₂', u[1]) + l(160, 178, 'L₃', u[2]));
};

// Électrolyse de l'eau : deux tubes, deux électrodes nommées. entree : l'électrode où entre le courant ('gauche' ou 'droite').
export function eau(a, b, entree) {
  const g = entree === 'gauche', tube = (x, v) => `<path d="M${x - 20} 116V44C${x - 20} 20 ${x + 20} 20 ${x + 20} 44V116" fill="${SOFT}" stroke="${INK}" stroke-width="3"/><path d="M${x - 19} ${v}H${x + 19}" stroke="${INK}" stroke-width="2"/>`;
  // Le tube de la cathode contient deux fois plus de gaz.
  return svg(320, 200, `Électrolyse de l'eau. Le courant entre par l'électrode ${g ? a : b} et sort par l'électrode ${g ? b : a}.`, `<path d="M60 70V138H260V70" fill="none" stroke="${INK}" stroke-width="3"/>` + trait(62, 84, 98, 84, INK, 1.5) + trait(140, 84, 180, 84, INK, 1.5) + trait(222, 84, 258, 84, INK, 1.5) + tube(120, g ? 52 : 74) + tube(200, g ? 74 : 52)
    + trait(120, 178, 120, 86, INK, 6) + trait(200, 178, 200, 86, INK, 6) + trait(20, 178, 120, 178) + trait(200, 178, 300, 178) + (g ? pointe(74, 178, 'd') + pointe(262, 178, 'd') + texte(66, 168, 'I', { c: RED }) : pointe(58, 178, 'g') + pointe(246, 178, 'g') + texte(256, 168, 'I', { c: RED }))
    + texte(98, 160, a, { c: RED, gras: 1 }) + texte(222, 160, b, { c: RED, gras: 1 }) + texte(160, 156, 'eau + soude', { s: 13 }));
}
// Électrolyse du sulfate de cuivre : la tige de cuivre (3) s'use en bas (4), le cuivre se dépose (2) sur la tige de graphite (1).
export const cuivre = () => svg(320, 214, 'Deux tiges dans une solution. À gauche, la tige 3 est reliée au grand trait du générateur, la borne plus. Son bout, 4, est plus fin. À droite, la tige 1 est reliée à la borne moins. Son bout, 2, est plus épais.', `<path d="M72 112H248V196H72Z" fill="${SOFT}"/><path d="M70 88V196H250V88" fill="none" stroke="${INK}" stroke-width="3"/>` + fil('M110 76V28H210V76') + pile(160, 28) + texte(140, 18, '+', { c: RED }) + texte(180, 18, '−')
  + `<path d="M101 72H119V134L113 172H107L101 134Z" fill="#c26a3a" stroke="${INK}" stroke-width="2"/><rect x="201" y="72" width="18" height="100" fill="#777" stroke="${INK}" stroke-width="2"/><path d="M196 128H224V178H196Z" fill="#c26a3a" stroke="${INK}" stroke-width="2"/>`
  + [[292, 84, 1, 220], [292, 152, 2, 226], [28, 84, 3, 100], [28, 156, 4, 104]].map(([x, y, t, a]) => trait(x < 160 ? x + 12 : x - 12, y, a, y, RED, 2) + rond(x, y, 12, RED, 'var(--soft)') + texte(x, y + 6, t, { c: RED })).join('') + texte(160, 190, 'sulfate de cuivre', { s: 13 }));

// Les deux isomères du butane, en formules développées.
export function isomeres() {
  const at = (x, y, t, c = INK) => texte(x, y + 6, t, { s: 15, c }), li = (x1, y1, x2, y2) => trait(x1, y1, x2, y2, INK, 1.8);
  // Un carbone et ses liaisons : g, d, h, b = l'atome d'hydrogène est écrit de ce côté.
  const C = (x, y, cotes) => at(x, y, 'C', RED) + [...cotes].map((s) => { const [u, v] = { g: [-1, 0], d: [1, 0], h: [0, -1], b: [0, 1] }[s]; return li(x + u * 9, y + v * 10, x + u * 21, y + v * 21) + at(x + u * 30, y + v * 31, 'H'); }).join('');
  const droit = [70, 130, 190, 250], un = droit.map((x, i) => C(x, 52, `hb${i === 0 ? 'g' : ''}${i === 3 ? 'd' : ''}`) + (i ? li(x - 51, 52, x - 9, 52) : '')).join('');
  const y = 172, deux = C(100, y, 'ghb') + C(160, y, 'h') + C(220, y, 'dhb') + li(109, y, 151, y) + li(169, y, 211, y) + li(160, y + 10, 160, y + 46) + C(160, y + 56, 'gdb');
  return svg(320, 292, 'Butane : quatre carbones à la suite. Isobutane : trois carbones à la suite, et un quatrième attaché à celui du milieu', un + texte(160, 108, 'butane', { c: OK }) + deux + texte(262, y + 62, 'isobutane', { c: OK }));
}

export const pente = (h) => svg(320, 142, `Une boule monte la pente de A à B. B est à ${h} au-dessus du sol.`, trait(10, 122, 300, 122, INK, 4) + trait(60, 122, 262, 40, INK, 3) + texte(58, 140, 'A') + texte(262, 26, 'B') + rond(120, 84, 11, INK, SOFT) + fleche(134, 78, 170, 63) + trait(262, 44, 262, 118, RED, 2, 'stroke-dasharray="6 5"') + texte(270, 86, h, { c: RED, a: 'start' }));
// L'œil : l'image tombe avant la rétine, dessus, ou derrière.
export const oeil = () => svg(320, 126, 'Œil myope : l\'image est en avant de la rétine. Œil normal : sur la rétine. Œil hypermétrope : derrière la rétine.', [['myope', 68], ['normal', 86], ['hypermétrope', 102]].map(([nom, p], i) => { const x = i * 106; return `<circle cx="${x + 58}" cy="50" r="30" fill="${SOFT}" stroke="${INK}" stroke-width="2.5"/>` + trait(x + 6, 36, x + 32, 36, RED, 2) + trait(x + 6, 64, x + 32, 64, RED, 2) + trait(x + 32, 36, x + p - 2, 50, RED, 2) + trait(x + 32, 64, x + p - 2, 50, RED, 2) + rond(x + p, 50, 3.5, OK) + texte(x + 54, 108, nom, { s: 14 }); }).join(''));

// Formule développée d'un alcane sans branche : n carbones à la suite.
export function alcane(c) {
  const p = Math.min(56, 252 / Math.max(c - 1, 1)), x0 = 160 - (p * (c - 1)) / 2, y = 60, at = (x, h, t, col = INK) => texte(x, h + 6, t, { s: 15, c: col }), li = (x1, y1, x2, y2) => trait(x1, y1, x2, y2, INK, 1.8);
  return svg(320, 120, `Formule développée : ${c} atomes de carbone à la suite et ${2 * c + 2} atomes d'hydrogène`, Array.from({ length: c }, (_, i) => { const x = x0 + i * p; return at(x, y, 'C', RED) + li(x, y - 10, x, y - 24) + at(x, y - 34, 'H') + li(x, y + 10, x, y + 24) + at(x, y + 34, 'H') + li(x + 9, y, x + (i < c - 1 ? p - 9 : 19), y); }).join('') + li(x0 - 9, y, x0 - 19, y) + at(x0 - 27, y, 'H') + at(x0 + (c - 1) * p + 27, y, 'H'));
}
