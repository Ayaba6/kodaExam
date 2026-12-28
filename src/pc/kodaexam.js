// Les 18 sujets créés par Kodaexam en physique-chimie, au format du BEPC 2026 : 6 + 4 points de chimie, 4 + 3 + 3 points de physique.
// Leurs questions ne sont dans aucun autre examen. À faire relire par un professeur de physique-chimie.
import { E } from '../matieres/outils.js';
import * as d from '../matieres/dessins.js';
import * as fig from './figures.js';
import { calcul, choisir, cours, equation, proportion, remplir, tracer } from './gabarits.js';
import { coursChimie, coursPhysique, n } from './kodaexamCours.js';
import { SITUATIONS } from './situations.js';

const parts = (k, p) => Array.from({ length: k }, () => [1, p]);
const meme = (l, k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [i, l]));

/* Exercices de chimie, 4 points */

// Un oxyde et un réducteur. masses : [nom, masse de l'énoncé]. m : masse d'oxyde utilisée.
const metal = (contexte, g, dr, lignes, [oxyde, mo], [red, mr], [met, mm], m) => ({ contexte, questions: [
  equation('chimie', 1, 'Équilibre l\'équation de la réaction.', g, dr, lignes),
  remplir('oxydation', 1, 'Donne le corps oxydé et l\'oxydant.', ['Corps oxydé : {0}', 'Oxydant : {1}'], [g[1][1], g[0][1]], [E('Cherche qui gagne l\'oxygène', `${g[1][1]} gagne l'oxygène`, 'Il est donc oxydé.'), E('Cherche qui donne l\'oxygène', `${g[0][1]} donne son oxygène`, 'C\'est l\'oxydant.', d.transfert(g[0][1], g[1][1]))], { sel: meme([...g, ...dr].map((x) => x[1]).sort(), 2), bareme: parts(2, 0.5) }),
  proportion('oxydation', 1, `On utilise ${n(m)} g de ${oxyde}. Calcule la masse ${red === 'aluminium' ? 'd\'aluminium' : 'de carbone'} nécessaire.`, 'm = {0} g', [oxyde, mo], [red, mr], m),
  proportion('oxydation', 1, `Calcule la masse de ${met} obtenue avec ces ${n(m)} g de ${oxyde}.`, 'm = {0} g', [oxyde, mo], [met, mm], m)] });

// Un dépôt de métal par électrolyse. S en cm², m en g, rho en g/cm³.
const depot = (contexte, objet, tige, metalNom, ion, eq, m, rho, S) => { const V = m / rho, e = V / S, sens = [`${eq[0]} → ${eq[1]}`, `${eq[1]} → ${eq[0]}`]; return { contexte: `${contexte} Le dépôt pèse ${n(m)} g.`, questions: [
  remplir('electrolyse', 1, 'Que place-t-on à chaque électrode ?', ['À la cathode : {0}', 'À l\'anode : {1}'], [objet, tige], cours('L\'objet à recouvrir est à la cathode.<br>Le métal à déposer est à l\'anode.', [`Cathode : ${objet}`, `Anode : ${tige}`], undefined, d.depot(metalNom)), { sel: meme([objet, tige].sort(), 2), bareme: parts(2, 0.5) }),
  remplir('electrolyse', 1, 'Choisis l\'équation de chaque électrode.', ['À l\'anode : {0}', 'À la cathode : {1}'], sens, cours('À l\'anode, le métal perd des électrons.<br>À la cathode, les ions les gagnent.', [`Anode : ${sens[0]}`, `Cathode : ${sens[1]}`]), { sel: meme(sens, 2), bareme: parts(2, 0.5) }),
  remplir('electrolyse', 1, `La masse volumique de ce métal est ${n(rho)} g/cm³. Calcule le volume du dépôt.`, 'V = {0} cm³', [+V.toFixed(6)], calcul([`m = ${n(m)} g`, `ρ = ${n(rho)} g/cm³`], 'm = ρ × V, donc V = m / ρ', `V = ${n(m)} / ${n(rho)} = ${n(V)} cm³`)),
  remplir('electrolyse', 1, `La surface recouverte est ${n(S)} cm². Calcule l'épaisseur du dépôt, en millimètres.`, 'e = {0} mm', [+(10 * e).toFixed(6)], calcul([`V = ${n(V)} cm³`, `S = ${n(S)} cm²`], 'V = S × e, donc e = V / S', [`e = ${n(V)} / ${n(S)} = ${n(e)} cm`, `${n(e)} × 10 = ${n(10 * e)} mm`], 'La formule donne des centimètres.', d.couche(`${n(S)} cm²`, '?')))] }; };

