// Physique 3e, suite, d'après les sujets du BEPC burkinabè de 2010 à 2022. Contenu à faire relire par un professeur.
import { C, E, banque, calculer, f, grand, net, seul } from './outils.js';
import * as dessin from './dessins.js';

const TEMPS = '1 admission, 2 compression, 3 explosion, 4 échappement.';
const moteur = banque('pc-moteur', [
  C('ordre, quatre temps', 'Quel est l\'ordre des quatre temps d\'un moteur à explosion ?', ['Admission, compression, explosion, échappement', 'Compression, admission, explosion, échappement', 'Admission, explosion, compression, échappement'], ['Le gaz entre, puis il est serré.', 'Il explose, puis il sort.', 'Les quatre temps reviennent toujours ainsi.'], dessin.piston(1)),
  C('temps moteur', 'Quel est le temps moteur d\'un moteur à quatre temps ?', ['Le 3e temps', 'Le 1er temps', 'Le 2e temps', 'Le 4e temps'], [TEMPS, 'Le temps moteur est celui qui pousse le piston.', 'L\'explosion pousse le piston vers le bas.'], dessin.piston(3)),
  C('deux temps, soupape ouverte', 'Pendant quels temps une soupape est-elle ouverte ?', ['L\'admission et l\'échappement', 'La compression et l\'explosion', 'L\'admission et la compression'], ['Une soupape ouverte laisse passer le gaz.', 'Le gaz entre au 1er temps et sort au 4e.', 'Aux 2e et 3e temps, tout est fermé.'], dessin.piston(4)),
  C('deuxième temps', 'Quel est le nom du deuxième temps d\'un moteur à explosion ?', ['La compression', 'L\'admission', 'L\'explosion', 'L\'échappement'], [TEMPS, 'Le piston monte et serre les gaz frais.', 'Les gaz n\'ont pas encore brûlé.'], dessin.piston(2)),
  C('rôle, bielle-manivelle', 'Quel est le rôle du système bielle-manivelle ?', ['Changer le va-et-vient du piston en rotation', 'Allumer le mélange', 'Refroidir le moteur'], ['Le piston monte et descend.', 'Les roues, elles, doivent tourner.', 'La bielle relie le piston à l\'arbre qui tourne.'], dessin.piston(3)),
  C('transformation d\'énergie', 'Quelle transformation d\'énergie un moteur à explosion fait-il ?', ['Énergie thermique en énergie mécanique', 'Énergie mécanique en énergie électrique', 'Énergie électrique en énergie thermique'], ['Le carburant brûle : cela donne de la chaleur.', 'Les gaz chauds poussent le piston.', 'La chaleur devient du mouvement.']),
  C('gaz frais, moteur à essence', 'De quoi sont faits les gaz frais d\'un moteur à essence ?', ['D\'air et de vapeur d\'essence', 'De dioxyde de carbone et d\'eau', 'D\'essence seulement'], ['Les gaz frais n\'ont pas encore brûlé.', 'Pour brûler, l\'essence a besoin d\'air.', 'CO₂ et eau sont dans les gaz brûlés.']),
  C('rôle, bougie', 'Quel est le rôle de la bougie dans un moteur à essence ?', ['Produire une étincelle qui enflamme le mélange', 'Faire entrer l\'air', 'Éclairer le moteur'], ['La bougie est en haut du cylindre.', 'Elle agit au début du 3e temps.', 'L\'étincelle provoque l\'explosion.'], dessin.piston(3)),
  C('moteur diesel, bougie d\'allumage', 'Pourquoi un moteur diesel n\'a-t-il pas besoin d\'étincelle ?', ['L\'air très comprimé est assez chaud pour enflammer le gazole', 'Le gazole ne brûle pas', 'Il marche à l\'électricité'], ['Quand on comprime l\'air, il chauffe.', 'Dans un diesel, on le comprime beaucoup.', 'Le gazole injecté s\'enflamme tout seul.']),
]);

