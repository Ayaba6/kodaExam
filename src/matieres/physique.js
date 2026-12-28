// Physique-chimie 3e. Contenu à faire relire par un professeur.
import { E, calculer, f, net, seul } from './outils.js';
import * as dessin from './dessins.js';

const bas = (s) => s.replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]);
// Compte les atomes d'une formule simple (sans parenthèses) : H2O → { H: 2, O: 1 }
const atomes = (formule) => { const r = {}; for (const [, e, k] of formule.matchAll(/([A-Z][a-z]?)(\d*)/g)) r[e] = (r[e] || 0) + (+k || 1); return r; };
const compter = (cote, e) => cote.reduce((t, [k, m]) => t + k * (atomes(m)[e] || 0), 0);

// [réactifs, produits, description, comment on trouve les nombres]
const REACTIONS = [
  [[[1, 'CH4'], [2, 'O2']], [[1, 'CO2'], [2, 'H2O']], 'la combustion complète du méthane', ['C : 1 et 1, déjà égal', 'H : 4 à gauche, donc 2 H₂O', 'O : 2 + 2 = 4 à droite, donc 2 O₂']],
  [[[1, 'C3H8'], [5, 'O2']], [[3, 'CO2'], [4, 'H2O']], 'la combustion complète du propane', ['C : 3 à gauche, donc 3 CO₂', 'H : 8 à gauche, donc 4 H₂O', 'O : 6 + 4 = 10 à droite, donc 5 O₂']],
  [[[2, 'C4H10'], [13, 'O2']], [[8, 'CO2'], [10, 'H2O']], 'la combustion complète du butane', ['On prend 2 C₄H₁₀, pour finir avec des nombres entiers', 'C : 8 à gauche, donc 8 CO₂', 'H : 20 à gauche, donc 10 H₂O', 'O : 16 + 10 = 26 à droite, donc 13 O₂']],
  [[[1, 'C2H4'], [3, 'O2']], [[2, 'CO2'], [2, 'H2O']], 'la combustion complète de l\'éthylène', ['C : 2 à gauche, donc 2 CO₂', 'H : 4 à gauche, donc 2 H₂O', 'O : 4 + 2 = 6 à droite, donc 3 O₂']],
  [[[2, 'H2'], [1, 'O2']], [[2, 'H2O']], 'la synthèse de l\'eau', ['O : 2 à gauche, donc 2 H₂O', 'H : 4 à droite, donc 2 H₂']],
  [[[2, 'H2O']], [[2, 'H2'], [1, 'O2']], 'l\'électrolyse de l\'eau', ['O : 2 à droite, donc 2 H₂O', 'H : 4 à gauche, donc 2 H₂']],
  [[[4, 'Al'], [3, 'O2']], [[2, 'Al2O3']], 'l\'oxydation de l\'aluminium', ['O : 2 à gauche et 3 à droite, on vise 6', '6 atomes O : 3 O₂ et 2 Al₂O₃', 'Al : 4 à droite, donc 4 Al']],
  [[[3, 'Fe'], [2, 'O2']], [[1, 'Fe3O4']], 'la combustion du fer dans le dioxygène', ['O : 4 à droite, donc 2 O₂', 'Fe : 3 à droite, donc 3 Fe']],
  [[[4, 'Fe'], [3, 'O2']], [[2, 'Fe2O3']], 'la formation de l\'oxyde ferrique', ['O : 2 à gauche et 3 à droite, on vise 6', '6 atomes O : 3 O₂ et 2 Fe₂O₃', 'Fe : 4 à droite, donc 4 Fe']],
  [[[2, 'Cu'], [1, 'O2']], [[2, 'CuO']], 'l\'oxydation du cuivre', ['O : 2 à gauche, donc 2 CuO', 'Cu : 2 à droite, donc 2 Cu']],
  [[[2, 'CuO'], [1, 'C']], [[2, 'Cu'], [1, 'CO2']], 'la réduction de l\'oxyde de cuivre par le carbone', ['O : 2 à droite, donc 2 CuO', 'Cu : 2 à gauche, donc 2 Cu', 'C : 1 et 1, déjà égal']],
  [[[1, 'Fe2O3'], [2, 'Al']], [[1, 'Al2O3'], [2, 'Fe']], 'l\'aluminothermie', ['O : 3 et 3, déjà égal', 'Fe : 2 à gauche, donc 2 Fe', 'Al : 2 à droite, donc 2 Al']],
];

