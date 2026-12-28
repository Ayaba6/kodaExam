// Chimie 3e, d'après les sujets du BEPC burkinabè de 2010 à 2022. Contenu à faire relire par un professeur.
import { C, E, autre, banque, f, net } from './outils.js';
import * as dessin from './dessins.js';

const bas = (s) => String(s).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);

const ions = banque('pc-ions', [
  C('anion', 'Qu\'est-ce qu\'un anion ?', ['Un atome ou un groupe d\'atomes qui a gagné des électrons', 'Un atome ou un groupe d\'atomes qui a perdu des électrons', 'Un atome neutre'], ['Un électron porte une charge négative.', 'Anion : ion négatif, comme Cl⁻.', 'Il gagne des électrons, donc il devient négatif.']),
  C('cation', 'Qu\'est-ce qu\'un cation ?', ['Un atome qui a perdu des électrons', 'Un atome qui a gagné des électrons', 'Une molécule sans charge'], ['Un électron porte une charge négative.', 'Cation : ion positif, comme Cu²⁺.', 'Il perd des électrons, donc il devient positif.']),
  C('soude, ion Cu²⁺', 'On verse de la soude dans une solution qui contient des ions Cu²⁺. Quel précipité obtient-on ?', ['Un précipité bleu', 'Un précipité verdâtre', 'Un précipité blanc'], ['La soude permet de reconnaître les ions métalliques.', 'Cu²⁺ : bleu. Fe²⁺ : verdâtre. Zn²⁺ : blanc.', 'C\'est le test de l\'ion cuivre.'], dessin.precipite('Cu²⁺', 'bleu')),
  C('soude, verdâtre', 'Avec la soude, une solution donne un précipité verdâtre. Quel ion contient-elle ?', ['Fe²⁺', 'Cu²⁺', 'Zn²⁺'], ['La soude permet de reconnaître les ions métalliques.', 'Cu²⁺ : bleu. Fe²⁺ : verdâtre. Zn²⁺ : blanc.', 'C\'est l\'ion fer II.'], dessin.precipite('Fe²⁺', 'verdâtre')),
  C('soude, blanc', 'Avec la soude, une solution donne un précipité blanc. Quel ion contient-elle ?', ['Zn²⁺', 'Cu²⁺', 'Fe²⁺'], ['La soude permet de reconnaître les ions métalliques.', 'Cu²⁺ : bleu. Fe²⁺ : verdâtre. Zn²⁺ : blanc.', 'C\'est l\'ion zinc.'], dessin.precipite('Zn²⁺', 'blanc')),
  C('sulfate de cuivre, bleue', 'Quel ion donne sa couleur bleue à la solution de sulfate de cuivre ?', ['L\'ion cuivre Cu²⁺', 'L\'ion sulfate SO₄²⁻', 'L\'ion zinc Zn²⁺'], ['La solution contient des ions Cu²⁺ et SO₄²⁻.', 'L\'ion sulfate est incolore.', 'Le bleu vient donc de l\'ion cuivre.']),
  C('électrolyte', 'Qu\'est-ce qu\'un électrolyte ?', ['Une solution qui conduit le courant électrique', 'Un métal qui conduit le courant électrique', 'Une solution qui ne conduit pas le courant'], ['Une solution conduit si elle contient des ions.', 'Exemple : la solution de sulfate de cuivre.', 'L\'eau sucrée n\'est pas un électrolyte.']),
  C('courant, dans l\'électrolyte', 'À quoi est dû le passage du courant dans un électrolyte ?', ['Au déplacement des ions', 'Au déplacement des électrons', 'Au déplacement des molécules d\'eau'], ['Dans un fil de métal, ce sont les électrons qui bougent.', 'Dans une solution, ce sont les ions.', 'Un électrolyte est une solution.']),
  C('courant, dans les fils', 'À quoi est dû le passage du courant dans un fil de métal ?', ['Au déplacement des électrons', 'Au déplacement des ions', 'Au déplacement des atomes'], ['Dans un fil de métal, ce sont les électrons qui bougent.', 'Dans une solution, ce sont les ions.', 'Un fil est un métal.']),
  C('cations, sens du déplacement', 'Dans un électrolyte, vers quelle électrode vont les cations ?', ['Vers la cathode', 'Vers l\'anode', 'Ils ne bougent pas'], ['Les cations sont positifs.', 'La cathode est reliée à la borne − du générateur.', 'Le + est attiré par le −.']),
  C('fer, solution de sulfate de cuivre', 'On met de la poudre de fer dans une solution de sulfate de cuivre. Que voit-on après un moment ?', ['La solution devient verte et du cuivre rouge se dépose', 'La solution reste bleue et rien ne se passe', 'La solution devient incolore et un gaz se dégage'], ['Le fer donne ses électrons aux ions cuivre.', 'Fe + Cu²⁺ → Fe²⁺ + Cu', 'Vert : les ions Fe²⁺. Rouge : le cuivre.']),
]);
// [cation, sa charge, anion, sa charge, nom de la solution]
const SELS = [['Al³⁺', 3, 'SO₄²⁻', 2, 'sulfate d\'aluminium'], ['Fe³⁺', 3, 'SO₄²⁻', 2, 'sulfate de fer III'], ['Cu²⁺', 2, 'Cl⁻', 1, 'chlorure de cuivre'], ['Zn²⁺', 2, 'SO₄²⁻', 2, 'sulfate de zinc'], ['Cu²⁺', 2, 'NO₃⁻', 1, 'nitrate de cuivre'], ['Fe³⁺', 3, 'Cl⁻', 1, 'chlorure de fer III'], ['Na⁺', 1, 'SO₄²⁻', 2, 'sulfate de sodium'], ['Au³⁺', 3, 'Cl⁻', 1, 'chlorure d\'or'], ['Ag⁺', 1, 'NO₃⁻', 1, 'nitrate d\'argent'], ['Zn²⁺', 2, 'Cl⁻', 1, 'chlorure de zinc'], ['Al³⁺', 3, 'Cl⁻', 1, 'chlorure d\'aluminium'], ['Cu²⁺', 2, 'SO₄²⁻', 2, 'sulfate de cuivre']];

