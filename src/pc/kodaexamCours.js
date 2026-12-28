// Les questions de cours des 18 sujets Kodaexam de physique-chimie. Une ligne par sujet dans chaque liste.
// Chaque sujet : 6 points de chimie et 4 points de physique, comme au BEPC 2026. À faire relire par un professeur de physique-chimie.
import { E } from '../matieres/outils.js';
import * as d from '../matieres/dessins.js';
import * as fig from './figures.js';
import { calcul, choisir, cours, equation, remplir, vraiFaux } from './gabarits.js';

export const n = (x) => String(+(+x).toFixed(6)).replace('.', ',');
// Un résultat : 45000 s'écrit 45 000.
export const N = (x) => (Math.abs(x) >= 10000 ? n(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n(x));
const demi = (k, p) => Array.from({ length: k }, () => [1, p]);

/* Chimie */

// 1,5 point : équilibrer, puis trouver le corps oxydé ou l'oxydant. [phrase, gauche, droite, lignes, rôle, réponse, raison]
const OXYDE = 'Le corps oxydé', OXYDANT = 'L\'oxydant';
const EQUATIONS = [
  ['Une casserole en cuivre noircit quand on la chauffe : le cuivre réagit avec le dioxygène. Il se forme de l\'oxyde de cuivre CuO.', [[2, 'Cu'], [1, 'O₂']], [[2, 'CuO']], ['O : 2 à gauche, donc 2 CuO', 'Cu : 2 à droite, donc 2 Cu'], OXYDE, 'Cu', 'Cu gagne l\'oxygène'],
  ['Un ruban de magnésium allumé continue de brûler dans le dioxyde de carbone. Il se forme de l\'oxyde de magnésium MgO et du carbone.', [[2, 'Mg'], [1, 'CO₂']], [[2, 'MgO'], [1, 'C']], ['O : 2 à gauche, donc 2 MgO', 'Mg : 2 à droite, donc 2 Mg'], OXYDANT, 'CO₂', 'CO₂ donne son oxygène à Mg'],
  ['La poudre de zinc brûle dans le dioxygène. Il se forme de l\'oxyde de zinc ZnO.', [[2, 'Zn'], [1, 'O₂']], [[2, 'ZnO']], ['O : 2 à gauche, donc 2 ZnO', 'Zn : 2 à droite, donc 2 Zn'], OXYDE, 'Zn', 'Zn gagne l\'oxygène'],
  ['À l\'air, le fer se transforme peu à peu en oxyde ferrique Fe₂O₃.', [[4, 'Fe'], [3, 'O₂']], [[2, 'Fe₂O₃']], ['O : 2 à gauche et 3 à droite, on vise 6', '6 atomes O : 3 O₂ et 2 Fe₂O₃', 'Fe : 4 à droite, donc 4 Fe'], OXYDE, 'Fe', 'Fe gagne l\'oxygène'],
  ['La paille de fer brûle vivement dans le dioxygène. Il se forme de l\'oxyde magnétique Fe₃O₄.', [[3, 'Fe'], [2, 'O₂']], [[1, 'Fe₃O₄']], ['Fe : 3 à droite, donc 3 Fe', 'O : 4 à droite, donc 2 O₂'], OXYDE, 'Fe', 'Fe gagne l\'oxygène'],
  ['On fait passer du dihydrogène sur de l\'oxyde d\'étain SnO₂ chaud. On obtient de l\'étain Sn et de l\'eau.', [[1, 'SnO₂'], [2, 'H₂']], [[1, 'Sn'], [2, 'H₂O']], ['O : 2 à gauche, donc 2 H₂O', 'H : 4 à droite, donc 2 H₂'], OXYDANT, 'SnO₂', 'SnO₂ donne son oxygène à H₂'],
  ['Le monoxyde de carbone réagit avec l\'oxyde magnétique Fe₃O₄. On obtient du fer et du dioxyde de carbone.', [[1, 'Fe₃O₄'], [4, 'CO']], [[3, 'Fe'], [4, 'CO₂']], ['Fe : 3 à gauche, donc 3 Fe', 'Fe₃O₄ donne 4 atomes O', 'Chaque CO prend 1 atome O, donc 4 CO et 4 CO₂'], OXYDANT, 'Fe₃O₄', 'Fe₃O₄ donne son oxygène à CO'],
  ['L\'aluminium réagit avec l\'oxyde de plomb PbO. On obtient du plomb et de l\'alumine Al₂O₃.', [[3, 'PbO'], [2, 'Al']], [[3, 'Pb'], [1, 'Al₂O₃']], ['O : 3 à droite, donc 3 PbO', 'Pb : 3 à gauche, donc 3 Pb', 'Al : 2 à droite, donc 2 Al'], OXYDE, 'Al', 'Al gagne l\'oxygène'],
  ['Le magnésium brûle dans l\'air avec une lumière éblouissante. Il se forme de l\'oxyde de magnésium MgO.', [[2, 'Mg'], [1, 'O₂']], [[2, 'MgO']], ['O : 2 à gauche, donc 2 MgO', 'Mg : 2 à droite, donc 2 Mg'], OXYDE, 'Mg', 'Mg gagne l\'oxygène'],
  ['Dans un fourneau mal aéré, le charbon de bois brûle mal. Le carbone donne du monoxyde de carbone CO, un gaz très dangereux.', [[2, 'C'], [1, 'O₂']], [[2, 'CO']], ['O : 2 à gauche, donc 2 CO', 'C : 2 à droite, donc 2 C'], OXYDE, 'C', 'C gagne l\'oxygène'],
  ['Le monoxyde de carbone CO brûle avec une flamme bleue. Il se forme du dioxyde de carbone.', [[2, 'CO'], [1, 'O₂']], [[2, 'CO₂']], ['Chaque CO a besoin d\'un seul atome O', 'O₂ a 2 atomes O, donc 2 CO', 'C : 2 à gauche, donc 2 CO₂'], OXYDE, 'CO', 'CO gagne l\'oxygène'],
  ['Le dihydrogène réagit avec l\'oxyde magnétique Fe₃O₄ chaud. On obtient du fer et de l\'eau.', [[1, 'Fe₃O₄'], [4, 'H₂']], [[3, 'Fe'], [4, 'H₂O']], ['Fe : 3 à gauche, donc 3 Fe', 'O : 4 à gauche, donc 4 H₂O', 'H : 8 à droite, donc 4 H₂'], OXYDANT, 'Fe₃O₄', 'Fe₃O₄ donne son oxygène à H₂'],
  ['On chauffe très fort du dioxyde de manganèse MnO₂ avec du carbone. On obtient du manganèse Mn et du monoxyde de carbone CO.', [[1, 'MnO₂'], [2, 'C']], [[1, 'Mn'], [2, 'CO']], ['O : 2 à gauche, donc 2 CO', 'C : 2 à droite, donc 2 C'], OXYDANT, 'MnO₂', 'MnO₂ donne son oxygène à C'],
  ['Le dioxyde de soufre SO₂ des usines réagit avec le dioxygène. Il se forme SO₃, qui rend les pluies acides.', [[2, 'SO₂'], [1, 'O₂']], [[2, 'SO₃']], ['Chaque SO₂ a besoin d\'un seul atome O', 'O₂ a 2 atomes O, donc 2 SO₂', 'S : 2 à gauche, donc 2 SO₃'], OXYDE, 'SO₂', 'SO₂ gagne l\'oxygène'],
  ['L\'aluminium réagit avec l\'oxyde de zinc ZnO. On obtient du zinc et de l\'alumine Al₂O₃.', [[3, 'ZnO'], [2, 'Al']], [[3, 'Zn'], [1, 'Al₂O₃']], ['O : 3 à droite, donc 3 ZnO', 'Zn : 3 à gauche, donc 3 Zn', 'Al : 2 à droite, donc 2 Al'], OXYDANT, 'ZnO', 'ZnO donne son oxygène à Al'],
  ['Le sodium Na, un métal mou, réagit très vite avec le dioxygène. Il se forme de l\'oxyde de sodium Na₂O.', [[4, 'Na'], [1, 'O₂']], [[2, 'Na₂O']], ['O : 2 à gauche, donc 2 Na₂O', 'Na : 4 à droite, donc 4 Na'], OXYDE, 'Na', 'Na gagne l\'oxygène'],
  ['On chauffe du dioxyde de plomb PbO₂ avec du carbone. On obtient du plomb et du monoxyde de carbone CO.', [[1, 'PbO₂'], [2, 'C']], [[1, 'Pb'], [2, 'CO']], ['O : 2 à gauche, donc 2 CO', 'C : 2 à droite, donc 2 C'], OXYDE, 'C', 'C gagne l\'oxygène'],
  ['Le dihydrogène réagit avec l\'oxyde de chrome Cr₂O₃ très chaud. On obtient du chrome et de l\'eau.', [[1, 'Cr₂O₃'], [3, 'H₂']], [[2, 'Cr'], [3, 'H₂O']], ['Cr : 2 à gauche, donc 2 Cr', 'O : 3 à gauche, donc 3 H₂O', 'H : 6 à droite, donc 3 H₂'], OXYDANT, 'Cr₂O₃', 'Cr₂O₃ donne son oxygène à H₂'],
];
const uneEquation = ([phrase, g, dr, lignes, role, rep, raison]) => equation('oxydation', 1.5, `${phrase} Équilibre l'équation, puis réponds.`, g, dr, lignes, { a: `${role} est {0}`, v: [rep], sel: { 0: [...new Set([...g, ...dr].map((x) => x[1]))].sort() }, bareme: [[1, 0.5]], s: [E('Regarde l\'oxygène', `${raison} : ${rep}`, role === OXYDE ? 'Le corps qui gagne l\'oxygène est oxydé.' : 'L\'oxydant est celui qui donne l\'oxygène.')] });

// 1 point : les ions.
const electrons = (A, a, Z1, c1, B, b, Z2, c2) => {
  const ion = (s, c) => `${s}${Math.abs(c) > 1 ? { 2: '²', 3: '³' }[Math.abs(c)] : ''}${c > 0 ? '⁺' : '⁻'}`, L = (s, Z, c) => `${ion(s, c)} : ${Z} ${c > 0 ? '−' : '+'} ${Math.abs(c)} = ${Z - c}`;
  return remplir('ions', 1, `Le numéro atomique ${A} est ${Z1}. Celui ${B} est ${Z2}. Combien d'électrons y a-t-il ?`, [`${a} : {0} électrons`, `${ion(a, c1)} : {1} électrons`, `${b} : {2} électrons`, `${ion(b, c2)} : {3} électrons`], [Z1, Z1 - c1, Z2, Z2 - c2],
    [E('Regarde les atomes', [`${a} : ${Z1} électrons`, `${b} : ${Z2} électrons`], 'Un atome a autant d\'électrons que son numéro atomique.'), E('Regarde les ions', [L(a, Z1, c1), L(b, Z2, c2)], 'Charge plus : électrons perdus. Charge moins : électrons gagnés.')], { bareme: demi(4, 0.25) });
};
// [nombre, ion positif, sa charge, nombre, ion négatif, sa charge]
const neutre = (...l) => remplir('ions', 1, 'Dans chaque solution, il y a autant de charges plus que de charges moins. Trouve les nombres qui manquent.', l.map(([, p, , , m], i) => `({${2 * i}} ${p} + {${2 * i + 1}} ${m})`), l.flatMap(([x, , , y]) => [x, y]),
  [E('Rappelle-toi la leçon', undefined, 'Une solution est toujours neutre.'), ...l.map(([x, p, cp, y, m, cm], i) => E(['Première solution', 'Deuxième solution'][i], [`${p} : ${x} × ${cp} = ${x * cp} charges +`, `${m} : ${y} × ${cm} = ${y * cm} charges −`]))], { bareme: [[2, 0.5], [2, 0.5]], note: 'Prends les plus petits nombres. Écris 1 quand il n\'y a rien à mettre devant.' });
const PH = ['acide', 'basique', 'neutre'];
const IONS = [
  () => electrons('du sodium', 'Na', 11, 1, 'de l\'oxygène', 'O', 8, -2),
  () => neutre([1, 'Al³⁺', 3, 3, 'Cl⁻', 1], [1, 'Cu²⁺', 2, 2, 'NO₃⁻', 1]),
  () => remplir('ions', 1, 'Voici le pH de quatre liquides. Quelle est la nature de chacun ?', ['Vinaigre, pH 3 : {0}', 'Eau pure, pH 7 : {1}', 'Lessive, pH 12 : {2}', 'Jus de tamarin, pH 2 : {3}'], ['acide', 'neutre', 'basique', 'acide'], cours('Plus petit que 7 : acide.<br>Égal à 7 : neutre.<br>Plus grand que 7 : basique.', ['Vinaigre et tamarin : acides', 'Eau pure : neutre', 'Lessive : basique']), { sel: Object.fromEntries([0, 1, 2, 3].map((k) => [k, PH])), bareme: demi(4, 0.25) }),
  () => electrons('du potassium', 'K', 19, 1, 'du soufre', 'S', 16, -2),
  () => neutre([2, 'Na⁺', 1, 1, 'SO₄²⁻', 2], [1, 'Zn²⁺', 2, 2, 'Cl⁻', 1]),
  () => remplir('ions', 1, 'On verse de la soude dans deux solutions inconnues. Dans la première, un précipité blanc apparaît. Dans la deuxième, il est verdâtre. Quel ion y a-t-il ?', ['Première solution : {0}', 'Deuxième solution : {1}'], ['Zn²⁺', 'Fe²⁺'], cours('Cu²⁺ donne du bleu.<br>Fe²⁺ donne du verdâtre.<br>Zn²⁺ donne du blanc.', ['Première solution : Zn²⁺', 'Deuxième solution : Fe²⁺']), { sel: { 0: ['Cu²⁺', 'Fe²⁺', 'Zn²⁺'], 1: ['Cu²⁺', 'Fe²⁺', 'Zn²⁺'] }, bareme: demi(2, 0.5) }),
  () => electrons('du calcium', 'Ca', 20, 2, 'du chlore', 'Cl', 17, -1),
  () => neutre([2, 'Fe³⁺', 3, 3, 'SO₄²⁻', 2], [1, 'Ag⁺', 1, 1, 'NO₃⁻', 1]),
  () => remplir('ions', 1, 'Le pH de l\'eau de Javel est 11. On y ajoute beaucoup d\'eau pure.', ['L\'eau de Javel est {0}', 'Avec l\'eau, son pH {1}'], ['basique', 'diminue'], cours('Un pH plus grand que 7 : la solution est basique.<br>L\'eau pure a un pH de 7.', ['L\'eau de Javel est basique', 'Son pH diminue et se rapproche de 7']), { sel: { 0: PH, 1: ['augmente', 'diminue', 'ne change pas'] }, bareme: demi(2, 0.5) }),
  () => electrons('de l\'aluminium', 'Al', 13, 3, 'de l\'azote', 'N', 7, -3),
  () => neutre([2, 'Al³⁺', 3, 3, 'SO₄²⁻', 2], [1, 'Ca²⁺', 2, 2, 'Cl⁻', 1]),
  () => remplir('ions', 1, 'Classe ces quatre ions : cation ou anion ?', ['Al³⁺ : {0}', 'NO₃⁻ : {1}', 'SO₄²⁻ : {2}', 'Ag⁺ : {3}'], ['cation', 'anion', 'anion', 'cation'], cours('Cation : ion positif.<br>Anion : ion négatif.', ['Al³⁺ et Ag⁺ : cations', 'NO₃⁻ et SO₄²⁻ : anions']), { sel: Object.fromEntries([0, 1, 2, 3].map((k) => [k, ['anion', 'cation']])), bareme: demi(4, 0.25) }),
  () => electrons('du lithium', 'Li', 3, 1, 'du brome', 'Br', 35, -1),
  () => neutre([2, 'K⁺', 1, 1, 'SO₄²⁻', 2], [1, 'Fe³⁺', 3, 3, 'NO₃⁻', 1]),
  () => remplir('ions', 1, 'Un atome d\'aluminium devient l\'ion Al³⁺. Un atome de soufre devient l\'ion S²⁻.', ['Al a {0} {1} électrons', 'S a {2} {3} électrons'], ['perdu', 3, 'gagné', 2], cours('Un électron porte une charge moins.<br>En perdre donne une charge plus. En gagner donne une charge moins.', ['Al a perdu 3 électrons', 'S a gagné 2 électrons']), { sel: { 0: ['gagné', 'perdu'], 2: ['gagné', 'perdu'] }, bareme: [[2, 0.5], [2, 0.5]] }),
  () => electrons('du zinc', 'Zn', 30, 2, 'de l\'iode', 'I', 53, -1),
  () => neutre([1, 'Cr³⁺', 3, 3, 'Cl⁻', 1], [2, 'H⁺', 1, 1, 'SO₄²⁻', 2]),
  () => remplir('ions', 1, 'Le cuivre Cu donne l\'ion Cu²⁺, et l\'argent Ag donne l\'ion Ag⁺. Complète.', ['Cu → Cu²⁺ + {0} e⁻', 'Ag → Ag⁺ + {1} e⁻', 'Ces deux métaux ont subi une {2}'], [2, 1, 'oxydation'], cours('La charge dit combien d\'électrons sont perdus.<br>Un métal qui perd des électrons est oxydé.', ['Cu²⁺ : 2 électrons perdus', 'Ag⁺ : 1 électron perdu', 'C\'est une oxydation']), { sel: { 2: ['oxydation', 'réduction'] }, bareme: [[2, 0.5], [1, 0.5]], note: 'Écris 1 quand il n\'y a rien à mettre devant.' }),
];

// 1 point : trouver un alcane. Dans les sujets dont l'exercice parle des alcanes : les tests des gaz.
const alcane = (q, lignes, k, dessin) => remplir('alcanes', 1, q, 'C{0}H{1}', [k, 2 * k + 2], [E('Rappelle-toi la leçon', 'C<sub>n</sub>H<sub>2n+2</sub>', 'C\'est la formule générale des alcanes.', dessin), E('Calcule', lignes), E('Donne la réponse', `C${petit(k)}H${petit(2 * k + 2)}`)]);
const petit = (x) => [...String(x)].map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
const parH = (h) => alcane(`La molécule d'un alcane contient ${h} atomes d'hydrogène. Écris sa formule brute.`, [`2n + 2 = ${h}`, `2n = ${h} − 2 = ${h - 2}`, `n = ${h - 2} / 2 = ${(h - 2) / 2}`], (h - 2) / 2);
const parTotal = (t) => alcane(`La molécule d'un alcane a ${t} atomes en tout, carbone et hydrogène. Écris sa formule brute.`, ['n + 2n + 2 = 3n + 2', `3n = ${t} − 2 = ${t - 2}`, `n = ${t - 2} / 3 = ${(t - 2) / 3}`], (t - 2) / 3);
const parCO2 = (k) => alcane(`Une molécule d'un alcane brûle complètement. Elle donne ${k} molécules de dioxyde de carbone. Écris la formule brute de l'alcane.`, ['Chaque CO₂ contient 1 atome C', `n = ${k}`, `2 × ${k} + 2 = ${2 * k + 2}`], k);
const parEau = (k) => alcane(`Une molécule d'un alcane brûle complètement. Elle donne ${k + 1} molécules d'eau. Écris la formule brute de l'alcane.`, [`n + 1 = ${k + 1}`, `n = ${k + 1} − 1 = ${k}`, `2 × ${k} + 2 = ${2 * k + 2}`], k);
const parC = (k) => alcane(`La molécule d'un alcane contient ${k} atomes de carbone. Écris sa formule brute.`, [`n = ${k}`, `2 × ${k} + 2 = ${2 * k + 2}`], k);
const parDessin = (k) => alcane(`Voici la formule développée d'un alcane. Écris sa formule brute.${fig.alcane(k)}`, [`${k} atomes C`, `2 × ${k} + 2 = ${2 * k + 2} atomes H`], k);
const TESTS = ['une bûchette presque éteinte', 'de l\'eau de chaux', 'une flamme', 'du permanganate de potassium'];
const tests = (q, [g1, t1], [g2, t2]) => remplir('air', 1, q, [`${g1} : on utilise {0}`, `${g2} : on utilise {1}`], [t1, t2], cours('Dioxygène : il rallume une bûchette.<br>Dihydrogène : il détone près d\'une flamme.<br>CO₂ trouble l\'eau de chaux. SO₂ décolore le permanganate.', [`${g1} : ${t1}`, `${g2} : ${t2}`]), { sel: { 0: TESTS, 1: TESTS }, bareme: demi(2, 0.5) });
const ALCANES = [
  () => parH(16), () => parTotal(14), () => parCO2(5), () => tests('Comment reconnaît-on ces deux gaz ?', ['Dihydrogène', TESTS[2]], ['Dioxygène', TESTS[0]]), () => parDessin(3), () => parEau(4), () => parC(9),
  () => tests('Deux flacons ont perdu leur étiquette. Quel test sert à reconnaître chaque gaz ?', ['Dioxyde de carbone', TESTS[1]], ['Dioxyde de soufre', TESTS[3]]), () => parTotal(20), () => parH(18), () => parDessin(6),
  () => tests('Au laboratoire, on prépare deux gaz. Que faut-il pour les reconnaître ?', ['Dioxygène', TESTS[0]], ['Dioxyde de carbone', TESTS[1]]), () => parCO2(3), () => parEau(6), () => parTotal(26), () => parC(12),
  () => tests('On veut identifier deux gaz sans se tromper. Que choisis-tu ?', ['Dioxyde de soufre', TESTS[3]], ['Dihydrogène', TESTS[2]]), () => parH(22),
];

// 1 point : l'électrolyse de l'eau, ou un dépôt de métal.
const gazEau = (texte, quoi, x) => { // quoi : 'h' (on connaît H₂), 'o' (on connaît O₂), 't' (on connaît le total)
  const [u, val] = [texte.match(/(cm³|L)/)[1], x];
  if (quoi === 't') return remplir('eau', 1, texte, [`Dihydrogène : {0} ${u}`, `Dioxygène : {1} ${u}`], [2 * val / 3, val / 3], calcul([`Volume total : ${n(val)} ${u}`, '2 parts de H₂ et 1 part de O₂'], 'Une part : volume total / 3', [`V(O₂) = ${n(val)} / 3 = ${n(val / 3)} ${u}`, `V(H₂) = 2 × ${n(val / 3)} = ${n(2 * val / 3)} ${u}`], undefined, d.gaz(`${n(2 * val / 3)} ${u}`, `${n(val / 3)} ${u}`)), { bareme: demi(2, 0.5) });
  const h = quoi === 'h', r = h ? val / 2 : val * 2;
  return remplir('eau', 1, texte, `V = {0} ${u}`, [r], calcul(`V(${h ? 'H₂' : 'O₂'}) = ${n(val)} ${u}`, h ? 'V(O₂) = V(H₂) / 2' : 'V(H₂) = 2 × V(O₂)', h ? `V(O₂) = ${n(val)} / 2 = ${n(r)} ${u}` : `V(H₂) = 2 × ${n(val)} = ${n(r)} ${u}`, 'Il y a toujours deux fois plus de dihydrogène.', /synthèse/.test(texte) ? undefined : d.gaz(`${n(h ? val : r)} ${u}`, `${n(h ? r : val)} ${u}`)));
};
const depot = (objet, tige, metal) => remplir('electrolyse', 1, `On veut recouvrir ${objet} avec ${metal}, par électrolyse. Où place-t-on chaque pièce ?`, [`${objet[0].toUpperCase()}${objet.slice(1)} : {0}`, `Une tige ${tige} : {1}`], ['à la cathode', 'à l\'anode'], cours('L\'objet à recouvrir est à la cathode, reliée à la borne −.<br>Le métal à déposer est à l\'anode, reliée à la borne +.', ['L\'objet : à la cathode', 'La tige : à l\'anode'], undefined, d.depot(tige.replace(/^(?:de |d')/, ''))), { sel: { 0: ['à l\'anode', 'à la cathode'], 1: ['à l\'anode', 'à la cathode'] }, bareme: demi(2, 0.5) });
const COURANT = [
  () => gazEau('Pendant une électrolyse de l\'eau, on recueille 80 cm³ de dihydrogène. Quel volume de dioxygène recueille-t-on ?', 'h', 80),
  () => gazEau('Pendant une électrolyse de l\'eau, on recueille 25 cm³ de dioxygène. Quel volume de dihydrogène recueille-t-on ?', 'o', 25),
  () => depot('une cuillère', 'de nickel', 'du nickel'), () => depot('une montre', 'd\'or', 'de l\'or'),
  () => gazEau('Une électrolyse de l\'eau donne 90 cm³ de gaz en tout. Trouve le volume de chaque gaz.', 't', 90),
  () => gazEau('À la cathode d\'un électrolyseur d\'eau, on mesure 140 cm³ de gaz. Quel volume de gaz y a-t-il à l\'anode ?', 'h', 140),
  () => depot('une casserole', 'd\'étain', 'de l\'étain'), () => depot('un robinet', 'de chrome', 'du chrome'),
  () => gazEau('À l\'anode d\'un électrolyseur d\'eau, on mesure 18 cm³ de gaz. Quel volume de gaz y a-t-il à la cathode ?', 'o', 18),
  () => gazEau('Une électrolyse de l\'eau donne 150 cm³ de gaz en tout. Trouve le volume de chaque gaz.', 't', 150),
  () => depot('une statue', 'de cuivre', 'du cuivre'), () => depot('une tôle', 'de zinc', 'du zinc'),
  () => gazEau('On fait la synthèse de l\'eau avec 56 cm³ de dihydrogène. Quel volume de dioxygène faut-il ?', 'h', 56),
  () => gazEau('On fait la synthèse de l\'eau avec 45 cm³ de dioxygène. Quel volume de dihydrogène faut-il ?', 'o', 45),
  () => gazEau('Une électrolyse de l\'eau donne 240 cm³ de gaz en tout. Trouve le volume de chaque gaz.', 't', 240),
  () => gazEau('Une usine décompose de l\'eau par électrolyse. Elle obtient 1,2 L de dihydrogène. Quel volume de dioxygène obtient-elle ?', 'h', 1.2),
  () => depot('une bague', 'd\'argent', 'de l\'argent'),
  () => gazEau('Une usine décompose de l\'eau par électrolyse. Elle obtient 3,5 L de dioxygène. Quel volume de dihydrogène obtient-elle ?', 'o', 3.5),
];

// 0,5 point : l'air.
const air = (quoi, x) => { const V = { o: x / 5, a: 5 * x, n: 4 * x / 5, m: 1.2 * x }[quoi], c = {
  o: [`Une pièce fermée contient ${n(x)} L d'air. Quel volume de dioxygène contient-elle ?`, 'V(O₂) = {0} L', `V(air) = ${n(x)} L`, 'V(O₂) = V(air) / 5', `V(O₂) = ${n(x)} / 5 = ${n(V)} L`],
  n: [`Un ballon contient ${n(x)} L d'air. Quel volume de diazote contient-il ?`, 'V(N₂) = {0} L', `V(air) = ${n(x)} L`, 'V(N₂) = 4 × V(air) / 5', `V(N₂) = 4 × ${n(x)} / 5 = ${n(V)} L`],
  a: [`Une combustion utilise ${n(x)} L de dioxygène. Quel volume d'air faut-il ?`, 'V(air) = {0} L', `V(O₂) = ${n(x)} L`, 'V(air) = 5 × V(O₂)', `V(air) = 5 × ${n(x)} = ${n(V)} L`],
  m: [`La masse volumique de l'air est 1,2 g/L. Quelle est la masse de ${n(x)} L d'air ?`, 'm = {0} g', `V = ${n(x)} L`, 'Masse = masse volumique × volume', `m = 1,2 × ${n(x)} = ${n(V)} g`] }[quoi];
return remplir('air', 0.5, c[0], c[1], [V], calcul(c[2], c[3], c[4], quoi === 'm' ? undefined : 'L\'air contient 1/5 de dioxygène et 4/5 de diazote.')); };
const AIR = [['o', 40], ['n', 30], ['a', 7], ['m', 50], ['o', 75], ['n', 45], ['a', 9], null, ['m', 25], ['o', 90], null, ['m', 5], ['n', 100], ['a', 12], ['o', 35], ['n', 55], ['m', 10], ['a', 2.5]];

// Une question à choix de 0,5 point : [chapitre, question, [bonne réponse, trois fausses], la leçon]
const qcm = ([chapitre, q, choix, lecon]) => choisir(chapitre, 0.5, q, choix, cours(lecon, choix[0]));
const RAPIDES_AIR = {
  7: ['air', 'Quel gaz de l\'air permet la respiration et les combustions ?', ['Le dioxygène', 'Le diazote', 'Le dioxyde de carbone', 'Le dihydrogène'], 'Sans ce gaz, une bougie s\'éteint.<br>Il fait 1/5 du volume de l\'air.'],
  10: ['air', 'Quel gaz est le plus abondant dans l\'air ?', ['Le diazote', 'Le dioxygène', 'Le dioxyde de carbone', 'Le dihydrogène'], 'L\'air contient 4/5 de ce gaz.<br>Il ne sert pas aux combustions.'],
};
const CHIMIE_1 = [
  ['electrolyse', 'Que produit une pile quand elle fonctionne ?', ['Du courant électrique, avec une réaction chimique', 'Du dihydrogène, avec de la lumière', 'De l\'eau, avec du courant électrique', 'Du zinc, avec de la chaleur'], 'Une pile contient des corps qui réagissent.<br>Les électrons partent dans le circuit.'],
  ['chimie', 'Dans une réaction chimique, qu\'est-ce qui ne change jamais ?', ['Le nombre d\'atomes de chaque sorte', 'La couleur des corps', 'Le nombre de molécules', 'Le nom des corps'], 'Les atomes changent de place.<br>Aucun atome n\'est perdu, aucun n\'est créé.'],
  ['oxydation', 'Comment peut-on protéger une grille en fer contre la rouille ?', ['On la recouvre de peinture', 'On la mouille chaque jour', 'On la laisse à l\'air humide', 'On la frotte avec du sel'], 'La rouille a besoin d\'air et d\'eau.<br>Il faut donc les empêcher de toucher le fer.'],
  ['chimie', 'Dans l\'écriture 3 CO₂, combien y a-t-il d\'atomes d\'oxygène ?', ['6', '2', '3', '5'], 'Une molécule CO₂ a 2 atomes O.<br>Il y a 3 molécules : 3 × 2 = 6.'],
  ['electrolyse', 'Pendant un dépôt de métal, comment change la masse de l\'anode ?', ['Elle diminue', 'Elle augmente', 'Elle ne change pas', 'Elle devient nulle tout de suite'], 'Le métal de l\'anode passe dans la solution.<br>L\'anode s\'use.'],
  ['oxydation', 'Une réduction, c\'est', ['une perte d\'oxygène', 'un gain d\'oxygène', 'un mélange de gaz', 'un changement de couleur'], 'Oxydation : on gagne de l\'oxygène.<br>Réduction : c\'est le contraire.'],
  ['ions', 'Quelle solution conduit le courant électrique ?', ['L\'eau salée', 'L\'huile', 'L\'essence', 'L\'eau sucrée'], 'Il faut des ions pour conduire.<br>Le sel donne des ions dans l\'eau. Le sucre n\'en donne pas.'],
  ['chimie', 'Comment appelle-t-on les corps qui réagissent, écrits à gauche de la flèche ?', ['Les réactifs', 'Les produits', 'Les isomères', 'Les électrolytes'], 'À gauche : les corps du départ.<br>À droite : les produits, les corps obtenus.'],
  ['electrolyse', 'De quoi est faite la borne négative d\'une pile Leclanché ?', ['De zinc', 'De carbone', 'De cuivre', 'D\'argent'], 'C\'est le boîtier de la pile.<br>Ce métal s\'use quand la pile fonctionne.'],
  ['oxydation', 'Quel corps enlève l\'oxygène du minerai de fer dans le haut fourneau ?', ['Le monoxyde de carbone', 'Le diazote', 'L\'eau', 'Le dioxygène'], 'Le coke brûle et donne CO.<br>CO prend l\'oxygène de l\'oxyde de fer.'],
  ['ions', 'Un ion négatif s\'appelle', ['un anion', 'un cation', 'un atome', 'un électron'], 'Un ion négatif a gagné des électrons.<br>Exemple : Cl⁻.'],
  ['electrolyse', 'Pourquoi recouvre-t-on souvent les robinets de chrome ?', ['Pour les protéger et les rendre brillants', 'Pour les rendre plus légers', 'Pour chauffer l\'eau', 'Pour conduire moins de courant'], 'Le chrome ne rouille pas.<br>Il brille longtemps.'],
  ['oxydation', 'Quand un corps donne son oxygène à un autre, on dit qu\'il est', ['l\'oxydant', 'le réducteur', 'le corps oxydé', 'l\'électrolyte'], 'Il donne l\'oxygène, et l\'autre corps est oxydé.<br>Lui, il est réduit.'],
  ['chimie', 'On chauffe 10 g d\'un corps avec 4 g d\'un autre. Tout réagit. Quelle est la masse des produits ?', ['14 g', '6 g', '10 g', '40 g'], 'La masse ne change pas pendant une réaction.<br>Donc 10 + 4 = 14 g.'],
  ['ions', 'Dans une solution, les ions négatifs se déplacent vers', ['l\'anode', 'la cathode', 'la surface', 'le fond'], 'L\'anode est reliée à la borne +.<br>Le plus attire le moins.'],
  ['oxydation', 'Quelle condition fait rouiller le fer le plus vite ?', ['L\'air humide et salé', 'L\'air sec', 'Une couche de peinture', 'Une couche d\'huile'], 'La rouille a besoin d\'air et d\'eau.<br>Le sel accélère la rouille.'],
  ['electrolyse', 'Pour argenter un objet, l\'électrolyte contient', ['des ions Ag⁺', 'des ions Cu²⁺', 'des ions Zn²⁺', 'des molécules de sucre'], 'La solution contient les ions du métal à déposer.<br>Le symbole de l\'argent est Ag.'],
  ['chimie', 'Combien d\'atomes y a-t-il en tout dans une molécule C₂H₆ ?', ['8', '6', '2', '12'], 'On ajoute tous les atomes : 2 C et 6 H.<br>Donc 2 + 6 = 8.'],
];
const CHIMIE_2 = [
  ['air', 'On ouvre un flacon de parfum au fond de la classe. Bientôt, tout le monde le sent. Quelle propriété des gaz le montre ?', ['La diffusion', 'La compressibilité', 'La combustion', 'L\'électrolyse'], 'Un gaz se mélange à l\'air.<br>Ses molécules bougent sans arrêt.'],
  ['eau', 'Pourquoi ajoute-t-on de la soude à l\'eau avant l\'électrolyse ?', ['Pour que l\'eau conduise mieux le courant', 'Pour colorer l\'eau', 'Pour chauffer l\'eau', 'Pour fabriquer du carbone'], 'L\'eau pure conduit très mal le courant.<br>La soude apporte des ions.'],
  ['alcanes', 'Quel gaz trouve-t-on dans les bouteilles de gaz de cuisine ?', ['Le butane', 'Le dioxygène', 'Le diazote', 'Le dioxyde de soufre'], 'C\'est un alcane : il brûle bien.<br>Sa formule est C₄H₁₀.'],
  ['air', 'Quel volume prend un gaz enfermé dans un récipient ?', ['Tout le volume du récipient', 'La moitié du récipient', 'Seulement le fond', 'Toujours un litre'], 'Un gaz est expansible.<br>Il occupe tout l\'espace libre.'],
  ['alcanes', 'Une flamme jaune qui noircit la marmite montre', ['une combustion incomplète', 'une combustion complète', 'une électrolyse', 'une réduction'], 'Il n\'y a pas assez de dioxygène.<br>Le noir, c\'est du carbone qui n\'a pas brûlé.'],
  ['eau', 'Une molécule d\'eau contient', ['2 atomes d\'hydrogène et 1 atome d\'oxygène', '1 atome d\'hydrogène et 2 atomes d\'oxygène', '2 atomes d\'hydrogène et 2 atomes d\'oxygène', '1 atome de carbone et 2 atomes d\'oxygène'], 'Sa formule est H₂O.<br>Le petit 2 est après H.'],
  ['air', 'Quel gaz est surtout responsable du réchauffement de la Terre ?', ['Le dioxyde de carbone', 'Le diazote', 'Le dioxygène', 'Le dihydrogène'], 'Il sort des moteurs et des usines.<br>Il garde la chaleur autour de la Terre.'],
  ['eau', 'Le dihydrogène brûle dans l\'air. Que voit-on sur une vitre froide placée au-dessus ?', ['Des gouttes d\'eau', 'Du carbone noir', 'De la rouille', 'Du sel'], 'La combustion du dihydrogène donne de l\'eau.<br>La vapeur devient liquide sur le verre froid.'],
  ['alcanes', 'Le propane et le butane sont', ['des alcanes', 'des isomères', 'des électrolytes', 'des oxydes'], 'Ils suivent la formule C<sub>n</sub>H<sub>2n+2</sub>.<br>Leurs formules brutes sont différentes : pas des isomères.'],
  ['air', 'Pourquoi peut-on comprimer un gaz, mais pas un liquide ?', ['Les molécules d\'un gaz sont très éloignées', 'Les gaz n\'ont pas de molécules', 'Les gaz sont toujours chauds', 'Les liquides n\'ont pas de masse'], 'Entre les molécules d\'un gaz, il y a du vide.<br>On peut donc les rapprocher.'],
  ['alcanes', 'Quel est le nom de l\'alcane qui a un seul atome de carbone ?', ['Le méthane', 'L\'éthane', 'Le propane', 'Le butane'], 'Sa formule est CH₄.<br>On le trouve dans le gaz naturel et le biogaz.'],
  ['eau', 'À quelle électrode se forme le dioxygène pendant l\'électrolyse de l\'eau ?', ['À l\'anode', 'À la cathode', 'Aux deux électrodes', 'À aucune'], 'Dioxygène : anode, borne +.<br>Dihydrogène : cathode, borne −.'],
  ['air', 'Quel gaz se forme quand le soufre brûle dans l\'air ?', ['Le dioxyde de soufre', 'Le dioxyde de carbone', 'Le diazote', 'Le dihydrogène'], 'Le soufre S prend 2 atomes O.<br>Il donne SO₂, un gaz qui pique le nez.'],
  ['alcanes', 'Pourquoi faut-il bien aérer une cuisine au charbon ou au gaz ?', ['Pour éviter le monoxyde de carbone, un gaz mortel', 'Pour garder la chaleur', 'Pour fabriquer du dioxygène', 'Pour éviter la rouille'], 'Sans assez d\'air, la combustion est incomplète.<br>Elle donne CO, un gaz sans odeur.'],
  ['eau', 'La synthèse de l\'eau et l\'électrolyse de l\'eau sont', ['deux réactions contraires', 'la même réaction', 'deux mélanges', 'deux combustions du carbone'], 'L\'une fabrique l\'eau avec deux gaz.<br>L\'autre décompose l\'eau en deux gaz.'],
  ['alcanes', 'Les deux isomères de C₄H₁₀ s\'appellent', ['le butane et l\'isobutane', 'le méthane et l\'éthane', 'le propane et le butane', 'le pentane et le butane'], 'Ils ont les mêmes atomes.<br>Mais la chaîne de carbone est différente.'],
  ['eau', 'Quel gaz fait une petite détonation près d\'une flamme ?', ['Le dihydrogène', 'Le dioxygène', 'Le diazote', 'Le dioxyde de carbone'], 'Ce gaz brûle très vite dans l\'air.<br>Il donne de l\'eau.'],
  ['air', 'Que devient une bougie allumée sous un bocal fermé ?', ['Elle s\'éteint, car le dioxygène manque', 'Elle brûle plus fort', 'Elle ne change pas', 'Elle fabrique du dioxygène'], 'Une combustion utilise le dioxygène de l\'air.<br>Quand il manque, elle s\'arrête.'],
];
export const coursChimie = (i) => [uneEquation(EQUATIONS[i]), IONS[i](), ALCANES[i](), COURANT[i](), AIR[i] ? air(...AIR[i]) : qcm(RAPIDES_AIR[i]), qcm(CHIMIE_1[i]), qcm(CHIMIE_2[i])];

/* Physique */

// 1 point : un calcul direct.
const direct = (chapitre, q, a, v, donnees, formule, lignes, pourquoi, dessin) => remplir(chapitre, 1, q, a, [v], calcul(donnees, formule, lignes, pourquoi, dessin));
const CALCULS = [
  () => direct('energie', 'Un fer à repasser de 1 200 W fonctionne pendant une demi-heure. Calcule l\'énergie consommée, en kilowattheures.', 'E = {0} kWh', 0.6, ['𝒫 = 1200 / 1000 = 1,2 kW', 't = 30 / 60 = 0,5 h'], 'E = 𝒫 × t', 'E = 1,2 × 0,5 = 0,6 kWh', 'Pour des kWh : des kilowatts et des heures.'),
  () => direct('ohm', 'Un courant de 0,2 A traverse un conducteur ohmique de 50 Ω. Calcule la tension à ses bornes.', 'U = {0} V', 10, ['I = 0,2 A', 'R = 50 Ω'], 'U = R × I', 'U = 50 × 0,2 = 10 V'),
  () => direct('poids', 'Le poids d\'un mouton est 450 N. On donne g = 10 N/kg. Calcule sa masse.', 'm = {0} kg', 45, ['P = 450 N', 'g = 10 N/kg'], 'P = m × g, donc m = P / g', 'm = 450 / 10 = 45 kg'),
  () => direct('travail', 'Un âne tire une charrette sur 15 m, avec une force de 120 N dans le sens du mouvement. Calcule le travail de cette force.', 'W = {0} J', 1800, ['F = 120 N', 'd = 15 m'], 'W = F × d', 'W = 120 × 15 = 1800 J'),
  () => direct('circuits', 'Un ampèremètre a un cadran de 50 divisions. Il est réglé sur le calibre 5 A. L\'aiguille est sur la division 30. Quelle intensité lit-on ?', 'I = {0} A', 3, ['Calibre : 5 A', 'Lecture : 30 divisions sur 50'], 'I = calibre × lecture / nombre de divisions', 'I = 5 × 30 / 50 = 3 A', undefined, d.cadran(30, 50, '5 A')),
  () => direct('mecanique', 'Un ballon lourd de 4 kg roule à 3 m/s. Calcule son énergie cinétique.', 'Ec = {0} J', 18, ['m = 4 kg', 'v = 3 m/s'], 'Ec = 1/2 × m × v²', ['v² = 3 × 3 = 9', 'Ec = 4 × 9 / 2 = 18 J']),
  () => direct('energie', 'Une radio fonctionne sous 6 V. L\'intensité du courant est 0,5 A. Calcule sa puissance.', '𝒫 = {0} W', 3, ['U = 6 V', 'I = 0,5 A'], '𝒫 = U × I', '𝒫 = 6 × 0,5 = 3 W'),
  () => direct('ohm', 'On applique une tension de 12 V à un conducteur ohmique de 48 Ω. Calcule l\'intensité du courant.', 'I = {0} A', 0.25, ['U = 12 V', 'R = 48 Ω'], 'I = U / R', 'I = 12 / 48 = 0,25 A'),
  () => direct('poulies', 'Avec une poulie mobile, on soulève une charge de poids 500 N. Quelle force faut-il exercer ?', 'F = {0} N', 250, 'P = 500 N', 'F = P / 2', 'F = 500 / 2 = 250 N', 'Une poulie mobile divise la force par deux.', d.poulie(true, 'F', 'P')),
  () => direct('associations', 'Deux conducteurs ohmiques de 30 Ω et 60 Ω sont en dérivation. Calcule leur résistance équivalente.', 'R = {0} Ω', 20, ['R₁ = 30 Ω', 'R₂ = 60 Ω'], 'R = (R₁ × R₂) / (R₁ + R₂)', 'R = (30 × 60) / (30 + 60) = 1800 / 90 = 20 Ω', 'Elle est plus petite que les deux.'),
  () => direct('mecanique', 'Un singe de 5 kg est sur une branche, à 12 m du sol. On donne g = 10 N/kg. Calcule son énergie potentielle.', 'Ep = {0} J', 600, ['m = 5 kg', 'h = 12 m'], 'Ep = m × g × h', 'Ep = 5 × 10 × 12 = 600 J'),
  () => direct('rendement', 'Un moteur reçoit 400 J. Il fournit 300 J utiles. Calcule son rendement, en pourcentage.', 'r = {0} %', 75, ['Énergie utile : 300 J', 'Énergie reçue : 400 J'], 'r = énergie utile / énergie reçue', ['r = 300 / 400 = 0,75', '0,75 × 100 = 75 %'], undefined, d.rendement(0.75)),
  () => direct('chaleur', 'On chauffe 2 kg d\'eau de 20 °C à 50 °C. Il faut 4 200 J pour élever de 1 °C la température de 1 kg d\'eau. Calcule la chaleur reçue.', 'Q = {0} J', 252000, ['m = 2 kg', 'Élévation : 50 − 20 = 30 °C'], 'Q = m × 4 200 × élévation', 'Q = 2 × 4200 × 30 = 252 000 J', undefined, d.thermometre(20, 50)),
  () => direct('travail', 'Une force fournit un travail de 6 000 J en 40 s. Calcule sa puissance.', '𝒫 = {0} W', 150, ['W = 6000 J', 't = 40 s'], '𝒫 = W / t', '𝒫 = 6000 / 40 = 150 W'),
  () => direct('circuits', 'Un ampèremètre a un cadran de 100 divisions. Il est réglé sur le calibre 2 A. L\'aiguille est sur la division 65. Quelle intensité lit-on ?', 'I = {0} A', 1.3, ['Calibre : 2 A', 'Lecture : 65 divisions sur 100'], 'I = calibre × lecture / nombre de divisions', 'I = 2 × 65 / 100 = 1,3 A', undefined, d.cadran(65, 100, '2 A')),
  () => direct('associations', 'Trois conducteurs ohmiques de 22 Ω, 33 Ω et 45 Ω sont en série. Calcule leur résistance équivalente.', 'R = {0} Ω', 100, ['R₁ = 22 Ω', 'R₂ = 33 Ω', 'R₃ = 45 Ω'], 'En série, les résistances s\'ajoutent', 'R = 22 + 33 + 45 = 100 Ω'),
  () => direct('ohm', 'La tension aux bornes d\'un conducteur ohmique est 9 V. L\'intensité est 0,3 A. Calcule sa résistance.', 'R = {0} Ω', 30, ['U = 9 V', 'I = 0,3 A'], 'R = U / I', 'R = 9 / 0,3 = 30 Ω'),
  () => direct('chaleur', 'On chauffe 3 kg d\'eau de 30 °C à 80 °C. Il faut 4 200 J pour élever de 1 °C la température de 1 kg d\'eau. Calcule la chaleur reçue.', 'Q = {0} J', 630000, ['m = 3 kg', 'Élévation : 80 − 30 = 50 °C'], 'Q = m × 4 200 × élévation', 'Q = 3 × 4200 × 50 = 630 000 J', undefined, d.thermometre(30, 80)),
];

// 1 point : optique, moteur ou circuits.
const vergence = (f, objet) => direct('lentilles', `La distance focale ${objet} est ${n(f)} cm. Calcule sa vergence.`, 'C = {0} δ', 100 / f, `f = ${n(f)} cm = ${n(f)} / 100 = ${n(f / 100)} m`, 'C = 1 / f', `C = 1 / ${n(f / 100)} = ${n(100 / f)} δ`, 'La distance focale est en mètres.');
const focale = (c, objet) => direct('lentilles', `La vergence ${objet} est ${n(c)} δ. Calcule sa distance focale, en centimètres.`, 'f = {0} cm', 100 / c, `C = ${n(c)} δ`, 'C = 1 / f, donc f = 1 / C', [`f = 1 / ${n(c)} = ${n(1 / c)} m`, `${n(1 / c)} × 100 = ${n(100 / c)} cm`], 'La formule donne des mètres.');
const deux = (chapitre, q, a, v, choix, s) => remplir(chapitre, 1, q, a, v, s, { ...(choix ? { sel: { 0: choix, 1: choix } } : {}), bareme: demi(2, 0.5) });
const COULEURS = ['blanc', 'bleu', 'noir', 'rouge', 'vert'], TEMPS = ['le 1er temps', 'le 2e temps', 'le 3e temps', 'le 4e temps'];
const LUMIERE = [
  () => vergence(50, 'd\'une lentille convergente'),
  () => deux('lumiere', 'Une voiture est rouge à la lumière du jour. De quelle couleur paraît-elle ?', ['En lumière rouge : {0}', 'En lumière verte : {1}'], ['rouge', 'noir'], COULEURS, cours('Un objet rouge renvoie la lumière rouge.<br>Il absorbe toutes les autres.', ['En lumière rouge : rouge', 'En lumière verte : noir'], undefined, d.eclairer('verte', 'rouge', 'noir'))),
  () => focale(10, 'd\'une loupe'),
  () => deux('moteur', 'Dans un moteur à quatre temps, quand se passent ces deux actions ?', ['La bougie fait une étincelle : {0}', 'La soupape d\'admission est ouverte : {1}'], ['le 3e temps', 'le 1er temps'], TEMPS, cours('1er : admission. 2e : compression.<br>3e : explosion. 4e : échappement.', ['Étincelle : le 3e temps', 'Admission : le 1er temps'], undefined, d.piston(3))),
  () => remplir('lentilles', 1, 'Dans une lentille, les deux foyers sont à 40 cm l\'un de l\'autre. Trouve la distance focale et la vergence.', ['f = {0} cm', 'C = {1} δ'], [20, 5], calcul('FF′ = 40 cm', ['f = FF′ / 2', 'C = 1 / f'], ['f = 40 / 2 = 20 cm', 'f = 20 / 100 = 0,2 m', 'C = 1 / 0,2 = 5 δ']), { bareme: demi(2, 0.5) }),
  () => deux('lumiere', 'Un rayon arrive sur un miroir plan avec un angle d\'incidence de 25°. Calcule les angles.', ['Angle de réflexion : {0}°', 'Entre les deux rayons : {1}°'], [25, 50], null, calcul('i = 25°', 'r = i', ['r = 25°', '25 + 25 = 50°'], 'La normale est juste au milieu des deux rayons.')),
  () => direct('moteur', 'Un litre d\'essence qui brûle donne 36 000 kJ. Une moto brûle 10 L d\'essence. Calcule l\'énergie reçue par le moteur.', 'E = {0} kJ', 360000, ['V = 10 L', '1 L donne 36 000 kJ'], 'E = V × 36 000', 'E = 10 × 36000 = 360 000 kJ'),
  () => deux('lumiere', 'On éclaire deux tissus avec une lumière bleue. De quelle couleur paraissent-ils ?', ['Un tissu blanc : {0}', 'Un tissu noir : {1}'], ['bleu', 'noir'], COULEURS, cours('Un objet blanc renvoie toute la lumière reçue.<br>Un objet noir n\'en renvoie pas.', ['Le tissu blanc : bleu', 'Le tissu noir : noir'])),
  () => focale(12.5, 'd\'une lentille d\'appareil photo'),
  () => deux('lumiere', 'Moussa est debout à 1,5 m d\'un miroir plan. Où est son image ?', ['Entre le miroir et l\'image : {0} m', 'Entre Moussa et son image : {1} m'], [1.5, 3], null, calcul('Entre Moussa et le miroir : 1,5 m', 'L\'image est à la même distance du miroir', '1,5 + 1,5 = 3 m', 'L\'image est derrière le miroir.')),
  () => vergence(200, 'd\'un verre de lunettes'),
  () => direct('circuits', 'Deux lampes sont en série sur un générateur de 9 V. La tension aux bornes de la première est 3,5 V. Calcule la tension aux bornes de la deuxième.', 'U₂ = {0} V', 5.5, ['U = 9 V', 'U₁ = 3,5 V'], 'U = U₁ + U₂, donc U₂ = U − U₁', 'U₂ = 9 − 3,5 = 5,5 V', 'En série, les tensions s\'ajoutent.', d.circuit(true, 'L₁', 'L₂')),
  () => deux('lentilles', 'Complète avec le bon défaut de l\'œil.', ['Il voit mal les objets éloignés : l\'œil {0}', 'Il voit mal les objets proches : l\'œil {1}'], ['myope', 'hypermétrope'], ['hypermétrope', 'myope', 'normal'], cours('L\'œil myope : trop convergent. L\'image d\'un objet éloigné est devant la rétine.<br>L\'œil hypermétrope : pas assez convergent.', ['De loin : l\'œil myope', 'De près : l\'œil hypermétrope'], undefined, fig.oeil())),
  () => deux('lentilles', 'Deux rayons arrivent sur une lentille convergente. Que font-ils après la lentille ?', ['Le rayon qui passe par O : {0}', 'Le rayon parallèle à l\'axe : {1}'], ['il continue tout droit', 'il passe par F′'], ['il continue tout droit', 'il passe par F′', 'il revient en arrière'], cours('O est le centre optique.<br>F′ est le foyer image.', ['Par O : tout droit', 'Parallèle à l\'axe : par F′'], undefined, fig.rayon({ f: 3, par: 'O' }))),
  () => deux('lumiere', 'Un rayon fait un angle de 20° avec la surface d\'un miroir plan. Calcule les angles avec la normale.', ['Angle d\'incidence : {0}°', 'Angle de réflexion : {1}°'], [70, 70], null, calcul(['Normale et miroir : 90°', 'Rayon et miroir : 20°'], 'i = 90 − 20', ['i = 90 − 20 = 70°', 'r = i = 70°'], 'On mesure toujours depuis la normale.')),
  () => focale(4, 'd\'une lentille de projecteur'),
  () => deux('moteur', 'Dans un moteur à quatre temps, à quel moment se passent ces deux étapes ?', ['Le piston serre les gaz : {0}', 'Les gaz brûlés sortent : {1}'], ['le 2e temps', 'le 4e temps'], TEMPS, cours('1er : admission. 2e : compression.<br>3e : explosion. 4e : échappement.', ['Serrer les gaz : le 2e temps', 'Faire sortir les gaz : le 4e temps'], undefined, d.piston(2))),
  () => vergence(40, 'd\'une lentille de lampe torche'),
];

// 1 point : deux phrases, vraies ou fausses.
const VRAI = [
  ['lentilles', ['Une loupe est une lentille convergente', true, 'Elle agrandit les objets proches.'], ['Une lentille plus bombée a une vergence plus petite', false, 'Plus elle est bombée, plus sa vergence est grande.']],
  ['circuits', ['Un voltmètre se monte en dérivation', true, 'On le branche aux deux bornes de l\'appareil.'], ['En série, si une lampe grille, les autres brillent plus fort', false, 'Le circuit est coupé : tout s\'éteint.']],
  ['ohm', ['Plus la résistance est grande, plus le courant est faible', true, 'Pour la même tension, I = U / R.'], ['Un fil de cuivre a une très grande résistance', false, 'Le cuivre conduit très bien : sa résistance est très petite.']],
  ['poulies', ['Avec une poulie mobile, on tire deux fois plus de corde', true, 'La force est plus petite, mais la distance est plus grande.'], ['Une machine simple diminue le travail à fournir', false, 'La force change, mais le travail reste le même.']],
  ['lumiere', ['La lumière blanche contient toutes les couleurs de l\'arc-en-ciel', true, 'Un prisme permet de les voir.'], ['Un objet noir renvoie toutes les couleurs', false, 'Il les absorbe toutes.']],
  ['energie', ['Le kilowattheure est une unité d\'énergie', true, 'C\'est l\'unité de la facture de la SONABEL.'], ['Un appareil éteint et débranché consomme de l\'énergie', false, 'Aucun courant ne passe : il ne consomme rien.']],
  ['rendement', ['Le rendement d\'une machine est toujours plus petit que 100 %', true, 'Une partie de l\'énergie est perdue, souvent en chaleur.'], ['L\'énergie utile est plus grande que l\'énergie reçue', false, 'La machine perd toujours un peu d\'énergie.']],
  ['poids', ['La masse d\'un objet est la même sur la Terre et sur la Lune', true, 'C\'est la quantité de matière.'], ['Le poids se mesure avec une balance', false, 'Le poids se mesure avec un dynamomètre.']],
  ['moteur', ['Un moteur à quatre temps a un seul temps moteur', true, 'C\'est le 3e, l\'explosion.'], ['Pendant l\'admission, les deux soupapes sont fermées', false, 'La soupape d\'admission est ouverte.']],
  ['energie', ['Pour payer moins, il vaut mieux des lampes de petite puissance', true, 'Moins de watts, moins d\'énergie consommée.'], ['La puissance s\'exprime en joules', false, 'La puissance s\'exprime en watts.']],
  ['travail', ['Une force perpendiculaire au mouvement ne travaille pas', true, 'Elle n\'aide pas le mouvement et ne le gêne pas.'], ['Quand on monte un seau, le travail de son poids est moteur', false, 'Le poids tire vers le bas : il gêne la montée.']],
  ['associations', ['En dérivation, la résistance équivalente est plus petite que chaque résistance', true, 'Le courant a plusieurs chemins.'], ['En série, la résistance équivalente est la plus grande des deux', false, 'Il faut les ajouter.']],
  ['mecanique', ['Si la vitesse double, l\'énergie cinétique est multipliée par 4', true, 'Dans la formule, la vitesse est au carré.'], ['Un objet posé au sol a une grande énergie potentielle', false, 'Elle dépend de la hauteur : au sol, elle est nulle.']],
  ['chaleur', ['Il faut plus de chaleur pour chauffer 2 kg d\'eau que 1 kg', true, 'Pour la même élévation, il en faut deux fois plus.'], ['La chaleur s\'exprime en degrés', false, 'La chaleur est en joules. La température est en degrés.']],
  ['lumiere', ['L\'image dans un miroir plan a la même taille que l\'objet', true, 'Elle est aussi à la même distance du miroir.'], ['Le disque de Newton décompose la lumière blanche', false, 'Il la recompose. C\'est le prisme qui la décompose.']],
  ['circuits', ['En dérivation, chaque lampe reçoit la tension du générateur', true, 'La tension est la même dans toutes les branches.'], ['Un ampèremètre mesure une tension', false, 'Il mesure une intensité.']],
  ['rendement', ['Une lampe LED a un meilleur rendement qu\'une lampe à filament', true, 'Elle donne plus de lumière et moins de chaleur.'], ['L\'énergie perdue par un moteur disparaît', false, 'Elle devient surtout de la chaleur.']],
  ['poids', ['Le poids est une force', true, 'C\'est l\'attraction de la Terre.'], ['Le kilogramme est l\'unité du poids', false, 'Le poids se donne en newtons. Le kilogramme, c\'est pour la masse.']],
];

const PHYSIQUE_1 = [
  ['mecanique', 'Quelle énergie possède l\'eau retenue en haut d\'un barrage ?', ['De l\'énergie potentielle', 'De l\'énergie cinétique', 'De l\'énergie électrique', 'De l\'énergie lumineuse'], 'L\'eau est en hauteur et ne bouge pas.<br>Elle a une énergie de position.'],
  ['lentilles', 'Un rayon qui passe par le foyer objet F sort de la lentille', ['parallèle à l\'axe optique', 'en passant par F′', 'en revenant en arrière', 'en passant par O'], 'C\'est la règle du foyer objet.<br>C\'est le contraire du rayon parallèle à l\'axe.'],
  ['moteur', 'Dans un moteur, quelle pièce monte et descend dans le cylindre ?', ['Le piston', 'La bougie', 'La manivelle', 'La soupape'], 'Les gaz poussent cette pièce au 3e temps.<br>La bielle la relie à la manivelle.'],
  ['energie', 'À quoi sert un fusible ou un disjoncteur ?', ['À couper le courant s\'il est trop fort', 'À augmenter la tension', 'À mesurer l\'énergie', 'À allumer les lampes'], 'Un courant trop fort chauffe les fils.<br>Cela peut mettre le feu.'],
  ['poids', 'Quelle est la direction du poids d\'un objet ?', ['Verticale', 'Horizontale', 'Celle du mouvement', 'Oblique'], 'Le poids tire vers le centre de la Terre.<br>Le fil à plomb montre sa direction.'],
  ['lumiere', 'Que fait un miroir plan avec la lumière qu\'il reçoit ?', ['Il la renvoie', 'Il la décompose', 'Il l\'absorbe', 'Il la laisse passer'], 'Ce phénomène s\'appelle la réflexion.<br>C\'est pourquoi on y voit son image.'],
  ['ohm', 'Quelle est l\'unité de la résistance électrique ?', ['L\'ohm', 'L\'ampère', 'Le volt', 'Le joule'], 'Son symbole est Ω.<br>On la trouve dans la loi U = R × I.'],
  ['chaleur', 'Dans un thermoplongeur, l\'énergie électrique devient surtout', ['de la chaleur', 'de la lumière', 'du mouvement', 'du bruit'], 'Sa résistance chauffe quand le courant passe.<br>Elle réchauffe l\'eau.'],
  ['lentilles', 'Une lentille convergente a', ['des bords minces et un centre épais', 'des bords épais et un centre mince', 'deux faces plates', 'une seule face noire'], 'On la reconnaît en la touchant.<br>Elle rapproche les rayons de lumière.'],
  ['travail', 'Un élève pousse un mur de toutes ses forces. Le mur ne bouge pas. Le travail de sa force est', ['nul', 'très grand', 'moteur', 'résistant'], 'W = F × d.<br>Ici, d = 0 : il n\'y a pas de déplacement.'],
  ['ohm', 'Que se passe-t-il si on augmente la tension aux bornes d\'un conducteur ohmique ?', ['L\'intensité augmente', 'L\'intensité diminue', 'La résistance devient nulle', 'Rien ne change'], 'I = U / R, et R ne change pas.<br>Si U est plus grand, I est plus grand.'],
  ['lumiere', 'Quel phénomène naturel montre la décomposition de la lumière du soleil ?', ['L\'arc-en-ciel', 'L\'ombre d\'un arbre', 'Le lever du jour', 'La foudre'], 'Les gouttes de pluie séparent les couleurs.<br>Elles font comme un prisme.'],
  ['poulies', 'À quoi sert une poulie fixe ?', ['À changer la direction de la force', 'À diviser la force par deux', 'À diminuer le travail', 'À augmenter le poids'], 'Avec elle, on tire vers le bas pour monter la charge.<br>La force reste égale au poids.'],
  ['energie', 'Quel appareil de la maison consomme le plus en une heure ?', ['Un fer à repasser de 1 000 W', 'Une lampe de 40 W', 'Une radio de 20 W', 'Un ventilateur de 75 W'], 'E = 𝒫 × t.<br>Pour la même durée, on compare les puissances.'],
  ['mecanique', 'Un fruit tombe d\'un arbre. Pendant la chute, son énergie cinétique', ['augmente', 'diminue', 'reste nulle', 'ne change pas'], 'Le fruit va de plus en plus vite.<br>Son énergie potentielle diminue.'],
  ['moteur', 'Par où sortent les gaz brûlés du moteur ?', ['Par la soupape d\'échappement', 'Par la soupape d\'admission', 'Par la bougie', 'Par le piston'], 'C\'est le 4e temps.<br>Le piston monte et chasse les gaz.'],
  ['circuits', 'Dans un circuit en série, l\'intensité du courant est', ['la même partout', 'plus grande près de la pile', 'nulle au milieu', 'partagée entre les lampes'], 'Il y a un seul chemin.<br>Tout le courant passe partout.'],
  ['lentilles', 'Que signifie une vergence plus grande pour une lentille ?', ['La lentille est plus convergente', 'La lentille est plus lourde', 'La distance focale est plus grande', 'L\'image est toujours noire'], 'C = 1 / f.<br>Si C est grand, f est petit.'],
];
const PHYSIQUE_2 = [
  ['circuits', 'Quel appareil mesure la tension entre deux points d\'un circuit ?', ['Le voltmètre', 'L\'ampèremètre', 'Le dynamomètre', 'Le thermomètre'], 'La tension est en volts.<br>L\'appareil a presque le même nom.'],
  ['rendement', 'Une lampe reçoit 100 J et donne 10 J de lumière. Son rendement est', ['10 %', '90 %', '100 %', '110 %'], 'On divise l\'énergie utile par l\'énergie reçue.<br>10 / 100 = 0,1.'],
  ['associations', 'Dans un diviseur de tension, la tension de sortie est', ['plus petite que la tension d\'entrée', 'plus grande que la tension d\'entrée', 'toujours nulle', 'égale au double de l\'entrée'], 'Les deux résistances se partagent la tension.<br>La sortie en prend une partie.'],
  ['poids', 'Quel appareil mesure le poids d\'un objet ?', ['Le dynamomètre', 'La balance', 'Le voltmètre', 'La règle'], 'Le poids est une force, en newtons.<br>La balance donne la masse.'],
  ['rendement', 'Où part l\'énergie perdue par un moteur de moto ?', ['Surtout en chaleur', 'Surtout en électricité', 'Dans le réservoir', 'Nulle part'], 'Touche le moteur après un trajet : il est chaud.<br>Cette énergie ne fait pas avancer la moto.'],
  ['travail', 'Deux ouvriers montent la même charge au même étage. Le plus rapide a', ['la plus grande puissance', 'le plus grand travail', 'le plus petit travail', 'la plus petite puissance'], 'Le travail est le même pour les deux.<br>𝒫 = W / t : moins de temps, plus de puissance.'],
  ['poulies', 'Dans un treuil, pourquoi prend-on une longue manivelle ?', ['Pour tirer avec moins de force', 'Pour diminuer le poids', 'Pour aller plus vite', 'Pour économiser la corde'], 'F × L = P × r.<br>Si L est grand, F est petit.'],
  ['associations', 'Deux conducteurs ohmiques sont en série. Leur résistance équivalente est', ['la somme des deux résistances', 'la différence des deux résistances', 'la plus petite des deux', 'toujours 1 Ω'], 'Le courant traverse les deux, l\'un après l\'autre.<br>R = R₁ + R₂.'],
  ['lumiere', 'Un objet blanc éclairé par une lumière verte paraît', ['vert', 'blanc', 'noir', 'rouge'], 'Un objet blanc renvoie toute la lumière reçue.<br>Ici, il reçoit seulement du vert.'],
  ['moteur', 'Que contient le cylindre à la fin du 1er temps ?', ['Un mélange d\'air et d\'essence', 'Des gaz brûlés', 'De l\'huile seulement', 'Du vide'], 'Le 1er temps est l\'admission.<br>Les gaz frais viennent d\'entrer.'],
  ['chaleur', 'L\'eau d\'un canari passe de 40 °C à 25 °C. Que fait-elle ?', ['Elle perd de la chaleur', 'Elle gagne de la chaleur', 'Elle change de masse', 'Elle produit du courant'], 'Sa température diminue.<br>Elle donne de la chaleur à l\'air.'],
  ['mecanique', 'De quoi dépend l\'énergie cinétique d\'une voiture ?', ['De sa masse et de sa vitesse', 'De sa couleur et de sa masse', 'De sa hauteur seulement', 'De sa température'], 'Ec = 1/2 × m × v².<br>Il y a m et v dans la formule.'],
  ['ohm', 'Quand la lumière augmente, la résistance d\'une photorésistance', ['diminue', 'augmente', 'reste la même', 'devient infinie'], 'Photo veut dire lumière.<br>À la lumière, elle laisse mieux passer le courant.'],
  ['chaleur', 'Pour chauffer plus vite la même eau, il faut un thermoplongeur', ['plus puissant', 'moins puissant', 'plus froid', 'de même puissance'], 'Q ne change pas.<br>t = Q / 𝒫 : plus de puissance, moins de temps.'],
  ['poulies', 'Avec une poulie mobile, la corde tirée est, par rapport à la montée de la charge,', ['deux fois plus longue', 'deux fois plus courte', 'aussi longue', 'dix fois plus longue'], 'La force est divisée par deux.<br>La distance est donc multipliée par deux.'],
  ['travail', 'Une balle roule sur un sol plat. Le travail de son poids est', ['nul', 'moteur', 'résistant', 'égal à son poids'], 'Le poids est vertical, le mouvement est horizontal.<br>La hauteur ne change pas.'],
  ['energie', 'Quelle source d\'énergie est renouvelable ?', ['Le soleil', 'Le fuel', 'Le charbon', 'L\'essence'], 'Renouvelable : elle ne s\'épuise pas.<br>Le vent et l\'eau le sont aussi.'],
  ['circuits', 'Une lampe de 6 V est branchée sur une batterie de 24 V. Elle risque de', ['griller', 's\'allumer faiblement', 'rester éteinte pour toujours, sans danger', 'fonctionner normalement'], 'La tension est beaucoup trop grande.<br>Le filament chauffe trop.'],
];
export const coursPhysique = (i) => { const [chapitre, ...phrases] = VRAI[i]; return [CALCULS[i](), LUMIERE[i](), vraiFaux(chapitre, 0.5, phrases), qcm(PHYSIQUE_1[i]), qcm(PHYSIQUE_2[i])]; };
