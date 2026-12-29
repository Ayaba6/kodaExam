// L'écriture du prof : chaque signe est un ou plusieurs traits de stylo.
// Une majuscule va de 0 à 20, une minuscule de 9 à 20, une jambe descend à 27. Le premier nombre est la largeur.
const ROND = 'M9 11C7 8 0 8 0 14.5C0 21 7 21 9 17', O = 'M7.5 0C-2.5 0 -2.5 20 7.5 20C17.5 20 17.5 0 7.5 0';
const SIGNES = {
  0: [12, 'M6 0C2 0 0 5 0 10C0 16 2 20 6 20C10 20 12 16 12 10C12 4 10 0 6 0'],
  1: [6, 'M0 5L5 0L5 20'],
  2: [12, 'M0 5C1 1 4 0 6 0C10 0 12 3 11 7C10 11 4 15 0 20L12 20'],
  3: [12, 'M1 2C4 -1 11 0 11 5C11 8 8 9.5 5 9.5C9 9.5 12 11 12 15C12 20 4 22 0 17'],
  4: [12, 'M7 0L0 13L12 13', 'M9 7L9 20'],
  5: [12, 'M2 0L1 9C5 6 12 8 12 13C12 20 4 22 0 17', 'M2 0L11 0'],
  6: [12, 'M9 0C4 2 0 8 0 14C0 18 3 20 6 20C10 20 12 17 12 14C12 11 9 9 6 9C3 9 1 11 0 14'],
  7: [12, 'M0 0L12 0C9 6 6 12 4 20'],
  8: [12, 'M11 3C9 -1 2 -1 2 4C2 9 12 9 12 15C12 21 0 21 0 15C0 9 11 9 11 3'],
  9: [12, 'M11 6C11 2 9 0 6 0C2 0 0 3 0 6C0 10 3 11 5 11C8 11 11 9 11 6C11 12 9 17 5 20'],
  a: [9, ROND, 'M9 9L9 20'], b: [9, 'M0 0L0 20', 'M0 13C2 8 9 8 9 14.5C9 21 2 21 0 17'], c: [8, 'M8 11C5 7.5 0 9 0 14.5C0 20 5 21.5 8 18'],
  d: [9, ROND, 'M9 0L9 20'], e: [9, 'M0 14.5L9 14C9 7 0 7.5 0 14.5C0 20.5 6 21.5 9 18'], f: [7, 'M7 1C4 -1 2.5 1 2.5 5L2.5 20', 'M0 9.5L6 9.5'],
  g: [9, ROND, 'M9 9L9 23C9 28 3 28 0.5 25.5'], h: [8.5, 'M0 0L0 20', 'M0 13C2 8 8.5 7.5 8.5 13.5L8.5 20'], i: [1.5, 'M0.7 9L0.7 20', 'M0.7 4L0.7 4.6'],
  j: [4, 'M3.5 9L3.5 23C3.5 27 1 27 -0.5 26', 'M3.5 4L3.5 4.6'], k: [8, 'M0 0L0 20', 'M7.5 9L0.5 14.5L8 20'], l: [1.5, 'M0.7 0L0.7 20'],
  m: [14, 'M0 9L0 20', 'M0 12.5C1.5 8 7 7.5 7 13L7 20', 'M7 12.5C8.5 8 14 7.5 14 13L14 20'], n: [8.5, 'M0 9L0 20', 'M0 13C2 8 8.5 7.5 8.5 13.5L8.5 20'],
  o: [9.5, 'M4.7 9C-1.5 9 -1.5 20 4.7 20C11 20 11 9 4.7 9'], p: [9, 'M0 9L0 27', 'M0 13C2 8 9 8 9 14.5C9 21 2 21 0 17'], q: [9, ROND, 'M9 9L9 27'],
  r: [5.5, 'M0 9L0 20', 'M0 13C1.5 9.5 3.5 8.5 5.5 9.3'], s: [7, 'M7 10.5C5 8 0.5 8.5 0.5 11.5C0.5 15 7 13.5 7 17C7 21 1.5 20.8 0 18'],
  t: [6.5, 'M2.5 4L2.5 17C2.5 20.5 5 20.5 6.5 19', 'M0 9.5L6 9.5'], u: [8.5, 'M0 9L0 15C0 21.5 7 21 8.5 16', 'M8.5 9L8.5 20'], v: [9, 'M0 9L4.5 20L9 9'],
  w: [13, 'M0 9L3.5 20L6.5 10.5L9.5 20L13 9'], x: [9.5, 'M0 10.5C3 8 4 11 4.7 14.5C5.4 18 6.5 21 9.5 18.5', 'M9.5 9.5C6 9.5 3.5 19.5 0 19.5'],
  y: [9, 'M0 9L4.7 19', 'M9 9L3 27'], z: [8, 'M0 9L8 9L0 20L8 20'],
  A: [13, 'M0 20L6.5 0L13 20', 'M2.5 13.5L10.5 13.5'], B: [11, 'M0 0L0 20', 'M0 0C12 -1 12 9 0 9.5C14 9.5 14 20.5 0 20'], C: [13, 'M13 3.5C8 -2.5 0 1 0 10C0 19 8 22.5 13 16.5'],
  D: [13, 'M0 0L0 20', 'M0 0C17 0 17 20 0 20'], E: [10, 'M10 0L0 0L0 20L10 20', 'M0 9.5L8 9.5'], F: [10, 'M10 0L0 0L0 20', 'M0 9.5L8 9.5'],
  G: [14, 'M13 3.5C8 -2.5 0 1 0 10C0 19 9 22.5 13.5 17L13.5 11L8.5 11'], H: [12, 'M0 0L0 20', 'M12 0L12 20', 'M0 10L12 10'], I: [1.5, 'M0.7 0L0.7 20'],
  J: [7, 'M7 0L7 15C7 21 1 21 0 17'], K: [11, 'M0 0L0 20', 'M10.5 0L0.5 11L11 20'], L: [9, 'M0 0L0 20L9 20'], M: [15, 'M0 20L1 0L7.5 13L14 0L15 20'],
  N: [12, 'M0 20L0 0L12 20L12 0'], O: [15, O], P: [11, 'M0 0L0 20', 'M0 0C14 -1 14 11 0 11'], Q: [15, O, 'M9.5 14.5L15 21'], R: [12, 'M0 0L0 20', 'M0 0C14 -1 14 10.5 0 10.5L11.5 20'],
  S: [11, 'M10.5 3C7 -1.5 0 -0.5 0.5 5C1 10.5 11 8.5 11 14.5C11 21 3 21.5 0 17'], T: [13, 'M0 0L13 0', 'M6.5 0L6.5 20'], U: [12, 'M0 0L0 13C0 22 12 22 12 13L12 0'],
  V: [12, 'M0 0L6 20L12 0'], W: [18, 'M0 0L4.5 20L9 4L13.5 20L18 0'], X: [12, 'M0 0L12 20', 'M12 0L0 20'], Y: [12, 'M0 0L6 10L12 0', 'M6 10L6 20'], Z: [12, 'M0 0L12 0L0 20L12 20'],
  '+': [12, 'M0 11L12 11', 'M6 5L6 17'], '−': [11, 'M0 11L11 11'], '-': [6, 'M0 13L6 13'], '=': [12, 'M0 8L12 8', 'M0 14L12 14'], '×': [10, 'M1 6L10 15', 'M10 6L1 15'], '/': [9, 'M8.5 -2L0 22'],
  '<': [11, 'M11 4L0 11L11 18'], '>': [11, 'M0 4L11 11L0 18'], '≤': [11, 'M11 2L0 8.500L11 15', 'M0 20L11 20'], '≥': [11, 'M0 2L11 8.5L0 15', 'M0 20L11 20'], '≈': [13, 'M0 9C3 4 6 6 7 8S11 10 13 6', 'M0 16C3 11 6 13 7 15S11 17 13 13'], '≠': [12, 'M0 8L12 8', 'M0 14L12 14', 'M10 3L2 19'],
  '(': [6, 'M5 -2C0 4 0 16 5 22'], ')': [6, 'M0 -2C5 4 5 16 0 22'], '[': [5, 'M5 -2L0 -2L0 22L5 22'], ']': [5, 'M0 -2L5 -2L5 22L0 22'], '|': [1.5, 'M0.7 -2L0.7 22'],
  '{': [7, 'M7 -2C3 -2 4 2 4 5C4 9 2 10 0 10C2 10 4 11 4 15C4 18 3 22 7 22'], '}': [7, 'M0 -2C4 -2 3 2 3 5C3 9 5 10 7 10C5 10 3 11 3 15C3 18 4 22 0 22'],
  '∈': [11, 'M10.5 3C-3 1 -3 19 10.5 17', 'M0.5 10L9 10'], '∩': [12, 'M0 20L0 9C0 -1 12 -1 12 9L12 20'],
  '∅': [13, 'M6.5 3C-1 3 -1 18 6.5 18C14 18 14 3 6.5 3', 'M12 0L1 21'],
  '∞': [17, 'M8.5 11C4 4 0 7 0 11C0 15 4 18 8.5 11C13 4 17 7 17 11C17 15 13 18 8.5 11'], '%': [14, 'M12 0L2 20', 'M3 1C-1 1 -1 8 3 8C7 8 7 1 3 1', 'M11 12C7 12 7 19 11 19C15 19 15 12 11 12'],
  ',': [2, 'M1.5 18.5L0 23.5'], '.': [1.5, 'M0.7 19.4L0.7 20'], ':': [1.5, 'M0.7 9L0.7 9.6', 'M0.7 18L0.7 18.6'], ';': [2, 'M1.5 9L1.5 9.6', 'M1.5 18L0 23'], '\'': [1.5, 'M1.2 0L0.4 5'],
  '?': [9, 'M0 4C1 -1 9 -1 9 4.5C9 9 4.500 9 4.5 14', 'M4.5 19.4L4.5 20'], '!': [1.5, 'M0.7 0L0.7 14', 'M0.7 19.4L0.7 20'], '°': [6, 'M3 0C-1 0 -1 6 3 6C7 6 7 0 3 0'],
  '…': [10, 'M0.7 19.4L0.7 20', 'M5 19.4L5 20', 'M9.3 19.4L9.3 20'],
  '‰': [23, 'M12 0L2 20', 'M3 1C-1 1 -1 8 3 8C7 8 7 1 3 1', 'M11 12C7 12 7 19 11 19C15 19 15 12 11 12', 'M20 12C16 12 16 19 20 19C24 19 24 12 20 12'],
  'Œ': [22, O, 'M22 0L12.5 0L12.5 20L22 20', 'M12.5 9.5L20 9.5'],
  '÷': [12, 'M0 11L12 11', 'M6 5L6 5.6', 'M6 16.4L6 17'], '“': [5, 'M1.8 0C0 1.5 0 3.5 1 5', 'M5.3 0C3.5 1.5 3.5 3.5 4.5 5'], '”': [5, 'M0.5 0C1.8 1.5 1.8 3.5 0.2 5', 'M4 0C5.3 1.5 5.3 3.5 3.7 5'],
  'œ': [17, 'M4.7 9C-1.5 9 -1.5 20 4.7 20C9.5 20 9.5 9 4.7 9', 'M8.5 14.5L17 14C17 7 8.5 7.5 8.5 14.5C8.5 20.5 14 21.5 17 18'], '«': [11, 'M5 8L0 13L5 18', 'M11 8L6 13L11 18'], '»': [11, 'M0 8L5 13L0 18', 'M6 8L11 13L6 18'],
  // La physique-chimie : ohm, dioptrie, masse volumique, R prime, puissance.
  'Δ': [15, 'M7.5 0L0 20L15 20L7.5 0'], 'Ω': [15, 'M0 20L5 20C-2 15 -2 0 7.5 0C17 0 17 15 10 20L15 20'], 'δ': [9, 'M8 1.5C5 -1 1.5 0 2.5 3.5C3.5 7 9 9 9 14.5C9 22 0 22 0 14.5C0 10 3 8 6 8.5'], 'ρ': [9, 'M0 27L0 14.5C0 7 9 7 9 14.5C9 21.5 2 21.5 0 17'], '′': [3, 'M3 -1L1 6'],
  '𝒫': [15, 'M7 3C7 10 5 18 1 20', 'M0 7C0 -2 15 -3 15 5C15 11 9 13 6 10.5'],
  '→': [22, 'M0 10L21 10', 'M15 4L21 10L15 16'], 'π': [11, 'M0 9.5L11 9.5', 'M3 9.5L2.5 20', 'M8 9.5L8.5 20'],
};
const ACCENTS = { '\u0301': 'M-1.5 6L3 2.5', '\u0300': 'M-3 2.5L1.5 6', '\u0302': 'M-3.5 6L0 3L3.5 6', '\u0308': 'M-2.5 4.5L-2.5 5.1M2.5 4.5L2.5 5.1', '\u0327': 'M0 20C3 22 2 25 -1.5 24.5' };
const PETITS = { '²': '2', '³': '3', '⁴': '4', '⁵': '5', '¹': '1', '⁺': '+', '⁻': '−' };
const BAS = '₀₁₂₃₄₅₆₇₈₉';
const ECART = 3.5, ESPACE = 5.5;
export const TAILLE = 1.35; // la plus grande écriture

