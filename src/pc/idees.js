import { arc, chemin, degre, eg, l, lirePiste, main, nb, piste, polaire, poly, r, rond, t } from '../maths/idees/traits.js';

// Les idées à toucher de la physique-chimie. Même forme que celles des maths : voir maths/idees/index.js.
const mil = (x) => nb(x).replace(/\B(?=(\d{3})+$)/g, ' '); // 252 000
const env = (x) => (eg(x * 100, Math.round(x * 100)) ? '=' : '≈');
const s = (n) => (n > 1 ? 's' : '');
// Deux glissières l'une sous l'autre.
const H1 = 108, H2 = 152;
const deux = (a, b, [a0, a1], [b0, b1]) => (x, y, d) => (d[1] < 130 ? { [a]: lirePiste(a0, a1)(x) } : { [b]: lirePiste(b0, b1)(x) });

const TEMPS = [
  ['Admission', 'Le piston descend.', 'Les gaz frais entrent.', 'Soupape d\'admission ouverte.'],
  ['Compression', 'Le piston monte.', 'Les gaz sont serrés.', 'Les deux soupapes sont fermées.'],
  ['Explosion', 'Le piston est poussé.', 'C\'est le temps moteur.', 'La bougie fait une étincelle.'],
  ['Échappement', 'Le piston monte.', 'Les gaz brûlés sortent.', 'Soupape d\'échappement ouverte.']];
const temps = (c) => Math.min(3, Math.floor(c + 1e-6));

const AIR = 5, ALCANES = ['', 'méthane', 'éthane', 'propane', 'butane', 'pentane'], BAS = '₀₁₂₃₄₅₆₇₈₉';
export const bas = (n) => (n === 1 ? '' : [...String(n)].map((c) => BAS[c]).join(''));