const lumiere = banque('pc-lumiere', [
  C('décomposer la lumière', 'Quel instrument décompose la lumière blanche ?', ['Le prisme', 'Le miroir plan', 'La loupe'], ['La lumière blanche contient toutes les couleurs.', 'Le prisme et le réseau les séparent.', 'On voit les couleurs de l\'arc-en-ciel.'], dessin.prisme()),
  C('disque de Newton', 'À quoi sert le disque de Newton ?', ['À recomposer la lumière blanche', 'À décomposer la lumière blanche', 'À agrandir une image'], ['Le disque porte toutes les couleurs.', 'Quand il tourne vite, l\'œil les mélange.', 'On voit alors du blanc.']),
  C('chemise bleue, lumière rouge', 'Une chemise bleue est éclairée seulement en lumière rouge. De quelle couleur paraît-elle ?', ['Noire', 'Bleue', 'Rouge'], ['Un objet bleu renvoie seulement le bleu.', 'Il absorbe le rouge.', 'Il ne renvoie rien : il paraît noir.'], dessin.eclairer('rouge', 'bleu', 'noir')),
  C('bande verte, lumière rouge', 'On éclaire le drapeau du Burkina Faso en lumière rouge. De quelle couleur paraît la bande verte ?', ['Noire', 'Verte', 'Rouge'], ['Un objet vert renvoie seulement le vert.', 'Il absorbe le rouge.', 'La bande verte paraît donc noire.'], dessin.eclairer('rouge', 'vert', 'noir')),
  C('étoile jaune, lumière rouge', 'On éclaire le drapeau du Burkina Faso en lumière rouge. De quelle couleur paraît l\'étoile jaune ?', ['Rouge', 'Jaune', 'Noire'], ['Un objet jaune renvoie le rouge et le vert.', 'Ici, il reçoit seulement du rouge.', 'Il renvoie donc du rouge.'], dessin.eclairer('rouge', 'jaune', 'rouge')),
  C('tomate rouge, lumière du soleil', 'Pourquoi une tomate mûre paraît-elle rouge au soleil ?', ['Elle renvoie le rouge et absorbe les autres couleurs', 'Elle reçoit seulement de la lumière rouge', 'Elle fabrique de la lumière rouge'], ['La lumière du soleil contient toutes les couleurs.', 'La couleur d\'un objet est celle qu\'il renvoie.', 'Dans le noir, la tomate n\'a pas de couleur.'], dessin.eclairer('blanche', 'rouge', 'rouge')),
  C('image, miroir plan', 'Comment est l\'image donnée par un miroir plan ?', ['Virtuelle et de même taille que l\'objet', 'Réelle et plus grande que l\'objet', 'Réelle et renversée'], ['On voit l\'image derrière le miroir.', 'On ne peut pas la recevoir sur un écran.', 'Elle est donc virtuelle.']),
  C('miroir plan, 2 m, distance de l\'image', 'Tu es à 2 m d\'un miroir plan. À quelle distance derrière le miroir est ton image ?', ['À 2 m', 'À 4 m', 'À 1 m'], ['L\'objet et son image sont symétriques.', 'Ils sont à la même distance du miroir.', 'Entre toi et ton image, il y a 4 m.']),
]);

const NEGLIGE = 'On néglige les frottements et le poids de la poulie. On donne g = 10 N/kg.';
const REPONSE_R = 'Le rendement n\'a pas d\'unité.';
// [puissance W, durée min, masse kg, élévation °C, rendement %]
const CHAUFFE = [[500, 12, 1, 60, 70], [500, 14, 0.5, 60, 30], [1000, 14, 2, 70, 70], [700, 10, 1, 60, 60], [700, 14, 2, 56, 80], [1000, 21, 3, 70, 70], [600, 14, 1, 60, 50], [500, 21, 2, 45, 60], [300, 14, 0.5, 60, 50], [800, 14, 1, 72, 45]];