const MOTIF = /⦃([^¦]*)¦([^⦄]*)⦄|√⟦([^⟧]*)⟧|√(\d+)|_(.)|⟪([^⟫]*)⟫|\P{M}\p{M}*/gsu;
// Un caractère inconnu lève une erreur : les tests le voient avant l'élève.
const signe = (c) => { if (!SIGNES[c]) throw new Error(`Signe non dessiné : ${c}`); return SIGNES[c]; };

// Pose un mot à partir de x. Sans « traits », on mesure seulement. Rend la position suivante.
function mot(t, x, y, e, couleur, traits) {
  const haut = y - 20 * e, poser = (d, px = x, py = haut, pe = e) => traits?.push({ d, x: px, y: py, e: pe, couleur });
  for (const [c, num, den, r1, r2, indice, vec] of t.normalize('NFC').matchAll(MOTIF)) {
    const sous = r1 ?? r2, bas = indice ?? (BAS.includes(c) ? String(BAS.indexOf(c)) : undefined);
    if (num !== undefined) {
      // Une fraction : le haut, la barre, puis le bas, centrés sur le milieu des autres signes.
      const f = e * 0.92, ln = mot(num, 0, 0, f), ld = mot(den, 0, 0, f), l = Math.max(ln, ld) + 4 * e, m = y - 9 * e;
      mot(num, x + (l - ln) / 2 + 1, m - 6 * e, f, couleur, traits);
      poser(`M0 0L${l / e} 0`, x, m);
      mot(den, x + (l - ld) / 2 + 1, m + 6 * e + 20 * f, f, couleur, traits);
      x += l + 5 * e;
    } else if (sous !== undefined) {
      const l = mot(sous, 0, 0, 1);
      poser(`M0 12L3 10L7 21L11 -5L${12 + l} -5`);
      mot(sous, x + 14 * e, y, e, couleur, traits); x += (17 + l) * e;
    } else if (vec !== undefined) {
      const l = mot(vec, 0, 0, 1) - ECART;
      poser(`M0 -5L${l} -5M${l - 4} -8L${l} -5L${l - 4} -2`);
      x = mot(vec, x, y, e, couleur, traits);
    } else if (bas) { signe(bas).slice(1).forEach((d) => poser(d, x, y - 7 * e, e * 0.55)); x += (signe(bas)[0] * 0.55 + ECART) * e;
    } else if (PETITS[c]) { signe(PETITS[c]).slice(1).forEach((d) => poser(d, x - e, haut - 5 * e, e * 0.55)); x += 8.5 * e;
    } else if (c === '\u00a0' || c === ' ') x += ESPACE * e;
    else {
      const [base, ...marques] = SIGNES[c] ? [c] : c.normalize('NFD'), [l, ...d] = signe(base), grand = /[A-Z]/.test(base);
      d.forEach((k) => poser(k));
      marques.forEach((k) => { if (!ACCENTS[k]) throw new Error(`Accent non dessiné : ${c}`); poser(ACCENTS[k], x + (l / 2) * e, haut - (grand && k !== '\u0327' ? 8 * e : 0)); });
      x += (l + ECART) * e;
    }
  }
  return x;
}
export const longueur = (t) => mot(t, 0, 0, 1);