export default {
  'pc-poids': {
    depart: { m: 3, lieu: 0 }, reglages: { m: [2, 8, 1, 'masse en kilogrammes'], lieu: [0, 1, 1, '0 : la Terre, 1 : la Lune'] }, sens: 'libre',
    toucher: (x, y, d) => (d[1] < 135 ? { lieu: (x - 70) / 160 } : { m: lirePiste(2, 8)(x) }),
    dessin: ({ m, lieu }) => { const x = 70 + 160 * lieu, P = m * (lieu ? 1.6 : 10), h = P * 0.8; return t(70, 20, 'Terre : g = 10', lieu ? '' : 'gras') + t(236, 20, 'Lune : g = 1,6', lieu ? 'gras' : '') + l(153, 10, 153, 128, 'tirets') + l(x, 46, x, 56 + h, 'c1 epais') + poly([[x - 6, 54 + h], [x + 6, 54 + h], [x, 63 + h]], 'c1 plein') + main(x, 42) + t(x + 46, 82, 'P =', 'gras t1') + t(x + 46, 104, `${nb(P)} N`, 'gras t1') + piste(m, 2, 8, { y: 157, nom: 'm' }); },
    lire: ({ m, lieu }) => `Masse : ${m} kg. ${lieu ? 'Sur la Lune' : 'Sur la Terre'}, P = ${m} × ${lieu ? '1,6' : '10'} = <b>${nb(m * (lieu ? 1.6 : 10))} N</b>`,
    intro: [{ d: 6, dire: 'On emmène le sac sur la Lune : son poids diminue beaucoup.', vers: { lieu: 1 } }, { d: 5, dire: 'Sa masse, elle, n\'a pas changé.', vers: { lieu: 0, m: 4 } }],
    missions: [
      { dire: 'Sur la Terre, montre un sac qui pèse 60 N.', ok: ({ m, lieu }) => m === 6 && !lieu, bravo: 'm = P / g = 60 / 10 = 6 kg' },
      { dire: 'Emmène ce sac sur la Lune, sans changer sa masse.', ok: ({ m, lieu }, av) => lieu === 1 && m === av.m, bravo: 'La masse reste 6 kg. Le poids tombe à 6 × 1,6 = 9,6 N.' }],
  },
  'pc-poulies': {
    depart: { h: 0 }, reglages: { h: [0, 3, 0.5, 'hauteur en mètres'] }, sens: 'libre', toucher: (x, y) => ({ h: (y - 50) / 40 }),
    dessin: ({ h }) => {
      const roue = (x, y) => rond(x, y, 14, 'case') + rond(x, y, 3, 'point'), caisse = (x) => r(x - 21, 146 - 20 * h, 42, 22, 'f1') + t(x, 162 - 20 * h, '500 N', 'petit blanc');
      return l(20, 10, 300, 10, 'trait epais')
        + l(60, 10, 60, 30) + l(46, 30, 46, 146 - 20 * h) + l(74, 30, 74, 50 + 20 * h) + roue(60, 30) + caisse(46) + rond(74, 50 + 20 * h, 5, 'f3') + t(122, 40, 'F = 500 N', 'gras') + t(122, 60, 'poulie fixe', 'petit')
        + l(190, 10, 190, 126 - 20 * h) + l(218, 30, 218, 126 - 20 * h) + l(232, 10, 232, 30) + l(246, 30, 246, 50 + 40 * h) + roue(232, 30) + roue(204, 126 - 20 * h) + caisse(204) + main(246, 50 + 40 * h) + t(286, 34, 'F =', 'gras') + t(286, 52, '250 N', 'gras') + t(286, 70, 'mobile', 'petit') + t(126, 184, `La caisse est montée de ${nb(h)} m.`, 'petit fond');
    },
    lire: ({ h }) => `Corde tirée : ${nb(h)} m avec la poulie fixe, <b>${nb(2 * h)} m</b> avec la poulie mobile.`,
    intro: [{ d: 7, dire: 'À droite, la poulie mobile : on tire avec deux fois moins de force.', vers: { h: 1 } }, { d: 5, dire: 'Mais il faut tirer deux fois plus de corde.', vers: { h: 1.5 } }],
    missions: [
      { dire: 'Monte les caisses de 2 m.', ok: ({ h }) => h === 2, bravo: 'Poulie mobile : 2 × 2 = 4 m de corde, mais seulement 250 N.' },
      { dire: 'Tire 6 m de corde avec la poulie mobile.', ok: ({ h }) => h === 3, bravo: 'La caisse monte de 3 m. Travail : 250 × 6 = 500 × 3 = 1500 J, le même.' }],
  },
  'pc-travail': {
    depart: { d: 2, F: 150 }, reglages: { d: [1, 7, 1, 'distance en mètres'], F: [50, 300, 50, 'force en newtons'] }, sens: 'libre', toucher: (x, y) => ({ d: (x - 60) / 24, F: ((130 - y) / 17) * 50 }),
    dessin: ({ d, F }) => { const x = 60 + 24 * d, y = 130 - F * 0.34; let q = ''; for (let i = 1; i < d; i++) q += l(60 + 24 * i, y, 60 + 24 * i, 130, 'grille'); return r(60, y, 24 * d, 130 - y, 'aire') + q + t(32, (y + 130) / 2, `${F}`, 'gras t1') + t(32, (y + 130) / 2 + 17, 'N', 'petit t1') + l(60, y, 60, 130, 'c1 epais') + l(60, 130, x, 130, 'c2 epais') + t(60 + 12 * d, 150, `${d} m`, 'gras t2') + l(20, 180, 300, 180) + r(x - 13, 160, 26, 15, 'f1') + rond(x - 7, 177, 3, 'point') + rond(x + 7, 177, 3, 'point') + main(x, y) + t(277, 60, 'W =', 't3') + t(277, 86, `${mil(F * d)} J`, 'gros t3'); },
    lire: ({ d, F }) => `W = F × d = ${F} × ${d} = <b>${mil(F * d)} J</b>. C'est l'aire du rectangle.`,
    intro: [{ d: 6, dire: 'On pousse le chariot plus loin : le travail augmente.', vers: { d: 5 } }, { d: 6, dire: 'On pousse plus fort : il augmente aussi.', vers: { F: 250 } }],
    missions: [
      { dire: 'Fais un travail de 600 J avec une force de 100 N.', ok: ({ d, F }) => F === 100 && d === 6, bravo: 'd = W / F = 600 / 100 = 6 m' },
      { dire: 'Encore 600 J, mais avec une force de 200 N.', ok: ({ d, F }) => F === 200 && d === 3, bravo: 'Deux fois plus de force, deux fois moins de chemin : 3 m.' }],
  },
  'pc-mecanique': {
    depart: { h: 5 }, reglages: { h: [0, 5, 0.5, 'hauteur en mètres'] }, sens: 'libre', toucher: (x, y) => ({ h: (160 - y) / 28 }),
    dessin: ({ h }) => { const Ep = 20 * h, Ec = 100 - Ep; let g = ''; for (let i = 0; i <= 5; i++) g += l(34, 160 - 28 * i, 42, 160 - 28 * i) + t(20, 165 - 28 * i, i, 'petit'); return l(38, 20, 38, 160) + g + l(20, 174, 140, 174, 'trait epais') + t(66, 188, 'sol', 'petit') + rond(84, 160 - 28 * h, 9, 'f3') + main(84, 160 - 28 * h) + t(150, 36, 'Énergie potentielle Ep', 'petit', 'start') + r(150, 44, 150, 20, 'rail') + r(150, 44, 1.5 * Ep, 20, 'f1') + t(150, 84, `${nb(Ep)} J`, 'gras t1', 'start') + t(150, 118, 'Énergie cinétique Ec', 'petit', 'start') + r(150, 126, 150, 20, 'rail') + r(150, 126, 1.5 * Ec, 20, 'f2') + t(150, 166, `${nb(Ec)} J`, 'gras t2', 'start'); },
    lire: ({ h }) => `Balle de 2 kg à ${nb(h)} m du sol : ${nb(20 * h)} + ${nb(100 - 20 * h)} = <b>100 J</b> en tout.`,
    intro: [{ d: 6, dire: 'La balle tombe : elle perd de la hauteur et gagne de la vitesse.', vers: { h: 2 } }, { d: 5, dire: 'Le total reste toujours le même.', vers: { h: 4 } }],
    missions: [
      { dire: 'Place la balle là où Ep = 60 J.', ok: ({ h }) => h === 3, bravo: 'Ep = m × g × h = 2 × 10 × 3 = 60 J. Les 40 J restants sont du mouvement.' },
      { dire: 'Montre l\'endroit où la balle va le plus vite.', ok: ({ h }) => h === 0, bravo: 'Au ras du sol : Ec = 2 × v² / 2 = 100 J, donc v = 10 m/s.' }],
  },
  'pc-rendement': {
    depart: { u: 500 }, reglages: { u: [100, 900, 50, 'énergie utile en joules'] }, toucher: (x) => ({ u: ((x - 30) / 260) * 1000 }),
    dessin: ({ u }) => { const x = 30 + 0.26 * u; return t(160, 24, 'La machine reçoit 1000 J', 'gras') + r(30, 34, 260, 22, 'f1') + r(30, 84, x - 30, 34, 'f3') + r(x, 84, 290 - x, 34, 'rail') + l(x, 60, x, 118, 'tirets') + main(x, 101) + t(30, 142, 'utile', 't3', 'start') + t(30, 162, `${u} J`, 'gras t3', 'start') + t(290, 142, 'perdu', 'rouge', 'end') + t(290, 162, `${1000 - u} J`, 'gras rouge', 'end') + t(160, 172, `r = ${nb(u / 10)} %`, 'gros'); },
    lire: ({ u }) => `r = Eu / Er = ${u} / 1000 = ${nb(u / 1000)} = <b>${nb(u / 10)} %</b>`,
    intro: [{ d: 6, dire: 'Une bonne machine : presque toute l\'énergie est utile.', vers: { u: 900 } }, { d: 6, dire: 'Une mauvaise machine : beaucoup part en chaleur.', vers: { u: 300 } }],
    missions: [
      { dire: 'Règle un rendement de 75 %.', ok: ({ u }) => u === 750, bravo: 'r = 750 / 1000 = 0,75 = 75 %. La machine perd 250 J.' },
      { dire: 'Cette fois, la machine perd 600 J.', ok: ({ u }) => u === 400, bravo: 'Utile : 1000 − 600 = 400 J. Rendement : 400 / 1000 = 40 %.' }],
  },
  'pc-moteur': {
    depart: { c: 0 }, reglages: { c: [0, 4, 0.25, 'avancée du moteur, de 0 à 4 temps'] }, toucher: (x) => ({ c: lirePiste(0, 4)(x) }),
    dessin: ({ c }) => {
      const n = temps(c), a = Math.PI * c, y = 44 + 16 * (1 - Math.cos(a)), bx = 95 + 16 * Math.sin(a), by = 124 - 16 * Math.cos(a), dans = n === 0 && c > 0 ? 9 : 0, hors = n === 3 && c < 4 ? 9 : 0;
      const soupape = (x, o) => l(x, 6, x, 25 + o) + l(x - 9, 25 + o, x + 9, 25 + o, 'trait epais');
      return r(62, 26, 66, y - 26, ['zone1', 'case', 'surligne', 'rail'][n]) + l(62, 25, 62, 104) + l(128, 25, 128, 104) + l(62, 25, 128, 25) + soupape(77, dans) + soupape(113, hors)
        + (n === 2 && c < 2.6 ? poly([[95, 27], [99, 35], [107, 33], [101, 40], [95, 46], [89, 40], [83, 33], [91, 35]], 'f3') : '')
        + r(63, y, 64, 14, 'f1') + l(95, y + 9, bx, by, 'trait epais') + rond(95, 124, 16, 'tirets') + l(95, 124, bx, by, 'c2 epais') + rond(bx, by, 4, 'point') + rond(95, 124, 3, 'point')
        + t(226, 38, `${n + 1}${n ? 'e' : 'er'} temps`, '') + t(226, 64, TEMPS[n][0], 'gros t1') + t(226, 92, TEMPS[n][1], 'petit') + t(226, 112, TEMPS[n][2], 'petit')
        + [0, 1, 2, 3].map((i) => t(68.5 + 61 * i, 187, i + 1, i === n ? 'gras rouge' : 'petit')).join('') + piste(c, 0, 4, { y: 160 }).replace(/<text[^>]*class="petit">[^<]*<\/text>/g, '');
    },
    lire: ({ c }) => `<b>${TEMPS[temps(c)][0]}.</b> ${TEMPS[temps(c)][3]}`,
    intro: [{ d: 6, dire: 'Le piston descend : les gaz frais entrent.', vers: { c: 0.75 } }],
    missions: [
      { dire: 'Arrête le moteur pendant la compression.', ok: ({ c }) => temps(c) === 1, bravo: 'Le piston monte, soupapes fermées : les gaz sont serrés.' },
      { dire: 'Trouve le seul temps qui fait avancer la voiture.', ok: ({ c }) => temps(c) === 2, bravo: 'L\'explosion : les gaz chauds poussent le piston.' },
      { dire: 'Montre la sortie des gaz brûlés.', ok: ({ c }) => temps(c) === 3, bravo: 'L\'échappement. Puis tout recommence.' }],
  },
  'pc-circuits': (() => {
    const CAL = [3, 0.5], O = [160, 146], a = (d) => 160 - 1.4 * d;
    return {
      depart: { d: 20 }, reglages: { d: [0, 100, 10, 'divisions lues'] }, sens: 'libre', toucher: (x, y) => ({ d: (160 - degre(x, y, ...O)) / 1.4 }),
      dessin: ({ d }, i) => { let g = ''; for (let n = 0; n <= 100; n += 10) g += l(...polaire(...O, 112, a(n)), ...polaire(...O, n % 20 ? 120 : 126, a(n))) + (n % 20 ? '' : t(...polaire(160, 151, 137, a(n)), n, 'petit')); return arc(...O, 112, 20, 160, 'trait') + g + l(...O, ...polaire(...O, 100, a(d)), 'rougetrait') + rond(...O, 7, 'point') + main(...polaire(...O, 88, a(d))) + t(62, 178, `calibre : ${nb(CAL[i])} A`, 'gras') + t(256, 179, `I = ${nb((CAL[i] * d) / 100)} A`, 'gros t1'); },
      lire: ({ d }, i) => `I = calibre × lu / total = ${nb(CAL[i])} × ${d} / 100 = <b>${nb((CAL[i] * d) / 100)} A</b>`,
      intro: [{ d: 6, dire: 'L\'aiguille tourne quand le courant augmente.', vers: { d: 70 } }, { d: 6, dire: 'Tout au bout, sur 100, on lirait le calibre : 3 A.', vers: { d: 40 } }],
      missions: [
        { dire: 'Calibre 3 A : place l\'aiguille pour lire 1,5 A.', ok: ({ d }) => d === 50, bravo: '3 × 50 / 100 = 1,5 A. La moitié de l\'échelle, la moitié du calibre.' },
        { dire: 'On change : calibre 0,5 A. Montre 0,4 A.', ok: ({ d }) => d === 80, bravo: '0,5 × 80 / 100 = 0,4 A. Regarde toujours le calibre avant de lire.' }],
    };
  })(),
  'pc-ohm': {
    depart: { I: 0.2, U: 8 }, reglages: { I: [0.1, 0.6, 0.1, 'intensité en ampères'], U: [1, 12, 1, 'tension en volts'] }, sens: 'libre', toucher: (x, y) => ({ I: (x - 50) / 380, U: (152 - y) / 11 }),
    dessin: ({ I, U }) => { const x = 50 + 380 * I, y = 152 - 11 * U, k = Math.min(290 / (x - 50) - 50 / (x - 50), 140 / (152 - y)); let g = ''; for (let i = 1; i <= 6; i++) g += l(50 + 38 * i, 12, 50 + 38 * i, 152, 'grille') + t(50 + 38 * i, 170, nb(i / 10), 'petit'); for (let u = 2; u <= 12; u += 2) g += l(50, 152 - 11 * u, 290, 152 - 11 * u, 'grille') + t(42, 157 - 11 * u, u, 'petit', 'end'); return g + l(50, 152, 300, 152) + l(50, 152, 50, 8) + t(76, 14, 'U (V)', 'petit fond') + t(296, 186, 'I (A)', 'petit') + l(50, 152, 50 + (x - 50) * k, 152 - (152 - y) * k, 'c1 epais') + l(x, y, x, 152, 'tirets') + l(50, y, x, y, 'tirets') + main(x, y); },
    lire: ({ I, U }) => `R = U / I = ${U} / ${nb(I)} ${env(U / I)} <b>${nb(U / I)} Ω</b>`,
    intro: [{ d: 6, dire: 'La droite passe par l\'origine : U et I sont proportionnels.', vers: { I: 0.4 } }, { d: 6, dire: 'Plus la droite est raide, plus la résistance est grande.', vers: { U: 12 } }],
    missions: [
      { dire: 'Trace la droite d\'une résistance de 20 Ω.', ok: ({ I, U }) => eg(U / I, 20), bravo: 'Tous les points de cette droite donnent U / I = 20.' },
      { dire: 'Trouve la tension pour R = 30 Ω et I = 0,3 A.', ok: ({ I, U }) => eg(I, 0.3) && U === 9, bravo: 'U = R × I = 30 × 0,3 = 9 V' }],
  },
  'pc-associations': {
    depart: { a: 6, b: 6 }, reglages: { a: [1, 12, 1, 'première résistance'], b: [1, 12, 1, 'deuxième résistance'] }, toucher: deux('a', 'b', [1, 12], [1, 12]),
    dessin: ({ a, b }) => { const p = (a * b) / (a + b); return t(50, 28, 'série', '', 'end') + r(58, 12, 8 * a, 22, 'f1') + r(58 + 8 * a, 12, 8 * b, 22, 'f2') + t(66 + 8 * (a + b), 28, `${a + b} Ω`, 'gras', 'start') + t(50, 66, 'dériv.', '', 'end') + r(58, 50, 8 * p, 22, 'f3') + t(66 + 8 * p, 66, `${env(p) === '=' ? '' : '≈ '}${nb(p)} Ω`, 'gras', 'start') + piste(a, 1, 12, { y: H1, nom: 'R₁' }) + piste(b, 1, 12, { y: H2, nom: 'R₂' }); },
    lire: ({ a, b }) => `Série : ${a} + ${b} = <b>${a + b} Ω</b>. Dérivation : ${a * b} / ${a + b} ${env((a * b) / (a + b))} <b>${nb((a * b) / (a + b))} Ω</b>`,
    intro: [{ d: 6, dire: 'En série, les résistances s\'ajoutent.', vers: { a: 12 } }, { d: 6, dire: 'En dérivation, le résultat est plus petit que chacune.', vers: { b: 4 } }],
    missions: [
      { dire: 'En série, obtiens 10 Ω.', ok: ({ a, b }) => a + b === 10, bravo: 'En série, on additionne : R = R₁ + R₂.' },
      { dire: 'En dérivation, obtiens 2 Ω.', ok: ({ a, b }) => a * b === 2 * (a + b), bravo: 'R = (R₁ × R₂) / (R₁ + R₂) = 2 Ω, plus petite que les deux.' }],
  },
  'pc-energie': {
    depart: { n: 2, h: 2 }, reglages: { n: [1, 10, 1, 'nombre de lampes'], h: [1, 10, 1, 'durée en heures'] }, toucher: deux('n', 'h', [1, 10], [1, 10]),
    dessin: ({ n, h }) => { let g = ''; for (let i = 0; i < 10; i++) { const x = 28 + 20 * i; g += rond(x, 28, 8, i < n ? 'surligne' : 'tirets') + r(x - 3, 37, 6, 6, i < n ? 'point' : 'rail'); } return g + t(268, 28, `${nb(n / 10)} kW`, 'gras t1') + t(268, 46, `${h} h`, 'gras t2') + t(28, 76, 'Une lampe : 100 W', 'petit', 'start') + t(296, 78, `${nb((n * h) / 10)} kWh`, 'gros t3', 'end') + piste(n, 1, 10, { y: H1, nom: 'n' }) + piste(h, 1, 10, { y: H2, nom: 't' }); },
    lire: ({ n, h }) => `E = 𝒫 × t = ${nb(n / 10)} × ${h} = <b>${nb((n * h) / 10)} kWh</b>, soit ${mil(10 * n * h)} F si 1 kWh coûte 100 F.`,
    intro: [{ d: 5, dire: 'Plus de lampes : on consomme plus.', vers: { n: 6 } }, { d: 6, dire: 'Allumées plus longtemps : on consomme plus aussi.', vers: { h: 8 } }],
    missions: [
      { dire: 'Consomme exactement 1 kWh.', ok: ({ n, h }) => n * h === 10, bravo: '1 kWh, c\'est 1000 W pendant 1 h, ou 100 W pendant 10 h.' },
      { dire: 'Allume 5 lampes et dépense 300 F, à 100 F le kWh.', ok: ({ n, h }) => n === 5 && h === 6, bravo: '300 F, c\'est 3 kWh. t = 3 / 0,5 = 6 h.' }],
  },
  'pc-chaleur': {
    depart: { m: 1, f: 20 }, reglages: { m: [1, 5, 1, 'masse d\'eau en kilogrammes'], f: [20, 100, 10, 'température finale'] }, sens: 'libre', toucher: (x, y, d) => (d[1] < 138 ? { f: 20 + (124 - y) / 1.2 } : { m: lirePiste(1, 5)(x) }),
    dessin: ({ m, f }) => { const y = 124 - 1.2 * (f - 20); return t(120, 28, `Q = ${mil(4200 * m * (f - 20))} J`, 'gros t1') + r(62, 122 - 15 * m, 96, 15 * m, 'case') + chemin('M60 44V124H160V44') + t(110, 126 - 7.5 * m, `${m} kg`, 'gras') + r(222, 18, 16, 112, 'rail') + r(226, y, 8, 128 - y, 'rougetrait') + rond(230, 130, 9, 'rougetrait') + l(216, 124, 244, 124) + t(210, 129, '20 °C', 'petit', 'end') + main(230, y) + t(256, y + 6, `${f} °C`, 'gras rouge', 'start') + piste(m, 1, 5, { y: 158, nom: 'm' }); },
    lire: ({ m, f }) => `Élévation : ${f} − 20 = ${f - 20} °C. Q = ${m} × 4200 × ${f - 20} = <b>${mil(4200 * m * (f - 20))} J</b>`,
    intro: [{ d: 5, dire: 'Plus chaud : il faut plus d\'énergie.', vers: { f: 80 } }, { d: 5, dire: 'Plus d\'eau : il en faut plus aussi.', vers: { m: 4 } }],
    missions: [
      { dire: 'Chauffe 2 kg d\'eau de 20 °C à 50 °C.', ok: ({ m, f }) => m === 2 && f === 50, bravo: 'On monte de 30 °C : Q = 2 × 4200 × 30 = 252 000 J.' },
      { dire: 'Avec la même énergie, 252 000 J, chauffe 3 kg d\'eau.', ok: ({ m, f }) => m === 3 && f === 40, bravo: '252 000 / (3 × 4200) = 20 °C de plus. Plus d\'eau, donc moins chaude.' }],
  },
  'pc-lentilles': {
    depart: { f: 40 }, reglages: { f: [10, 50, 10, 'distance focale en centimètres'] }, toucher: (x) => ({ f: (x - 90) / 4 }),
    dessin: ({ f }) => { const x = 90 + 4 * f, e = 5 + 90 / f; return l(10, 95, 312, 95, 'tirets') + [-52, -26, 26, 52].map((h) => { const fin = Math.min(308, x + (Math.abs(4 * f / h)) * 72); return l(12, 95 + h, 90, 95 + h, 'c1') + l(90, 95 + h, fin, 95 + h - (h * (fin - 90)) / (4 * f), 'c1'); }).join('') + l(12, 95, 308, 95, 'c1') + chemin(`M90 28Q${Math.round(90 + 2 * e)} 95 90 162Q${Math.round(90 - 2 * e)} 95 90 28Z`, 'case') + l(90, 170, x, 170, 'c2 epais') + l(x, 104, x, 174, 'tirets') + t(90, 20, 'O') + t((90 + x) / 2, 187, `f = ${nb(f)} cm`, 'gras t2') + main(x, 95) + t(x, 72, 'F′', 'gras rouge fond') + t(272, 26, `C ${env(100 / f)} ${nb(100 / f)} δ`, 'gros fond'); },
    lire: ({ f }) => `f = ${nb(f)} cm = ${nb(f / 100)} m, donc C = 1 / ${nb(f / 100)} ${env(100 / f)} <b>${nb(100 / f)} δ</b>`,
    intro: [{ d: 6, dire: 'La lentille rassemble la lumière en un point : le foyer.', vers: { f: 50 } }, { d: 5, dire: 'Le foyer se rapproche : C augmente.', vers: { f: 30 } }],
    missions: [
      { dire: 'Place le foyer pour avoir une vergence de 5 δ.', ok: ({ f }) => f === 20, bravo: 'f = 1 / C = 1 / 5 = 0,2 m = 20 cm' },
      { dire: 'Choisis la lentille la plus convergente.', ok: ({ f }) => f === 10, bravo: 'C = 1 / 0,1 = 10 δ. Courte distance focale, grande vergence.' }],
  },
  'pc-lumiere': (() => {
    const O = [160, 158];
    return {
      depart: { i: 20 }, reglages: { i: [0, 80, 10, 'angle d\'incidence en degrés'] }, sens: 'libre', toucher: (x, y) => ({ i: degre(x, y, ...O) - 90 }),
      dessin: ({ i }) => { let h = ''; for (let x = 48; x <= 288; x += 16) h += l(x, 159, x - 8, 168, 'grille'); return h + l(40, 158, 280, 158, 'trait epais') + t(160, 184, 'miroir', 'petit') + l(160, 158, 160, 20, 'tirets') + t(160, 14, 'normale', 'petit') + l(...polaire(...O, 118, 90 + i), ...O, 'c1 epais') + l(...O, ...polaire(...O, 118, 90 - i), 'c2 epais') + (i ? arc(...O, 40, 90, 90 + i, 'c1') + arc(...O, 40, 90 - i, 90, 'c2') : '') + main(...polaire(...O, 118, 90 + i)) + t(42, 26, `i = ${i}°`, 'gros t1') + t(278, 26, `r = ${i}°`, 'gros t2'); },
      lire: ({ i }) => `Avec la normale : ${i}°, donc réflexion ${i}°. Avec le miroir : 90 − ${i} = <b>${90 - i}°</b>`,
      intro: [{ d: 6, dire: 'Le rayon arrive sur le miroir et repart de l\'autre côté.', vers: { i: 70 } }, { d: 5, dire: 'Les deux angles sont toujours égaux.', vers: { i: 50 } }],
      missions: [
        { dire: 'Fais arriver le rayon à 40° de la normale.', ok: ({ i }) => i === 40, bravo: 'Il repart aussi à 40° : r = i.' },
        { dire: 'Le rayon fait 30° avec le miroir. Montre-le.', ok: ({ i }) => i === 60, bravo: 'i = 90 − 30 = 60°. L\'angle se mesure depuis la normale.' }],
    };
  })(),
  'pc-air': {
    depart: { V: 10 }, reglages: { V: [5, 50, 5, 'volume d\'air en litres'] }, toucher: (x) => ({ V: lirePiste(5, 50)(x) }),
    dessin: ({ V }) => { const p = V / AIR; return Array.from({ length: 5 }, (_, i) => r(31 + 52 * i, 30, 49, 50, i ? 'case' : 'f3') + t(55.5 + 52 * i, 61, `${p} L`, i ? 'gras' : 'gras blanc')).join('') + t(55, 22, 'dioxygène', 't3') + t(186, 22, 'diazote', 't1') + t(160, 112, `Air : ${V} L`, 'gros') + piste(V, 5, 50, { saut: 10, nom: 'V' }); },
    lire: ({ V }) => `Une part : ${V} / 5 = ${V / 5} L. Dioxygène : <b>${V / 5} L</b>. Diazote : 4 × ${V / 5} = <b>${(4 * V) / 5} L</b>`,
    intro: [{ d: 6, dire: 'On partage l\'air en 5 parts égales.', vers: { V: 45 } }, { d: 6, dire: 'Une part de dioxygène, quatre parts de diazote.', vers: { V: 20 } }],
    missions: [
      { dire: 'Montre un volume d\'air qui contient 6 L de dioxygène.', ok: ({ V }) => V === 30, bravo: 'Une part vaut 6 L. Il y a 5 parts : 6 × 5 = 30 L d\'air.' },
      { dire: 'Montre un volume d\'air qui contient 32 L de diazote.', ok: ({ V }) => V === 40, bravo: 'Quatre parts valent 32 L, donc une part vaut 8 L. Air : 8 × 5 = 40 L.' }],
  },
  'pc-chimie': (() => {
    const E = [{ n: 'CH₄', c: 1, h: 4, a: 2, b: 2 }, { n: 'C₃H₈', c: 3, h: 8, a: 5, b: 4 }], co = (n, x) => `${n === 1 ? '' : `${n} `}${x}`;
    return {
      depart: { a: 1, b: 1 }, reglages: { a: [1, 6, 1, 'nombre devant O₂'], b: [1, 6, 1, 'nombre devant H₂O'] }, toucher: deux('a', 'b', [1, 6], [1, 6]),
      dessin: ({ a, b }, i) => { const e = E[i], L = [['H', e.h, 2 * b], ['O', 2 * a, 2 * e.c + b]]; return t(160, 24, `${e.n} + ${co(a, 'O₂')} → ${co(e.c, 'CO₂')} + ${co(b, 'H₂O')}`, 'gros') + L.map(([x, g, d], k) => t(90, 52 + 24 * k, `${x} : ${g}`, g === d ? 'gras t3' : 'gras rouge') + t(160, 52 + 24 * k, g === d ? '=' : '≠', g === d ? 'gras t3' : 'gras rouge') + t(230, 52 + 24 * k, d, g === d ? 'gras t3' : 'gras rouge')).join('') + piste(a, 1, 6, { y: H1 }) + t(14, H1 + 5, 'O₂', 'petit') + piste(b, 1, 6, { y: H2 }) + t(14, H2 + 5, 'H₂O', 'petit'); },
      lire: ({ a, b }, i) => { const e = E[i], h = e.h === 2 * b, o = 2 * a === 2 * e.c + b; return h && o ? '<b>Équilibrée !</b> Autant d\'atomes à gauche qu\'à droite.' : h ? 'Les H sont bons. Il reste les O.' : 'Commence par les H : change le nombre devant H₂O.'; },
      intro: [{ d: 7, dire: 'On change seulement les nombres devant les formules.', vers: { b: 4 } }, { d: 6, dire: 'Les atomes H d\'abord, les atomes O à la fin.', vers: { b: 3 } }],
      missions: [
        { dire: 'Équilibre la combustion du méthane.', ok: ({ a, b }) => a === 2 && b === 2, bravo: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O. Il y a 4 H et 4 O de chaque côté.' },
        { dire: 'Équilibre la combustion du propane, C₃H₈.', ok: ({ a, b }) => a === 5 && b === 4, bravo: '8 H donnent 4 H₂O. Il faut 6 + 4 = 10 O, donc 5 O₂.' }],
    };
  })(),
  'pc-ions': (() => {
    const E = [['Cu²⁺', 2, 'Cl⁻', 1, 1, 2], ['Ag⁺', 1, 'SO₄²⁻', 2, 2, 1]];
    return {
      depart: { p: 1, n: 1 }, reglages: { p: [1, 4, 1, 'nombre d\'ions positifs'], n: [1, 4, 1, 'nombre d\'ions négatifs'] }, toucher: deux('p', 'n', [1, 4], [1, 4]),
      dessin: ({ p, n }, i) => { const [A, a, B, b] = E[i], ligne = (y, nb1, nom, c, k) => Array.from({ length: nb1 }, (_, j) => r(16 + 56 * j, y, 52, 30, k) + t(42 + 56 * j, y + 21, nom, 'blanc')).join('') + t(312, y + 22, c, `gros ${k === 'f1' ? 't1' : 't2'}`, 'end'); return ligne(12, p, A, `${p * a} +`, 'f1') + ligne(50, n, B, `${n * b} −`, 'f2') + piste(p, 1, 4, { y: H1, nom: '+' }) + piste(n, 1, 4, { y: H2, nom: '−' }); },
      lire: ({ p, n }, i) => { const [, a, , b, x, y] = E[i], A = p * a, B = n * b; return `${A} charge${s(A)} + et ${B} charge${s(B)} − : <b>${A !== B ? 'pas neutre' : p === x && n === y ? 'neutre' : 'neutre, mais on peut prendre moins d\'ions'}</b>`; },
      intro: [{ d: 6, dire: 'Une solution a autant de charges + que de charges −.', vers: { n: 4 } }, { d: 5, dire: 'On règle le nombre d\'ions de chaque sorte.', vers: { p: 3 } }],
      missions: [
        { dire: 'Rends neutre la solution de Cu²⁺ et Cl⁻, avec le moins d\'ions.', ok: ({ p, n }) => p === 1 && n === 2, bravo: 'Un Cu²⁺ porte 2 charges + : il faut 2 Cl⁻. On écrit (Cu²⁺ + 2 Cl⁻).' },
        { dire: 'Fais pareil avec Ag⁺ et SO₄²⁻.', ok: ({ p, n }) => p === 2 && n === 1, bravo: 'Un SO₄²⁻ porte 2 charges − : il faut 2 Ag⁺. On écrit (2 Ag⁺ + SO₄²⁻).' }],
    };
  })(),
  'pc-electrolyse': {
    depart: { k: 0 }, reglages: { k: [0, 10, 1, 'durée en minutes'] }, toucher: (x) => ({ k: lirePiste(0, 10)(x) }),
    dessin: ({ k }) => { const a = 26 - 1.6 * k, b = 1.6 * k; return r(62, 64, 196, 70, 'zone1') + chemin('M60 50V136H260V50') + r(84, 42, a, 80, 'surligne') + r(222 - b, 48, b, 74, 'surligne') + r(222, 42, 14, 80, 'f1') + l(90, 42, 90, 18) + l(90, 18, 146, 18) + l(229, 42, 229, 18) + l(229, 18, 174, 18) + r(146, 8, 28, 20, 'case') + t(153, 23, '+', 'gras rouge') + t(167, 23, '−', 'gras t1') + t(38, 60, 'anode', 'petit') + t(38, 76, 'cuivre', 'petit') + t(290, 60, 'cathode', 'petit') + t(290, 76, 'objet', 'petit') + [0, 1, 2].map((j) => { const x = 122 + ((j * 28 + k * 21) % 84); return rond(x, 78 + 18 * j, 10, 'f2') + t(x, 82 + 18 * j, '2+', 'petit blanc'); }).join('') + piste(k, 0, 10, { y: 158, nom: 't' }); },
    lire: ({ k }) => `Après ${nb(k)} min : l'anode a perdu ${nb(2 * k)} g, l'objet a gagné <b>${nb(2 * k)} g</b> de cuivre.`,
    intro: [{ d: 7, dire: 'Le cuivre quitte l\'anode et se dépose sur l\'objet, à la cathode.', vers: { k: 5 } }],
    missions: [
      { dire: 'Dépose 12 g de cuivre sur l\'objet.', ok: ({ k }) => k === 6, bravo: 'Le métal se dépose à la cathode, reliée à la borne − du générateur.' },
      { dire: 'Arrête quand l\'anode a perdu 16 g.', ok: ({ k }) => k === 8, bravo: 'L\'objet a gagné 16 g : ce que l\'anode perd, la cathode le gagne.' }],
  },
  'pc-eau': {
    depart: { o: 0 }, reglages: { o: [0, 40, 5, 'volume de dioxygène en cm³'] }, sens: 'libre', toucher: (x, y) => ({ o: (y - 30) / 2.4 }),
    dessin: ({ o }) => { const tube = (x, h, c) => r(x, 26, 44, h + 4, c) + r(x, 30 + h, 44, 138 - h, 'case') + chemin(`M${x} 168V26H${x + 44}V168`); return r(30, 140, 260, 40, 'zone1') + tube(88, 2.4 * o, 'aire') + tube(188, 1.2 * o, 'surligne') + chemin('M30 126V180H290V126') + t(110, 18, 'H₂', 'gras t3') + t(210, 18, 'O₂', 'gras') + t(46, 60, 'cathode', 'petit') + t(46, 84, `${nb(2 * o)} cm³`, 'gras t3') + t(272, 60, 'anode', 'petit') + t(272, 84, `${nb(o)} cm³`, 'gras') + l(104, 172, 116, 172, 'rougetrait') + l(204, 172, 216, 172, 'rougetrait') + main(110, 30 + 2.4 * o); },
    lire: ({ o }) => `Dihydrogène : ${nb(2 * o)} cm³. Dioxygène : ${nb(2 * o)} / 2 = <b>${nb(o)} cm³</b>`,
    intro: [{ d: 6, dire: 'Le courant coupe l\'eau en deux gaz.', vers: { o: 10 } }, { d: 6, dire: 'Il y a toujours deux fois plus de dihydrogène.', vers: { o: 25 } }],
    missions: [
      { dire: 'Recueille 40 cm³ de dihydrogène.', ok: ({ o }) => o === 20, bravo: 'Dioxygène : 40 / 2 = 20 cm³.' },
      { dire: 'Recueille 30 cm³ de dioxygène.', ok: ({ o }) => o === 30, bravo: 'Dihydrogène : 30 × 2 = 60 cm³. Toujours le double.' }],
  },
  'pc-alcanes': {
    depart: { n: 1 }, reglages: { n: [1, 5, 1, 'nombre d\'atomes de carbone'] }, toucher: (x) => ({ n: (x - 58) / 44 }),
    dessin: ({ n }) => { let g = l(26, 76, 58 + 44 * n, 76) + rond(26, 76, 11, 'case') + t(26, 81, 'H', 'petit'); for (let i = 0; i < n; i++) { const x = 64 + 44 * i; g += l(x, 40, x, 112) + rond(x, 76, 14, 'f1') + t(x, 82, 'C', 'gras blanc') + [38, 114].map((y) => rond(x, y, 11, 'case') + t(x, y + 5, 'H', 'petit')).join(''); } return g + main(58 + 44 * n, 76) + t(58 + 44 * n, 81, 'H', 'petit blanc') + t(160, 154, `${ALCANES[n]} : C${bas(n)}H${bas(2 * n + 2)}`, 'gros') + t(160, 180, `${n} atome${s(n)} C, ${2 * n + 2} atomes H`, 'petit'); },
    lire: ({ n }) => `n = ${n} : il y a 2 × ${n} + 2 = <b>${2 * n + 2} atomes H</b>. Deux par carbone, plus un à chaque bout.`,
    intro: [{ d: 7, dire: 'Chaque carbone porte 2 atomes H, et il y en a 1 à chaque bout.', vers: { n: 5 } }, { d: 5, dire: 'D\'où la formule : 2n + 2.', vers: { n: 2 } }],
    missions: [
      { dire: 'Construis le butane, le gaz de la cuisine.', ok: ({ n }) => n === 4, bravo: '4 carbones, et 2 × 4 + 2 = 10 atomes H : C₄H₁₀.' },
      { dire: 'Construis l\'alcane qui a 8 atomes H.', ok: ({ n }) => n === 3, bravo: '2n + 2 = 8, donc 2n = 6 et n = 3. C\'est le propane, C₃H₈.' }],
  },
  'pc-oxydation': (() => {
    const M = [['CuO', 80, 'f1'], ['C', 6, 'f2'], ['Cu', 64, 'surligne'], ['CO₂', 22, 'f3']];
    return {
      depart: { k: 1 }, reglages: { k: [1, 8, 1, 'par combien on multiplie'] }, toucher: (x) => ({ k: lirePiste(1, 8)(x) }),
      dessin: ({ k }) => M.map(([nom, m, c], i) => t(50, 26 + 26 * i, nom, 'gras', 'end') + r(58, 12 + 26 * i, 0.3 * m * k, 18, c) + t(64 + 0.3 * m * k, 26 + 26 * i, `${m * k} g`, '', 'start')).join('') + l(8, 62, 312, 62, 'tirets') + piste(k, 1, 8, { y: 142, nom: '×' }),
      lire: ({ k }) => `Avant : ${80 * k} + ${6 * k} = ${86 * k} g. Après : ${64 * k} + ${22 * k} = <b>${86 * k} g</b>. Rien ne se perd.`,
      intro: [{ d: 7, dire: 'Deux fois plus de réactifs donnent deux fois plus de produits.', vers: { k: 4 } }],
      missions: [
        { dire: 'Utilise 12 g de carbone.', ok: ({ k }) => k === 2, bravo: '12 / 6 = 2 : tout est multiplié par 2. Il faut 160 g de CuO.' },
        { dire: 'Obtiens 320 g de cuivre.', ok: ({ k }) => k === 5, bravo: '320 / 64 = 5. Il faut 80 × 5 = 400 g de CuO et 6 × 5 = 30 g de C.' }],
    };
  })(),
};
