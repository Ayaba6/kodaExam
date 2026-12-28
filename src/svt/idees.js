// Les idées à toucher de la SVT. Même forme que celles des maths : voir maths/idees/index.js.
import { arc, chemin, fleche, l, lirePiste, main, nb, piste, polaire, poly, r, rond, t } from '../maths/idees/traits.js';
import { coeur, crane, dent, digestif, urinaire } from './figures.js';

const mil = (x) => nb(x).replace(/\B(?=(\d{3})+$)/g, ' ');
const ov = (x, y, a, b, c = 'case') => `<ellipse cx="${nb(x).replace(',', '.')}" cy="${nb(y).replace(',', '.')}" rx="${a}" ry="${b}" class="${c}"/>`;
const gros = (d, c, e) => `<path d="${d}" stroke="${c}" stroke-width="${e}"/>`; // un trait large : os, vaisseau, nerf
const croix = (x, y) => l(x - 12, y - 12, x + 12, y + 12, 'rougetrait epais') + l(x + 12, y - 12, x - 12, y + 12, 'rougetrait epais');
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
// Un dessin du cours, réduit : les lieux sont ses repères. lieux : [repère, rôle, nom affiché].
const planche = (f, e, lieux, reste) => {
  const x = Math.round(160 - 160 * e);
  return explorer(`<g class="fig" transform="translate(${x} 0) scale(${e})">${f.dedans}</g>`, lieux.map(([rep, role, nom]) => { const [, a, b] = f.reperes.find((q) => q[0] === rep); return [nom ?? rep[0].toUpperCase() + rep.slice(1), Math.round(x + a * e), Math.round(b * e), role]; }), reste);
};
// Une personne debout.
const corps = (x, y, e = 1, c = 'case') => `<g transform="translate(${x} ${y}) scale(${e})">${chemin('M-16 34H16Q30 34 32 50L38 92L28 94L20 62V150H4V104H-4V150H-20V62L-28 94L-38 92L-32 50Q-30 34 -16 34Z', c)}${rond(0, 16, 16, c)}</g>`;

const ETAGES = [['La cellule', 'La plus petite partie vivante : une membrane, un cytoplasme, un noyau.'], ['Le tissu', 'Des cellules semblables qui font le même travail.'], ['L\'organe', 'Plusieurs tissus ensemble, avec un rôle précis : ici, l\'estomac.'], ['L\'appareil', 'Plusieurs organes qui travaillent ensemble : ici, l\'appareil digestif.'], ['Le corps entier', 'Tous les appareils réunis : c\'est l\'organisme.']];
const petite = (x, y, a = 15, b = 11) => ov(x, y, a, b) + rond(x, y, 3.5, 'f2');
const FEMME = ['Les seins poussent, les hanches s\'élargissent, les règles commencent.', 'seins, hanches, règles'], HOMME = ['La voix devient grave, la barbe pousse, les épaules s\'élargissent.', 'voix grave, barbe'];
const SANGS = ['O⁻', 'O⁺', 'A⁻', 'A⁺', 'B⁻', 'B⁺', 'AB⁻', 'AB⁺'], manque = (d, x) => (/A/.test(SANGS[d]) && !/A/.test(SANGS[x]) ? 'l\'antigène A' : /B/.test(SANGS[d]) && !/B/.test(SANGS[x]) ? 'l\'antigène B' : d % 2 && !(x % 2) ? 'le Rhésus' : '');
const AIR = [[1.5, 'Air résiduel : il reste toujours.'], [3, 'Air de réserve : tu souffles fort.'], [3.5, 'Air courant : tu respires normalement.'], [5, 'Air complémentaire : tu inspires fort.']];
const air = (V) => (V <= 1.5 ? 0 : V <= 3 ? 1 : V <= 3.5 ? 2 : 3);
const METHODES = [['Calendrier', 'Rien n\'est bloqué : c\'est une méthode peu sûre.', 0], ['Préservatif', 'Il arrête les spermatozoïdes. Il protège aussi des infections.', 'mur'], ['Spermicide', 'Il tue les spermatozoïdes.', 'mort'], ['Pilule', 'Ses hormones bloquent l\'ovulation : pas d\'ovule.', 'ovule'], ['Ligature des trompes', 'Le chemin est fermé, en général pour toujours.', 'trompe']];
const AVORT = [['Spontané', 'fausse couche', 'Personne ne l\'a voulu : maladie, choc, grande fatigue, malformation.', 'maladie, choc, fatigue'], ['Thérapeutique', 'à l\'hôpital', 'Des médecins le font pour protéger la mère.', 'des médecins'], ['Clandestin', 'en cachette', 'Hémorragie, infection, stérilité, mort : c\'est très dangereux.', 'hémorragie, infection']];
const PLAIE = [['La plaie', 'La peau est ouverte : les microbes entrent.'], ['L\'inflammation', 'Rougeur, chaleur, gonflement, douleur.'], ['La diapédèse', 'Les globules blancs traversent la paroi du capillaire.'], ['La phagocytose', 'Les globules blancs mangent les microbes. Il se forme du pus.'], ['La septicémie', 'Le corps a perdu : les microbes sont dans le sang. C\'est grave.']];
const FORMES = ['aucun', 'rond', 'carré', 'pointu'], VISE = [2, 3, 1];
const forme = (f, x, y, c) => (f === 1 ? rond(x, y, 9, c) : f === 2 ? r(x - 9, y - 9, 18, 18, c) : poly([[x - 11, y - 9], [x + 11, y - 9], [x, y + 11]], c));
const MALADIES = [['Paludisme', 2, 'Un moustique, l\'anophèle femelle, le transmet.'], ['Tuberculose', 0, 'Elle se transmet par la toux et les crachats.'], ['Tétanos', 3, 'Le bacille entre par une plaie sale.'], ['VIH', 1, 'Trois voies : rapports sexuels, sang, de la mère à l\'enfant.']];
const GESTES = ['soigner vite, aérer', 'préservatif', 'moustiquaire', 'vaccin, plaie propre'];
const serum = (s) => Math.max(0, 1 - s / 3), vaccin = (s) => { const p = Math.min(1, Math.max(0, (s - 1) / 4)); return p * p * (3 - 2 * p); };
const EFFETS = [['Sans drogue', 'Le cerveau travaille à son rythme normal.', 'normal'], ['Dépresseur', 'Il ralentit le cerveau : alcool, somnifères, opium, héroïne.', 'ralenti'], ['Stimulant', 'Il accélère le cerveau : tabac, café, amphétamines, cocaïne.', 'accéléré'], ['Perturbateur', 'Il déforme la réalité : cannabis, LSD.', 'déformé']];
const onde = (k) => { let d = ''; for (let x = 20; x <= 300; x += 2) { const a = (x - 20) / 280, y = [26 * Math.sin(a * 25), 9 * Math.sin(a * 11), 34 * Math.sin(a * 70), 24 * Math.sin(a * 25 + 5 * Math.sin(a * 17)) + 14 * Math.sin(a * 61)][k]; d += `${d ? 'L' : 'M'}${x} ${Math.round(82 - y)}`; } return d; };