const electrolyse = banque('pc-electrolyse', [
  C('recouvrir, argent, électrode', 'On veut recouvrir une médaille d\'argent par électrolyse. Où place-t-on la médaille ?', ['À la cathode', 'À l\'anode', 'Au fond, sans la brancher'], ['Les ions Ag⁺ sont positifs.', 'Ils vont à la cathode, reliée à la borne −.', 'Le métal se dépose toujours à la cathode.'], dessin.depot('argent')),
  C('recouvrir, argent, anode', 'On veut recouvrir une bague d\'argent par électrolyse. Quelle anode choisit-on ?', ['Une tige d\'argent', 'La bague', 'Une tige de fer'], ['La bague est à la cathode.', 'L\'anode donne le métal du dépôt.', 'L\'argent de l\'anode remplace celui qui se dépose.'], dessin.depot('argent')),
  C('recouvrir, argent, solution', 'On veut recouvrir une bague d\'argent. Quelle solution choisit-on comme électrolyte ?', ['Le nitrate d\'argent (Ag⁺ + NO₃⁻)', 'Le sulfate de cuivre (Cu²⁺ + SO₄²⁻)', 'Le sulfate de zinc (Zn²⁺ + SO₄²⁻)'], ['Le métal déposé vient des ions de la solution.', 'Il faut donc des ions Ag⁺.', 'Même métal dans la solution et dans le dépôt.']),
  C('équation, cathode, ions Cu²⁺', 'Quelle équation a lieu à la cathode, dans une solution de sulfate de cuivre ?', ['Cu²⁺ + 2 e⁻ → Cu', 'Cu → Cu²⁺ + 2 e⁻', 'Cu²⁺ → Cu + 2 e⁻'], ['La cathode donne des électrons aux ions.', 'L\'ion Cu²⁺ gagne 2 électrons et devient du cuivre.', 'Les charges : 2 plus et 2 moins, cela fait 0.']),
  C('équation, anode en cuivre', 'Quelle équation a lieu à une anode en cuivre ?', ['Cu → Cu²⁺ + 2 e⁻', 'Cu²⁺ + 2 e⁻ → Cu', 'Cu + 2 e⁻ → Cu²⁺'], ['À l\'anode, le métal perd des électrons.', 'L\'atome de cuivre devient un ion Cu²⁺.', 'L\'anode s\'use peu à peu.']),
  C('équation, anode en argent', 'L\'atome d\'argent Ag perd un électron. Quelle équation a lieu à une anode en argent ?', ['Ag → Ag⁺ + e⁻', 'Ag⁺ + e⁻ → Ag', 'Ag → Ag⁺ + 2 e⁻'], ['À l\'anode, le métal perd des électrons.', 'Un électron perdu donne une seule charge +.', 'À la cathode, c\'est l\'inverse.']),
  C('équation, cathode, or', 'L\'atome d\'or Au perd 3 électrons pour devenir un ion. Quelle équation a lieu à la cathode ?', ['Au³⁺ + 3 e⁻ → Au', 'Au → Au³⁺ + 3 e⁻', 'Au³⁺ + e⁻ → Au'], ['À la cathode, l\'ion gagne des électrons.', 'Il reprend les 3 électrons perdus.', 'L\'or se dépose sur l\'objet.']),
  C('masse, anode en cuivre', 'Pendant l\'électrolyse du sulfate de cuivre, que devient une anode en cuivre ?', ['Sa masse diminue', 'Sa masse augmente', 'Sa masse ne change pas'], ['À l\'anode, le cuivre devient des ions Cu²⁺.', 'Ces ions partent dans la solution.', 'C\'est la cathode qui grossit.'], dessin.depot('cuivre')),
  C('anode, borne', 'À quelle borne du générateur l\'anode est-elle reliée ?', ['À la borne +', 'À la borne −', 'À aucune borne'], ['Le courant sort du générateur par la borne +.', 'Il entre dans la solution par l\'anode.', 'La cathode est reliée à la borne −.']),
  C('pile Leclanché, consommé', 'Quel métal est consommé quand une pile Leclanché fonctionne ?', ['Le zinc', 'Le cuivre', 'L\'argent'], ['La borne − de la pile est en zinc.', 'Zn → Zn²⁺ + 2 e⁻', 'Le zinc s\'use, puis la pile est morte.']),
]);
const METAUX = [['argent', 'd\'argent', 10.5], ['or', 'd\'or', 19.3], ['cuivre', 'de cuivre', 8.9], ['aluminium', 'd\'aluminium', 2.7]];