export default {
  'pc-poids': {
    cours: {
      idee: 'La masse mesure la quantité de matière : elle ne change pas quand on se déplace. Le poids est la force avec laquelle la Terre attire l\'objet : il dépend du lieu.',
      regles: ['P = m × g', 'P est en newtons (N), m en kilogrammes (kg) et g en newtons par kilogramme (N/kg).', 'On en tire m = P / g et g = P / m.', 'Le poids est une force verticale, dirigée vers le bas. On le mesure avec un dynamomètre, la masse avec une balance.'],
      exemple: ['Un sac a une masse de 500 g et g = 10 N/kg.', 'm = 500 g = 0,5 kg', 'P = m × g = 0,5 × 10', 'P = 5 N'],
      pieges: ['Laisser la masse en grammes dans P = m × g.', 'Donner un poids en kilogrammes : le poids est une force, en newtons.'],
    },
    g(R) {
      const k = R(0, 3);
      if (k === 0) { const m = R(2, 90); return { q: `Un objet a une masse de ${m} kg. Calcule son poids. On donne g = 10 N/kg.`, a: 'P = {0} N', v: [m * 10], s: calculer([[`m = ${m} kg`, 'g = 10 N/kg'], 'On cherche le poids P.', dessin.poids(`${m} kg`, '?')], ['P = m × g', 'P en newtons, m en kilogrammes.'], seul('P'), [`P = ${m} × 10 = ${m * 10} N`, 'Un poids se donne en newtons (N).']) }; }
      if (k === 1) { const m = 50 * R(1, 19); return { q: `Un objet a une masse de ${m} g. Calcule son poids. On donne g = 10 N/kg.`, a: 'P = {0} N', v: [net(m / 100)], near: (v) => (v[0] === m * 10 ? 'Tu as laissé la masse en grammes. Convertis-la en kilogrammes.' : ''), s: calculer([[`m = ${m} g = ${m} / 1000 = ${f(m / 1000)} kg`, 'g = 10 N/kg'], 'La formule demande des kilogrammes.', dessin.passages([`${m} g`, '÷ 1000', `${f(m / 1000)} kg`])], ['P = m × g', 'P en newtons, m en kilogrammes.'], seul('P'), [`P = ${f(m / 1000)} × 10 = ${f(m / 100)} N`, 'Un poids se donne en newtons (N).']) }; }
      if (k === 2) { const m = R(2, 90); return { q: `Le poids d'un objet est ${m * 10} N. Calcule sa masse. On donne g = 10 N/kg.`, a: 'm = {0} kg', v: [m], s: calculer([[`P = ${m * 10} N`, 'g = 10 N/kg'], 'On cherche la masse m.'], ['P = m × g', 'P en newtons, m en kilogrammes.'], ['m = P / g', 'On divise par g.', dessin.formule('P', 'm', 'g', 'm')], [`m = ${m * 10} / 10 = ${m} kg`, 'Une masse se donne en kilogrammes (kg).']) }; }
      const m = 5 * R(2, 16);
      return { q: `Un astronaute équipé a une masse de ${m} kg sur la Terre. Quelle est sa masse sur la Lune ? Quel est son poids sur la Lune ? On donne g = 1,6 N/kg sur la Lune.`, a: 'Masse : {0} kg<br>Poids : {1} N', v: [m, net(m * 1.6)], s: calculer([[`m = ${m} kg, sur la Terre et sur la Lune`, 'g = 1,6 N/kg sur la Lune'], 'La masse ne change jamais.'], ['P = m × g', 'P en newtons, m en kilogrammes.'], seul('P'), [`P = ${m} × 1,6 = ${f(m * 1.6)} N`, 'Il pèse bien moins lourd sur la Lune.', dessin.comparer(['Poids sur la Terre', m * 10, `${m * 10} N`], ['Poids sur la Lune', m * 1.6, `${f(m * 1.6)} N`])]) };
    },
  },
  'pc-travail': {
    cours: {
      idee: 'Une force travaille quand elle déplace un objet. La puissance dit à quelle vitesse ce travail est fait.',
      regles: ['W = F × d, si la force a la même direction et le même sens que le déplacement.', 'W est en joules (J), F en newtons (N) et d en mètres (m).', 'Travail du poids pour une hauteur h : W = P × h = m × g × h.', 'Puissance : 𝒫 = W / t, en watts (W), avec t en secondes (s).', 'Travail moteur : la force aide le mouvement. Travail résistant : la force le gêne.', 'Force et mouvement dans le même sens, à vitesse constante : 𝒫 = F × v, avec v en mètres par seconde (m/s).'],
      exemple: ['On tire une charrette avec une force de 200 N sur 30 m, en 60 s.', 'W = F × d = 200 × 30 = 6000 J', '𝒫 = W / t = 6000 / 60 = 100 W'],
      pieges: ['Confondre W, le travail, et W, le symbole du watt.', 'Oublier de convertir les minutes en secondes.', 'Une force perpendiculaire au déplacement ne travaille pas : W = 0.'],
    },
    g(R) {
      const k = R(0, 3);
      if (k === 0) { const F = 10 * R(5, 60), d = R(5, 80); return { q: `Un âne tire une charrette avec une force horizontale de ${F} N sur une route horizontale de ${d} m. Calcule le travail de cette force.`, a: 'W = {0} J', v: [F * d], s: calculer([[`F = ${F} N`, `d = ${d} m`], 'On cherche le travail W.', dessin.tirer(`${F} N`, `${d} m`)], ['W = F × d', 'La force tire dans le sens du mouvement.'], seul('W'), [`W = ${F} × ${d} = ${F * d} J`, 'Un travail se donne en joules (J).']) }; }
      if (k === 1) { const m = R(5, 40), h = R(2, 15); return { q: `Une élève remonte un seau de ${m} kg d'un puits profond de ${h} m, à vitesse constante. Calcule le travail qu'elle fournit. On donne g = 10 N/kg.`, a: 'W = {0} J', v: [m * 10 * h], near: (v) => (v[0] === m * h ? 'Tu as utilisé la masse. Il faut d\'abord calculer le poids.' : ''), s: calculer([[`F = poids du seau = ${m} × 10 = ${m * 10} N`, `h = ${h} m`], 'Vitesse constante : force = poids.', dessin.puits(`${m * 10} N`, `${h} m`)], ['W = F × h', 'h est la hauteur, en mètres.'], seul('W'), [`W = ${m * 10} × ${h} = ${m * 10 * h} J`, 'Un travail se donne en joules (J).']) }; }
      if (k === 2) { const p = 10 * R(5, 60), t = R(5, 50); return { q: `Un moteur fournit un travail de ${p * t} J en ${t} s. Calcule sa puissance.`, a: 'Puissance : {0} W', v: [p], s: calculer([[`W = ${p * t} J`, `t = ${t} s`], 'On cherche la puissance 𝒫.'], ['𝒫 = W / t', 'Le travail fait en une seconde.', dessin.formule('W', '𝒫', 't', '𝒫')], seul('𝒫'), [`𝒫 = ${p * t} / ${t} = ${p} W`, 'Une puissance se donne en watts (W).']) }; }
      const p = 10 * R(5, 40), t = R(2, 10);
      return { q: `Une motopompe a une puissance de ${p} W. Quel travail fournit-elle en ${t} minutes ?`, a: 'W = {0} J', v: [p * t * 60], near: (v) => (v[0] === p * t ? 'La durée doit être en secondes.' : ''), s: calculer([[`𝒫 = ${p} W`, `t = ${t} min = ${t} × 60 = ${t * 60} s`], 'La formule demande des secondes.', dessin.passages([`${t} min`, '× 60', `${t * 60} s`])], ['𝒫 = W / t', 'Le travail fait en une seconde.'], ['W = 𝒫 × t', 'On multiplie par t.', dessin.formule('W', '𝒫', 't', 'W')], [`W = ${p} × ${t * 60} = ${p * t * 60} J`, 'Un travail se donne en joules (J).']) };
    },
  },
  'pc-ohm': {
    cours: {
      idee: 'Un conducteur ohmique, ou résistor, s\'oppose au passage du courant. La tension à ses bornes est proportionnelle à l\'intensité qui le traverse.',
      regles: ['Loi d\'Ohm : U = R × I', 'U est en volts (V), R en ohms (Ω) et I en ampères (A).', 'On en tire I = U / R et R = U / I.', 'La caractéristique d\'un conducteur ohmique est une droite qui passe par l\'origine.', 'Une résistance hors du circuit se mesure avec un ohmmètre.', 'Rhéostat : une résistance réglable. Il fait varier l\'intensité du courant.', 'Photorésistance : sa résistance diminue à la lumière. Thermistance : sa résistance change avec la température.'],
      exemple: ['R = 200 Ω et I = 30 mA.', 'I = 30 mA = 0,03 A', 'U = R × I = 200 × 0,03', 'U = 6 V'],
      pieges: ['Laisser l\'intensité en milliampères.', 'Écrire R = I / U : c\'est R = U / I.'],
    },
    g(R) {
      const k = R(0, 3), r = 10 * R(1, 40), i = R(1, 9);
      const U = net(r * i / 10);
      if (k === 0) return { q: `Un conducteur ohmique de résistance ${r} Ω est traversé par un courant de ${f(i / 10)} A. Calcule la tension à ses bornes.`, a: 'U = {0} V', v: [U], s: calculer([[`R = ${r} Ω`, `I = ${f(i / 10)} A`], 'On cherche la tension U.'], ['U = R × I', 'C\'est la loi d\'Ohm.', dessin.formule('U', 'R', 'I', 'U')], seul('U'), [`U = ${r} × ${f(i / 10)} = ${f(U)} V`, 'Une tension se donne en volts (V).']) };
      if (k === 1) return { q: `La tension aux bornes d'un conducteur ohmique est ${f(U)} V. Il est traversé par un courant de ${f(i / 10)} A. Calcule sa résistance.`, a: 'R = {0} Ω', v: [r], s: calculer([[`U = ${f(U)} V`, `I = ${f(i / 10)} A`], 'On cherche la résistance R.'], ['U = R × I', 'C\'est la loi d\'Ohm.'], ['R = U / I', 'On divise par I.', dessin.formule('U', 'R', 'I', 'R')], [`R = ${f(U)} / ${f(i / 10)} = ${r} Ω`, 'Une résistance se donne en ohms (Ω).']) };
      if (k === 2) return { q: `On applique une tension de ${f(U)} V aux bornes d'un conducteur ohmique de ${r} Ω. Calcule l'intensité du courant en ampères.`, a: 'I = {0} A', v: [i / 10], s: calculer([[`U = ${f(U)} V`, `R = ${r} Ω`], 'On cherche l\'intensité I.'], ['U = R × I', 'C\'est la loi d\'Ohm.'], ['I = U / R', 'On divise par R.', dessin.formule('U', 'R', 'I', 'I')], [`I = ${f(U)} / ${r} = ${f(i / 10)} A`, 'Une intensité se donne en ampères (A).']) };
      const mA = 10 * R(1, 20), o = 100 * R(1, 9);
      return { q: `Un conducteur ohmique de ${o} Ω est traversé par un courant de ${mA} mA. Calcule la tension à ses bornes.`, a: 'U = {0} V', v: [net(o * mA / 1000)], near: (v) => (v[0] === o * mA ? 'L\'intensité doit être en ampères : 1 mA = 0,001 A.' : ''), s: calculer([[`R = ${o} Ω`, `I = ${mA} mA = ${mA} / 1000 = ${f(mA / 1000)} A`], 'La formule demande des ampères.', dessin.passages([`${mA} mA`, '÷ 1000', `${f(mA / 1000)} A`])], ['U = R × I', 'C\'est la loi d\'Ohm.'], seul('U'), [`U = ${o} × ${f(mA / 1000)} = ${f(o * mA / 1000)} V`, 'Une tension se donne en volts (V).']) };
    },
  },
  'pc-associations': {
    cours: {
      idee: 'On peut remplacer plusieurs résistances par une seule, dite équivalente, sans changer le courant fourni par le générateur.',
      regles: ['En série : R = R₁ + R₂', 'En dérivation (parallèle) : 1 / R = 1 / R₁ + 1 / R₂, donc R = (R₁ × R₂) / (R₁ + R₂)', 'En série, l\'intensité est la même partout et les tensions s\'ajoutent.', 'En dérivation, la tension est la même et les intensités s\'ajoutent.'],
      exemple: ['R₁ = 6 Ω et R₂ = 3 Ω, en dérivation.', 'R = (6 × 3) / (6 + 3) = 18 / 9', 'R = 2 Ω'],
      pieges: ['Additionner les résistances d\'un montage en dérivation.', 'En dérivation, la résistance équivalente est plus petite que chacune des deux : vérifie-le.'],
    },
    g(R, P) {
      const k = R(0, 2);
      if (k === 0) { const a = 5 * R(1, 20), b = 5 * R(1, 20); return { q: `Deux conducteurs ohmiques de ${a} Ω et ${b} Ω sont montés en série. Calcule la résistance équivalente.`, a: 'R = {0} Ω', v: [a + b], s: [E('Reconnais le montage', 'Les résistances sont en série', 'Un seul chemin pour le courant.', dessin.circuit(true, `${a} Ω`, `${b} Ω`)), E('Écris la formule', 'R = R₁ + R₂', 'En série, on additionne.'), E('Remplace et calcule', `R = ${a} + ${b} = ${a + b} Ω`)] }; }
      if (k === 1) { const [x, y, z] = P([[6, 3, 2], [12, 6, 4], [10, 10, 5], [30, 60, 20], [15, 10, 6], [20, 30, 12], [40, 60, 24], [12, 4, 3]]), c = P([1, 2, 10]), a = x * c, b = y * c; return { q: `Deux conducteurs ohmiques de ${a} Ω et ${b} Ω sont montés en dérivation. Calcule la résistance équivalente.`, a: 'R = {0} Ω', v: [z * c], near: (v) => (v[0] === a + b ? 'Tu as additionné : c\'est la règle du montage en série.' : ''), s: [E('Reconnais le montage', 'Les résistances sont en dérivation', 'Deux chemins pour le courant.', dessin.circuit(false, `${a} Ω`, `${b} Ω`)), E('Écris la formule', 'R = (R₁ × R₂) / (R₁ + R₂)', 'Le produit en haut, la somme en bas.'), E('Remplace et calcule', [`En haut : ${a} × ${b} = ${a * b}`, `En bas : ${a} + ${b} = ${a + b}`, `R = ${a * b} / ${a + b} = ${z * c} Ω`], `Vérifie : c'est plus petit que ${Math.min(a, b)} Ω.`)] }; }
      const a = 5 * R(1, 8), b = 5 * R(1, 8), i = R(1, 9) / 10, U = net((a + b) * i);
      return { q: `Un générateur de tension ${f(U)} V alimente deux conducteurs ohmiques de ${a} Ω et ${b} Ω montés en série. Calcule la résistance équivalente, puis l'intensité du courant.`, a: 'R = {0} Ω<br>I = {1} A', v: [a + b, i], s: [E('Reconnais le montage', 'Les résistances sont en série', 'Un seul chemin pour le courant.', dessin.circuit(true, `${a} Ω`, `${b} Ω`)), E('Calcule la résistance équivalente', ['R = R₁ + R₂', `R = ${a} + ${b} = ${a + b} Ω`], 'En série, on additionne.'), E('Isole ce que tu cherches', ['U = R × I', 'I = U / R'], undefined, dessin.formule('U', 'R', 'I', 'I')), E('Remplace et calcule', `I = ${f(U)} / ${a + b} = ${f(i)} A`, 'On prend la résistance équivalente.')] };
    },
  },
  'pc-energie': {
    cours: {
      idee: 'La puissance d\'un appareil dit ce qu\'il consomme à chaque instant. L\'énergie dépend aussi de la durée : c\'est elle qu\'on paie sur la facture.',
      regles: ['Puissance : 𝒫 = U × I, en watts (W).', 'Énergie : E = 𝒫 × t', 'Avec 𝒫 en watts et t en secondes, E est en joules (J).', 'Avec 𝒫 en kilowatts et t en heures, E est en kilowattheures (kWh). 1 kWh = 3 600 000 J.', 'Compteur : on ajoute les puissances de tous les appareils. Le calibre I doit donner U × I plus grand que ce total.', 'Centrales de la SONABEL : thermique (fuel), hydroélectrique (barrage), solaire (panneaux).'],
      exemple: ['Un ventilateur de 50 W tourne 10 h.', '𝒫 = 50 W = 0,05 kW', 'E = 𝒫 × t = 0,05 × 10', 'E = 0,5 kWh'],
      pieges: ['Multiplier des watts par des heures donne des wattheures, pas des kilowattheures.', 'Confondre la puissance (kW) et l\'énergie (kWh).'],
    },
    g(R, P) {
      const k = R(0, 2);
      if (k === 0) { const U = P([12, 24, 220]), i = R(1, 9) / P([1, 10]), p = net(U * i); return { q: `Un appareil fonctionne sous une tension continue de ${U} V. Il est traversé par un courant de ${f(i)} A. Calcule sa puissance électrique.`, a: 'Puissance : {0} W', v: [p], s: calculer([[`U = ${U} V`, `I = ${f(i)} A`], 'On cherche la puissance 𝒫.'], ['𝒫 = U × I', 'Tension × intensité.', dessin.formule('𝒫', 'U', 'I', '𝒫')], seul('𝒫'), [`𝒫 = ${U} × ${f(i)} = ${f(p)} W`, 'Une puissance se donne en watts (W).']) }; }
      const p = 50 * R(1, 30), t = R(2, 12), e = net(p * t / 1000);
      if (k === 1) return { q: `Un appareil de ${p} W fonctionne pendant ${t} h. Calcule l'énergie consommée en kWh.`, a: 'E = {0} kWh', v: [e], near: (v) => (v[0] === p * t ? 'Ce résultat est en wattheures. Convertis la puissance en kilowatts.' : ''), s: calculer([[`𝒫 = ${p} W = ${p} / 1000 = ${f(p / 1000)} kW`, `t = ${t} h`], 'Pour des kWh, il faut des kW.', dessin.passages([`${p} W`, '÷ 1000', `${f(p / 1000)} kW`])], ['E = 𝒫 × t', 'Énergie = puissance × durée.', dessin.formule('E', '𝒫', 't', 'E')], seul('E'), [`E = ${f(p / 1000)} × ${t} = ${f(e)} kWh`, 'Des kilowatts × des heures = des kWh.']) };
      const n = R(2, 9), l = P([50, 100]), h = 2 * R(2, 5), kwh = net(n * l * h * 30 / 1000);
      return { q: `Une école laisse ${n} lampes de ${l} W allumées ${h} h par jour pendant 30 jours. Calcule l'énergie consommée en kWh, puis le prix à payer. On prend 100 F pour 1 kWh.`, a: 'E = {0} kWh<br>Prix : {1} F', v: [kwh, net(kwh * 100)], s: [E('Calcule la puissance de toutes les lampes', [`${n} × ${l} = ${n * l} W`, `${n * l} W = ${f(n * l / 1000)} kW`], 'Pour des kWh, il faut des kW.', dessin.passages([`${n * l} W`, '÷ 1000', `${f(n * l / 1000)} kW`])), E('Calcule la durée totale', `${h} × 30 = ${h * 30} h`, `${h} h par jour, 30 jours.`), E('Calcule l\'énergie', ['E = 𝒫 × t', `E = ${f(n * l / 1000)} × ${h * 30} = ${f(kwh)} kWh`]), E('Calcule le prix', `${f(kwh)} × 100 = ${f(kwh * 100)} F`, 'Chaque kilowattheure coûte 100 F.')] };
    },
  },
  'pc-lentilles': {
    cours: {
      idee: 'Une lentille convergente, plus épaisse au centre, rassemble la lumière en un point appelé foyer. Plus elle est convergente, plus sa distance focale est courte.',
      regles: ['Vergence : C = 1 / f', 'C est en dioptries (δ) et f, la distance focale, en mètres (m).', 'Un rayon qui passe par le centre optique O n\'est pas dévié.', 'Un rayon parallèle à l\'axe optique sort en passant par le foyer image F′.', 'Grandissement : G = taille de l\'image / taille de l\'objet.', 'Les foyers F et F′ sont à la même distance de O : FF′ = 2 × f.', 'Loupe : l\'objet est entre O et F. L\'image est virtuelle, droite et agrandie.', 'Œil normal : l\'image se forme sur la rétine. Œil myope : devant. Œil hypermétrope : derrière.'],
      exemple: ['Une lentille a une distance focale de 20 cm.', 'f = 20 cm = 0,2 m', 'C = 1 / f = 1 / 0,2', 'C = 5 δ'],
      pieges: ['Laisser f en centimètres dans C = 1 / f.', 'Croire qu\'une grande vergence donne une grande distance focale : c\'est l\'inverse.'],
    },
    g(R, P) {
      const k = R(0, 2), F = P([4, 5, 8, 10, 12.5, 20, 25, 40, 50]);
      if (k === 0) return { q: `Une lentille convergente a une distance focale de ${f(F)} cm. Calcule sa vergence.`, a: 'C = {0} δ', v: [net(100 / F)], near: (v) => (Math.abs(v[0] - 1 / F) < 1e-6 ? 'La distance focale doit être en mètres.' : ''), s: calculer([`f = ${f(F)} cm = ${f(F)} / 100 = ${f(F / 100)} m`, 'La formule demande des mètres.', dessin.passages([`${f(F)} cm`, '÷ 100', `${f(F / 100)} m`])], ['C = 1 / f', 'f est la distance focale.', dessin.lentille(`f = ${f(F)} cm`)], seul('C'), [`C = 1 / ${f(F / 100)} = ${f(100 / F)} δ`, 'Une vergence se donne en dioptries (δ).']) };
      if (k === 1) return { q: `Une lentille convergente a une vergence de ${f(100 / F)} δ. Calcule sa distance focale en centimètres.`, a: 'f = {0} cm', v: [F], near: (v) => (Math.abs(v[0] - F / 100) < 1e-6 ? 'C\'est juste en mètres. Convertis en centimètres.' : ''), s: calculer([`C = ${f(100 / F)} δ`, 'On cherche la distance focale f.'], ['C = 1 / f', 'f est la distance focale, en mètres.'], ['f = 1 / C', 'f et C échangent leur place.'], [[`f = 1 / ${f(100 / F)} = ${f(F / 100)} m`, `${f(F / 100)} × 100 = ${f(F)} cm`], '1 m = 100 cm.', dessin.passages([`${f(F / 100)} m`, '× 100', `${f(F)} cm`])]) };
      const o = R(2, 9), G = R(2, 6);
      return { q: `Un objet de ${o} cm donne, à travers une lentille, une image de ${o * G} cm. Calcule le grandissement.`, a: 'G = {0}', v: [G], s: calculer([[`Objet : ${o} cm`, `Image : ${o * G} cm`], 'On cherche le grandissement G.', dessin.agrandir(o, o * G)], ['G = taille de l\'image / taille de l\'objet', 'L\'image en haut, l\'objet en bas.'], seul('G'), [`G = ${o * G} / ${o} = ${G}`, `L'image est ${G} fois plus grande. G n'a pas d'unité.`]) };
    },
  },
  'pc-chimie': {
    cours: {
      idee: 'Dans une réaction chimique, les réactifs disparaissent et des produits se forment. Les atomes ne se perdent pas : ils se réorganisent.',
      regles: ['Il y a autant d\'atomes de chaque sorte avant et après la réaction.', 'On équilibre avec des nombres placés devant les formules, jamais en changeant les formules.', 'La masse se conserve : masse des réactifs = masse des produits.', 'La combustion complète d\'un hydrocarbure donne du dioxyde de carbone et de l\'eau.'],
      exemple: ['Combustion du méthane : CH₄ + O₂ → CO₂ + H₂O', 'Il y a 4 H à gauche, donc il faut 2 H₂O à droite.', 'Il y a alors 4 O à droite, donc il faut 2 O₂ à gauche.', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'],
      pieges: ['Transformer H₂O en H₂O₂ pour équilibrer : ce n\'est plus de l\'eau.', 'Oublier que le nombre devant une formule multiplie tous ses atomes.'],
    },
    g(R, P) {
      const [g, d, nom, chemin] = P(REACTIONS), tout = [...g, ...d], elements = [...new Set(tout.flatMap(([, m]) => Object.keys(atomes(m))))];
      const ecrire = (cote) => cote.map(([k, m]) => (k > 1 ? k + ' ' : '') + bas(m)).join(' + ');
      const nu = (cote) => cote.map(([, m]) => bas(m)).join(' + ');
      const cases = (cote, debut) => cote.map(([, m], i) => `{${debut + i}} ${bas(m)}`).join(' + ');
      return {
        q: `Équilibre l'équation de ${nom} : ${nu(g)} → ${nu(d)}, avec les plus petits nombres entiers.`,
        a: `${cases(g, 0)} → ${cases(d, g.length)}`, note: 'Écris 1 quand il n\'y a pas de nombre devant la formule.', v: tout.map(([k]) => k),
        near: (v) => (v[0] > 0 && tout.every(([k], i) => Math.abs(v[i] * tout[0][0] - k * v[0]) < 1e-9) ? 'L\'équation est équilibrée, mais il existe des nombres entiers plus petits.' : ''),
        s: [E('Compte les atomes au départ', elements.map((e) => `${e} : ${compter(g.map(([, m]) => [1, m]), e)} à gauche, ${compter(d.map(([, m]) => [1, m]), e)} à droite`), 'H₂ veut dire 2 atomes H. En rouge : pas équilibré.', dessin.atomes(elements.map((e) => [e, compter(g.map(([, m]) => [1, m]), e), compter(d.map(([, m]) => [1, m]), e)]))), E('Équilibre un élément à la fois', chemin, 'L\'élément seul dans sa formule passe en dernier.'), E('Écris l\'équation', `${ecrire(g)} → ${ecrire(d)}`, 'Le nombre devant multiplie toute la formule.'), E('Vérifie en recomptant', elements.map((e) => `${e} : ${compter(g, e)} à gauche, ${compter(d, e)} à droite`), 'Autant des deux côtés : c\'est équilibré.', dessin.atomes(elements.map((e) => [e, compter(g, e), compter(d, e)])))],
      };
    },
  },
};
