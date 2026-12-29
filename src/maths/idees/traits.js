// Les traits des dessins à toucher. Tout tient dans une feuille de 320 sur 190 ; les couleurs sont dans espace.css.
export const nb = (x) => String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−');
export const pr = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
export const eg = (a, b) => Math.abs(a - b) < 1e-6;
export const signe = (x) => (x < 0 ? `− ${nb(-x)}` : `+ ${nb(x)}`);
// Une racine dans un dessin. « t » trace le signe et sa barre : il connaît la largeur des caractères d'Andika.
export const rs = (x) => `√{${x}}`;
const LARGEUR = { ' ': 0.27, '(': 0.41, ')': 0.41, ',': 0.32, '/': 0.51, a: 0.58, b: 0.58, c: 0.5, i: 0.3, k: 0.54, m: 0.84, o: 0.57, s: 0.49, '²': 0.41 };
const large = (s) => [...s].reduce((n, c) => n + (LARGEUR[c] ?? 0.6), 0);

const k = (x) => Math.round(x * 10) / 10;
export const t = (x, y, texte, c = '', ancre = 'middle') => {
  if (!String(texte).includes('√{')) return `<text x="${k(x)}" y="${k(y)}" text-anchor="${ancre}" class="${c}">${texte}</text>`;
  const h = c.includes('gros') ? 20 : c.includes('gras') ? 16 : c.includes('petit') ? 13 : 15, bouts = texte.split(/(√\{[^}]*\})/).filter(Boolean).map((b) => (b[0] === '√' ? [b.slice(2, -1), 0.66] : [b, 0]));
  let ici = x - (bouts.reduce((n, [b, r]) => n + (large(b) + r + (r ? 0.08 : 0)) * h, 0)) / 2, s = '';
  for (const [b, r] of bouts) {
    const w = large(b) * h;
    if (r) s += `<path d="M${k(ici + 0.05 * h)} ${k(y - 0.34 * h)}l${k(0.15 * h)} ${k(-0.08 * h)}l${k(0.18 * h)} ${k(0.44 * h)}L${k(ici + 0.6 * h)} ${k(y - 0.98 * h)}H${k(ici + 0.7 * h + w)}" class="rac ${c}"/>`;
    if (b.trim()) s += `<text x="${k(ici + r * h)}" y="${k(y)}" textLength="${k(w)}" xml:space="preserve" class="${c}">${b}</text>`;
    ici += (r + (r ? 0.08 : 0)) * h + w;
  }
  return s;
};
export const l = (x1, y1, x2, y2, c = 'trait') => `<path d="M${k(x1)} ${k(y1)}L${k(x2)} ${k(y2)}" class="${c}"/>`;
export const r = (x, y, w, h, c = 'doux') => `<rect x="${k(x)}" y="${k(y)}" width="${k(Math.max(0, w))}" height="${k(Math.max(0, h))}" class="${c}"/>`;
export const rond = (x, y, rayon, c = 'trait') => `<circle cx="${k(x)}" cy="${k(y)}" r="${k(rayon)}" class="${c}"/>`;
export const poly = (points, c = 'trait') => `<path d="M${points.map(([x, y]) => `${k(x)} ${k(y)}`).join('L')}Z" class="${c}"/>`;
export const chemin = (d, c = 'trait') => `<path d="${d}" class="${c}"/>`;
// Ce que l'élève peut prendre : toujours un point rouge entouré.
export const main = (x, y) => rond(x, y, 16, 'halo') + rond(x, y, 9, 'main');
export const pt = (x, y, nom = '', dx = 0, dy = -10) => rond(x, y, 4, 'point') + (nom ? t(x + dx, y + dy, nom) : '');
export const fleche = (x1, y1, x2, y2, c = 'c1') => {
  const d = Math.hypot(x2 - x1, y2 - y1);
  if (d < 1) return '';
  const u = (x2 - x1) / d, v = (y2 - y1) / d;
  return l(x1, y1, x2 - u * 7, y2 - v * 7, `${c} epais`) + `<path d="M${k(x2)} ${k(y2)}L${k(x2 - 12 * u + 6 * v)} ${k(y2 - 12 * v - 6 * u)}L${k(x2 - 12 * u - 6 * v)} ${k(y2 - 12 * v + 6 * u)}Z" class="${c} plein"/>`;
};
// Un point à l'angle a (en degrés, sens de la géométrie) sur un cercle.
export const polaire = (x, y, rayon, a) => [x + rayon * Math.cos((a * Math.PI) / 180), y - rayon * Math.sin((a * Math.PI) / 180)];
export const degre = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180) / Math.PI;
// L'arc de a jusqu'à b, dans le sens de la géométrie.
export const arc = (x, y, rayon, a, b, c = 'c3') => {
  const [x1, y1] = polaire(x, y, rayon, a), [x2, y2] = polaire(x, y, rayon, b);
  return `<path d="M${k(x1)} ${k(y1)}A${rayon} ${rayon} 0 ${b - a > 180 ? 1 : 0} 0 ${k(x2)} ${k(y2)}" class="${c}"/>`;
};
// La marque d'un angle droit en P, entre les directions de A et de B.
export const droit = (P, A, B, d = 11) => {
  const vers = (Q) => { const n = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1; return [((Q[0] - P[0]) / n) * d, ((Q[1] - P[1]) / n) * d]; }, a = vers(A), b = vers(B);
  return chemin(`M${k(P[0] + a[0])} ${k(P[1] + a[1])}L${k(P[0] + a[0] + b[0])} ${k(P[1] + a[1] + b[1])}L${k(P[0] + b[0])} ${k(P[1] + b[1])}`, 'rougetrait');
};