const eau = banque('pc-eau', [
  C('électrolyse de l\'eau, cathode', 'Quel gaz recueille-t-on à la cathode pendant l\'électrolyse de l\'eau ?', ['Le dihydrogène', 'Le dioxygène', 'Le diazote'], ['L\'eau donne deux gaz : H₂ et O₂.', 'H₂ est à la cathode, O₂ à l\'anode.', 'C\'est aussi le tube où il y a le plus de gaz.'], dessin.gaz('2 volumes', '1 volume')),
  C('électrolyse de l\'eau, anode', 'Quel gaz recueille-t-on à l\'anode pendant l\'électrolyse de l\'eau ?', ['Le dioxygène', 'Le dihydrogène', 'Le dioxyde de carbone'], ['L\'eau donne deux gaz : H₂ et O₂.', 'H₂ est à la cathode, O₂ à l\'anode.', 'C\'est le tube où il y a le moins de gaz.'], dessin.gaz('2 volumes', '1 volume')),
  C('reconnaître, dioxygène', 'Comment reconnaît-on le dioxygène ?', ['Il rallume une bûchette qui a un point rouge', 'Il trouble l\'eau de chaux', 'Il fait une petite détonation près d\'une flamme'], ['Le dioxygène entretient la combustion.', 'La bûchette presque éteinte se rallume.', 'L\'eau de chaux sert pour le dioxyde de carbone.']),
  C('reconnaître, dihydrogène', 'Comment reconnaît-on le dihydrogène ?', ['Il fait une petite détonation près d\'une flamme', 'Il rallume une bûchette qui a un point rouge', 'Il trouble l\'eau de chaux'], ['Le dihydrogène brûle très vite.', 'On entend un petit bruit : il « aboie ».', 'Il se forme de l\'eau.']),
  C('synthèse de l\'eau, équation', 'Quelle est l\'équation de la synthèse de l\'eau ?', ['2 H₂ + O₂ → 2 H₂O', '2 H₂O → 2 H₂ + O₂', 'H₂ + O₂ → H₂O'], ['Synthèse : on fabrique de l\'eau.', 'L\'eau est donc à droite de la flèche.', 'L\'électrolyse est l\'équation inverse.']),
  C('électrolyse de l\'eau', 'Qu\'est-ce que l\'électrolyse de l\'eau ?', ['La décomposition de l\'eau par le courant électrique', 'La fabrication de l\'eau avec deux gaz', 'L\'évaporation de l\'eau quand on la chauffe'], ['« Lyse » veut dire couper.', 'Le courant coupe les molécules d\'eau.', 'On obtient du dihydrogène et du dioxygène.']),
  C('soude, électrolyse de l\'eau', 'Pourquoi ajoute-t-on un peu de soude dans l\'eau avant l\'électrolyse ?', ['Pour que l\'eau conduise mieux le courant', 'Pour colorer l\'eau', 'Pour refroidir l\'eau'], ['L\'eau pure conduit très mal le courant.', 'La soude apporte des ions.', 'Le courant passe alors facilement.']),
]);
const ELECTROLYSE_EAU = ['2 H₂O → 2 H₂ + O₂', 'L\'eau se coupe en deux gaz.'];

const NOMS = [, 'méthane', 'éthane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'];
const alcane = (k) => `C${k > 1 ? bas(k) : ''}H${bas(2 * k + 2)}`;
const LISTE_ALCANES = 'Méthane 1 C, éthane 2, propane 3, butane 4, pentane 5.';
const alcanes = banque('pc-alcanes', [
  C('hydrocarbure', 'Qu\'est-ce qu\'un hydrocarbure ?', ['Un corps formé seulement de carbone et d\'hydrogène', 'Un corps formé de carbone et d\'oxygène', 'Un corps formé d\'hydrogène et d\'oxygène'], ['Hydro : hydrogène. Carbure : carbone.', 'Exemple : le butane C₄H₁₀.', 'Il n\'y a pas d\'autre sorte d\'atome.']),
  C('formule générale, alcanes', 'Quelle est la formule générale des alcanes ?', ['C<sub>n</sub>H<sub>2n+2</sub>', 'C<sub>n</sub>H<sub>2n</sub>', 'C<sub>n</sub>H<sub>n+2</sub>'], ['n est le nombre d\'atomes de carbone.', 'Il y a 2 H par carbone, plus 2 H aux bouts.', 'Vérifie avec le propane : C₃H₈.'], dessin.molecule(3)),
  C('alcane, formules', 'Lequel de ces hydrocarbures est un alcane ?', ['CH₄', 'C₂H₄', 'C₄H₈', 'C₃H₄'], ['Pour 1 C, il faut 2 × 1 + 2 = 4 H.', 'Pour 2 C, il faut 6 H. Pour 4 C, il faut 10 H.', 'CH₄ est le méthane.'], dessin.molecule(1)),
  C('combustion complète, produits', 'Que donne la combustion complète d\'un alcane ?', ['Du dioxyde de carbone et de l\'eau', 'Du carbone et de l\'eau', 'Du monoxyde de carbone et du dihydrogène'], ['Le carbone donne CO₂.', 'L\'hydrogène donne H₂O.', 'La flamme est bleue.']),
  C('trouble l\'eau de chaux', 'Un gaz sorti d\'une combustion trouble l\'eau de chaux. Quel est ce gaz ?', ['Le dioxyde de carbone', 'Le monoxyde de carbone', 'Le dioxygène'], ['L\'eau de chaux est le test d\'un seul gaz.', 'Ce gaz est CO₂.', 'Le monoxyde de carbone ne la trouble pas.']),
  C('combustion incomplète, danger', 'Quel gaz très dangereux se forme quand un alcane brûle avec trop peu d\'air ?', ['Le monoxyde de carbone', 'Le diazote', 'Le dioxygène'], ['Avec trop peu d\'air, la combustion est incomplète.', 'Il se forme du carbone et du CO.', 'CO est un poison sans odeur : il faut aérer.']),
  C('isomères', 'Que sont deux isomères ?', ['Deux corps de même formule brute, mais de formules développées différentes', 'Deux corps qui ont le même nom', 'Deux corps qui ont le même nombre de carbones seulement'], ['On compte les atomes : la formule brute.', 'On regarde comment ils sont liés : la développée.', 'Exemple : le butane et l\'isobutane.']),
  C('isomères, C₄H₁₀', 'Combien d\'isomères l\'alcane C₄H₁₀ a-t-il ?', ['2', '1', '3', '4'], ['Les 4 C peuvent être en ligne : butane.', 'Ou 3 C en ligne et 1 C au milieu : isobutane.', 'Il n\'y a pas d\'autre façon.']),
]);
// [n, équation, volumes de gaz, volumes de dioxygène]
const COMBUSTIONS = [[1, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 1, 2], [2, '2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O', 2, 7], [3, 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 1, 5], [4, '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O', 2, 13]];

