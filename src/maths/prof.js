import { carres } from './generateurs.js';
import { couper, DROITE, ecrire, enHtml, longueur, simple, TAILLE as E } from './ecriture.js';
import { finDe, parolesEtape } from './paroles.js';
import { dire as direMaths } from './voix.js';
import { direPc } from '../pc/voix.js';
import { direSvt } from '../svt/voix.js';
import { direHg } from '../hg/voix.js';
import { direFr } from '../fr/voix.js';
import { direEn } from '../en/voix.js';

// La leçon du prof : des passages { page, titre, dit, ecrit, traits }.
// En anglais, « morceaux » dit quelle voix lit chaque bout de « dit » : { en, t }.
// La voix lit « dit » pendant que la main trace « traits ». « ecrit » est la phrase affichée, si elle diffère.
const aDroite = (n, x, y, c) => ecrire(String(n), x - longueur(String(n)) * E, y, c);
const forme = (d, couleur) => [{ d, x: 0, y: 0, e: 1, couleur }];
const fin = (texte) => longueur(texte) * E + 10;
const cadre = (x, y, l) => forme(`M${x} ${y - 37}L${x + l} ${y - 38}L${x + l + 1} ${y + 9}L${x - 1} ${y + 10}L${x} ${y - 38}`, 'ok');

// Simplifier √N : une page, toujours les mêmes gestes.
function simplifier(N, page, debut) {
  const l = carres(N), sorti = l.map(Math.sqrt), k = sorti.reduce((a, b) => a * b, 1), titre = `Simplifie √${N}`, suite = [...debut];
  let reste = N, y = 88;
  suite.push({ page, titre, dit: `J'écris ${N}, et je trace un trait.`, traits: [...aDroite(N, 104, y), ...forme(`M112 60L113 ${y + 44 * l.length + 8}`)] });
  l.forEach((c, i) => {
    // Les carrés essayés avant celui-ci ne tombent pas juste.
    const rates = [4, 9, 25, 49].filter((e) => e < c && (i === 0 || e >= l[i - 1]));
    if (i === 0) suite.push({ page, titre, dit: `J'essaie 4, puis 9, puis 25, puis 49. Je commence toujours par 4.`, traits: [] });
    if (rates.length) suite.push({ page, titre, dit: `${reste} divisé par ${rates.join(', ou par ')}, ça ne tombe pas juste. J'essaie ${c}.`, traits: [] });
    const q = reste / c;
    suite.push({ page, titre, dit: `${reste} divisé par ${c}, ça fait ${q}.`, traits: [...ecrire(String(c), 124, y, 'red'), ...aDroite(q, 104, y + 44)] });
    suite.push({ page, titre, dit: `La racine de ${c}, c'est ${sorti[i]}. Donc il sort ${i && sorti[i] === sorti[i - 1] ? 'encore ' : ''}un ${sorti[i]}.`, traits: ecrire(`→ ${sorti[i]}`, 160, y, 'ok') });
    reste = q; y += 44;
  });
  const cx = 104 - (longueur(String(reste)) * E) / 2 - 1, r = 9 + (longueur(String(reste)) * E) / 2;
  suite.push({ page, titre, dit: `${reste} ne se divise plus par 4, ni par 9, ni par 25, ni par 49. Il reste donc sous la racine.`, traits: forme(`M${cx} ${y - 34}C${cx - r * 1.3} ${y - 34} ${cx - r * 1.3} ${y + 8} ${cx} ${y + 8}C${cx + r * 1.2} ${y + 8} ${cx + r * 1.2} ${y - 34} ${cx - 3} ${y - 35}`, 'red') });
  suite.push({ page, titre, dit: `Je rassemble. Racine de ${N}, c'est ${sorti.join(' fois ')} fois racine de ${reste}.`, traits: ecrire(`√${N} = ${sorti.join(' × ')} × √${reste}`, 44, y + 52) });
  suite.push({ page, titre, dit: `${l.length > 1 ? `${sorti.join(' fois ')}, ça fait ${k}. ` : ''}Donc racine de ${N}, c'est ${k} racine de ${reste}.`, traits: [...ecrire(`= ${k}√${reste}`, 44, y + 98), ...cadre(66, y + 98, fin(`${k}√${reste}`))] });
  return suite;
}