// Écrit sur une seule ligne, plus petit si la place manque.
export const DROITE = 308;
export function ecrire(texte, x, y, couleur = 'ink', taille = TAILLE) {
  const traits = [];
  mot(texte, x, y, Math.min(taille, (DROITE - x) / longueur(texte)), couleur, traits);
  return traits;
}

// Le HTML des corrections devient un texte simple : √⟦96⟧ pour une racine, x_B pour un indice.
export const simple = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<span class="rac">√<span class="r">(.*?)<\/span><\/span>/g, (_, r) => `√⟦${r.replace(/ /g, '\u00a0')}⟧`)
  .replace(/<span class="vec">(.*?)<\/span>/g, '⟪$1⟫').replace(/<sub>(.*?)<\/sub>/g, (_, i) => [...i].map((c) => `_${c}`).join('')).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/ {2,}/g, ' ').trim();

// Le chemin inverse, pour afficher une phrase.
export const enHtml = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/√⟦([^⟧]*)⟧/g, '<span class="rac">√<span class="r">$1</span></span>').replace(/⟪([^⟫]*)⟫/g, '<span class="vec">$1</span>').replace(/(?:_[^\s_])+/g, (x) => `<sub>${x.replace(/_/g, '')}</sub>`);

// « 48 / 6 » devient une vraie fraction. Le haut va jusqu'au signe précédent : 4 × 20 / 10, c'est (4 × 20) sur 10.
const seul = (m) => { let p = 0; return /^[([]/.test(m) && [...m].every((c, i) => { p += '(['.includes(c) - ')]'.includes(c); return p > 0 || i === m.length - 1; }) ? m.slice(1, -1) : m; };
function fractions(t) {
  const sortie = [];
  let bas = false;
  for (const m of t.replace(/ \/ (\p{Ll}{3,}(?: [\p{Ll}']+)+)/gu, (_, x) => ` / ${x.replace(/ /g, '\u00a0')}`).split(' ')) {
    if (m === '/') {
      const haut = [];
      // « 80 % veut dire 80 / 100 » : devant un nombre, les mots restent hors de la fraction.
      const nombre = /^[\d\u00a0,]+$/.test(sortie.at(-1));
      while (sortie.length && !/^[=≈≤≥<>≠+−]$|[:,.]$/.test(sortie.at(-1).replace(/\u00a0/g, '')) && !(nombre && /^\p{Ll}{3,}$/u.test(sortie.at(-1)))) haut.unshift(sortie.pop());
      sortie.push(`⦃${seul(haut.join('\u00a0'))}¦`); bas = true;
    } else if (bas) { const [, d, reste] = m.match(/^(.*?)([.,;]?)$/); sortie[sortie.length - 1] += `${seul(d)}⦄${reste}`; bas = false; } else sortie.push(m);
  }
  return sortie.join(' ');
}
// Une parenthèse ou un intervalle ne se coupe jamais à la ligne.
const lier = (t) => { let p = 0; return [...t.replace(/[[\]][^[\]();]*;[^[\]();]*[[\]]/g, (x) => x.replace(/ /g, '\u00a0')).replace(/\{.*?\}/g, (x) => x.replace(/ /g, '\u00a0'))].map((c) => { if (c === '(') p++; if (c === ')') p--; return c === ' ' && p ? '\u00a0' : c; }).join(''); };

// Coupe un calcul en lignes : grand s'il tient, un peu plus petit sinon, puis à la ligne avant un signe, jamais après.
// Une ligne qui contient une fraction prend deux lignes de cahier.
const GAUCHE = 40, PLACE = DROITE - GAUCHE, GRAND = 1.12, PETIT = 0.92;
const rangs = (lignes) => lignes.map((t) => ({ t, n: t.includes('⦃') ? 2 : 1 }));
export function couper(calcul) {
  const texte = fractions(lier(calcul.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'))), l = longueur(texte);
  if (l * GRAND <= PLACE) return { e: GRAND, lignes: rangs([texte]) };
  if (l * PETIT <= PLACE) return { e: PLACE / l, lignes: rangs([texte]) };
  const e = PETIT, lignes = [''];
  for (const m of texte.replace(/ (?=[:;?!%])/g, '\u00a0').replace(/(^|[ \u00a0])([=≈≤≥<>≠+−×]) /g, '$1$2\u00a0').replace(/« /g, '«\u00a0').replace(/ et (?=(?:\p{L}|𝒫)$)/u, ' et\u00a0').replace(/(\d) (?=[A-Z][a-z]?[₀-₉])|(?<=, \d) (?=\p{Ll}{5})/gu, '$1\u00a0').replace(/(\d) (?=(?:[cm]?m[²³]?|F|km|N|N\/kg|k?g|g\/cm³|k?J|k?W|kWh|V|m?A|Ω|δ|L|°C|m\/s|km\/h|s|min|h)(?![\p{L}\/]))/gu, '$1\u00a0').replace(/ »/g, '\u00a0»').split(' ')) {
    const essai = lignes.at(-1) ? `${lignes.at(-1)} ${m}` : m;
    if (lignes.at(-1) && longueur(essai) * e > PLACE - (lignes.length > 1 ? 14 : 0)) lignes.push(m); else lignes[lignes.length - 1] = essai;
  }
  return { e, lignes: rangs(lignes) };
}