// Une droite graduée, avec zéro en x = 160.
export const axe = (y, borne = 6, u = 23) => {
  const X = (v) => 160 + u * v;
  let s = l(8, y, 312, y) + chemin(`M306 ${y - 5}L313 ${y}L306 ${y + 5}`);
  for (let v = -borne; v <= borne; v++) s += l(X(v), y - 5, X(v), y + 5) + t(X(v), y + 23, nb(v), v ? 'petit' : 'petit rouge');
  return { X, svg: s, lire: (x) => (x - 160) / u };
};
// Une glissière : l'élève y choisit un nombre. « saut » : un nombre écrit sur combien.
export const piste = (v, min, max, { y = 152, saut = max - min > 13 ? 5 : 1, nom = '' } = {}) => {
  const X = (n) => 38 + (244 * (n - min)) / (max - min);
  let s = r(30, y - 4, 260, 8, 'rail');
  for (let n = min; n <= max; n++) if (n % saut === 0) s += t(X(n), y + 28, nb(n), 'petit');
  return s + (nom ? t(14, y + 6, nom, 'gras') : '') + main(X(v), y);
};
export const lirePiste = (min, max) => (x) => min + ((x - 38) / 244) * (max - min);

// Un repère quadrillé : x de −8 à 8, y de −5 à 5.
export const U = 17;
export const X = (x) => 160 + U * x, Y = (y) => 95 - U * y;
export const lireXY = (x, y) => ({ x: (x - 160) / U, y: (95 - y) / U });
export const repere = (() => {
  let s = '';
  for (let x = -8; x <= 8; x++) s += l(X(x), 4, X(x), 186, 'grille');
  for (let y = -5; y <= 5; y++) s += l(18, Y(y), 302, Y(y), 'grille');
  s += l(8, 95, 312, 95) + l(160, 187, 160, 4) + t(X(1), 109, '1', 'petit') + t(152, Y(1) + 5, '1', 'petit') + t(152, 109, 'O', 'petit');
  return s;
})();
export const XY = ([x, y]) => [X(x), Y(y)];
export const vecteur = (A, B, c) => fleche(...XY(A), ...XY(B), c);
// La droite y = ax + b, coupée aux bords du repère.
export const droite = (a, b, c = 'c1 epais') => {
  const bouts = [];
  for (const x of [-8.2, 8.2]) { const y = a * x + b; if (Math.abs(y) <= 5.1) bouts.push([x, y]); }
  if (a) for (const y of [-5.1, 5.1]) { const x = (y - b) / a; if (Math.abs(x) <= 8.2) bouts.push([x, y]); }
  return bouts.length < 2 ? '' : l(...XY(bouts[0]), ...XY(bouts.at(-1)), c);
};

// Les leçons qui se regardent avant de se toucher. Deux styles :
// « bouge » : le dessin de la leçon avance tout seul ; « vers » = où il va, « fin » = la finesse du mouvement.
// « construit » : chaque phrase ajoute des morceaux [seconde, svg, dx, dy]. Avec dx et dy, le morceau arrive en
// glissant depuis cet écart. « efface » : on repart d'une feuille vide.
export const bouge = (fin, ...phrases) => ({ style: 'bouge', fin, phrases: phrases.map(([d, dire, vers]) => ({ d, dire, vers })) });
export const construit = (...phrases) => ({ style: 'construit', phrases: phrases.map(([d, dire, morceaux, efface]) => ({ d, dire, morceaux, efface: !!efface })) });