const leconRacine = (N) => [
  ...simplifier(N, 1, [{ page: 1, titre: `Simplifie √${N}`, dit: `On va simplifier racine de ${N}.`, traits: ecrire(`√${N}`, 44, 40) }]),
  { page: 1, titre: `Simplifie √${N}`, dit: 'C\'est fini. Maintenant, refais-le seul sur ta feuille.', traits: [] },
];

// La leçon complète pour √A + √B. Les deux nombres viennent de l'énoncé.
export function leconRacines(A, B) {
  const [a, b] = [A, B].map((N) => Math.sqrt(carres(N).reduce((x, y) => x * y, 1))), m = A / a ** 2;
  const sous = 44 + (longueur(`= ${a + b}`) + 14) * E; // là où commence le nombre sous la racine de la réponse
  return [
    ...simplifier(A, 1, [
      { page: 1, titre: `Simplifie √${A}`, dit: `On va calculer racine de ${A}, plus racine de ${B}.`, traits: ecrire(`√${A} + √${B}`, 44, 40) },
      { page: 1, titre: `Simplifie √${A}`, dit: `Les deux racines sont différentes. Je les simplifie d'abord. Je commence par racine de ${A}.`, traits: forme(`M44 50L${44 + fin(`√${A}`)} 49`, 'red') },
    ]),
    ...simplifier(B, 2, [{ page: 2, titre: `Simplifie √${B}`, dit: `Maintenant, racine de ${B}. C'est la même méthode.`, traits: ecrire(`√${B}`, 44, 40) }]),
    { page: 3, titre: 'Additionne', dit: `Je reviens à la question : racine de ${A}, plus racine de ${B}.`, traits: ecrire(`√${A} + √${B}`, 44, 40) },
    { page: 3, titre: 'Additionne', dit: `À la place, j'écris ${a} racine de ${m}, plus ${b} racine de ${m}.`, traits: ecrire(`= ${a}√${m} + ${b}√${m}`, 44, 94) },
    { page: 3, titre: 'Additionne', dit: `C'est la même racine. Alors j'additionne les nombres devant. C'est comme ${a} mangues plus ${b} mangues.`, traits: ecrire(`= (${a} + ${b})√${m}`, 44, 148) },
    { page: 3, titre: 'Additionne', dit: `${a} plus ${b}, ça fait ${a + b}. La réponse est ${a + b} racine de ${m}.`, traits: [...ecrire(`= ${a + b}√${m}`, 44, 206), ...cadre(66, 206, fin(`${a + b}√${m}`))] },
    { page: 3, titre: 'Additionne', dit: `Attention : le ${m} sous la racine ne change pas. À toi maintenant !`, traits: forme(`M${sous} 224L${sous + longueur(String(m)) * E - 4} 224`, 'red') },
  ];
}

export const PAS = 34, BAS = 334; // hauteur d'une ligne et de la page
const PREMIERE = 30;

// Un dessin de la correction : la main le trace, réduit pour tenir dans la page.
function figure(svg) {
  const [, x, y, l, h] = svg.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
  const e = Math.min(1.05, (DROITE - 38) / l, 200 / h);
  return { dessin: svg.replace(/^[^<]*<svg[^>]*>|<\/svg>\s*$/g, ''), x: 38 + (DROITE - 38 - l * e) / 2 - x * e, haut: -y * e, e, h: h * e };
}

