import { carres } from './generateurs.js';

// La leçon du prof : des passages { page, dit, traits }. La voix lit « dit » pendant que la main trace « traits ».
// Chaque signe est un ou plusieurs traits de stylo, dans une case de 20 de haut.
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
  '+': [12, 'M0 11L12 11', 'M6 5L6 17'],
  '=': [12, 'M0 8L12 8', 'M0 14L12 14'],
  '×': [10, 'M1 6L10 15', 'M10 6L1 15'],
  '(': [6, 'M5 -2C0 4 0 16 5 22'],
  ')': [6, 'M0 -2C5 4 5 16 0 22'],
  '→': [22, 'M0 10L21 10', 'M15 4L21 10L15 16'],
};
const E = 1.35, ECART = 3.5;
const largeur = (t) => [...t].reduce((l, c) => l + (c === ' ' || c === '√' ? 4 : SIGNES[c][0] + ECART), 0);

const longueur = (t) => largeur(t) + 14 * (t.match(/√/g)?.length || 0);
const DROITE = 308; // une ligne trop longue s'écrit plus petit

// Écrit un texte à partir de x, posé sur la ligne y. « √96 » trace la racine, puis le nombre dessous.
export function ecrire(texte, x, y, couleur = 'ink') {
  const e = Math.min(E, (DROITE - x) / longueur(texte)), traits = [], poser = (d) => traits.push({ d, x, y: y - 20 * e, e, couleur });
  for (const [bloc, sous] of texte.matchAll(/√(\d+)|[^√]/g)) {
    if (sous) { poser(`M0 12L3 10L7 21L11 -5L${14 + largeur(sous)} -5`); x += 14 * e; }
    for (const c of sous || bloc) {
      if (c === ' ') { x += 4 * e; continue; }
      const [l, ...d] = SIGNES[c];
      d.forEach(poser);
      x += (l + ECART) * e;
    }
    if (sous) x += 3 * e;
  }
  return traits;
}
const aDroite = (n, x, y, c) => ecrire(String(n), x - largeur(String(n)) * E, y, c);
const forme = (d, couleur) => [{ d, x: 0, y: 0, e: 1, couleur }];
const fin = (texte) => { const t = ecrire(texte, 0, 0); return t.at(-1).x + 30; };
const cadre = (x, y, l) => forme(`M${x} ${y - 37}L${x + l} ${y - 38}L${x + l + 1} ${y + 9}L${x - 1} ${y + 10}L${x} ${y - 38}`, 'ok');

// Simplifier √N : une page, toujours les mêmes gestes.
function simplifier(N, page, debut) {
  const l = carres(N), sorti = l.map(Math.sqrt), k = sorti.reduce((a, b) => a * b, 1), suite = [...debut];
  let reste = N, y = 88;
  suite.push({ page, dit: `J'écris ${N}, et je trace un trait.`, traits: [...aDroite(N, 104, y), ...forme(`M112 60L113 ${y + 44 * l.length + 8}`)] });
  l.forEach((c, i) => {
    // Les carrés essayés avant celui-ci ne tombent pas juste.
    const rates = [4, 9, 25, 49].filter((e) => e < c && (i === 0 || e >= l[i - 1]));
    if (i === 0) suite.push({ page, dit: `J'essaie 4, puis 9, puis 25, puis 49. Je commence toujours par 4.`, traits: [] });
    if (rates.length) suite.push({ page, dit: `${reste} divisé par ${rates.join(', ou par ')}, ça ne tombe pas juste. J'essaie ${c}.`, traits: [] });
    const q = reste / c;
    suite.push({ page, dit: `${reste} divisé par ${c}, ça fait ${q}.`, traits: [...ecrire(String(c), 124, y, 'red'), ...aDroite(q, 104, y + 44)] });
    suite.push({ page, dit: `La racine de ${c}, c'est ${sorti[i]}. Donc il sort ${i && sorti[i] === sorti[i - 1] ? 'encore ' : ''}un ${sorti[i]}.`, traits: ecrire(`→ ${sorti[i]}`, 160, y, 'ok') });
    reste = q; y += 44;
  });
  const cx = 104 - (largeur(String(reste)) * E) / 2 - 1, r = 9 + (largeur(String(reste)) * E) / 2;
  suite.push({ page, dit: `${reste} ne se divise plus par 4, ni par 9, ni par 25, ni par 49. Il reste donc sous la racine.`, traits: forme(`M${cx} ${y - 34}C${cx - r * 1.3} ${y - 34} ${cx - r * 1.3} ${y + 8} ${cx} ${y + 8}C${cx + r * 1.2} ${y + 8} ${cx + r * 1.2} ${y - 34} ${cx - 3} ${y - 35}`, 'red') });
  suite.push({ page, dit: `Je rassemble. Racine de ${N}, c'est ${sorti.join(' fois ')} fois racine de ${reste}.`, traits: ecrire(`√${N} = ${sorti.join(' × ')} × √${reste}`, 44, y + 52) });
  suite.push({ page, dit: `${l.length > 1 ? `${sorti.join(' fois ')}, ça fait ${k}. ` : ''}Donc racine de ${N}, c'est ${k} racine de ${reste}.`, traits: [...ecrire(`= ${k}√${reste}`, 44, y + 98), ...cadre(66, y + 98, fin(`${k}√${reste}`))] });
  return suite;
}

// La leçon complète pour √A + √B. Les deux nombres viennent de l'énoncé.
export function leconRacines(A, B) {
  const [a, b] = [A, B].map((N) => Math.sqrt(carres(N).reduce((x, y) => x * y, 1))), m = A / a ** 2;
  return [
    ...simplifier(A, 1, [
      { page: 1, dit: `On va calculer racine de ${A}, plus racine de ${B}.`, traits: ecrire(`√${A} + √${B}`, 44, 40) },
      { page: 1, dit: `Les deux racines sont différentes. Je les simplifie d'abord. Je commence par racine de ${A}.`, traits: forme(`M44 50L${44 + fin(`√${A}`)} 49`, 'red') },
    ]),
    ...simplifier(B, 2, [{ page: 2, dit: `Maintenant, racine de ${B}. C'est la même méthode.`, traits: ecrire(`√${B}`, 44, 40) }]),
    { page: 3, dit: `Je reviens à la question : racine de ${A}, plus racine de ${B}.`, traits: ecrire(`√${A} + √${B}`, 44, 40) },
    { page: 3, dit: `À la place, j'écris ${a} racine de ${m}, plus ${b} racine de ${m}.`, traits: ecrire(`= ${a}√${m} + ${b}√${m}`, 44, 94) },
    { page: 3, dit: `C'est la même racine. Alors j'additionne les nombres devant. C'est comme ${a} mangues plus ${b} mangues.`, traits: ecrire(`= (${a} + ${b})√${m}`, 44, 148) },
    { page: 3, dit: `${a} plus ${b}, ça fait ${a + b}. La réponse est ${a + b} racine de ${m}.`, traits: [...ecrire(`= ${a + b}√${m}`, 44, 206), ...cadre(66, 206, fin(`${a + b}√${m}`))] },
    { page: 3, dit: `Attention : le ${m} sous la racine ne change pas. À toi maintenant !`, traits: forme(`M${50 + fin(`= ${a + b}√`)} 224L${64 + fin(`= ${a + b}√`)} 224`, 'red') },
  ];
}