const NOMS = ['méthane', 'éthane', 'propane', 'butane', 'pentane', 'hexane'];
// La combustion de V litres d'un alcane à k carbones. coef : nombres de l'équation.
const combustion = (contexte, k, [a, b, c, e], V, lignes) => { const h = 2 * k + 2, f = `C${bas(k)}H${bas(h)}`, x = b / a, O = V * x; return {
  contexte: `${contexte} La molécule de cet alcane contient ${h} atomes d'hydrogène. L'air contient, en volume, 1/5 de dioxygène et 4/5 de diazote.`, questions: [
    remplir('alcanes', 1, 'Trouve la formule brute et le nom de cet alcane.', ['Formule : C{0}H{1}', 'Nom : {2}'], [k, h, NOMS[k - 1]], [E('Écris l\'égalité', `2n + 2 = ${h}`, 'La formule générale est C<sub>n</sub>H<sub>2n+2</sub>.'), E('Calcule', [`2n = ${h} − 2 = ${h - 2}`, `n = ${h - 2} / 2 = ${k}`]), E('Donne la réponse', `${f} : ${NOMS[k - 1]}`)], { sel: { 2: NOMS.slice(1) }, bareme: [[2, 0.5], [1, 0.5]] }),
    equation('alcanes', 1, 'Équilibre l\'équation de sa combustion complète.', [[a, f], [b, 'O₂']], [[c, 'CO₂'], [e, 'H₂O']], lignes),
    remplir('alcanes', 1, `La combustion de 1 L de ce gaz demande ${n(x)} L de dioxygène. On brûle ${n(V)} L de gaz. Calcule le volume de dioxygène nécessaire.`, 'V(O₂) = {0} L', [O], calcul([`${n(V)} L de gaz`, `${n(x)} L de dioxygène pour 1 L`], `V(O₂) = ${n(x)} × V(gaz)`, `V(O₂) = ${n(x)} × ${n(V)} = ${n(O)} L`)),
    remplir('air', 1, 'Calcule le volume d\'air utilisé.', 'V(air) = {0} L', [5 * O], calcul(`V(O₂) = ${n(O)} L, soit 1/5 de l'air`, 'V(air) = 5 × V(O₂)', `V(air) = 5 × ${n(O)} = ${n(5 * O)} L`, undefined, d.air(`${n(O)} L`, `${n(5 * O)} L`)))] }; };
const bas = (x) => [...String(x)].map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');