// [équation, oxydant, réducteur, produits]
const REDOX = [['2 CuO + C → 2 Cu + CO₂', 'CuO', 'C', ['Cu', 'CO₂'], 'Cu', 'CO₂'], ['Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃', 'Fe₂O₃', 'Al', ['Fe', 'Al₂O₃'], 'Fe', 'Al₂O₃'], ['Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 'Fe₂O₃', 'CO', ['Fe', 'CO₂'], 'Fe', 'CO₂'], ['Cr₂O₃ + 2 Al → 2 Cr + Al₂O₃', 'Cr₂O₃', 'Al', ['Cr', 'Al₂O₃'], 'Cr', 'Al₂O₃'], ['3 MnO₂ + 4 Al → 3 Mn + 2 Al₂O₃', 'MnO₂', 'Al', ['Mn', 'Al₂O₃'], 'Mn', 'Al₂O₃'], ['Fe₂O₃ + 3 Zn → 2 Fe + 3 ZnO', 'Fe₂O₃', 'Zn', ['Fe', 'ZnO'], 'Fe', 'ZnO'], ['3 H₂O + 2 Al → 3 H₂ + Al₂O₃', 'H₂O', 'Al', ['H₂', 'Al₂O₃'], 'H₂', 'Al₂O₃']];
const cherche = REDOX.flatMap(([eq, ox, red, prod, perdu, gagne]) => ['oxydant', 'réducteur'].map((mot) => { const o = mot === 'oxydant'; return autre(C(undefined, `Quel est ${o ? 'l\'oxydant' : 'le réducteur'} dans la réaction ${eq} ?`, [o ? ox : red, o ? red : ox, ...prod], [`${ox} devient ${perdu} : il perd ses atomes O.`, `${red} devient ${gagne} : il gagne des atomes O.`, o ? 'L\'oxydant donne l\'oxygène.' : 'Le réducteur prend l\'oxygène.'], dessin.transfert(ox, red))); }));
const oxydation = banque('pc-oxydation', [
  C('réduction', 'Qu\'est-ce qu\'une réduction ?', ['Une réaction où un corps perd de l\'oxygène', 'Une réaction où un corps gagne de l\'oxygène', 'Une réaction où la masse totale diminue'], ['Oxydation : le corps gagne de l\'oxygène.', 'Réduction : c\'est l\'inverse.', 'Exemple : CuO devient Cu.']),
  C('formation de la rouille', 'Quel type de réaction est la formation de la rouille ?', ['Une oxydation lente', 'Une oxydation vive', 'Une réduction'], ['Le fer prend l\'oxygène de l\'air humide.', 'Cela dure des jours, sans flamme.', 'La rouille contient l\'oxyde ferrique Fe₂O₃.']),
  C('oxyde ferrique, formule', 'Quelle est la formule de l\'oxyde ferrique ?', ['Fe₂O₃', 'Fe₃O₄', 'FeO'], ['La rouille contient de l\'oxyde ferrique.', 'Fe₃O₄ est l\'oxyde magnétique.', 'L\'oxyde ferrique a 2 Fe et 3 O.']),
  C('fer, brûle dans le dioxygène', 'Quel corps se forme quand le fer brûle dans le dioxygène ?', ['L\'oxyde magnétique Fe₃O₄', 'L\'oxyde ferrique Fe₂O₃', 'Le dioxyde de carbone CO₂'], ['Le fer brûle en faisant des étincelles.', '3 Fe + 2 O₂ → Fe₃O₄', 'La rouille, elle, se forme lentement à l\'air humide.']),
  C('aluminium, oxyde ferrique', 'Comment appelle-t-on la réaction entre l\'aluminium et l\'oxyde ferrique ?', ['L\'aluminothermie', 'L\'électrolyse', 'La synthèse'], ['Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃', 'Elle dégage beaucoup de chaleur.', 'Elle sert à souder les rails.']),
  C('fonte', 'De quoi la fonte est-elle faite surtout ?', ['De fer et d\'un peu de carbone', 'De cuivre et de zinc', 'De fer et d\'aluminium'], ['La fonte sort du haut fourneau.', 'Le minerai de fer y est réduit avec du carbone.', 'Un peu de carbone reste dans le fer.']),
  ...cherche,
]);
// Masses qui réagissent ensemble : [oxyde, sa masse, réducteur, sa masse, métal, sa masse]
const MASSES = [['oxyde de cuivre', 80, 'carbone', 6, 'cuivre', 64], ['oxyde ferrique', 160, 'aluminium', 54, 'fer', 112], ['dioxyde de manganèse', 87, 'aluminium', 36, 'manganèse', 55], ['oxyde ferrique', 160, 'monoxyde de carbone', 84, 'fer', 112]];
const de = (x) => (/^[aeiouy]/.test(x) ? 'd\'' : 'de ') + x;
const Maj = (x) => x[0].toUpperCase() + x.slice(1);

const lair = banque('pc-air', [
  C('air, gaz principal', 'Quel gaz est le plus abondant dans l\'air ?', ['Le diazote', 'Le dioxygène', 'Le dioxyde de carbone'], ['Sur 5 L d\'air, il y a environ 1 L de dioxygène.', 'Il y a environ 4 L de diazote.', 'Le diazote fait donc 80 % de l\'air.'], dessin.air('1 L', '5 L')),
  C('eau de chaux', 'Quel gaz trouble l\'eau de chaux ?', ['Le dioxyde de carbone', 'Le dioxygène', 'Le diazote'], ['Chaque gaz a son test.', 'L\'eau de chaux est le test de CO₂.', 'Elle devient blanche.']),
  C('décolore, permanganate de potassium', 'Quel gaz décolore une solution de permanganate de potassium ?', ['Le dioxyde de soufre', 'Le dioxyde de carbone', 'Le dioxygène'], ['Chaque gaz a son test.', 'La solution violette devient incolore avec SO₂.', 'Ce gaz vient de la combustion du soufre.']),
  C('compressible', 'Pourquoi peut-on comprimer un gaz ?', ['Ses molécules sont très éloignées les unes des autres', 'Ses molécules sont collées', 'Ses molécules deviennent plus petites'], ['Dans un gaz, il y a beaucoup de vide.', 'Quand on appuie, les molécules se rapprochent.', 'Un liquide ne se comprime presque pas.']),
  C('expansible', 'Que veut dire « un gaz est expansible » ?', ['Il occupe tout l\'espace qu\'on lui donne', 'Il garde toujours le même volume', 'Il coule comme un liquide'], ['Les molécules d\'un gaz bougent sans arrêt.', 'Rien ne les retient ensemble.', 'Une odeur remplit ainsi toute une pièce.']),
  C('propriétés, pollution', 'Quelles propriétés des gaz répandent la pollution dans l\'air ?', ['L\'expansibilité et la diffusion', 'La couleur et l\'odeur', 'La masse et le poids'], ['Un gaz occupe tout l\'espace libre.', 'Il se mélange aussi aux autres gaz.', 'La fumée se répand donc très loin.']),
]);

export default {
  'pc-ions': {
    cours: {
      idee: 'Un ion est un atome, ou un groupe d\'atomes, qui a gagné ou perdu des électrons. Une solution est toujours neutre : elle a autant de charges + que de charges −.',
      regles: ['Cation : ion positif, il a perdu des électrons. Exemples : Cu²⁺, Fe²⁺, Zn²⁺, Ag⁺.', 'Anion : ion négatif, il a gagné des électrons. Exemples : Cl⁻, SO₄²⁻, NO₃⁻.', 'Test à la soude : Cu²⁺ donne un précipité bleu, Fe²⁺ verdâtre, Zn²⁺ blanc.', 'Un électrolyte est une solution qui conduit le courant, grâce à ses ions. Dans un fil de métal, ce sont les électrons qui se déplacent.', 'pH plus petit que 7 : acide. pH égal à 7 : neutre. pH plus grand que 7 : basique. Avec beaucoup d\'eau, le pH se rapproche de 7.', 'Une solution est neutre : autant de charges + que de charges −. Exemple : Fe³⁺ + 3 Cl⁻.'],
      exemple: ['Chlorure de cuivre : Cu²⁺ et Cl⁻', 'Il faut 2 Cl⁻ pour 1 Cu²⁺', '(Cu²⁺ + 2 Cl⁻)'],
      pieges: ['Croire qu\'un cation a gagné des électrons : il en a perdu, il est donc positif.', 'Croire que toute solution bleue contient des ions cuivre : il faut faire le test à la soude.'],
    },
    g(R, P) {
      if (R(0, 2) < 2) return ions(R);
      const [c, qc, a, qa, nom] = P(SELS), t = qc * qa / pgcd(qc, qa), x = t / qc, y = t / qa;
      return { q: `La solution de ${nom} contient des ions ${c} et ${a}. Trouve les plus petits nombres d'ions pour qu'elle soit neutre.`, a: `{0} ${c} + {1} ${a}`, note: 'Écris 1 quand il y a un seul ion.', v: [x, y], near: (v) => (v[0] > 0 && v[0] * qc === v[1] * qa ? 'C\'est neutre, mais il existe des nombres plus petits.' : v[0] === y && v[1] === x ? 'Tu as échangé les deux nombres. Compte les + et les −.' : ''),
        s: [E('Lis la charge de chaque ion', [`${c} : ${qc} charge${qc > 1 ? 's' : ''} +`, `${a} : ${qa} charge${qa > 1 ? 's' : ''} −`], 'Le petit nombre en haut donne la charge.'), E('Cherche le même total', `${t} charges + et ${t} charges −`.replace(/^1 charges \+ et 1 charges −$/, '1 charge + et 1 charge −'), `C'est le plus petit multiple commun de ${qc} et ${qa}.`), E('Trouve les deux nombres', [`${c} : ${t} / ${qc} = ${x}`, `${a} : ${t} / ${qa} = ${y}`], 'On divise le total par la charge.'), E('Vérifie et réponds', [`${x} × ${qc} = ${t} et ${y} × ${qa} = ${t}`, `(${x > 1 ? x + ' ' : ''}${c} + ${y > 1 ? y + ' ' : ''}${a})`], 'Autant de + que de − : c\'est neutre.', dessin.charges(x, qc, y, qa))] };
    },
  },
  'pc-electrolyse': {
    cours: {
      idee: 'Le courant électrique peut déposer un métal sur un objet. On s\'en sert pour argenter ou dorer un bijou.',
      regles: ['L\'objet à recouvrir est la cathode, reliée à la borne − du générateur.', 'L\'anode, reliée à la borne +, est faite du métal à déposer.', 'À la cathode, les ions gagnent des électrons : Cu²⁺ + 2 e⁻ → Cu', 'À l\'anode, le métal perd des électrons : Cu → Cu²⁺ + 2 e⁻', 'Volume du dépôt : V = m / ρ, avec la masse volumique ρ (rho). Épaisseur : e = V / S.', 'Pile Leclanché : borne − en zinc, borne + en carbone, électrolyte au chlorure d\'ammonium. Le zinc s\'use : Zn → Zn²⁺ + 2 e⁻'],
      exemple: ['21 g d\'argent, 40 cm², 10,5 g/cm³', 'V = 21 / 10,5 = 2 cm³', 'e = 2 / 40 = 0,05 cm'],
      pieges: ['Mettre l\'objet à l\'anode : le métal se dépose à la cathode.', 'Multiplier la masse par la masse volumique pour trouver le volume : il faut diviser.'],
    },
    g(R, P) {
      const k = R(0, 3);
      if (k < 2) return electrolyse(R);
      const [nom, d, ro] = P(METAUX), S = P([20, 40, 50, 100]), e = P([0.01, 0.02, 0.05, 0.1]), V = net(S * e), m = net(V * ro);
      if (k === 2) return { q: `On dépose ${f(m)} g ${d} sur un objet de surface ${S} cm². La masse volumique de l'${nom} est ${f(ro)} g/cm³. Calcule le volume du dépôt, puis son épaisseur.`.replace('l\'cuivre', 'du cuivre').replace('volumique de du', 'volumique du'), a: 'V = {0} cm³<br>e = {1} cm', v: [V, e], near: (v) => (Math.abs(v[0] - m * ro) < 1e-6 ? 'Tu as multiplié. Pour le volume, on divise la masse.' : ''),
        s: [E('Note ce que tu connais', [`m = ${f(m)} g`, `S = ${S} cm²`, `ρ = ${f(ro)} g/cm³`], `1 cm³ ${d} pèse ${f(ro)} g.`, dessin.depot(nom)), E('Calcule le volume', ['V = m / ρ', `V = ${f(m)} / ${f(ro)} = ${f(V)} cm³`], undefined, dessin.formule('m', 'ρ', 'V', 'V')), E('Calcule l\'épaisseur', ['e = V / S', `e = ${f(V)} / ${S} = ${f(e)} cm`], 'La couche est très mince : c\'est normal.', dessin.couche(`${S} cm²`, '?'))] };
      return { q: `On veut recouvrir un objet de surface ${S} cm² d'une couche ${d} d'épaisseur ${f(e)} cm. La masse volumique est ${f(ro)} g/cm³. Calcule la masse ${d} nécessaire.`, a: 'm = {0} g', v: [m],
        s: [E('Note ce que tu connais', [`S = ${S} cm²`, `e = ${f(e)} cm`, `ρ = ${f(ro)} g/cm³`], 'On cherche la masse m.', dessin.couche(`${S} cm²`, `${f(e)} cm`)), E('Calcule le volume', ['V = S × e', `V = ${S} × ${f(e)} = ${f(V)} cm³`], 'Surface × épaisseur.'), E('Calcule la masse', ['m = ρ × V', `m = ${f(ro)} × ${f(V)} = ${f(m)} g`], `1 cm³ ${d} pèse ${f(ro)} g.`)] };
    },
  },
  'pc-eau': {
    cours: {
      idee: 'Le courant électrique coupe l\'eau en deux gaz : le dihydrogène et le dioxygène. Ces deux gaz peuvent aussi redonner de l\'eau.',
      regles: ['Électrolyse : 2 H₂O → 2 H₂ + O₂', 'Synthèse : 2 H₂ + O₂ → 2 H₂O', 'Il y a toujours deux fois plus de dihydrogène que de dioxygène, en volume.', 'Dihydrogène : à la cathode, il fait une petite détonation. Dioxygène : à l\'anode, il rallume une bûchette.', 'Le courant entre par l\'anode et sort par la cathode.'],
      exemple: ['On recueille 20 cm³ de dihydrogène.', 'V(O₂) = 20 / 2 = 10 cm³'],
      pieges: ['Inverser les gaz : le plus grand volume est toujours celui du dihydrogène.', 'Dans une synthèse, croire que tout disparaît : souvent, un des deux gaz est en trop.'],
    },
    g(R) {
      const k = R(0, 5);
      if (k < 3) return eau(R);
      if (k === 3) { const o = R(3, 60); return { q: `Pendant l'électrolyse de l'eau, on recueille ${2 * o} cm³ de dihydrogène à la cathode. Calcule le volume de dioxygène à l'anode.`, a: 'V = {0} cm³', v: [o], near: (v) => (v[0] === 4 * o ? 'C\'est l\'inverse : il y a moins de dioxygène.' : ''), s: [E('Écris l\'équation', ...ELECTROLYSE_EAU), E('Compare les deux gaz', '2 volumes de H₂ pour 1 volume de O₂', 'On lit les nombres devant H₂ et O₂.', dessin.gaz(`${2 * o} cm³`, '?')), E('Calcule et réponds', `V = ${2 * o} / 2 = ${o} cm³`, 'Le dioxygène : deux fois moins.')] }; }
      if (k === 4) { const o = R(3, 60); return { q: `Pendant l'électrolyse de l'eau, on recueille ${o} cm³ de dioxygène à l'anode. Calcule le volume de dihydrogène à la cathode.`, a: 'V = {0} cm³', v: [2 * o], near: (v) => (v[0] === o / 2 ? 'C\'est l\'inverse : il y a plus de dihydrogène.' : ''), s: [E('Écris l\'équation', ...ELECTROLYSE_EAU), E('Compare les deux gaz', '2 volumes de H₂ pour 1 volume de O₂', 'On lit les nombres devant H₂ et O₂.', dessin.gaz('?', `${o} cm³`)), E('Calcule et réponds', `V = ${o} × 2 = ${2 * o} cm³`, 'Le dihydrogène : deux fois plus.')] }; }
      const u = R(5, 30), reste = R(1, 20), trop = R(0, 1), h = trop ? 2 * u : 2 * u + reste, o = trop ? u + reste : u;
      return { q: `On enflamme un mélange de ${h} cm³ de dihydrogène et ${o} cm³ de dioxygène. Un des deux gaz est en trop. Calcule le volume de dioxygène utilisé, puis le volume du gaz qui reste.`, a: 'Dioxygène utilisé : {0} cm³<br>Gaz restant : {1} cm³', v: [u, reste],
        s: [E('Écris l\'équation', '2 H₂ + O₂ → 2 H₂O', 'C\'est la synthèse de l\'eau.'), E('Cherche le gaz en trop', [`Pour ${h} cm³ de H₂, il faut ${h} / 2 = ${f(h / 2)} cm³ de O₂`, `On a ${o} cm³ de O₂ : ${trop ? 'il y en a trop' : 'il n\'y en a pas assez'}`], trop ? 'Le dioxygène est en trop.' : 'C\'est donc le dihydrogène qui est en trop.'), E('Calcule ce qui est utilisé', [`H₂ : ${2 * u} cm³`, `O₂ : ${2 * u} / 2 = ${u} cm³`], trop ? 'Tout le dihydrogène est utilisé.' : 'Tout le dioxygène est utilisé.', dessin.gaz(`${2 * u} cm³`, `${u} cm³`)), E('Calcule ce qui reste', trop ? `O₂ : ${o} − ${u} = ${reste} cm³` : `H₂ : ${h} − ${2 * u} = ${reste} cm³`, trop ? 'Il reste du dioxygène : il rallume une bûchette.' : 'Il reste du dihydrogène : il détone près d\'une flamme.')] };
    },
  },
  'pc-alcanes': {
    cours: {
      idee: 'Les alcanes sont des hydrocarbures : ils contiennent seulement du carbone et de l\'hydrogène. Le butane de la cuisine est un alcane.',
      regles: ['Formule générale : C<sub>n</sub>H<sub>2n+2</sub>, où n est le nombre d\'atomes de carbone.', 'Méthane CH₄, éthane C₂H₆, propane C₃H₈, butane C₄H₁₀, pentane C₅H₁₂.', 'Combustion complète : alcane + dioxygène → dioxyde de carbone + eau.', 'Le dioxygène fait 1/5 du volume de l\'air : volume d\'air = 5 × volume de dioxygène.', 'Deux isomères ont la même formule brute, mais pas la même formule développée.', 'Un hydrocarbure contient seulement du carbone et de l\'hydrogène.'],
      exemple: ['Un alcane a 8 atomes d\'hydrogène.', '2n + 2 = 8, donc 2n = 6 et n = 3', 'C₃H₈ : le propane'],
      pieges: ['Oublier les 2 atomes d\'hydrogène des deux bouts : c\'est 2n + 2, pas 2n.', 'Confondre le volume de dioxygène et le volume d\'air : l\'air est 5 fois plus grand.'],
    },
    g(R, P) {
      const k = R(0, 5);
      if (k < 3) return alcanes(R);
      if (k < 5) {
        const c = R(1, 8), h = 2 * c + 2, tout = k === 4, t = tout ? 3 * c + 2 : h;
        return { q: tout ? `Une molécule d'alcane contient ${t} atomes en tout. Trouve sa formule brute.` : `Une molécule d'alcane contient ${t} atomes d'hydrogène. Trouve sa formule brute.`, a: 'Carbone : {0}<br>Hydrogène : {1}', note: 'Écris le nombre d\'atomes de chaque sorte.', v: [c, h],
          s: [E('Écris la formule générale', 'C<sub>n</sub>H<sub>2n+2</sub>', 'n atomes C et 2n + 2 atomes H.'), E('Écris l\'égalité', tout ? ['n + 2n + 2 = ' + t, `3n + 2 = ${t}`] : `2n + 2 = ${t}`, tout ? 'On compte les C et les H.' : 'On compte seulement les H.'), E('Calcule n', tout ? [`3n = ${t} − 2 = ${t - 2}`, `n = ${t - 2} / 3 = ${c}`] : [`2n = ${t} − 2 = ${t - 2}`, `n = ${t - 2} / 2 = ${c}`], '2 change de côté, donc de signe.'), E('Écris la formule et le nom', [`H : 2 × ${c} + 2 = ${h}`, `${alcane(c)} : ${c === 2 || c === 8 ? 'l\'' : 'le '}${NOMS[c]}`].map((x) => x.replace('le hexane', 'l\'hexane').replace('le heptane', 'l\'heptane')), c <= 5 ? LISTE_ALCANES : 'Hexane 6 C, heptane 7, octane 8.', dessin.molecule(c))] };
      }
      const [c, eq, a, b] = P(COMBUSTIONS), V = 2 * R(1, 15), o = V * b / a;
      return { q: `On brûle complètement ${V} L ${c === 2 ? 'd\'éthane' : 'de ' + NOMS[c]} ${alcane(c)}. Calcule le volume de dioxygène nécessaire, puis le volume d'air. Le dioxygène fait 1/5 du volume de l'air.`, a: 'Dioxygène : {0} L<br>Air : {1} L', v: [o, 5 * o], near: (v) => (v[0] === o && Math.abs(v[1] - o / 5) < 1e-9 ? 'Il y a plus d\'air que de dioxygène : multiplie par 5.' : ''),
        s: [E('Équilibre l\'équation', eq, 'Alcane + dioxygène → CO₂ + eau.'), E('Compare les deux gaz', `${b} volumes de O₂ pour ${a} volume${a > 1 ? 's' : ''} de ${alcane(c)}`, 'On lit les nombres devant les formules.', dessin.tableau([alcane(c), 'O₂'], [a, b], [`${V} L`, '?'])), E('Calcule le volume de dioxygène', a > 1 ? `${V} × ${b} / ${a} = ${o} L` : `${V} × ${b} = ${o} L`, a > 1 ? 'Produit en croix.' : `Il faut ${b} fois plus de dioxygène.`), E('Calcule le volume d\'air', `${o} × 5 = ${5 * o} L`, 'Le dioxygène est une part sur cinq.', dessin.air(`${o} L`, '?'))] };
    },
  },
  'pc-oxydation': {
    cours: {
      idee: 'Dans une oxydoréduction, l\'oxygène passe d\'un corps à un autre. L\'un le donne, l\'autre le prend.',
      regles: ['Oxydation : un corps gagne de l\'oxygène. Réduction : un corps perd de l\'oxygène.', 'L\'oxydant donne l\'oxygène : il est réduit.', 'Le réducteur prend l\'oxygène : il est oxydé.', 'Les masses qui réagissent sont proportionnelles : on utilise le produit en croix.', 'La rouille se forme par une oxydation lente du fer, à l\'air humide.', 'Aluminothermie : l\'aluminium prend l\'oxygène d\'un oxyde, avec beaucoup de chaleur.', 'Fonte : du fer avec un peu de carbone. On la fabrique dans le haut fourneau.'],
      exemple: ['2 CuO + C → 2 Cu + CO₂', 'CuO perd O : c\'est l\'oxydant', 'C gagne O : c\'est le réducteur'],
      pieges: ['Croire que l\'oxydant est oxydé : c\'est l\'inverse, il est réduit.', 'Chercher l\'oxydant parmi les produits : il est toujours à gauche de la flèche.'],
    },
    g(R, P) {
      if (R(0, 2) < 2) return oxydation(R);
      const [ox, a, red, b, metal, c] = P(MASSES), k = P([0.5, 2, 3, 4, 5, 10]), m = net(a * k), x = net(b * k), y = net(c * k);
      return { q: `${a} g ${de(ox)} réagissent avec ${b} g ${de(red)} et donnent ${c} g ${de(metal)}. On utilise ${f(m)} g ${de(ox)}. Calcule la masse ${de(red)} nécessaire, puis la masse ${de(metal)} obtenue.`, a: `${Maj(red)} : {0} g<br>${Maj(metal)} : {1} g`, v: [x, y],
        s: [E('Range les masses dans un tableau', [`Énoncé : ${a} g, ${b} g et ${c} g`, `On utilise ${f(m)} g ${de(ox)}`], 'Une colonne pour chaque corps.', dessin.tableau([ox.length > 16 ? 'dioxyde' : 'oxyde', red.length > 12 ? 'CO' : red, metal], [`${a} g`, `${b} g`, `${c} g`], [`${f(m)} g`, '?', '?'])), E('Calcule la première masse', `${f(m)} × ${b} / ${a} = ${f(x)} g`, 'Produit en croix.'), E('Calcule la deuxième masse', `${f(m)} × ${c} / ${a} = ${f(y)} g`, 'Même méthode, avec la dernière colonne.')] };
    },
  },
  'pc-air': {
    cours: {
      idee: 'L\'air est un mélange de gaz. Sur 5 litres d\'air, il y a environ 1 litre de dioxygène et 4 litres de diazote.',
      regles: ['Dioxygène : 1/5 du volume de l\'air, soit environ 20 %.', 'Diazote : 4/5 du volume de l\'air, soit environ 80 %.', 'Un gaz est compressible et expansible : ses molécules sont éloignées et bougent sans arrêt.', 'Tests : le dioxyde de carbone trouble l\'eau de chaux ; le dioxyde de soufre décolore le permanganate de potassium.', 'Masse d\'un gaz : m = masse volumique × volume.'],
      exemple: ['Un ballon contient 10 L d\'air.', 'Dioxygène : 10 / 5 = 2 L', 'Diazote : 2 × 4 = 8 L'],
      pieges: ['Croire que l\'air contient surtout du dioxygène : c\'est le diazote.', 'Diviser par 5 pour passer du dioxygène à l\'air : il faut multiplier par 5.'],
    },
    g(R) {
      const k = R(0, 4);
      if (k < 2) return lair(R);
      if (k === 2) { const p = R(2, 40); return { q: `Un ballon contient ${5 * p} L d'air. Calcule le volume de dioxygène, puis le volume de diazote. Le dioxygène fait 1/5 de l'air et le diazote 4/5.`, a: 'Dioxygène : {0} L<br>Diazote : {1} L', v: [p, 4 * p], s: [E('Partage l\'air en cinq parts', `Une part : ${5 * p} / 5 = ${p} L`, 'Une part de dioxygène, quatre parts de diazote.', dessin.air('?', `${5 * p} L`)), E('Calcule le volume cherché', [`Dioxygène : ${p} L`, `Diazote : ${p} × 4 = ${4 * p} L`], 'Quatre parts de diazote.'), E('Vérifie ou termine', `${p} + ${4 * p} = ${5 * p} L`, 'On retrouve tout l\'air.')] }; }
      const o = R(2, 50) / 2;
      return { q: `L'air d'un ballon contient ${f(o)} L de dioxygène. Calcule le volume d'air, puis la masse de cet air. Le dioxygène fait 1/5 de l'air. La masse volumique de l'air est 1,2 g/L.`, a: 'Volume : {0} L<br>Masse : {1} g', v: [5 * o, net(6 * o)], near: (v) => (Math.abs(v[0] - o / 5) < 1e-9 ? 'Il y a plus d\'air que de dioxygène : multiplie par 5.' : ''), s: [E('Partage l\'air en cinq parts', `Une part : ${f(o)} L`, 'Le dioxygène est une part sur cinq.', dessin.air(`${f(o)} L`, '?')), E('Calcule le volume cherché', `Air : ${f(o)} × 5 = ${f(5 * o)} L`, 'Il y a cinq parts.'), E('Vérifie ou termine', `Masse : 1,2 × ${f(5 * o)} = ${f(6 * o)} g`, '1 L d\'air pèse 1,2 g.')] };
    },
  },
};