export default {
  'svt-cellule': {
    depart: { k: 0 }, reglages: { k: [0, 4, 1, 'étage du corps'] }, toucher: (x) => ({ k: ((x - 38) / 244) * 4 }),
    dessin: ({ k }) => t(160, 24, ETAGES[k][0], 'gros t1') + [
      ov(160, 88, 62, 44) + rond(172, 90, 15, 'f2') + rond(130, 76, 3, 'point') + rond(140, 108, 3, 'point') + rond(198, 70, 3, 'point'),
      Array.from({ length: 15 }, (_, i) => petite(92 + 34 * (i % 5), 60 + 28 * Math.floor(i / 5), 16, 13)).join(''),
      chemin('M128 38V62C128 78 142 84 158 82C210 74 232 112 208 134C180 150 142 140 136 116', 'case epais') + [[160, 100], [184, 98], [200, 114], [176, 120], [156, 122]].map(([x, y]) => petite(x, y, 9, 7)).join(''),
      `<g class="fig" transform="translate(97 30) scale(.36)">${digestif.dedans}</g>`,
      corps(160, 32, 0.72),
    ][k] + pas(k, 5),
    lire: ({ k }) => `<b>${ETAGES[k][0]}.</b> ${ETAGES[k][1]}`,
    intro: [{ d: 6, dire: 'On part d\'une cellule, et on recule peu à peu.', vers: { k: 4 } }, { d: 5, dire: 'Chaque étage est fait avec celui d\'avant.', vers: { k: 1 } }],
    missions: [
      { dire: 'Montre l\'étage qui réunit plusieurs tissus.', ok: ({ k }) => k === 2, bravo: 'Un organe contient plusieurs tissus. L\'estomac est un organe.' },
      { dire: 'Montre l\'étage qui réunit plusieurs organes.', ok: ({ k }) => k === 3, bravo: 'Un appareil : des organes qui travaillent pour la même fonction.' }],
  },
  'svt-squelette': planche(crane, 0.69, [
    ['frontal', 'L\'os du front.'], ['pariétal', 'L\'os du dessus de la tête, un de chaque côté.'], ['temporal', 'L\'os de la tempe, près de l\'oreille.'], ['occipital', 'L\'os de l\'arrière de la tête.'], ['orbite', 'Le creux où se loge l\'œil.'], ['maxillaire supérieur', 'Il porte les dents du haut. Il ne bouge pas.'], ['maxillaire inférieur', 'La mâchoire du bas : le seul os mobile de la tête.']],
  { intro: [[6, 'Les os du crâne protègent le cerveau, comme un casque.', 3], [5, 'Fais glisser le point pour lire leurs noms.', 1]],
    missions: [['Touche l\'os de l\'arrière de la tête.', 3, 'L\'occipital. Dessous, il y a l\'aire visuelle du cerveau.'], ['Ouvre la bouche. Touche le seul os qui bouge.', 6, 'Le maxillaire inférieur. Les autres os sont soudés par des sutures.']] }),
  'svt-os': {
    depart: { s: 3, o: 3 }, reglages: { s: [0, 3, 1, 'quantité de sels minéraux'], o: [0, 3, 1, 'quantité d\'osséine'] }, toucher: rails('s', [0, 3], 'o', [0, 3], 153),
    dessin: ({ s, o }) => { const b = 22 * (3 - s), d = `M70 40Q160 ${40 + b} 250 40`; let f = ''; for (let i = 0; i < 2 * (3 - o); i++) { const x = 88 + 29 * i, u = (x - 70) / 180, y = Math.round(40 + 2 * u * (1 - u) * b); f += chemin(`M${x} ${y - 13}L${x + 7} ${y - 4}L${x - 3} ${y + 4}L${x + 5} ${y + 13}`, 'rougetrait'); }
      return [[60, 32], [60, 50], [260, 32], [260, 50]].map(([x, y]) => rond(x, y, 14, 'case')).join('') + gros(d, 'var(--t1)', 26) + gros(d, 'var(--bleu)', 22) + f + t(90, 112, s === 3 ? 'dur' : s ? 'moins dur' : 'mou', `gras ${s === 3 ? 't3' : 'rouge'}`) + t(230, 112, o === 3 ? 'souple' : o ? 'moins souple' : 'cassant', `gras ${o === 3 ? 't3' : 'rouge'}`) + rail(s, 0, 3, 138, 'sels minéraux') + rail(o, 0, 3, 168, 'osséine'); },
    lire: ({ s, o }) => (s === 3 && o === 3 ? 'Os frais : <b>dur</b> grâce aux sels minéraux, <b>souple</b> grâce à l\'osséine.' : s === 3 ? 'Il manque de l\'osséine : l\'os devient <b>cassant</b>.' : o === 3 ? 'Il manque des sels minéraux : l\'os devient <b>mou</b>, il se plie.' : 'Il manque les deux : l\'os est mou et abîmé.'),
    intro: [{ d: 6, dire: 'On retire des sels minéraux : l\'os se plie.', vers: { s: 1 } }, { d: 4, dire: 'On les remet : l\'os est dur.', vers: { s: 3 } }],
    missions: [
      { dire: 'L\'acide dissout tous les sels minéraux. Montre l\'os qui reste.', ok: ({ s, o }) => s === 0 && o === 3, bravo: 'Il reste l\'osséine : l\'os garde sa forme, mais il est mou.' },
      { dire: 'Le feu brûle toute l\'osséine, pas les sels. Montre l\'os brûlé.', ok: ({ s, o }) => s === 3 && o === 0, bravo: 'Il reste les sels minéraux : l\'os est dur, mais il casse facilement.' }],
  },
  'svt-muscle': (() => {
    const C = [150, 116];
    return {
      depart: { a: 0 }, reglages: { a: [0, 130, 10, 'pliure du bras en degrés'] }, sens: 'libre',
      toucher: (x, y) => { const g = (Math.atan2(C[1] - y, x - C[0]) * 180) / Math.PI; return { a: g < -90 ? 130 : g }; },
      dessin: ({ a }) => { const [x, y] = polaire(...C, 92, a), u = a / 130; return gros(`M36 ${C[1]}H${C[0]}`, 'var(--ink)', 10) + gros(`M${C[0]} ${C[1]}L${nb(x).replace(',', '.')} ${nb(y).replace(',', '.')}`, 'var(--ink)', 10) + ov(92, 99 - 6 * u, Math.round(46 - 10 * u), Math.round(8 + 10 * u), 'f1') + ov(92, 142 - 6 * u, Math.round(36 + 10 * u), Math.round(18 - 10 * u), 'f3') + rond(...C, 9, 'case') + main(x, y) + t(312, 150, `biceps : ${u > 0.5 ? 'contracté' : 'relâché'}`, 'gras t1', 'end') + t(312, 174, `triceps : ${u > 0.5 ? 'relâché' : 'contracté'}`, 'gras t3', 'end'); },
      lire: ({ a }) => (a > 65 ? '<b>Flexion.</b> Le biceps est court et gros : il tire l\'avant-bras.' : '<b>Extension.</b> Le triceps est court et gros : il tend le bras.'),
      intro: [{ d: 5, dire: 'Le bras se plie : le biceps gonfle.', vers: { a: 110 } }, { d: 5, dire: 'Le bras se tend : c\'est le triceps qui gonfle.', vers: { a: 40 } }],
      missions: [
        { dire: 'Contracte le biceps à fond.', ok: ({ a }) => a === 130, bravo: 'Le biceps se contracte, le triceps se relâche : c\'est la flexion.' },
        { dire: 'Contracte le triceps à fond.', ok: ({ a }) => a === 0, bravo: 'Le triceps tend le bras. Ces deux muscles sont antagonistes.' }],
    };
  })(),
  'svt-nerveux': explorer(rond(14, 74, 11, 'surligne') + ov(118, 56, 82, 48) + chemin('M60 40Q84 22 96 44T140 34T176 50M70 74Q96 56 118 74T170 80', 'grille') + ov(152, 104, 14, 26, 'case') + chemin('M152 128V146H262', 'c2 epais') + chemin('M42 74H70L166 62M166 62L118 26M118 26L152 100', 'tirets') + ov(284, 146, 26, 13, 'f1'), [
    ['Œil', 38, 74, 'Il reçoit la lumière du ballon.'], ['Nerf optique', 76, 73, 'Un nerf sensitif : il porte le message au cerveau.'], ['Aire visuelle', 172, 62, 'À l\'arrière du cerveau : elle construit l\'image.'], ['Aire motrice', 118, 24, 'Le cerveau décide et donne l\'ordre de tirer.'], ['Moelle épinière', 152, 110, 'L\'ordre descend dans le dos.'], ['Nerf moteur', 208, 146, 'Il porte l\'ordre jusqu\'au muscle.'], ['Muscle de la jambe', 284, 146, 'Il se contracte : le ballon part !']],
  { intro: [[7, 'Le ballon arrive. Le message part de l\'œil et va au cerveau.', 2], [6, 'Puis l\'ordre descend jusqu\'au muscle.', 6]],
    missions: [['Touche la partie qui construit l\'image du ballon.', 2, 'L\'aire visuelle : l\'œil reçoit, mais c\'est le cerveau qui voit.'], ['Touche la partie qui donne l\'ordre de tirer.', 3, 'L\'aire motrice du cerveau : ce mouvement est volontaire.'], ['Touche le fil qui porte l\'ordre au muscle.', 5, 'Le nerf moteur. Le nerf sensitif, lui, va vers les centres.']] }),
  'svt-reflexe': explorer(chemin('M10 62L30 52L24 62L30 72Z', 'surligne') + chemin('M40 50C120 6 180 14 232 58', 'c1 epais') + chemin('M232 90C180 134 130 142 78 140', 'c2 epais') + ov(250, 74, 54, 42) + chemin('M226 54Q250 74 274 54M226 94Q250 74 274 94M250 62V86', 'trait epais') + gros('M42 40V146', 'var(--line)', 16) + ov(68, 140, 26, 13, 'f3') + t(250, 24, 'pas de cerveau ici !', 'petit'), [
    ['Récepteur : la peau', 42, 60, 'Elle sent la brûlure ou la piqûre.'], ['Nerf sensitif', 128, 24, 'Il porte le message vers le centre.'], ['Moelle épinière', 250, 74, 'C\'est le centre du réflexe : elle répond tout de suite.'], ['Nerf moteur', 158, 132, 'Il porte l\'ordre vers le muscle.'], ['Effecteur : le muscle', 68, 140, 'Il se contracte : la main se retire.']],
  { intro: [[6, 'Ta main touche une épine. Le message part très vite.', 2], [6, 'L\'ordre revient par un autre nerf. La main se retire.', 4]],
    missions: [['Touche le centre nerveux de ce réflexe.', 2, 'La moelle épinière, pas le cerveau : c\'est rapide et involontaire.'], ['Touche le nerf qui apporte l\'ordre au muscle.', 3, 'Le nerf moteur : il va du centre vers le muscle.'], ['Touche l\'endroit où le message commence.', 0, 'Récepteur, nerf sensitif, moelle, nerf moteur, muscle : l\'arc réflexe.']] }),
  'svt-oeil': {
    depart: { d: 1, c: 1 }, reglages: { d: [1, 3, 1, 'objet, de loin à près'], c: [1, 3, 1, 'cristallin, de plat à bombé'] }, toucher: rails('d', [1, 3], 'c', [1, 3], 156),
    dessin: ({ d, c }) => { const o = 38 * d - 18, x = 268 + 21 * (d - c), y = 66, e = 5 + 5 * c; return rond(218, y, 50, 'case') + arc(218, y, 50, -50, 50, 'rougetrait epais') + [-20, 20].map((h) => l(o, y, 184, y + h, 'c1') + l(184, y + h, x, y, 'c1')).join('') + chemin(`M184 40Q${184 + 2 * e} 66 184 92Q${184 - 2 * e} 66 184 40Z`, 'aire') + chemin(`M${o} 82V50M${o - 7} 58L${o} 50L${o + 7} 58`, 'trait epais') + rond(x, y, 4, 'point') + t(o < 20 ? 34 : o, 104, 'objet', 'petit') + t(292, 26, 'rétine', 'petit rouge') + t(100, 20, d === c ? 'image nette' : 'image floue', `gras ${d === c ? 't3' : 'rouge'}`) + rail(d, 1, 3, 138, 'loin → près') + rail(c, 1, 3, 170, 'plat → bombé'); },
    lire: ({ d, c }) => (d === c ? 'L\'image est sur la rétine : elle est <b>nette</b>.' : d > c ? 'L\'image est derrière la rétine : le cristallin n\'est pas assez bombé.' : 'L\'image est devant la rétine : le cristallin est trop bombé.'),
    intro: [{ d: 6, dire: 'L\'objet s\'approche : l\'image devient floue.', vers: { d: 3 } }, { d: 5, dire: 'Le cristallin se bombe pour corriger.', vers: { c: 2 } }],
    missions: [
      { dire: 'Awa lit son cahier, tout près. Rends l\'image nette.', ok: ({ d, c }) => d === 3 && c === 3, bravo: 'De près, le cristallin se bombe : c\'est l\'accommodation.' },
      { dire: 'Awa regarde un arbre, très loin. Rends l\'image nette.', ok: ({ d, c }) => d === 1 && c === 1, bravo: 'De loin, le cristallin est plat : l\'œil se repose.' }],
  },
  'svt-aliments': {
    depart: { g: 20, l: 10 }, reglages: { g: [0, 100, 10, 'glucides en grammes'], l: [0, 50, 10, 'lipides en grammes'] }, toucher: rails('g', [0, 100], 'l', [0, 50], 150),
    dessin: ({ g, l: li }) => { const a = 17 * g, b = 38 * li, w = 300 / 3600; return t(160, 28, `${mil(a + b)} kJ`, 'gros t3') + r(10, 42, a * w, 30, 'f1') + r(10 + a * w, 42, b * w, 30, 'f2') + r(10, 42, 300, 30, 'trait') + t(10, 96, `glucides : ${g} × 17 = ${mil(a)}`, 't1', 'start') + t(10, 116, `lipides : ${li} × 38 = ${mil(b)}`, 't2', 'start') + rail(g, 0, 100, 138, 'glucides (g)') + rail(li, 0, 50, 168, 'lipides (g)'); },
    lire: ({ g, l: li }) => `${mil(17 * g)} + ${mil(38 * li)} = <b>${mil(17 * g + 38 * li)} kJ</b>`,
    intro: [{ d: 6, dire: 'Plus de glucides, comme le tô : plus d\'énergie.', vers: { g: 60 } }, { d: 6, dire: 'Avec les lipides, comme l\'huile, ça monte plus vite.', vers: { l: 40 } }],
    missions: [
      { dire: 'Donne 1 700 kJ avec des glucides seulement.', ok: ({ g, l: li }) => g === 100 && li === 0, bravo: '100 × 17 = 1 700 kJ. Les glucides sont des aliments énergétiques.' },
      { dire: 'Donne 1 900 kJ avec des lipides seulement.', ok: ({ g, l: li }) => g === 0 && li === 50, bravo: '50 × 38 = 1 900 kJ. Deux fois moins de grammes, et plus d\'énergie !' }],
  },
  'svt-digestion': planche(digestif, 0.505, [
    ['bouche', 'Les dents broient, la salive commence à digérer l\'amidon.'], ['œsophage', 'Il conduit le bol alimentaire vers l\'estomac.'], ['foie', 'Il fabrique la bile. Les aliments ne le traversent pas.'], ['estomac', 'Il brasse. Le suc gastrique commence à digérer les protides.'], ['pancréas', 'Il fabrique le suc pancréatique. Les aliments ne le traversent pas.'], ['intestin grêle', 'La digestion se termine, et les nutriments passent dans le sang.'], ['gros intestin', 'Il reprend de l\'eau. Il reste les selles.']],
  { intro: [[6, 'La bouchée descend de la bouche à l\'estomac.', 3], [6, 'Puis elle continue dans l\'intestin.', 6]],
    missions: [['Touche l\'endroit où les nutriments passent dans le sang.', 5, 'L\'intestin grêle : c\'est l\'absorption, à travers les villosités.'], ['Touche l\'organe qui fabrique la bile.', 2, 'Le foie. La bile est gardée dans la vésicule biliaire.'], ['Touche l\'organe qui brasse les aliments.', 3, 'L\'estomac : il mélange les aliments avec le suc gastrique.']] }),
  'svt-dents': planche(dent, 0.66, [
    ['émail', 'La couche la plus dure. Elle protège la couronne.'], ['ivoire (dentine)', 'Sous l\'émail, il forme le corps de la dent.', 'Ivoire'], ['pulpe dentaire', 'Au centre, avec des nerfs et des vaisseaux.', 'Pulpe'], ['gencive', 'Elle entoure le collet de la dent.'], ['cément', 'Il recouvre la racine.'], ['os de la mâchoire', 'Il tient la racine.']],
  { depart: 3, intro: [[6, 'La carie attaque d\'abord l\'émail, à l\'extérieur.', 0], [5, 'Puis elle creuse l\'ivoire.', 1]],
    missions: [['La carie arrive ici, et la douleur devient très forte. Où ?', 2, 'Dans la pulpe : elle contient des nerfs. Il faut soigner avant !'], ['Touche la partie la plus dure, que tu brosses chaque jour.', 0, 'L\'émail. Une fois troué, il ne repousse pas.']] }),
  'svt-sang': explorer(r(0, 18, 320, 126, 'zone1') + gros('M0 16H320', 'var(--red)', 7) + gros('M0 146H320', 'var(--red)', 7) + [[70, 54], [120, 36], [34, 112], [112, 116], [292, 120], [206, 124]].map(([x, y]) => ov(x, y, 20, 14, 'rougetrait') + ov(x, y, 8, 5, 'rougetrait')).join('') + rond(166, 80, 27, 'case') + chemin('M152 78Q158 62 168 78Q178 92 184 74', 'c2 epais') + [[246, 46], [258, 54], [240, 60], [254, 66]].map(([x, y]) => poly([[x, y - 5], [x + 6, y + 2], [x - 4, y + 4]], 'surligne')).join(''), [
    ['Globule rouge', 70, 54, 'Il transporte le dioxygène, grâce à l\'hémoglobine.'], ['Globule blanc', 166, 80, 'Il a un noyau. Il défend le corps contre les microbes.'], ['Plaquettes', 250, 56, 'Elles arrêtent le saignement : c\'est la coagulation.'], ['Plasma', 250, 98, 'Le liquide : il transporte les nutriments et les déchets.']],
  { depart: 3, intro: [[6, 'Voici le sang dans un vaisseau, vu de très près.', 0], [5, 'Chaque élément a son métier.', 1]],
    missions: [['Tu t\'es coupé. Touche ce qui arrête le sang.', 2, 'Les plaquettes : elles forment un bouchon, le caillot.'], ['Touche ce qui transporte le dioxygène.', 0, 'Le globule rouge. L\'hémoglobine lui donne sa couleur.'], ['Un microbe entre. Touche celui qui défend le corps.', 1, 'Le globule blanc. Il mange le microbe ou aide à le détruire.']] }),
  'svt-anomalies': {
    depart: { d: 3, x: 5 }, reglages: { d: [0, 7, 1, 'groupe du donneur'], x: [0, 7, 1, 'groupe du receveur'] }, toucher: rails('d', [0, 7], 'x', [0, 7], 153),
    dessin: ({ d, x }) => { const non = manque(d, x), goutte = (a, c) => chemin(`M${a} 18C${a + 14} 42 ${a + 32} 54 ${a + 32} 74A32 30 0 0 1 ${a - 32} 74C${a - 32} 54 ${a - 14} 42 ${a} 18Z`, c); return goutte(62, 'f1') + goutte(258, 'f2') + t(62, 80, SANGS[d], 'gros blanc') + t(258, 80, SANGS[x], 'gros blanc') + fleche(108, 66, 212, 66, non ? 'c1' : 'c3') + (non ? croix(158, 66) : '') + t(160, 38, non ? 'interdit' : 'possible', `gras ${non ? 'rouge' : 't3'}`) + rail(d, 0, 7, 138, 'donneur') + rail(x, 0, 7, 168, 'receveur'); },
    lire: ({ d, x }) => { const n = manque(d, x); return n ? `<b>Non.</b> Le sang ${SANGS[d]} porte ${n}, et le receveur ${SANGS[x]} ne l'a pas.` : `<b>Oui.</b> Le sang ${SANGS[d]} n'apporte rien d'inconnu au receveur ${SANGS[x]}.`; },
    intro: [{ d: 7, dire: 'On change le donneur. Le sang doit convenir au receveur.', vers: { d: 1 } }, { d: 6, dire: 'On regarde le groupe, puis le Rhésus.', vers: { x: 2 } }],
    missions: [
      { dire: 'Un blessé est O⁻. Trouve le seul donneur possible.', ok: ({ d, x }) => d === 0 && x === 0, bravo: 'O⁻ ne reçoit que du O⁻. Mais il peut donner à tous.' },
      { dire: 'Trouve le receveur qui accepte tous les sangs.', ok: ({ x }) => x === 7, bravo: 'AB⁺ : il a déjà A, B et le Rhésus. Rien ne lui est inconnu.' }],
  },
  'svt-coeur': planche(coeur, 0.595, [
    ['veine cave supérieure', 'Elle ramène au cœur le sang des organes.', 'Veine cave'], ['oreillette droite', 'Elle reçoit le sang pauvre en dioxygène.'], ['ventricule droit', 'Il envoie le sang vers les poumons.'], ['artère pulmonaire', 'Elle va aux poumons. Son sang est pauvre en dioxygène.'], ['veines pulmonaires', 'Elles ramènent des poumons un sang riche en dioxygène.'], ['oreillette gauche', 'Elle reçoit le sang riche en dioxygène.'], ['ventricule gauche', 'Il pousse le sang dans l\'aorte. Sa paroi est très épaisse.'], ['artère aorte', 'Elle part vers tous les organes.']],
  { intro: [[6, 'Le sang des organes arrive à droite, puis va aux poumons.', 3], [6, 'Il revient à gauche, puis part dans tout le corps.', 7]],
    missions: [['Touche la cavité qui envoie le sang dans tout le corps.', 6, 'Le ventricule gauche. Il pousse fort, donc sa paroi est épaisse.'], ['Touche l\'artère où le sang est pauvre en dioxygène.', 3, 'L\'artère pulmonaire : elle part du cœur, mais vers les poumons.'], ['Touche la cavité où arrive le sang des poumons.', 5, 'L\'oreillette gauche. Le sang y est rouge vif.']] }),
  'svt-respiration': explorer(rond(64, 78, 54, 'zone1') + rond(64, 78, 54, 'c1') + t(64, 18, 'alvéole', 'petit fond') + `<rect x="132" y="0" width="56" height="150" style="fill:var(--rose)"/>` + l(132, 0, 132, 150, 'rougetrait') + l(188, 0, 188, 150, 'rougetrait') + t(160, 18, 'sang', 'petit') + r(214, 26, 98, 112, 'aire') + rond(282, 112, 12, 'f2') + t(262, 18, 'cellule', 'petit') + fleche(84, 52, 138, 52, 'c1') + fleche(182, 52, 226, 62, 'c1') + fleche(232, 108, 186, 116, 'c2') + fleche(138, 116, 92, 106, 'c2') + t(112, 42, 'O₂', 't1') + t(204, 42, 'O₂', 't1') + t(112, 138, 'CO₂', 't2 fond') + t(204, 138, 'CO₂', 't2 fond'), [
    ['Air inspiré', 60, 52, 'L\'air frais arrive dans l\'alvéole avec du dioxygène.'], ['Dioxygène dans le sang', 160, 52, 'L\'hémoglobine le transporte.'], ['Dans la cellule', 252, 80, 'Glucose et dioxygène donnent de l\'énergie, de l\'eau et du CO₂.'], ['Dioxyde de carbone dans le sang', 160, 116, 'Le sang ramène ce déchet aux poumons.'], ['Air expiré', 62, 106, 'Il sort avec plus de dioxyde de carbone.']],
  { intro: [[6, 'Le dioxygène passe de l\'alvéole au sang, puis à la cellule.', 2], [6, 'Le dioxyde de carbone fait le chemin inverse.', 3]],
    missions: [['Touche l\'endroit où ton corps produit son énergie.', 2, 'La cellule : c\'est elle qui respire vraiment.'], ['Touche l\'air qui trouble l\'eau de chaux.', 4, 'L\'air expiré : il est riche en dioxyde de carbone.']] }),
  'svt-poumons': {
    depart: { V: 3 }, reglages: { V: [1.5, 5, 0.5, 'air dans les poumons, en litres'] }, sens: 'libre', toucher: (x, y) => ({ V: (166 - y) / 29 }),
    dessin: ({ V }) => { const y = (v) => 166 - 29 * v, e = 0.62 + 0.076 * V, z = air(V); return gros('M78 14V46M78 46L56 66M78 46L100 66', 'var(--line)', 9) + ov(48, 104, Math.round(34 * e), Math.round(62 * e), 'aire') + ov(108, 104, Math.round(34 * e), Math.round(62 * e), 'aire') + t(78, 184, `${nb(V)} L`, 'gros t3')
      + [[0, 1.5, 'rail', 'résiduel'], [1.5, 3, 'case', 'réserve'], [3, 3.5, 'surligne', 'courant'], [3.5, 5, 'aire', 'complémentaire']].map(([a, b, c, n], i) => r(142, y(b), 34, y(a) - y(b), c) + t(184, (y(a) + y(b)) / 2 + 5, n, i === z ? 'gras rouge' : 'petit', 'start')).join('') + main(159, y(V)); },
    lire: ({ V }) => `<b>${nb(V)} L</b> dans les poumons. ${AIR[air(V)][1]}`,
    intro: [{ d: 4, dire: 'Tu inspires fort : 5 litres.', vers: { V: 5 } }, { d: 5, dire: 'Tu souffles : le niveau descend.', vers: { V: 2.5 } }],
    missions: [
      { dire: 'Souffle à fond. Montre l\'air qui reste quand même.', ok: ({ V }) => V === 1.5, bravo: 'L\'air résiduel, 1,5 L : les poumons ne se vident jamais.' },
      { dire: 'Inspire à fond. Montre la capacité totale.', ok: ({ V }) => V === 5, bravo: '5 L en tout. La capacité vitale, c\'est 5 − 1,5 = 3,5 L.' }],
  },
  'svt-urinaire': planche(urinaire, 0.615, [
    ['artère rénale', 'Elle apporte au rein le sang à nettoyer.'], ['rein', 'Il filtre le sang et fabrique l\'urine.'], ['uretère', 'Il conduit l\'urine du rein à la vessie.'], ['vessie', 'Elle garde l\'urine avant la sortie.'], ['urètre', 'Il conduit l\'urine vers l\'extérieur.']],
  { intro: [[6, 'Le sang arrive au rein : il sera nettoyé.', 1], [6, 'L\'urine descend, goutte à goutte.', 2]],
    missions: [['Touche l\'organe qui garde l\'urine.', 3, 'La vessie. Quand elle est pleine, tu as envie d\'uriner.'], ['Touche le tuyau entre la vessie et l\'extérieur.', 4, 'L\'urètre. L\'uretère, lui, vient du rein.'], ['Touche l\'organe qui filtre le sang.', 1, 'Le rein. Il rejette l\'urée et garde le glucose.']] }),
  'svt-puberte': {
    depart: { s: 0, k: 0 }, reglages: { s: [0, 1, 1, 'fille ou garçon'], k: [0, 3, 1, 'étape'] }, toucher: rails('s', [0, 1], 'k', [0, 3], 157),
    dessin: ({ s, k }) => ['hypophyse (cerveau)', s ? 'testicules' : 'ovaires', s ? 'testostérone' : 'œstrogènes, progestérone', (s ? HOMME : FEMME)[1]].map((x, i) => r(84, 6 + 30 * i, 230, 24, i === k ? (s ? 'f1' : 'f2') : 'rail') + t(199, 23 + 30 * i, x, i === k ? 'gras blanc' : 'petit')).join('') + corps(40, 6, 0.74, s ? 'case' : 'aire') + rail(s, 0, 1, 144, 'fille / garçon') + rail(k, 0, 3, 172, 'étape'),
    lire: ({ s, k }) => ['<b>Le signal.</b> L\'hypophyse, sous le cerveau, réveille les organes génitaux.', s ? '<b>Les testicules</b> fabriquent les spermatozoïdes et une hormone.' : '<b>Les ovaires</b> libèrent les ovules et fabriquent des hormones.', `<b>${s ? 'La testostérone' : 'Œstrogènes et progestérone'}.</b> Ces hormones voyagent dans le sang.`, `<b>Caractères secondaires.</b> ${(s ? HOMME : FEMME)[0]}`][k],
    intro: [{ d: 6, dire: 'Le signal descend : cerveau, organe, hormone, puis signes.', vers: { k: 3 } }, { d: 5, dire: 'Chez le garçon, le chemin est le même.', vers: { s: 1 } }],
    missions: [
      { dire: 'Chez la fille, montre les hormones de la puberté.', ok: ({ s, k }) => s === 0 && k === 2, bravo: 'Œstrogènes et progestérone, fabriqués par les ovaires.' },
      { dire: 'Chez le garçon, montre l\'organe qui fabrique l\'hormone.', ok: ({ s, k }) => s === 1 && k === 1, bravo: 'Les testicules. Ils fabriquent aussi les spermatozoïdes.' }],
  },
  'svt-reproduction': {
    depart: { d: 28 }, reglages: { d: [21, 35, 1, 'durée du cycle en jours'] }, toucher: (x) => ({ d: lirePiste(21, 35)(x) }),
    dessin: ({ d }) => { const X = (j) => 16 + 8 * j, o = d - 14; return t(160, 22, `cycle de ${d} jours`, 'gras') + Array.from({ length: d }, (_, i) => r(X(i) + 1, 48, 6, 24, i < 5 ? 'rougetrait' : i + 1 === o ? 'f3' : 'rail')).join('') + l(X(d) + 3, 42, X(d) + 3, 78, 'rougetrait epais') + t(X(2.5), 94, 'règles', 'petit rouge') + t(X(o - 0.5), 40, `jour ${o}`, 'gras t3') + fleche(X(d) + 2, 92, X(o), 92, 'c2') + t((X(d) + X(o)) / 2, 116, '14 jours', 'gras t2') + piste(d, 21, 35, { y: 146 }); },
    lire: ({ d }) => `${d} − 14 = ${d - 14} : l'ovulation a lieu vers le <b>jour ${d - 14}</b>.`,
    intro: [{ d: 6, dire: 'Le cycle s\'allonge : l\'ovulation recule aussi.', vers: { d: 34 } }, { d: 6, dire: 'Mais l\'écart de 14 jours, lui, ne change pas.', vers: { d: 23 } }],
    missions: [
      { dire: 'Trouve le cycle où l\'ovulation a lieu vers le jour 16.', ok: ({ d }) => d === 30, bravo: '16 + 14 = 30 jours. On compte 14 jours avant les règles suivantes.' },
      { dire: 'Et maintenant, l\'ovulation vers le jour 12.', ok: ({ d }) => d === 26, bravo: '12 + 14 = 26 jours. Un cycle peut varier : ce n\'est pas une contraception.' }],
  },
  'svt-grossesse': {
    depart: { m: 1 }, reglages: { m: [1, 9, 1, 'mois de grossesse'] }, toucher: (x) => ({ m: lirePiste(1, 9)(x) }),
    dessin: ({ m }) => { const R = 30 + 3.5 * m, e = 0.12 + 0.098 * m, x = 104, y = 68; return rond(x, y, Math.round(R), 'zone1') + rond(x, y, Math.round(R), 'c1 epais') + gros(`M${Math.round(x - R * 0.7)} ${Math.round(y - R * 0.72)}Q${x - 6} ${Math.round(y - R * 1.02)} ${Math.round(x + R * 0.5)} ${Math.round(y - R * 0.84)}`, 'var(--red)', 9) + chemin(`M${x} ${Math.round(y - R * 0.9)}Q${Math.round(x + R * 0.7)} ${y - 8} ${x + 2} ${y + 6}`, 'c2')
      + `<g transform="translate(${x} ${y + 4}) scale(${e.toFixed(2)})">${chemin('M-8 -14C24 -14 34 10 20 26C6 40 -22 36 -26 20L-12 14L-20 2Z', 'surligne')}${rond(-16, -18, 17, 'surligne')}${m > 2 ? chemin('M-26 20L-40 12M-8 -4L-26 2', 'trait epais') : ''}</g>` + t(240, 40, m === 9 ? 'naissance' : m > 2 ? 'fœtus' : 'embryon', 'gros t1') + t(240, 66, m === 1 ? '1er mois' : `${m}e mois`, '') + t(240, 94, 'placenta', 'petit rouge') + t(240, 112, 'poche des eaux', 'petit t1') + piste(m, 1, 9, { y: 146 }); },
    lire: ({ m }) => (m === 1 ? '<b>Embryon.</b> Il vient de se fixer dans l\'utérus : c\'est la nidation.' : m === 2 ? '<b>Embryon.</b> Ses organes se forment.' : m === 9 ? '<b>Naissance.</b> Le col s\'ouvre, la poche se rompt, le bébé sort.' : `<b>Fœtus.</b> Il a une forme humaine et il grandit, nourri par le placenta.`),
    intro: [{ d: 6, dire: 'Le bébé grandit dans la poche des eaux.', vers: { m: 7 } }, { d: 6, dire: 'Le placenta lui apporte dioxygène et nutriments.', vers: { m: 5 } }],
    missions: [
      { dire: 'Montre le premier mois où l\'on dit « fœtus ».', ok: ({ m }) => m === 3, bravo: 'Le 3e mois. Avant, c\'est un embryon.' },
      { dire: 'Montre le mois de l\'accouchement.', ok: ({ m }) => m === 9, bravo: 'Le 9e mois. Après le bébé, le placenta sort : c\'est la délivrance.' }],
  },
  'svt-contraception': {
    depart: { k: 0 }, reglages: { k: [0, 4, 1, 'méthode de contraception'] }, toucher: (x) => ({ k: ((x - 38) / 244) * 4 }),
    dessin: ({ k }) => { const b = METHODES[k][2]; return t(160, 24, METHODES[k][0], 'gros t1') + l(20, 62, 300, 62, 'grille') + l(20, 106, 300, 106, 'grille') + [[40, 74], [58, 92], [82, 80]].map(([x, y]) => ov(x, y, 9, 6, b === 'mort' ? 'rail' : 'f1') + chemin(`M${x - 9} ${y}Q${x - 16} ${y - 6} ${x - 22} ${y}T${x - 32} ${y}`, 'c1')).join('') + (b === 'ovule' ? rond(268, 84, 18, 'tirets') : rond(268, 84, 18, 'f2') + rond(272, 82, 5, 'surligne')) + (b ? '' : fleche(104, 84, 240, 84, 'c3')) + (b === 'mur' ? gros('M116 58V110', 'var(--red)', 9) : b === 'mort' ? croix(60, 84) : b === 'ovule' ? croix(268, 84) : b === 'trompe' ? croix(190, 62) + croix(190, 106) + l(190, 62, 190, 106, 'rougetrait epais') : '') + t(60, 132, 'spermatozoïdes', 'petit') + t(268, 132, b === 'ovule' ? 'pas d\'ovule' : 'ovule', 'petit') + pas(k, 5); },
    lire: ({ k }) => `<b>${METHODES[k][0]}.</b> ${METHODES[k][1]}`,
    intro: [{ d: 6, dire: 'Pour éviter une grossesse, on bloque une étape.', vers: { k: 2 } }, { d: 5, dire: 'Chaque méthode bloque à un endroit.', vers: { k: 4 } }],
    missions: [
      { dire: 'Montre la méthode qui protège aussi du VIH.', ok: ({ k }) => k === 1, bravo: 'Le préservatif : c\'est le seul qui protège aussi des infections.' },
      { dire: 'Montre la méthode qui bloque l\'ovulation.', ok: ({ k }) => k === 3, bravo: 'La pilule. L\'injection et l\'implant agissent de la même façon.' }],
  },
  'svt-avortement': {
    depart: { k: 1 }, reglages: { k: [0, 2, 1, 'type d\'avortement'] }, toucher: (x) => ({ k: ((x - 38) / 244) * 2 }),
    dessin: ({ k }) => t(160, 28, AVORT[k][0], `gros ${k === 2 ? 'rouge' : 't1'}`) + t(160, 50, AVORT[k][1], '') + r(40, 64, 240, 36, k === 2 ? 'rougetrait' : 'case') + t(160, 87, AVORT[k][3], k === 2 ? 'gras rouge' : '') + t(160, 124, ['Consulter vite', 'Avec des soins', 'Danger de mort'][k], `gras ${k === 2 ? 'rouge' : 't3'}`) + pas(k, 3, 156),
    lire: ({ k }) => `<b>${AVORT[k][0]}.</b> ${AVORT[k][2]}`,
    intro: [{ d: 6, dire: 'On cherche qui a arrêté la grossesse, et comment.', vers: { k: 2 } }],
    missions: [
      { dire: 'Une femme malade du paludisme perd son bébé. Quel est ce type ?', ok: ({ k }) => k === 0, bravo: 'Spontané : personne ne l\'a voulu. On dit aussi fausse couche.' },
      { dire: 'Des médecins arrêtent la grossesse pour sauver la mère. Quel type ?', ok: ({ k }) => k === 1, bravo: 'Thérapeutique : il est fait à l\'hôpital, par des médecins.' },
      { dire: 'Montre celui qui peut rendre stérile ou tuer.', ok: ({ k }) => k === 2, bravo: 'Clandestin. Parler à un adulte ou à un agent de santé peut l\'éviter.' }],
  },
  'svt-microbes': explorer([[34, 50], [48, 46], [40, 62], [54, 60]].map(([x, y]) => rond(x, y, 7, 'f1')).join('') + [[106, 40, 134, 50], [104, 62, 132, 66]].map(([a, b, c, d]) => gros(`M${a} ${b}L${c} ${d}`, 'var(--t1)', 10)).join('') + gros('M194 40Q176 54 192 68', 'var(--t1)', 8) + chemin('M192 68Q204 78 200 88', 'c1') + chemin('M250 36q10 6 4 12t4 12t4 12t4 12', 'c1 epais') + rond(44, 128, 6, 'f2') + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => l(...polaire(44, 128, 6, a), ...polaire(44, 128, 10, a), 'c2')).join('') + ov(150, 126, 46, 20, 'aire') + ov(158, 126, 11, 7, 'f2') + Array.from({ length: 14 }, (_, i) => { const a = (i * Math.PI) / 7; return l(150 + 46 * Math.cos(a), 126 + 20 * Math.sin(a), 150 + 52 * Math.cos(a), 126 + 27 * Math.sin(a), 'c3'); }).join('') + ov(252, 128, 22, 18, 'surligne') + rond(278, 114, 9, 'surligne'), [
    ['Coques', 44, 54, 'Des bactéries rondes, comme de petites boules.'], ['Bacilles', 119, 54, 'Des bactéries en bâtonnets. Celui de Koch donne la tuberculose.'], ['Vibrion', 186, 54, 'Une bactérie en virgule. L\'un d\'eux donne le choléra.'], ['Spirochète', 258, 60, 'Une bactérie en spirale. L\'un d\'eux donne la syphilis.'], ['Virus', 44, 128, 'Le plus petit. Il ne vit que dans une cellule.'], ['Protozoaire', 150, 126, 'Une seule cellule, avec un noyau : ici, la paramécie et ses cils.'], ['Levure', 252, 128, 'Un champignon. Elle bourgeonne, et fait lever le pain.']],
  { intro: [[6, 'Au microscope, chaque microbe a sa forme.', 3], [6, 'Les tailles sont simplifiées : le virus est bien plus petit.', 5]],
    missions: [['Touche le microbe qui ne vit que dans une cellule.', 4, 'Le virus. Les antibiotiques n\'agissent pas sur lui.'], ['Touche les bactéries en forme de bâtonnets.', 1, 'Les bacilles, comme celui du tétanos ou de la tuberculose.'], ['Touche un microbe utile, qui fait lever le pain.', 6, 'La levure : tous les microbes ne sont pas dangereux.']] }),
  'svt-infection': {
    depart: { k: 0 }, reglages: { k: [0, 4, 1, 'étape de l\'infection'] }, toucher: (x) => ({ k: ((x - 38) / 244) * 4 }),
    dessin: ({ k }) => { const h = k ? 8 : 0, blancs = [[[60, 122], [120, 118], [250, 122]], [[70, 122], [130, 118], [236, 122]], [[118, 104], [166, 98], [230, 104]], [[136, 72], [168, 62], [196, 76]], [[60, 122], [150, 74], [250, 122]]][k], microbes = [[[150, 34], [164, 46], [172, 30]], [[140, 54], [160, 62], [180, 52], [168, 42]], [[142, 60], [162, 66], [182, 58], [160, 48], [174, 74]], [[136, 70], [170, 60], [196, 76]], [[100, 116], [180, 120], [280, 118], [140, 56], [170, 60], [210, 126], [30, 122]]][k];
      return chemin(`M0 ${40 - h}H120Q138 ${40 - h} 144 56Q160 72 176 56Q182 ${40 - h} 200 ${40 - h}H320V96H0Z`, k ? 'zone1' : 'zone3') + (k ? chemin(`M100 ${40 - h}H120Q138 ${40 - h} 144 56Q160 72 176 56Q182 ${40 - h} 200 ${40 - h}H220`, 'rougetrait epais') : '') + gros('M0 118H320', 'var(--rose)', k ? 38 : 28) + l(0, k ? 98 : 103, 320, k ? 98 : 103, k === 2 ? 'tirets' : 'rougetrait') + l(0, k ? 138 : 133, 320, k ? 138 : 133, 'rougetrait') + blancs.map(([x, y]) => rond(x, y, 11, 'case') + rond(x - 3, y, 4, 'f1')).join('') + microbes.map(([x, y]) => gros(`M${x - 4} ${y}L${x + 5} ${y - 3}`, 'var(--t3)', 5)).join('') + t(312, 22, PLAIE[k][0], `gras ${k === 4 ? 'rouge' : 't1'}`, 'end') + t(8, 22, k ? 'peau' : 'peau ouverte', 'petit', 'start') + t(312, 90, 'capillaire', 'petit', 'end') + pas(k, 5, 166); },
    lire: ({ k }) => `<b>${PLAIE[k][0]}.</b> ${PLAIE[k][1]}`,
    intro: [{ d: 6, dire: 'La plaie est sale : les microbes entrent.', vers: { k: 1 } }, { d: 4, dire: 'Le corps se défend.', vers: { k: 3 } }],
    missions: [
      { dire: 'Montre les globules blancs qui traversent la paroi du vaisseau.', ok: ({ k }) => k === 2, bravo: 'C\'est la diapédèse : ils sortent pour aller vers la plaie.' },
      { dire: 'Montre les globules blancs qui mangent les microbes.', ok: ({ k }) => k === 3, bravo: 'C\'est la phagocytose. Le pus en est la trace.' },
      { dire: 'Montre le cas grave, quand le corps n\'arrive plus à se défendre.', ok: ({ k }) => k === 4, bravo: 'La septicémie. Nettoie toujours une plaie à l\'eau et au savon.' }],
  },
  'svt-immunite': {
    depart: { a: 0 }, reglages: { a: [0, 3, 1, 'forme de l\'anticorps'] }, toucher: (x) => ({ a: ((x - 38) / 244) * 3 }),
    dessin: ({ a }, m) => { const g = VISE[m], ok = a === g, x = ok ? 142 : 206, y = 70; return rond(70, y, 34, 'f2') + t(70, y + 5, 'microbe', 'petit blanc') + l(104, y, 118, y, 'c2 epais') + `<g transform="rotate(-90 126 ${y})">${forme(g, 126, y, 'f2')}</g>` + (a ? l(x + 14, y, x + 40, y, 'c1 epais') + l(x + 14, y, x - 2, y - 24, 'c1 epais') + l(x + 14, y, x - 2, y + 24, 'c1 epais') + (ok ? '' : `<g transform="rotate(-90 ${x - 8} ${y})">${forme(a, x - 8, y, 'tirets')}</g>`) : '') + t(126, 24, `antigène ${FORMES[g]}`, 'petit t2') + t(262, 40, a ? `anticorps ${FORMES[a]}` : 'aucun anticorps', 'petit t1') + t(230, 120, ok ? 'neutralisé !' : 'le microbe attaque', `gras ${ok ? 't3' : 'rouge'}`) + pas(a, 4, 156); },
    lire: ({ a }, m) => (a === VISE[m] ? `L'anticorps ${FORMES[a]} s'accroche à l'antigène ${FORMES[a]} : le microbe est <b>neutralisé</b>.` : a ? `L'anticorps ${FORMES[a]} ne va pas avec l'antigène ${FORMES[VISE[m]]}.` : 'Le corps n\'a pas encore d\'anticorps contre ce microbe.'),
    intro: [{ d: 6, dire: 'Les lymphocytes B préparent des anticorps.', vers: { a: 3 } }, { d: 6, dire: 'L\'anticorps doit avoir la bonne forme, comme une clé.', vers: { a: 1 } }],
    missions: [
      { dire: 'Trouve l\'anticorps qui bloque ce microbe.', ok: ({ a }) => a === 2, bravo: 'Il s\'emboîte. Un anticorps reconnaît un seul antigène.' },
      { dire: 'Un autre microbe arrive. Change d\'anticorps.', ok: ({ a }) => a === 3, bravo: 'L\'ancien ne servait plus : chaque microbe demande son anticorps.' },
      { dire: 'Encore un nouveau. Bloque-le.', ok: ({ a }) => a === 1, bravo: 'Après, le corps garde une mémoire : c\'est l\'idée du vaccin.' }],
  },
  'svt-maladies': {
    depart: { m: 0, p: 0 }, reglages: { m: [0, 3, 1, 'maladie'], p: [0, 3, 1, 'protection'] }, toucher: rails('m', [0, 3], 'p', [0, 3], 153),
    dessin: ({ m, p }) => { const ok = MALADIES[m][1] === p; return r(6, 34, 128, 50, 'f2') + t(70, 65, m === 3 ? 'VIH / SIDA' : MALADIES[m][0], 'gras blanc') + r(162, 34, 152, 50, ok ? 'aire' : 'rail') + t(238, 64, GESTES[p], 'petit') + t(148, 66, ok ? '=' : '≠', `gros ${ok ? 't3' : 'rouge'}`) + t(70, 24, 'maladie', 'petit') + t(238, 24, 'protection', 'petit') + t(160, 112, ok ? 'bonne protection' : 'cela ne suffit pas', `gras ${ok ? 't3' : 'rouge'}`) + rail(m, 0, 3, 138, 'maladie') + rail(p, 0, 3, 168, 'protection'); },
    lire: ({ m }) => `<b>${MALADIES[m][0]}.</b> ${MALADIES[m][2]}`,
    intro: [{ d: 7, dire: 'On cherche d\'abord comment la maladie se transmet.', vers: { m: 2 } }, { d: 6, dire: 'Puis on choisit la protection qui bloque ce chemin.', vers: { p: 1 } }],
    missions: [
      { dire: 'Paludisme : trouve la bonne protection.', ok: ({ m, p }) => m === 0 && p === 2, bravo: 'La moustiquaire : elle arrête l\'anophèle, qui porte le plasmodium.' },
      { dire: 'Tétanos : trouve la bonne protection.', ok: ({ m, p }) => m === 2 && p === 3, bravo: 'Le vaccin, et une plaie lavée : le bacille entre par la terre.' },
      { dire: 'VIH : trouve la bonne protection.', ok: ({ m, p }) => m === 3 && p === 1, bravo: 'Le préservatif, et des lames neuves : le sang aussi transmet le virus.' }],
  },
  'svt-vaccins': (() => {
    const X = (s) => 46 + 26 * s, Y = (p) => 118 - 84 * p, trace = (f, c) => chemin(Array.from({ length: 51 }, (_, i) => `${i ? 'L' : 'M'}${Math.round(X(i / 5) * 10) / 10} ${Math.round(Y(f(i / 5)) * 10) / 10}`).join(''), `${c} epais`);
    return {
      depart: { s: 1 }, reglages: { s: [0, 10, 1, 'semaines après la piqûre'] }, toucher: (x) => ({ s: (x - 46) / 26 }),
      dessin: ({ s }) => l(46, 118, 312, 118) + l(46, 118, 46, 14) + t(52, 14, 'anticorps', 'petit', 'start') + trace(serum, 'c2') + trace(vaccin, 'c1') + t(100, 48, 'sérum', 'gras t2') + t(270, 26, 'vaccin', 'gras t1') + l(X(s), 22, X(s), 146, 'tirets') + rond(X(s), Y(serum(s)), 5, 'f2') + rond(X(s), Y(vaccin(s)), 5, 'f1') + [0, 2, 4, 6, 8, 10].map((n) => t(X(n), 136, n, 'petit fond')).join('') + r(38, 150, 276, 8, 'rail') + main(X(s), 154) + t(160, 185, 'semaines après la piqûre', 'petit'),
      lire: ({ s }) => (s === 0 ? 'Tout de suite : le <b>sérum</b> protège, le vaccin pas encore.' : s < 3 ? `Semaine ${s} : le sérum baisse, le vaccin se prépare.` : s < 5 ? `Semaine ${s} : le sérum n'agit plus, le vaccin monte.` : `Semaine ${s} : le <b>vaccin</b> protège, et pour longtemps.`),
      intro: [{ d: 6, dire: 'Le sérum agit tout de suite, puis disparaît.', vers: { s: 3 } }, { d: 6, dire: 'Le vaccin est lent, mais il dure. Courbes simplifiées.', vers: { s: 7 } }],
      missions: [
        { dire: 'Un blessé a besoin d\'être protégé tout de suite. Montre ce moment.', ok: ({ s }) => s === 0, bravo: 'À la semaine 0, seul le sérum protège : il contient déjà des anticorps.' },
        { dire: 'Montre une semaine où seul le vaccin protège à fond.', ok: ({ s }) => s >= 5, bravo: 'Le corps a fabriqué ses propres anticorps : c\'est durable.' }],
    };
  })(),
  'svt-alcool': explorer(corps(160, 4, 1.06) + ov(160, 14, 11, 8, 'f2') + chemin('M156 66C146 58 140 72 160 84C180 72 172 58 164 66L160 70Z', 'rougetrait') + chemin('M130 90Q160 82 158 96Q144 110 130 104Z', 'surligne') + chemin('M166 90Q188 90 182 106Q172 116 164 104Z', 'f3') + l(124, 60, 121, 98, 'c2 epais'), [
    ['Cerveau', 160, 14, 'L\'alcool le ralentit : réflexes lents, équilibre perdu.'], ['Cœur', 160, 72, 'L\'alcool le fatigue et augmente la tension.'], ['Foie', 140, 98, 'Il s\'abîme peu à peu : c\'est la cirrhose.'], ['Estomac', 176, 100, 'L\'alcool irrite sa paroi : ulcère.'], ['Nerfs', 122, 80, 'Les mains tremblent.']],
  { depart: 3, intro: [[6, 'L\'alcool passe dans le sang et va partout.', 0], [5, 'Il abîme beaucoup d\'organes.', 1]],
    missions: [['Touche l\'organe atteint par la cirrhose.', 2, 'Le foie. Il ne guérit pas complètement.'], ['Un chauffeur a bu. Touche l\'organe qui réagit trop lentement.', 0, 'Le cerveau. L\'alcool est un dépresseur : il ralentit.']] }),
  'svt-tabac': explorer(corps(110, 4, 1.06) + corps(256, 34, 0.86, 'aire') + ov(110, 14, 11, 8, 'f2') + ov(96, 72, 11, 20, 'rail') + ov(124, 72, 11, 20, 'rail') + [[92, 66], [98, 80], [122, 68], [128, 82], [94, 74], [126, 60]].map(([x, y]) => rond(x, y, 2.5, 'point')).join('') + gros('M132 28H152', 'var(--ink)', 5) + rond(156, 28, 3, 'f2') + chemin('M162 24q10 -8 18 0t18 0t18 4M162 32q10 -6 18 2t18 2t16 6', 'grille epais') + l(118, 98, 118, 142, 'rougetrait epais'), [
    ['Cerveau : nicotine', 110, 14, 'La nicotine rend dépendant.'], ['Poumons : goudrons', 94, 74, 'Les goudrons s\'y collent et causent des cancers.'], ['Sang : monoxyde de carbone', 118, 116, 'Il prend la place du dioxygène.'], ['Le voisin : fumeur passif', 256, 48, 'Il respire la fumée des autres et risque les mêmes maladies.']],
  { depart: 2, intro: [[7, 'Une cigarette envoie plusieurs poisons dans le corps.', 1], [5, 'Et la fumée va aussi chez les autres.', 3]],
    missions: [['Touche l\'endroit où la nicotine rend dépendant.', 0, 'Le cerveau. C\'est pour cela qu\'il est difficile d\'arrêter.'], ['Touche les organes salis par les goudrons.', 1, 'Les poumons : toux, bronchite, cancer.'], ['Ce poison vole la place du dioxygène. Où ?', 2, 'Dans le sang : le monoxyde de carbone. Le cœur se fatigue.']] }),
  'svt-drogues': {
    depart: { k: 0 }, reglages: { k: [0, 3, 1, 'famille de drogue'] }, toucher: (x) => ({ k: ((x - 38) / 244) * 3 }),
    dessin: ({ k }) => t(160, 26, EFFETS[k][0], `gros ${k ? 'rouge' : 't3'}`) + r(14, 40, 292, 84, 'rail') + chemin(onde(k), `${['c3', 'c1', 'rougetrait', 'c2'][k]} epais`) + t(160, 144, `cerveau ${EFFETS[k][2]}`, 'petit') + pas(k, 4, 168),
    lire: ({ k }) => `<b>${EFFETS[k][0]}.</b> ${EFFETS[k][1]}`,
    intro: [{ d: 6, dire: 'Cette ligne montre le rythme du cerveau.', vers: { k: 1 } }, { d: 6, dire: 'Chaque famille de drogue le change à sa façon.', vers: { k: 3 } }],
    missions: [
      { dire: 'Un élève prend des amphétamines. Montre l\'effet sur son cerveau.', ok: ({ k }) => k === 2, bravo: 'Un stimulant : le cerveau s\'emballe, puis le corps s\'épuise.' },
      { dire: 'Un homme boit trop de dolo. Montre l\'effet.', ok: ({ k }) => k === 1, bravo: 'L\'alcool est un dépresseur : tout ralentit, même les réflexes.' },
      { dire: 'Montre le cerveau que tu veux garder.', ok: ({ k }) => k === 0, bravo: 'Sans drogue ! Le plus facile, c\'est de refuser la première fois.' }],
  },
};