export default {
  'pc-poulies': {
    cours: {
      idee: 'Une poulie ou un treuil aide à soulever une charge. Certaines machines demandent moins de force, mais il faut alors tirer plus de corde.',
      regles: ['Poulie fixe : F = P. Elle change seulement le sens de la force.', 'Poulie mobile : F = P / 2. On tire deux fois plus de corde.', 'Treuil : F × L = P × r, avec L la longueur de la manivelle et r le rayon du tambour.', 'Le travail est le même avec ou sans machine : W = P × h.'],
      exemple: ['Caisse de 50 kg, poulie mobile.', 'P = 50 × 10 = 500 N', 'F = 500 / 2 = 250 N'],
      pieges: ['Diviser par 2 avec une poulie fixe : c\'est seulement avec une poulie mobile.', 'Utiliser la masse à la place du poids.', 'Avec une poulie mobile, oublier que la corde se tire sur deux fois la hauteur.'],
    },
    g(R, P) {
      const k = R(0, 3), m = 2 * R(5, 60), p = m * 10;
      if (k === 0) return { q: `Un maçon soulève une caisse de ${m} kg avec une poulie fixe. Calcule le poids de la caisse, puis la force qu'il exerce. ${NEGLIGE}`, a: 'P = {0} N<br>F = {1} N', v: [p, p], near: (v) => (v[0] === p && v[1] === p / 2 ? 'F = P / 2, c\'est pour la poulie mobile.' : ''), s: calculer([[`m = ${m} kg`, `P = ${m} × 10 = ${p} N`], 'On calcule d\'abord le poids.', dessin.poulie(false, 'F = ?', `${p} N`)], ['F = P', 'Poulie fixe : même force.'], seul('F'), [`F = ${p} N`, 'On tire vers le bas : c\'est plus facile.']) };
      if (k === 1) return { q: `Un maçon soulève une caisse de ${m} kg avec une poulie mobile. Calcule le poids de la caisse, puis la force qu'il exerce. ${NEGLIGE}`, a: 'P = {0} N<br>F = {1} N', v: [p, p / 2], near: (v) => (v[0] === p && v[1] === p ? 'F = P, c\'est pour la poulie fixe.' : ''), s: calculer([[`m = ${m} kg`, `P = ${m} × 10 = ${p} N`], 'On calcule d\'abord le poids.', dessin.poulie(true, 'F = ?', `${p} N`)], ['F = P / 2', 'Deux brins de corde portent la caisse.'], seul('F'), [`F = ${p} / 2 = ${p / 2} N`, 'Deux fois moins de force.']) };
      if (k === 2) { const h = R(2, 20); return { q: `Un maçon soulève une caisse de ${m} kg à ${h} m de hauteur avec une poulie mobile. Calcule la force qu'il exerce, puis le travail qu'il fournit. ${NEGLIGE}`, a: 'F = {0} N<br>W = {1} J', v: [p / 2, p * h], near: (v) => (v[1] === p * h / 2 ? 'La corde se tire sur deux fois la hauteur.' : ''), s: calculer([[`P = ${m} × 10 = ${p} N`, `h = ${h} m`], 'On calcule d\'abord le poids.', dessin.poulie(true, 'F = ?', `${p} N`)], [['F = P / 2', 'W = F × 2h'], 'La corde se tire sur 2 fois la hauteur.'], seul('F et W'), [[`F = ${p} / 2 = ${p / 2} N`, `W = ${p / 2} × 2 × ${h} = ${p * h} J`], 'C\'est aussi P × h : rien n\'est gagné en travail.']) }; }
      const r = P([10, 15, 20]), n = R(2, 5), F = 10 * R(3, 25);
      return { q: `Un treuil a un tambour de rayon ${r} cm et une manivelle de ${r * n} cm. Il soulève une charge de poids ${F * n} N. Calcule la force à exercer sur la manivelle. On néglige les frottements.`, a: 'F = {0} N', v: [F], near: (v) => (v[0] === F * n * n ? 'Avec une grande manivelle, la force est plus petite que le poids.' : ''), s: calculer([[`P = ${F * n} N`, `r = ${r} cm`, `L = ${r * n} cm`], 'Garde la même unité pour r et L.', dessin.treuil(`${r} cm`, `${r * n} cm`, 'F = ?', `${F * n} N`)], ['F × L = P × r', 'Force × manivelle = poids × rayon.'], ['F = P × r / L', 'On divise par L.'], [`F = ${F * n} × ${r} / ${r * n} = ${F} N`, `La manivelle est ${n} fois plus longue que le rayon.`]) };
    },
  },
  'pc-mecanique': {
    cours: {
      idee: 'Un objet qui bouge a de l\'énergie cinétique. Un objet en hauteur a de l\'énergie potentielle : il peut tomber.',
      regles: ['Énergie cinétique : Ec = m × v² / 2', 'Énergie potentielle de pesanteur : Ep = m × g × h', 'Les énergies sont en joules (J), m en kilogrammes, v en mètres par seconde (m/s) et h en mètres.', 'Pour passer de km/h à m/s, on divise par 3,6.', 'Quand un objet tombe, son énergie potentielle devient de l\'énergie cinétique.'],
      exemple: ['m = 2 kg et v = 3 m/s', 'Ec = 2 × 3² / 2 = 9 J'],
      pieges: ['Oublier le carré de la vitesse.', 'Laisser la vitesse en km/h.', 'Oublier de diviser par 2.'],
    },
    g(R, P) {
      const k = R(0, 3), EC = ['Ec = m × v² / 2', 'v² veut dire v × v.'];
      if (k === 0) { const m = 2 * R(1, 30), v = R(2, 12), e = m * v * v / 2; return { q: `Un objet de ${m} kg se déplace à ${v} m/s. Calcule son énergie cinétique.`, a: 'Ec = {0} J', v: [e], near: (x) => (x[0] === 2 * e ? 'N\'oublie pas de diviser par 2.' : x[0] === m * v / 2 ? 'La vitesse est au carré.' : ''), s: calculer([[`m = ${m} kg`, `v = ${v} m/s`], 'On cherche l\'énergie cinétique Ec.', dessin.roule(`${m} kg`, `${v} m/s`)], EC, seul('Ec'), [[`Ec = ${m} × ${v}² / 2`, `Ec = ${m} × ${v * v} / 2 = ${e} J`], 'Une énergie se donne en joules (J).']) }; }
      if (k === 1) { const v = 5 * R(1, 6), m = 20 * R(5, 60), e = m * v * v / 2; return { q: `Un véhicule de ${m} kg roule à ${v * 3.6} km/h. Calcule sa vitesse en m/s, puis son énergie cinétique.`, a: 'v = {0} m/s<br>Ec = {1} J', v: [v, e], near: (x) => (x[0] === net(v * 3.6 / 60) ? 'Pour passer en m/s, on divise par 3,6.' : ''), s: calculer([[`m = ${m} kg`, `v = ${v * 3.6} km/h = ${v * 3.6} / 3,6 = ${v} m/s`], 'La formule demande des m/s.', dessin.passages([`${v * 3.6} km/h`, '÷ 3,6', `${v} m/s`])], EC, seul('Ec'), [[`Ec = ${m} × ${v}² / 2`, `Ec = ${m} × ${v * v} / 2 = ${e} J`], 'Une énergie se donne en joules (J).', dessin.roule(`${m} kg`, `${v} m/s`)]) }; }
      const m = R(1, 40) / P([1, 2]), h = R(2, 30), e = net(m * 10 * h), EP = ['Ep = m × g × h', 'Poids × hauteur.'];
      if (k === 2) return { q: `Un objet de ${f(m)} kg est à ${h} m du sol. Calcule son énergie potentielle de pesanteur. On donne g = 10 N/kg.`, a: 'Ep = {0} J', v: [e], near: (x) => (x[0] === net(m * h) ? 'N\'oublie pas de multiplier par g.' : ''), s: calculer([[`m = ${f(m)} kg`, `h = ${h} m`, 'g = 10 N/kg'], 'On cherche l\'énergie potentielle Ep.', dessin.hauteur(`${f(m)} kg`, `${h} m`)], EP, seul('Ep'), [`Ep = ${f(m)} × 10 × ${h} = ${f(e)} J`, 'Une énergie se donne en joules (J).']) };
      return { q: `Une pierre de ${f(m / 10)} kg tombe d'une hauteur de ${h} m. Calcule son énergie cinétique juste avant de toucher le sol. On néglige l'air. On donne g = 10 N/kg.`, a: 'Ec = {0} J', v: [net(e / 10)], s: calculer([[`m = ${f(m / 10)} kg`, `h = ${h} m`, 'g = 10 N/kg'], 'En haut, elle a de l\'énergie potentielle.', dessin.hauteur(`${f(m / 10)} kg`, `${h} m`)], ['Ec en bas = Ep en haut = m × g × h', 'Toute l\'énergie potentielle devient cinétique.'], seul('Ec'), [`Ec = ${f(m / 10)} × 10 × ${h} = ${f(e / 10)} J`, 'Une énergie se donne en joules (J).']) };
    },
  },
  'pc-rendement': {
    cours: {
      idee: 'Une machine ne rend jamais toute l\'énergie qu\'elle reçoit : une partie est perdue, souvent en chaleur. Le rendement dit quelle part est utile.',
      regles: ['r = Eu / Er', 'Eu est l\'énergie utile, Er l\'énergie reçue (ou consommée), dans la même unité.', 'On en tire Eu = r × Er et Er = Eu / r.', 'Le rendement est toujours plus petit que 1, donc que 100 %.', 'Énergie perdue = énergie reçue − énergie utile.'],
      exemple: ['Er = 2000 J et Eu = 1500 J', 'r = 1500 / 2000 = 0,75', 'r = 75 %'],
      pieges: ['Faire la division à l\'envers : un rendement plus grand que 100 % est impossible.', 'Calculer avec 80 à la place de 0,8.'],
    },
    g(R, P) {
      const k = R(0, 3), p = P([25, 30, 40, 50, 60, 75, 80, 90]), r = p / 100, FORMULE = ['r = Eu / Er', 'Énergie utile / énergie reçue.'], POUR = `${p} % veut dire ${p} / 100 = ${f(r)}`;
      if (k === 0) { const e = 100 * R(4, 90), u = net(e * r); return { q: `Un moteur reçoit ${grand(e)} J d'énergie électrique. Il fournit ${grand(u)} J d'énergie mécanique. Calcule son rendement en pourcentage.`, a: 'r = {0} %', v: [p], near: (v) => (Math.abs(v[0] - r) < 1e-9 ? 'C\'est juste, mais on veut un pourcentage : multiplie par 100.' : v[0] > 100 ? 'Un rendement ne dépasse jamais 100 %. Inverse la division.' : ''), s: calculer([[`Er = ${grand(e)} J`, `Eu = ${grand(u)} J`], 'Reçue : électrique. Utile : mécanique.', dessin.rendement(r)], [...FORMULE, dessin.formule('Eu', 'r', 'Er', 'r')], seul('r'), [[`r = ${grand(u)} / ${grand(e)} = ${f(r)}`, `${f(r)} × 100 = ${p} %`], REPONSE_R]) }; }
      if (k === 1) { const c = R(4, 15), e = c * 36000, u = net(e * r / 1); return { q: `Une voiture consomme ${c} litres de carburant. Un litre fournit 36 000 kJ au moteur. Le rendement du moteur est ${p} %. Calcule l'énergie mécanique fournie, en kJ.`, a: 'Eu = {0} kJ', v: [u], near: (v) => (v[0] === e ? 'C\'est l\'énergie reçue. Une partie seulement est utile.' : ''), s: calculer([[`Er = ${c} × 36 000 = ${grand(e)} kJ`, POUR], 'On cherche l\'énergie utile Eu.', dessin.rendement(r)], FORMULE, ['Eu = r × Er', 'On multiplie par Er.', dessin.formule('Eu', 'r', 'Er', 'Eu')], [`Eu = ${f(r)} × ${grand(e)} = ${grand(u)} kJ`, 'Plus petit que l\'énergie reçue : c\'est normal.']) }; }
      const q = P([25, 40, 50, 60, 75, 80]), z = q / 100, m = 60 * R(1, 8), h = R(5, 40), u = m * 10 * h, e = net(u / z);
      if (k === 2) return { q: `Une grue soulève une charge de ${m} kg à ${h} m de hauteur. Son rendement est ${q} %. Calcule le travail utile, puis l'énergie électrique consommée. On donne g = 10 N/kg.`, a: 'Travail utile : {0} J<br>Énergie consommée : {1} J', v: [u, e], near: (v) => (v[0] === u && v[1] === net(u * z) ? 'L\'énergie consommée est plus grande que le travail utile : il faut diviser.' : ''), s: calculer([[`Eu = m × g × h = ${m} × 10 × ${h} = ${grand(u)} J`, `${q} % veut dire ${q} / 100 = ${f(z)}`], 'Le travail utile sert à soulever la charge.', dessin.hauteur(`${m} kg`, `${h} m`)], FORMULE, ['Er = Eu / r', 'On cherche ce qui est reçu.', dessin.formule('Eu', 'r', 'Er', 'Er')], [`Er = ${grand(u)} / ${f(z)} = ${grand(e)} J`, 'Plus grand que le travail utile : c\'est normal.']) };
      const w = 100 * R(3, 30), t = 10 * R(1, 12), er = w * t, eu = net(er * r);
      return { q: `Une machine de puissance électrique ${w} W fonctionne ${t} s. Son rendement est ${p} %. Calcule l'énergie électrique consommée, puis l'énergie utile.`, a: 'Énergie consommée : {0} J<br>Énergie utile : {1} J', v: [er, eu], s: calculer([[`Er = 𝒫 × t = ${w} × ${t} = ${grand(er)} J`, POUR], 'Énergie = puissance × durée.', dessin.rendement(r)], FORMULE, ['Eu = r × Er', 'On multiplie par Er.', dessin.formule('Eu', 'r', 'Er', 'Eu')], [`Eu = ${f(r)} × ${grand(er)} = ${grand(eu)} J`, `Il y a aussi ${grand(net(er - eu))} J perdus.`]) };
    },
  },
  'pc-moteur': {
    cours: {
      idee: 'Un moteur à piston brûle un carburant. Les gaz chauds poussent le piston, et le piston fait tourner les roues.',
      regles: ['1er temps, admission : la soupape d\'admission est ouverte, le piston descend, les gaz frais entrent.', '2e temps, compression : les soupapes sont fermées, le piston monte et serre les gaz.', '3e temps, explosion : la bougie fait une étincelle, les gaz poussent le piston. C\'est le temps moteur.', '4e temps, échappement : la soupape d\'échappement est ouverte, le piston monte et chasse les gaz brûlés.', 'Le système bielle-manivelle change le va-et-vient du piston en rotation.'],
      exemple: ['Le piston monte et les soupapes sont fermées.', 'Le gaz est serré.', 'C\'est le 2e temps : la compression.'],
      pieges: ['Croire que les quatre temps poussent le piston : seul le 3e est moteur.', 'Confondre les gaz frais (air et essence) et les gaz brûlés.', 'Mettre une bougie d\'allumage dans un moteur diesel.'],
    },
    g: moteur,
  },
  'pc-circuits': {
    cours: {
      idee: 'L\'intensité est le débit du courant : on la mesure avec un ampèremètre, en série. La tension se mesure avec un voltmètre, en dérivation.',
      regles: ['En série : l\'intensité est la même partout et les tensions s\'ajoutent, U = U₁ + U₂.', 'En dérivation : la tension est la même et les intensités s\'ajoutent, I = I₁ + I₂.', 'Lecture : I = calibre × divisions lues / nombre total de divisions.', 'Diviseur de tension : Us = Ue × R′ / (R + R′), où la sortie est aux bornes de R′.'],
      exemple: ['Calibre 0,3 A, échelle 100, aiguille sur 50.', 'I = 0,3 × 50 / 100 = 0,15 A'],
      pieges: ['Additionner des intensités dans un circuit en série.', 'Oublier le calibre quand on lit l\'ampèremètre.', 'Mélanger des ampères et des milliampères.'],
    },
    g(R, P) {
      const k = R(0, 3);
      if (k === 0) { const a = R(1, 19), b = R(1, 19), t = a + b; return { q: `Deux lampes sont montées en dérivation. L'intensité du courant principal est ${f(t / 10)} A. La lampe L₁ est traversée par ${f(a / 10)} A. Calcule l'intensité dans la lampe L₂.`, a: 'I₂ = {0} A', v: [b / 10], near: (v) => (Math.abs(v[0] - (t + a) / 10) < 1e-9 ? 'Le courant principal se partage : il faut soustraire.' : ''), s: calculer([[`I = ${f(t / 10)} A`, `I₁ = ${f(a / 10)} A`], 'On cherche I₂.', dessin.circuit(false, `${f(a / 10)} A`, '?')], ['I = I₁ + I₂', 'En dérivation, le courant se partage.'], ['I₂ = I − I₁', 'I₁ change de côté.'], [`I₂ = ${f(t / 10)} − ${f(a / 10)} = ${f(b / 10)} A`, 'Plus petit que le courant principal : c\'est normal.']) }; }
      if (k === 1) { const a = R(1, 20), b = R(1, 20); return { q: `Deux lampes sont montées en série aux bornes d'un générateur de ${a + b} V. La tension aux bornes de L₁ est ${a} V. Calcule la tension aux bornes de L₂.`, a: 'U₂ = {0} V', v: [b], near: (v) => (v[0] === a + b ? 'La tension est la même seulement en dérivation.' : ''), s: calculer([[`U = ${a + b} V`, `U₁ = ${a} V`], 'On cherche U₂.', dessin.circuit(true, `${a} V`, '?')], ['U = U₁ + U₂', 'En série, les tensions s\'ajoutent.'], ['U₂ = U − U₁', 'U₁ change de côté.'], [`U₂ = ${a + b} − ${a} = ${b} V`, 'Les deux tensions redonnent celle du générateur.']) }; }
      if (k === 2) { const c = P([0.1, 0.3, 0.5, 1, 3, 5]), N = P([50, 100]), n = N / 10 * R(1, 9), i = net(c * n / N); return { q: `Un ampèremètre est sur le calibre ${f(c)} A. Son échelle a ${N} divisions et l'aiguille indique ${n} divisions. Quelle est l'intensité du courant ?`, a: 'I = {0} A', v: [i], near: (v) => (v[0] === n ? 'C\'est le nombre de divisions. Utilise aussi le calibre.' : ''), s: calculer([[`Calibre : ${f(c)} A`, `Aiguille : ${n} divisions sur ${N}`], `L'aiguille tout au bout voudrait dire ${f(c)} A.`, dessin.cadran(n, N, `${f(c)} A`)], ['I = calibre × divisions lues / total', 'C\'est un produit en croix.'], seul('I'), [`I = ${f(c)} × ${n} / ${N} = ${f(i)} A`, 'Plus petit que le calibre : c\'est normal.']) }; }
      const [x, y] = P([[80, 120], [60, 40], [30, 90], [50, 50], [20, 30], [100, 300], [70, 30], [10, 40]]), Ue = 10 * R(1, 6), Us = net(Ue * y / (x + y));
      return { q: `Un diviseur de tension est formé de R = ${x} Ω et R′ = ${y} Ω en série. La tension d'entrée est ${Ue} V. Calcule la tension de sortie, aux bornes de R′.`, a: 'Us = {0} V', v: [Us], near: (v) => (x !== y && Math.abs(v[0] - Ue * x / (x + y)) < 1e-9 ? 'C\'est la tension aux bornes de R. On veut celle de R′.' : ''), s: calculer([[`R = ${x} Ω et R′ = ${y} Ω`, `Ue = ${Ue} V`], 'On cherche la tension de sortie Us.', dessin.circuit(true, `${x} Ω`, `${y} Ω`)], ['Us = Ue × R′ / (R + R′)', 'En haut, la résistance où on prend la sortie.'], seul('Us'), [[`${x} + ${y} = ${x + y} Ω`, `Us = ${Ue} × ${y} / ${x + y} = ${f(Us)} V`], 'Plus petit que la tension d\'entrée : c\'est normal.']) };
    },
  },
  'pc-chaleur': {
    cours: {
      idee: 'Pour chauffer de l\'eau, il faut de l\'énergie. Plus il y a d\'eau et plus on veut qu\'elle soit chaude, plus il en faut.',
      regles: ['Il faut 4200 J pour élever de 1 °C la température de 1 kg d\'eau.', 'Q = m × 4200 × élévation de température', 'Élévation = température finale − température de départ.', '1 litre d\'eau a une masse de 1 kg.', 'Énergie électrique : E = 𝒫 × t, avec t en secondes. Rendement : r = Q / E.'],
      exemple: ['2 kg d\'eau, de 20 °C à 50 °C.', 'Élévation : 50 − 20 = 30 °C', 'Q = 2 × 4200 × 30 = 252 000 J'],
      pieges: ['Utiliser la température finale à la place de l\'élévation.', 'Laisser la masse en grammes.', 'Laisser la durée en minutes.'],
    },
    g(R, P) {
      const k = R(0, 3), a = 5 * R(3, 6), DONNEE = 'Il faut 4200 J pour élever de 1 °C la température de 1 kg d\'eau.', QF = ['Q = m × 4200 × élévation', '4200 J pour 1 kg et 1 °C.'];
      if (k === 0) { const g = 100 * R(2, 30), m = g / 1000, d = 5 * R(4, 12), Q = net(m * 4200 * d); return { q: `On chauffe ${g} g d'eau de ${a} °C à ${a + d} °C. Calcule la quantité de chaleur reçue par l'eau. ${DONNEE}`, a: 'Q = {0} J', v: [Q], near: (v) => (v[0] === net(m * 4200 * (a + d)) ? 'Utilise l\'élévation : température finale moins température de départ.' : v[0] === net(g * 4200 * d) ? 'La masse doit être en kilogrammes.' : ''), s: calculer([[`m = ${g} g = ${g} / 1000 = ${f(m)} kg`, `Élévation : ${a + d} − ${a} = ${d} °C`], 'Il faut des kilogrammes.', dessin.thermometre(a, a + d)], QF, seul('Q'), [`Q = ${f(m)} × 4200 × ${d} = ${grand(Q)} J`, 'Une quantité de chaleur se donne en joules (J).']) }; }
      if (k === 1) { const m = R(1, 5), d = R(5, 60), Q = m * 4200 * d; return { q: `${m} L d'eau ${m === 1 ? 'reçoit' : 'reçoivent'} ${grand(Q)} J de chaleur. De combien de degrés la température monte-t-elle ? ${DONNEE} 1 L d'eau pèse 1 kg.`, a: 'Élévation : {0} °C', v: [d], s: calculer([[`Q = ${grand(Q)} J`, `m = ${m} kg`], '1 L d\'eau pèse 1 kg.'], QF, ['Élévation = Q / (m × 4200)', 'On divise par la masse et par 4200.'], [[`${m} × 4200 = ${grand(m * 4200)}`, `Élévation = ${grand(Q)} / ${grand(m * 4200)} = ${d} °C`], 'On ajoute ce nombre à la température de départ.', dessin.thermometre(20, 20 + d)]) }; }
      if (k === 2) { const m = R(1, 5), t = P([5, 10, 14, 20, 25]), n = R(1, Math.min(5, Math.floor(70 / t))), d = t * n, Q = m * 4200 * d, w = 70 * m * n; return { q: `Un chauffe-eau élève ${m} kg d'eau de 20 °C à ${20 + d} °C en ${t} minutes. Toute l'énergie électrique va dans l'eau. Calcule la quantité de chaleur, puis la puissance du chauffe-eau. ${DONNEE}`, a: 'Q = {0} J<br>𝒫 = {1} W', v: [Q, w], near: (v) => (v[0] === Q && Math.abs(v[1] - Q / t) < 1e-6 ? 'La durée doit être en secondes.' : ''), s: calculer([[`m = ${m} kg`, `Élévation : ${20 + d} − 20 = ${d} °C`, `t = ${t} min = ${t} × 60 = ${t * 60} s`], 'La puissance demande des secondes.', dessin.thermometre(20, 20 + d)], [['Q = m × 4200 × élévation', '𝒫 = Q / t'], 'Puissance : l\'énergie en une seconde.'], seul('Q et 𝒫'), [[`Q = ${m} × 4200 × ${d} = ${grand(Q)} J`, `𝒫 = ${grand(Q)} / ${t * 60} = ${w} W`], 'Une puissance se donne en watts (W).']) }; }
      const [w, t, m, d, r] = P(CHAUFFE), Q = m * 4200 * d, e = w * t * 60;
      return { q: `Un thermoplongeur de ${w} W chauffe ${f(m)} kg d'eau de ${a} °C à ${a + d} °C en ${t} minutes. Calcule la chaleur reçue par l'eau, puis le rendement en pourcentage. ${DONNEE}`, a: 'Q = {0} J<br>r = {1} %', v: [Q, r], near: (v) => (v[0] === Q && v[1] > 100 ? 'Un rendement ne dépasse jamais 100 %. La durée est-elle en secondes ?' : ''), s: calculer([[`Élévation : ${a + d} − ${a} = ${d} °C`, `t = ${t} min = ${t} × 60 = ${t * 60} s`, `E = 𝒫 × t = ${w} × ${t * 60} = ${grand(e)} J`], 'E est l\'énergie électrique consommée.', dessin.thermometre(a, a + d)], [['Q = m × 4200 × élévation', 'r = Q / E'], 'Chaleur utile / énergie consommée.'], seul('Q et r'), [[`Q = ${f(m)} × 4200 × ${d} = ${grand(Q)} J`, `r = ${grand(Q)} / ${grand(e)} = ${f(r / 100)}`, `${f(r / 100)} × 100 = ${r} %`], REPONSE_R, dessin.rendement(r / 100, 'chaleur utile')]) };
    },
  },
  'pc-lumiere': {
    cours: {
      idee: 'La lumière blanche est un mélange de toutes les couleurs. Un objet a la couleur de la lumière qu\'il renvoie.',
      regles: ['Le prisme et le réseau décomposent la lumière blanche. Le disque de Newton la recompose.', 'Un objet rouge renvoie le rouge et absorbe les autres couleurs. S\'il ne reçoit pas de rouge, il paraît noir.', 'Miroir plan : angle de réflexion r = angle d\'incidence i. Les deux angles se mesurent depuis la normale.', 'La normale est la droite perpendiculaire au miroir.', 'L\'image d\'un miroir plan est virtuelle, de même taille, à la même distance que l\'objet, derrière le miroir.'],
      exemple: ['Le rayon fait 30° avec le miroir.', 'i = 90 − 30 = 60°', 'r = i = 60°'],
      pieges: ['Mesurer l\'angle depuis le miroir : il se mesure depuis la normale.', 'Croire qu\'un objet bleu reste bleu en lumière rouge : il paraît noir.'],
    },
    g(R) {
      if (R(0, 3) < 3) return lumiere(R);
      const a = 5 * R(3, 16), i = 90 - a;
      return { q: `Un rayon lumineux arrive sur un miroir plan. Il fait un angle de ${a}° avec le miroir. Calcule l'angle d'incidence, puis l'angle de réflexion.`, a: 'i = {0}°<br>r = {1}°', v: [i, i], near: (v) => (v[0] === a && a !== 45 ? 'L\'angle d\'incidence se mesure depuis la normale, pas depuis le miroir.' : ''), s: [E('Trace la normale', 'Elle fait 90° avec le miroir', 'C\'est la ligne verte en pointillés.', dessin.miroir(a)), E('Calcule l\'angle d\'incidence', `i = 90 − ${a} = ${i}°`, 'Entre le rayon et la normale.'), E('Écris la loi de la réflexion', 'r = i', 'Le rayon repart avec le même angle.'), E('Donne la réponse', `r = ${i}°`)] };
    },
  },
};