// Toute correction détaillée devient une leçon : le titre de l'étape, chaque calcul, puis le dessin et la raison.
function leconEtapes(id, ex, lire) {
  const l = [], n = ex.s.length, anglais = id.startsWith('en-'), dire = id.startsWith('pc-') ? direPc : id.startsWith('svt-') ? direSvt : id.startsWith('hg-') ? direHg : id.startsWith('fr-') ? direFr : direMaths;
  const voix = (html) => { if (!anglais) return { dit: dire(html) }; const morceaux = direEn(html); return { dit: morceaux.map((x) => x.t).join(' '), morceaux }; };
  let page = 1, y = 0;
  // Une phrase s'affiche avec les signes de maths, et se dit avec des mots.
  // Une longue parole est dite en plusieurs fois : le texte tient en trois lignes, et les boutons ne bougent pas.
  const parle = (titre, texte, traits) => texte.split(/(?<=[.!?]) (?=\p{Lu})/u).reduce((a, m) => { if (a.length && `${a.at(-1)} ${m}`.length <= 70) a[a.length - 1] += ` ${m}`; else a.push(m); return a; }, []).forEach((m, i) => l.push({ page, titre, ...voix(enHtml(m)), ecrit: enHtml(m), traits: i ? [] : traits }));
  const question = lire && voix(ex.question ?? ex.q), intro = 'On lit d\'abord la question.';
  const debut = lire ? { dit: `${intro} ${question.dit}`, morceaux: question.morceaux && [{ en: false, t: intro }, ...question.morceaux], ecrit: "On lit d'abord la question." } : { dit: 'On corrige ensemble. Regarde bien chaque étape.' };
  l.push({ page, titre: lire ? 'La question' : 'La correction', ...debut, traits: [] });
  const tourner = () => { page++; y = 0; };
  ex.s.forEach((etape, i) => {
    // Sans calcul, le prof écrit la leçon au tableau : une phrase par ligne.
    const e = etape.calcul.length ? etape : { ...etape, calcul: etape.pourquoi.split('<br>'), pourquoi: '' };
    const lignes = e.calcul.map((c) => couper(simple(c))), fig = e.dessin && figure(e.dessin), dernier = i === n - 1;
    const total = (c) => c.lignes.reduce((a, r) => a + r.n, 0), nb = lignes.reduce((a, c) => a + total(c), 0), haut = nb * PAS + (fig ? fig.h + 10 : 0);
    const tient = (h) => y + h <= BAS - 8;
    // Une étape reste entière sur une page quand c'est possible. Une leçon écrite peut avoir son dessin sur la page suivante.
    if (y > 0 && !tient(e === etape ? haut : nb * PAS)) tourner();
    const mots = parolesEtape(id, simple(e.faire), e.calcul.map(simple), simple(e.pourquoi || ''), !!fig);
    const titre = `Étape ${i + 1} sur ${n} : ${e.faire}`;
    parle(titre, mots.avant, ecrire(`${i + 1})`, 5, y + PREMIERE + (lignes[0].lignes[0].n - 1) * 15, 'red', 0.8));
    e.calcul.forEach((c, k) => {
      const { e: taille, lignes: rangs } = lignes[k];
      if (!tient(total(lignes[k]) * PAS)) tourner();
      const couleur = dernier && k === e.calcul.length - 1 ? 'ok' : 'ink';
      parle(titre, mots.lignes[k], rangs.flatMap((r, j) => {
        const base = y + PREMIERE + (r.n - 1) * 15;
        y += r.n * PAS;
        return ecrire(r.t, 40 + (j ? 14 : 0), base, couleur, taille);
      }));
    });
    if (fig && !tient(fig.h + 10)) tourner();
    if (fig || mots.apres) parle(titre, mots.apres || 'Regarde le dessin.', fig ? [{ ...fig, y: y + 8 + fig.haut }] : []);
    if (fig) y += fig.h + 10;
    // On reprend sur une ligne du cahier.
    y = Math.ceil(y / PAS) * PAS;
  });
  parle('C\'est fini', finDe(id, ex.s.map((e) => simple(e.faire)), simple(ex.s.flatMap((e) => [...e.calcul, e.pourquoi || '']).join(' '))), []);
  return l.map((x) => ({ ...x, pas: PAS }));
}

// La leçon d'un exercice, ou rien s'il n'a pas d'étapes détaillées. Avec « lire », le prof lit d'abord la question.
export function leconDe(id, ex, lire = false) {
  // Une rédaction ou une dictée se corrige avec sa grille, pas au tableau.
  if (typeof ex.s[0] === 'string' || ex.sujets || ex.dictee) return null;
  const n = [...ex.q.matchAll(/"r">(\d+)</g)].map((x) => +x[1]);
  if (id === 'racines' && !ex.qcm && n.length === 2 && ex.q.startsWith('Calcule')) return leconRacines(...n);
  if (id === 'racines' && !ex.qcm && n.length === 1 && ex.q.startsWith('Écris')) return leconRacine(n[0]);
  return leconEtapes(id, ex, lire);
}