const EXERCICES_CHIMIE = [
  metal('Pour souder deux rails de train, on fait réagir de l\'oxyde ferrique Fe₂O₃ avec de l\'aluminium Al. On obtient du fer Fe très chaud et de l\'alumine Al₂O₃. On indique que 160 g de Fe₂O₃ réagissent avec 54 g d\'aluminium et donnent 112 g de fer.', [[1, 'Fe₂O₃'], [2, 'Al']], [[2, 'Fe'], [1, 'Al₂O₃']], ['O : 3 et 3, déjà égal', 'Fe : 2 à gauche, donc 2 Fe', 'Al : 2 à droite, donc 2 Al'], ['Fe₂O₃', 160], ['aluminium', 54], ['fer', 112], 240),
  depot('À Ouagadougou, un réparateur recouvre de nickel un guidon de vélo, par électrolyse. La solution contient des ions Ni²⁺.', 'le guidon', 'la tige de nickel', 'nickel', 'Ni²⁺', ['Ni', 'Ni²⁺ + 2 e⁻'], 44.5, 8.9, 100),
  { contexte: 'Dans un eudiomètre, on enferme 70 cm³ de dihydrogène et 20 cm³ de dioxygène. On fait éclater une étincelle : il se forme de l\'eau.', questions: [
    equation('eau', 1, 'Équilibre l\'équation de la réaction.', [[2, 'H₂'], [1, 'O₂']], [[2, 'H₂O']], ['O : 2 à gauche, donc 2 H₂O', 'H : 4 à droite, donc 2 H₂']),
    remplir('eau', 1, 'Tout le dioxygène a réagi. Quel volume de dihydrogène a été utilisé ?', 'V(H₂) utilisé = {0} cm³', [40], calcul('V(O₂) = 20 cm³', 'V(H₂) = 2 × V(O₂)', 'V(H₂) = 2 × 20 = 40 cm³', 'Il faut deux fois plus de dihydrogène.')),
    remplir('eau', 1, 'Quel volume de dihydrogène reste-t-il ?', 'V(H₂) restant = {0} cm³', [30], calcul(['Au départ : 70 cm³', 'Utilisé : 40 cm³'], 'Volume restant = départ − utilisé', '70 − 40 = 30 cm³')),
    choisir('eau', 1, 'Comment vérifie-t-on que le gaz restant est du dihydrogène ?', ['On approche une flamme : il détone', 'On approche une bûchette presque éteinte : elle se rallume', 'On ajoute de l\'eau de chaux : elle se trouble', 'On ajoute de la soude : il devient bleu'], cours('Chaque gaz a son test.<br>Le dihydrogène brûle très vite.', 'On approche une flamme : il détone'))] },
  combustion('Une vendeuse de beignets de Kaya cuisine avec une bouteille de gaz. Ce gaz est un alcane.', 4, [2, 13, 8, 10], 4, ['On prend 2 C₄H₁₀ : 8 C et 20 H', 'C : 8 à gauche, donc 8 CO₂', 'H : 20 à gauche, donc 10 H₂O', 'O : 16 + 10 = 26 à droite, donc 13 O₂']),
  metal('Au laboratoire, on chauffe de l\'oxyde de cuivre CuO, une poudre noire, avec du carbone C. On obtient du cuivre Cu et du dioxyde de carbone CO₂. On indique que 160 g de CuO réagissent avec 12 g de carbone et donnent 128 g de cuivre.', [[2, 'CuO'], [1, 'C']], [[2, 'Cu'], [1, 'CO₂']], ['O : 2 à droite, donc 2 CuO', 'Cu : 2 à gauche, donc 2 Cu'], ['CuO', 160], ['carbone', 12], ['cuivre', 128], 240),
  depot('Un artisan recouvre d\'étain l\'intérieur d\'un plat en cuivre, par électrolyse. La solution contient des ions Sn²⁺.', 'le plat', 'la tige d\'étain', 'étain', 'Sn²⁺', ['Sn', 'Sn²⁺ + 2 e⁻'], 29.2, 7.3, 40),
  { contexte: `Un lycée de Dédougou fabrique du dihydrogène avec ce montage. L'eau contient un peu de soude.${fig.eau('M', 'N', 'gauche')}`, questions: [
    remplir('eau', 1, 'Le courant entre par M et sort par N. Nomme les électrodes.', ['M : {0}', 'N : {1}'], ['anode', 'cathode'], cours('Le courant entre par l\'anode.<br>Il sort par la cathode.', ['M : anode', 'N : cathode']), { sel: meme(['anode', 'cathode'], 2), bareme: parts(2, 0.5) }),
    remplir('eau', 1, 'Quel gaz recueille-t-on en M et en N ?', ['En M : {0}', 'En N : {1}'], ['dioxygène', 'dihydrogène'], cours('Dioxygène à l\'anode.<br>Dihydrogène à la cathode.', ['M : dioxygène', 'N : dihydrogène']), { sel: meme(['diazote', 'dihydrogène', 'dioxygène'], 2), bareme: parts(2, 0.5) }),
    equation('eau', 1, 'Équilibre l\'équation de l\'électrolyse de l\'eau.', [[2, 'H₂O']], [[2, 'H₂'], [1, 'O₂']], ['O : 2 à droite, donc 2 H₂O', 'H : 4 à gauche, donc 2 H₂']),
    remplir('eau', 1, 'On recueille 36 cm³ de gaz en N. Quel volume recueille-t-on en M ?', 'V = {0} cm³', [18], calcul('V(H₂) = 36 cm³', 'V(O₂) = V(H₂) / 2', 'V(O₂) = 36 / 2 = 18 cm³', undefined, d.gaz('36 cm³', '18 cm³')))] },
  { contexte: 'Un ballon de fête est rempli de 25 L d\'air. L\'air contient, en volume, 1/5 de dioxygène et 4/5 de diazote. Sa masse volumique est 1,2 g/L.', questions: [
    remplir('air', 1, 'Calcule le volume de dioxygène dans le ballon.', 'V(O₂) = {0} L', [5], calcul('V(air) = 25 L', 'V(O₂) = V(air) / 5', 'V(O₂) = 25 / 5 = 5 L', undefined, d.air('5 L', '25 L'))),
    remplir('air', 1, 'Calcule le volume de diazote.', 'V(N₂) = {0} L', [20], calcul(['V(air) = 25 L', 'V(O₂) = 5 L'], 'V(N₂) = V(air) − V(O₂)', 'V(N₂) = 25 − 5 = 20 L')),
    remplir('air', 1, 'Calcule la masse de l\'air du ballon.', 'm = {0} g', [30], calcul(['V = 25 L', 'Masse volumique : 1,2 g/L'], 'Masse = masse volumique × volume', 'm = 1,2 × 25 = 30 g')),
    choisir('air', 1, 'On laisse le ballon au soleil. Il gonfle encore. Pourquoi ?', ['L\'air chaud prend plus de place', 'L\'air chaud devient plus lourd', 'Le diazote brûle dans le ballon', 'De l\'air entre par la peau du ballon'], cours('Un gaz est expansible.<br>Quand il chauffe, ses molécules bougent plus vite et s\'éloignent.', 'L\'air chaud prend plus de place'))] },
  metal('Une usine prépare du chrome Cr. Elle chauffe très fort de l\'oxyde de chrome Cr₂O₃ avec du carbone C. Il se forme aussi du dioxyde de carbone CO₂. On indique que 304 g de Cr₂O₃ réagissent avec 36 g de carbone et donnent 208 g de chrome.', [[2, 'Cr₂O₃'], [3, 'C']], [[4, 'Cr'], [3, 'CO₂']], ['O : 3 à gauche et 2 à droite, on vise 6', '6 atomes O : 2 Cr₂O₃ et 3 CO₂', 'Cr : 4 à gauche, donc 4 Cr', 'C : 3 à droite, donc 3 C'], ['Cr₂O₃', 304], ['carbone', 36], ['chrome', 208], 152),
  depot('Une bijoutière de Bobo-Dioulasso recouvre d\'argent un pendentif en laiton, par électrolyse. La solution contient des ions Ag⁺.', 'le pendentif', 'la tige d\'argent', 'argent', 'Ag⁺', ['Ag', 'Ag⁺ + e⁻'], 21, 10.5, 25),
  { contexte: 'Dans un eudiomètre, on mélange 20 cm³ de dihydrogène et 100 cm³ d\'air. L\'air contient, en volume, 1/5 de dioxygène et 4/5 de diazote. On fait éclater une étincelle.', questions: [
    remplir('air', 1, 'Calcule les volumes des deux gaz contenus dans les 100 cm³ d\'air.', ['Dioxygène : {0} cm³', 'Diazote : {1} cm³'], [20, 80], calcul('V(air) = 100 cm³', ['V(O₂) = V(air) / 5', 'V(N₂) = V(air) − V(O₂)'], ['V(O₂) = 100 / 5 = 20 cm³', 'V(N₂) = 100 − 20 = 80 cm³'], undefined, d.air('20 cm³', '100 cm³')), { bareme: parts(2, 0.5) }),
    equation('eau', 1, 'Le dihydrogène et le dioxygène donnent de l\'eau. Équilibre l\'équation.', [[2, 'H₂'], [1, 'O₂']], [[2, 'H₂O']], ['O : 2 à gauche, donc 2 H₂O', 'H : 4 à droite, donc 2 H₂']),
    remplir('eau', 1, 'Tout le dihydrogène a brûlé. Quel volume de dioxygène a réagi ?', 'V(O₂) utilisé = {0} cm³', [10], calcul('V(H₂) = 20 cm³', 'V(O₂) = V(H₂) / 2', 'V(O₂) = 20 / 2 = 10 cm³')),
    remplir('eau', 1, 'Quel est le volume total de gaz qui reste à la fin ?', 'V = {0} cm³', [90], calcul(['Dioxygène restant : 20 − 10 = 10 cm³', 'Diazote : 80 cm³'], 'On ajoute les deux gaz', 'V = 10 + 80 = 90 cm³', 'Le diazote ne réagit pas. L\'eau formée est liquide.'))] },
  combustion('Dans une usine, on brûle complètement un alcane pour chauffer un four.', 2, [2, 7, 4, 6], 6, ['On prend 2 C₂H₆ : 4 C et 12 H', 'C : 4 à gauche, donc 4 CO₂', 'H : 12 à gauche, donc 6 H₂O', 'O : 8 + 6 = 14 à droite, donc 7 O₂']),
  metal('On prépare du nickel Ni en faisant réagir de l\'oxyde de nickel NiO avec de l\'aluminium Al. Il se forme aussi de l\'alumine Al₂O₃. On indique que 225 g de NiO réagissent avec 54 g d\'aluminium et donnent 177 g de nickel.', [[3, 'NiO'], [2, 'Al']], [[3, 'Ni'], [1, 'Al₂O₃']], ['O : 3 à droite, donc 3 NiO', 'Ni : 3 à gauche, donc 3 Ni', 'Al : 2 à droite, donc 2 Al'], ['NiO', 225], ['aluminium', 54], ['nickel', 177], 75),
  depot('Un bijoutier recouvre d\'or un bracelet en cuivre, par électrolyse. La solution contient des ions Au³⁺.', 'le bracelet', 'la tige d\'or', 'or', 'Au³⁺', ['Au', 'Au³⁺ + 3 e⁻'], 9.65, 19.3, 10),
  { contexte: 'Le poste radio d\'un berger marche avec une pile Leclanché. La pile contient 50 g de zinc. Elle s\'arrête quand 60 % du zinc est consommé.', questions: [
    remplir('electrolyse', 1, 'De quoi sont faites les deux bornes de cette pile ?', ['Borne − : {0}', 'Borne + : {1}'], ['zinc', 'carbone'], cours('Le boîtier est la borne −. Il s\'use.<br>La tige du milieu est la borne +.', ['Borne − : le zinc', 'Borne + : le carbone']), { sel: meme(['argent', 'carbone', 'cuivre', 'zinc'], 2), bareme: parts(2, 0.5) }),
    remplir('electrolyse', 1, 'Complète l\'équation qui montre l\'usure du zinc, puis donne le nom de la transformation.', ['Zn → Zn²⁺ + {0} e⁻', 'Le zinc subit une {1}'], [2, 'oxydation'], cours('Le zinc perd des électrons.<br>Un métal qui perd des électrons est oxydé.', 'Zn → Zn²⁺ + 2 e⁻'), { sel: { 1: ['oxydation', 'réduction'] }, bareme: parts(2, 0.5) }),
    remplir('electrolyse', 1, 'Calcule la masse de zinc consommée quand la pile s\'arrête.', 'm = {0} g', [30], calcul(['Masse de zinc : 50 g', 'Part consommée : 60 %'], 'm = 50 × 60 / 100', 'm = 50 × 60 / 100 = 30 g')),
    remplir('electrolyse', 1, 'La radio consomme 5 mg de zinc par minute. Calcule la durée de vie de la pile, en heures.', 't = {0} h', [100], calcul(['m = 30 g = 30 × 1000 = 30 000 mg', '5 mg par minute'], 'Durée = masse consommée / masse par minute', ['t = 30000 / 5 = 6000 min', '6000 / 60 = 100 h'], 'Une heure a 60 minutes.'))] },
  metal('La magnétite Fe₃O₄ est un minerai de fer. On la chauffe avec du carbone C. On obtient du fer Fe et du dioxyde de carbone CO₂. On indique que 232 g de Fe₃O₄ réagissent avec 24 g de carbone et donnent 168 g de fer.', [[1, 'Fe₃O₄'], [2, 'C']], [[3, 'Fe'], [2, 'CO₂']], ['Fe : 3 à gauche, donc 3 Fe', 'O : 4 à gauche, donc 2 CO₂', 'C : 2 à droite, donc 2 C'], ['Fe₃O₄', 232], ['carbone', 24], ['fer', 168], 116),
  combustion('Au laboratoire, on fait brûler complètement la vapeur d\'un alcane.', 6, [2, 19, 12, 14], 2, ['On prend 2 C₆H₁₄ : 12 C et 28 H', 'C : 12 à gauche, donc 12 CO₂', 'H : 28 à gauche, donc 14 H₂O', 'O : 24 + 14 = 38 à droite, donc 19 O₂']),
  depot('Un mécanicien de Koudougou recouvre de chrome une poignée de porte, par électrolyse. La solution contient des ions Cr³⁺.', 'la poignée', 'la tige de chrome', 'chrome', 'Cr³⁺', ['Cr', 'Cr³⁺ + 3 e⁻'], 21.6, 7.2, 30),
];

/* Exercices de physique, 3 points */

const image = (contexte, f, o, h) => { const i = (f * o) / (o - f), hi = (h * i) / o; return { contexte: `${contexte} L'objet AB mesure ${n(h)} cm. Il est placé à ${n(o)} cm du centre optique O. La distance focale est ${n(f)} cm.`, questions: [
  remplir('lentilles', 0.5, 'Calcule la vergence de la lentille.', 'C = {0} δ', [+(100 / f).toFixed(6)], calcul(`f = ${n(f)} cm = ${n(f)} / 100 = ${n(f / 100)} m`, 'C = 1 / f', `C = 1 / ${n(f / 100)} = ${n(100 / f)} δ`, 'La distance focale est en mètres.')),
  tracer('lentilles', 1.5, 'Construis l\'image A′B′ sur ta feuille, à l\'échelle 1.', [E('Place les points', [`OA = ${n(o)} cm`, `OF = OF′ = ${n(f)} cm`, `AB = ${n(h)} cm`]), E('Trace un premier rayon', 'De B, tout droit par O', 'Un rayon qui passe par O n\'est pas dévié.'), E('Trace un deuxième rayon', 'De B, parallèle à l\'axe', 'Il sort en passant par F′.'), E('Fais le dessin', 'B′ est là où les rayons se coupent', undefined, fig.lentille({ f, o, h }))]),
  remplir('lentilles', 1, 'Mesure sur ta construction.', ['A′B′ = {0} cm', 'OA′ = {1} cm'], [hi, i], [E('Lis le schéma', [`A′B′ = ${n(hi)} cm`, `OA′ = ${n(i)} cm`], 'L\'image est réelle et renversée.', fig.lentille({ f, o, h }))], { bareme: parts(2, 0.5) })] }; };

const EXERCICES_PHYSIQUE = [
  { contexte: `Deux conducteurs ohmiques sont montés comme sur ce schéma. R₁ = 60 Ω et R₂ = 40 Ω. La tension aux bornes du générateur est 12 V.${fig.derivation('R₁', 'R₂')}`, questions: [
    remplir('ohm', 1.5, 'Calcule les intensités I₁ et I₂.', ['I₁ = {0} A', 'I₂ = {1} A'], [0.2, 0.3], calcul(['U = 12 V aux bornes de R₁ et de R₂', 'R₁ = 60 Ω et R₂ = 40 Ω'], 'I = U / R', ['I₁ = 12 / 60 = 0,2 A', 'I₂ = 12 / 40 = 0,3 A'], 'En dérivation, la tension est la même partout.'), { bareme: parts(2, 0.75) }),
    remplir('circuits', 0.5, 'Calcule l\'intensité I du courant principal.', 'I = {0} A', [0.5], calcul(['I₁ = 0,2 A', 'I₂ = 0,3 A'], 'I = I₁ + I₂', 'I = 0,2 + 0,3 = 0,5 A')),
    remplir('associations', 1, 'Calcule la résistance équivalente.', 'R = {0} Ω', [24], calcul(['U = 12 V', 'I = 0,5 A'], 'R = U / I', 'R = 12 / 0,5 = 24 Ω', 'Elle est plus petite que R₁ et que R₂.'))] },
  { contexte: 'Une calebasse de masse 2 kg tombe d\'une étagère, à 1,8 m du sol. On donne g = 10 N/kg.', questions: [
    remplir('poids', 0.5, 'Calcule le poids de la calebasse.', 'P = {0} N', [20], calcul(['m = 2 kg', 'g = 10 N/kg'], 'P = m × g', 'P = 2 × 10 = 20 N')),
    remplir('travail', 1.5, 'Calcule le travail du poids pendant la chute, puis donne sa nature.', ['W = {0} J', 'Ce travail est {1}'], [36, 'moteur'], calcul(['P = 20 N', 'h = 1,8 m'], 'W = P × h', 'W = 20 × 1,8 = 36 J', 'Le poids aide la chute : son travail est moteur.', d.hauteur('2 kg', '1,8 m')), { sel: { 1: ['moteur', 'nul', 'résistant'] }, bareme: [[1, 1], [1, 0.5]] }),
    remplir('mecanique', 1, 'Au moment où elle touche le sol, sa vitesse est 6 m/s. Calcule son énergie cinétique.', 'Ec = {0} J', [36], calcul(['m = 2 kg', 'v = 6 m/s'], 'Ec = 1/2 × m × v²', ['v² = 6 × 6 = 36', 'Ec = 2 × 36 / 2 = 36 J'], 'C\'est autant que le travail du poids.'))] },
  { contexte: 'Un thermoplongeur de 500 W chauffe 1,5 kg d\'eau de 30 °C à 70 °C, en 10 minutes. Il faut 4 200 J pour élever de 1 °C la température de 1 kg d\'eau.', questions: [
    remplir('chaleur', 1, 'Calcule la chaleur reçue par l\'eau.', 'Q = {0} J', [252000], calcul(['m = 1,5 kg', 'Élévation : 70 − 30 = 40 °C'], 'Q = m × 4 200 × élévation', 'Q = 1,5 × 4200 × 40 = 252 000 J', undefined, d.thermometre(30, 70))),
    remplir('energie', 1, 'Calcule l\'énergie électrique consommée, en joules.', 'E = {0} J', [300000], calcul(['𝒫 = 500 W', 't = 10 min = 10 × 60 = 600 s'], 'E = 𝒫 × t', 'E = 500 × 600 = 300 000 J')),
    remplir('rendement', 1, 'Calcule le rendement, en pourcentage.', 'r = {0} %', [84], calcul(['Énergie utile : 252 000 J', 'Énergie reçue : 300 000 J'], 'r = énergie utile / énergie reçue', ['r = 252000 / 300000 = 0,84', '0,84 × 100 = 84 %'], undefined, d.rendement(0.84)))] },
  image('Un photographe étudie la lentille convergente de son appareil.', 2.5, 7.5, 4),
  { contexte: 'À Djibo, une pompe monte 1 800 litres d\'eau d\'un forage de 40 m, en 20 minutes. Un litre d\'eau a une masse de 1 kg. On donne g = 10 N/kg.', questions: [
    remplir('travail', 1, 'Calcule le travail utile de la pompe.', 'W = {0} J', [720000], calcul(['m = 1800 kg', 'h = 40 m'], 'W = P × h, avec P = m × g', ['P = 1800 × 10 = 18 000 N', 'W = 18000 × 40 = 720 000 J'], undefined, d.puits('F', 'h = 40 m'))),
    remplir('travail', 1, 'Calcule la puissance utile de la pompe.', '𝒫 = {0} W', [600], calcul(['W = 720 000 J', 't = 20 min = 20 × 60 = 1200 s'], '𝒫 = W / t', '𝒫 = 720000 / 1200 = 600 W')),
    remplir('rendement', 1, 'Le rendement de la pompe est 75 %. Calcule la puissance électrique qu\'elle reçoit.', '𝒫 = {0} W', [800], calcul(['𝒫 utile : 600 W', 'r = 75 / 100 = 0,75'], '𝒫 reçue = 𝒫 utile / r', '𝒫 reçue : 600 / 0,75 = 800 W', 'La pompe reçoit plus qu\'elle ne donne.', d.rendement(0.75)))] },
  { contexte: `Un élève réalise ce diviseur de tension. Le générateur donne U = 24 V. On a R = 90 Ω et R′ = 30 Ω.${fig.diviseur()}`, questions: [
    remplir('associations', 1, 'Calcule la résistance équivalente de l\'ensemble.', 'Résistance : {0} Ω', [120], calcul(['R = 90 Ω', 'R′ = 30 Ω'], 'En série, les résistances s\'ajoutent', '90 + 30 = 120 Ω')),
    remplir('ohm', 1, 'Calcule l\'intensité du courant dans le circuit.', 'I = {0} A', [0.2], calcul(['U = 24 V', 'Résistance : 120 Ω'], 'I = U / R', 'I = 24 / 120 = 0,2 A')),
    remplir('associations', 1, 'Calcule la tension U′ lue sur le voltmètre V′.', 'U′ = {0} V', [6], calcul(['R′ = 30 Ω', 'I = 0,2 A'], 'U′ = R′ × I', 'U′ = 30 × 0,2 = 6 V', 'On trouve pareil avec 24 × 30 / 120.'))] },
  { contexte: `La nuit, Fanta éclaire un miroir plan posé à plat. Le rayon part de la lampe S et touche le miroir en I. Il fait un angle de 25° avec le miroir.${fig.miroirPlat(25)}`, questions: [
    tracer('lumiere', 1, 'Recopie la figure. Trace la normale au miroir en I, puis le rayon réfléchi.', [E('Trace la normale', 'Droite perpendiculaire au miroir, en I'), E('Fais le dessin', 'Le même angle, de l\'autre côté de la normale', undefined, fig.miroirPlat(25, true))]),
    remplir('lumiere', 1, 'Calcule l\'angle d\'incidence et l\'angle de réflexion.', ['i = {0}°', 'r = {1}°'], [65, 65], calcul(['Normale et miroir : 90°', 'Rayon et miroir : 25°'], 'i = 90 − 25', ['i = 90 − 25 = 65°', 'r = i = 65°'], 'On mesure depuis la normale.'), { bareme: parts(2, 0.5) }),
    remplir('lumiere', 1, 'Calcule l\'angle entre le rayon incident et le rayon réfléchi.', 'Angle : {0}°', [130], calcul(['i = 65°', 'r = 65°'], 'On ajoute les deux angles', '65 + 65 = 130°', 'La normale est au milieu des deux rayons.'))] },
  { contexte: 'Un maçon monte une charge de 60 kg avec un treuil. Le rayon du tambour est 12 cm, et la manivelle mesure 48 cm. On donne g = 10 N/kg.', questions: [
    remplir('poids', 1, 'Calcule le poids de la charge.', 'P = {0} N', [600], calcul(['m = 60 kg', 'g = 10 N/kg'], 'P = m × g', 'P = 60 × 10 = 600 N')),
    remplir('poulies', 1, 'Calcule la force que le maçon exerce sur la manivelle.', 'F = {0} N', [150], calcul(['P = 600 N', 'r = 12 cm et L = 48 cm'], 'F × L = P × r, donc F = P × r / L', 'F = 600 × 12 / 48 = 150 N', undefined, d.treuil('12 cm', '48 cm', 'F', 'P'))),
    remplir('travail', 1, 'La charge monte de 10 m. Calcule le travail à fournir.', 'W = {0} J', [6000], calcul(['P = 600 N', 'h = 10 m'], 'W = P × h', 'W = 600 × 10 = 6000 J', 'Le treuil ne change pas le travail.'))] },
  { contexte: `Voici la caractéristique d'un dipôle D.${fig.courbe([[0, 0], [0.1, 2.5], [0.2, 5], [0.3, 7.5], [0.4, 10]], { nx: 4, ny: 4, pasx: 0.1, pasy: 2.5, lire: ['A'] })}`, questions: [
    choisir('ohm', 0.5, 'D est un conducteur ohmique. À quoi le voit-on ?', ['La courbe est une droite qui passe par l\'origine', 'La courbe monte', 'La tension est en volts', 'L\'intensité est petite'], cours('Pour un conducteur ohmique, U = R × I.<br>U et I sont proportionnels.', 'C\'est une droite qui passe par l\'origine')),
    remplir('ohm', 1, 'Calcule la résistance de D.', 'R = {0} Ω', [25], [E('Lis un point de la droite', ['I = 0,2 A', 'U = 5 V']), E('Choisis la formule', 'R = U / I'), E('Calcule', 'R = 5 / 0,2 = 25 Ω')]),
    remplir('ohm', 0.5, 'Quelle tension faut-il pour avoir une intensité de 0,6 A ?', 'U = {0} V', [15], calcul(['R = 25 Ω', 'I = 0,6 A'], 'U = R × I', 'U = 25 × 0,6 = 15 V')),
    tracer('ohm', 1, 'Dessine le montage qui permet de mesurer U et I pour ce dipôle.', [E('Choisis les appareils', ['Un ampèremètre pour I', 'Un voltmètre pour U', 'Un générateur de tension réglable']), E('Fais le dessin', ['A en série avec D', 'V en dérivation sur D'], undefined, fig.montage())])] },
  { contexte: `Un pneu de masse 10 kg roule vers une pente. En A, sa vitesse est 4 m/s. Il monte jusqu'en B. On donne g = 10 N/kg.${fig.pente('0,6 m')}`, questions: [
    remplir('mecanique', 1, 'Calcule l\'énergie cinétique du pneu en A.', 'Ec = {0} J', [80], calcul(['m = 10 kg', 'v = 4 m/s'], 'Ec = 1/2 × m × v²', ['v² = 4 × 4 = 16', 'Ec = 10 × 16 / 2 = 80 J'])),
    remplir('mecanique', 1, 'Calcule l\'énergie potentielle qu\'il a gagnée en B.', 'Ep = {0} J', [60], calcul(['m = 10 kg', 'h = 0,6 m', 'g = 10 N/kg'], 'Ep = m × g × h', 'Ep = 10 × 10 × 0,6 = 60 J')),
    remplir('travail', 1, 'Donne la valeur du travail du poids pendant la montée, puis sa nature.', ['Valeur : {0} J', 'Ce travail est {1}'], [60, 'résistant'], calcul(['P = 10 × 10 = 100 N', 'h = 0,6 m'], 'W = P × h', 'W = 100 × 0,6 = 60 J', 'Le poids gêne la montée : son travail est résistant.'), { sel: { 1: ['moteur', 'nul', 'résistant'] }, bareme: parts(2, 0.5) })] },
  { contexte: 'Une boutique a deux lampes en dérivation sur une batterie de 12 V. L₁ porte l\'indication (12 V ; 6 W). L₂ porte l\'indication (12 V ; 18 W).', questions: [
    remplir('energie', 1, 'Calcule l\'intensité du courant dans chaque lampe.', ['I₁ = {0} A', 'I₂ = {1} A'], [0.5, 1.5], calcul(['U = 12 V', '6 W pour L₁ et 18 W pour L₂'], 'I = 𝒫 / U', ['I₁ = 6 / 12 = 0,5 A', 'I₂ = 18 / 12 = 1,5 A'], undefined, d.circuit(false, 'L₁', 'L₂')), { bareme: parts(2, 0.5) }),
    remplir('circuits', 1, 'Calcule l\'intensité du courant donné par la batterie.', 'I = {0} A', [2], calcul(['I₁ = 0,5 A', 'I₂ = 1,5 A'], 'I = I₁ + I₂', 'I = 0,5 + 1,5 = 2 A')),
    remplir('energie', 1, 'Les deux lampes restent allumées 5 heures. Calcule l\'énergie consommée, en wattheures.', 'E = {0} Wh', [120], calcul(['𝒫 = 6 + 18 = 24 W', 't = 5 h'], 'E = 𝒫 × t', 'E = 24 × 5 = 120 Wh'))] },
  image('Une élève place une petite flèche lumineuse devant une lentille convergente.', 5, 15, 4),
  { contexte: 'Une moto consomme 3 litres d\'essence pour faire 120 km. Un litre d\'essence qui brûle donne 36 000 kJ.', questions: [
    remplir('moteur', 1, 'Calcule le volume d\'essence nécessaire pour faire 200 km.', 'V = {0} L', [5], [E('Relève les données', ['3 L pour 120 km', 'V pour 200 km']), E('Calcule', 'V = 3 × 200 / 120 = 5 L', 'C\'est un produit en croix.')]),
    remplir('moteur', 1, 'Calcule l\'énergie donnée par cette essence, en kilojoules.', 'E = {0} kJ', [180000], calcul(['V = 5 L', '1 L donne 36 000 kJ'], 'E = V × 36 000', 'E = 5 × 36000 = 180 000 kJ')),
    remplir('rendement', 1, 'Le rendement du moteur est 30 %. Calcule l\'énergie mécanique fournie, en kilojoules.', 'E = {0} kJ', [54000], calcul(['Énergie reçue : 180 000 kJ', 'r = 30 / 100 = 0,3'], 'Énergie utile = r × énergie reçue', 'E = 0,3 × 180000 = 54 000 kJ', undefined, d.rendement(0.3)))] },
  { contexte: `Trois conducteurs ohmiques sont montés entre A et B. R₁ = 10 Ω, R₂ = 20 Ω et R₃ = 60 Ω. La tension entre A et B est 18 V.${fig.mixte()}`, questions: [
    remplir('associations', 0.5, 'Calcule la résistance équivalente à R₁ et R₂.', 'R = {0} Ω', [30], calcul(['R₁ = 10 Ω', 'R₂ = 20 Ω'], 'En série : R = R₁ + R₂', 'R = 10 + 20 = 30 Ω')),
    remplir('ohm', 1.5, 'Calcule l\'intensité dans chaque branche.', ['I₁ = {0} A', 'I₂ = {1} A'], [0.6, 0.3], calcul(['18 V aux bornes de chaque branche', '30 Ω en haut et 60 Ω en bas'], 'I = U / R', ['I₁ = 18 / 30 = 0,6 A', 'I₂ = 18 / 60 = 0,3 A'], 'Les deux branches ont la même tension.'), { bareme: parts(2, 0.75) }),
    remplir('circuits', 1, 'Calcule l\'intensité I du courant principal.', 'I = {0} A', [0.9], calcul(['I₁ = 0,6 A', 'I₂ = 0,3 A'], 'I = I₁ + I₂', 'I = 0,6 + 0,3 = 0,9 A'))] },
  { contexte: 'Un chauffe-eau chauffe 10 kg d\'eau de 25 °C à 45 °C, en 20 minutes. Toute l\'énergie électrique devient de la chaleur. Il faut 4 200 J pour élever de 1 °C la température de 1 kg d\'eau.', questions: [
    remplir('chaleur', 1, 'Calcule la chaleur reçue par l\'eau.', 'Q = {0} J', [840000], calcul(['m = 10 kg', 'Élévation : 45 − 25 = 20 °C'], 'Q = m × 4 200 × élévation', 'Q = 10 × 4200 × 20 = 840 000 J', undefined, d.thermometre(25, 45))),
    remplir('energie', 1, 'Calcule la puissance du chauffe-eau.', '𝒫 = {0} W', [700], calcul(['E = Q = 840 000 J', 't = 20 min = 20 × 60 = 1200 s'], '𝒫 = E / t', '𝒫 = 840000 / 1200 = 700 W')),
    remplir('energie', 1, 'La tension est 200 V. Calcule l\'intensité du courant.', 'I = {0} A', [3.5], calcul(['𝒫 = 700 W', 'U = 200 V'], '𝒫 = U × I, donc I = 𝒫 / U', 'I = 700 / 200 = 3,5 A'))] },
  { contexte: 'Une grue soulève une poutre de poids 6 000 N à la vitesse constante de 0,5 m/s. La montée dure 2 minutes.', questions: [
    remplir('travail', 1, 'Calcule la puissance utile de la grue.', '𝒫 = {0} W', [3000], calcul(['F = P = 6000 N', 'v = 0,5 m/s'], '𝒫 = F × v', '𝒫 = 6000 × 0,5 = 3000 W', 'À vitesse constante, la force est égale au poids.')),
    remplir('travail', 1, 'Calcule le travail fourni pendant la montée.', 'W = {0} J', [360000], calcul(['𝒫 = 3000 W', 't = 2 min = 2 × 60 = 120 s'], 'W = 𝒫 × t', 'W = 3000 × 120 = 360 000 J')),
    remplir('rendement', 1, 'Le moteur reçoit 4 000 W. Calcule son rendement, en pourcentage.', 'r = {0} %', [75], calcul(['𝒫 utile : 3000 W', '𝒫 reçue : 4000 W'], 'r = 𝒫 utile / 𝒫 reçue', ['r = 3000 / 4000 = 0,75', '0,75 × 100 = 75 %'], undefined, d.rendement(0.75)))] },
  { contexte: `Une bougie A brûle à 30 cm d'un miroir plan. Un rayon part de A et touche le miroir en I. L'angle d'incidence est 40°.${fig.miroirDebout(40)}`, questions: [
    tracer('lumiere', 1, 'Trace le rayon de A à I, la normale en I, puis le rayon réfléchi.', [E('Trace la normale', 'Droite perpendiculaire au miroir, en I'), E('Fais le dessin', 'Le même angle, de l\'autre côté de la normale', undefined, fig.miroirDebout(40, 1))]),
    tracer('lumiere', 1, 'Construis l\'image A′ de la bougie.', [E('Rappelle-toi la leçon', undefined, 'A et A′ sont à la même distance du miroir.'), E('Fais le dessin', 'A′ est derrière le miroir', undefined, fig.miroirDebout(40, 2))]),
    remplir('lumiere', 1, 'Complète.', ['Angle de réflexion : {0}°', 'Distance de A à A′ : {1} cm'], [40, 60], calcul(['i = 40°', 'De A au miroir : 30 cm'], ['r = i', 'De A à A′ : deux fois la distance au miroir'], ['r = 40°', '2 × 30 = 60 cm']), { bareme: parts(2, 0.5) })] },
  { contexte: 'Deux conducteurs ohmiques sont en série sur un générateur de 20 V. R₁ = 15 Ω et R₂ = 25 Ω.', questions: [
    remplir('associations', 1, 'Calcule la résistance équivalente.', 'R = {0} Ω', [40], calcul(['R₁ = 15 Ω', 'R₂ = 25 Ω'], 'En série : R = R₁ + R₂', 'R = 15 + 25 = 40 Ω', undefined, d.circuit(true, 'R₁', 'R₂'))),
    remplir('ohm', 1, 'Calcule l\'intensité du courant.', 'I = {0} A', [0.5], calcul(['U = 20 V', 'R = 40 Ω'], 'I = U / R', 'I = 20 / 40 = 0,5 A')),
    remplir('ohm', 1, 'Calcule la tension aux bornes de chaque conducteur.', ['U₁ = {0} V', 'U₂ = {1} V'], [7.5, 12.5], calcul('I = 0,5 A dans les deux', 'U = R × I', ['U₁ = 15 × 0,5 = 7,5 V', 'U₂ = 25 × 0,5 = 12,5 V'], '7,5 + 12,5 = 20 V : on retrouve la tension du générateur.'), { bareme: parts(2, 0.5) })] },
];

export const KODAEXAM = Array.from({ length: 18 }, (_, i) => () => ({
  chimie: coursChimie(i), exosChimie: [EXERCICES_CHIMIE[i]], physique: coursPhysique(i),
  exosPhysique: [EXERCICES_PHYSIQUE[i], { ...SITUATIONS[i], titre: 'Physique : situation d\'intégration', sous: 'Aucune question ne te guide. 3 points.' }],
}));
