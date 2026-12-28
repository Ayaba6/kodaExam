// Les exercices de géographie avec des nombres : 3 points chacun. Les lieux et les chiffres sont inventés pour l'exercice.
import { E } from '../matieres/outils.js';
import { calculer, grand, histogramme, tableau } from './gabarits.js';

const INVENTE = ' (Chiffres inventés pour l\'exercice.)', DEUX = { bareme: [[1, 1.5], [1, 1.5]] };
export const balance = (pays, ventes, achats) => calculer('echanges', 3, `${pays} vend à l'étranger pour ${grand(ventes)} milliards de francs CFA et achète pour ${grand(achats)} milliards. Quelle est la différence ? Comment est la balance commerciale ?${INVENTE}`,
  ['Différence : {0} milliards', 'La balance est {1}'], [Math.abs(ventes - achats), ventes < achats ? 'déficitaire' : 'excédentaire'],
  [E('Écris la formule', 'Balance = exportations − importations', 'Exporter : vendre. Importer : acheter.'), E('Calcule', `${grand(ventes)} − ${grand(achats)} = ${grand(ventes - achats)}`, 'Le résultat est en milliards de francs CFA.'), E('Dis ce que cela veut dire', ventes < achats ? 'déficitaire' : 'excédentaire', ventes < achats ? 'Résultat négatif : on achète plus qu\'on ne vend.' : 'Résultat positif : on vend plus qu\'on n\'achète.')],
  { sel: { 1: ['déficitaire', 'excédentaire'] }, ...DEUX });
export const densites = (a, ha, sa, b, hb, sb) => calculer('population', 3, `La province de ${a} a ${grand(ha)} habitants et ${grand(sa)} km². La province de ${b} a ${grand(hb)} habitants et ${grand(sb)} km². Calcule leurs densités.${INVENTE}`,
  [`${a} : {0} hab./km²`, `${b} : {1} hab./km²`], [ha / sa, hb / sb],
  [E('Écris la formule', 'Densité = habitants / superficie', 'L\'unité le dit : habitants par km².'), E(`Calcule pour ${a}`, `${grand(ha)} / ${grand(sa)} = ${grand(ha / sa)}`), E(`Calcule pour ${b}`, `${grand(hb)} / ${grand(sb)} = ${grand(hb / sb)}`, `La plus peuplée au km² est ${ha / sa > hb / sb ? a : b}.`)], DEUX);
export const accroissement = (lieu, n, m) => calculer('population', 3, `Dans ${lieu}, le taux de natalité est ${n} ‰ et le taux de mortalité ${m} ‰. Calcule l'accroissement naturel en ‰, puis en %.${INVENTE}`,
  ['{0} ‰', '{1} %'], [n - m, Math.round((n - m) * 10) / 100],
  [E('Écris la formule', 'Accroissement = natalité − mortalité', 'Ceux qui naissent, moins ceux qui meurent.'), E('Calcule en ‰', `${n} − ${m} = ${n - m} ‰`), E('Passe en %', `${n - m} / 10 = ${grand((n - m) / 10)} %`, 'Pour mille devient pour cent : on divise par 10.')], DEUX);
export const carte = (km, x, y, a, b, c) => calculer('echelle', 3, `Sur une carte au 1/${grand(km * 100000)}, ${a} est à ${grand(x)} cm de ${b} et à ${grand(y)} cm de ${c}. Calcule les distances réelles, à vol d'oiseau.${INVENTE}`,
  [`${a} – ${b} : {0} km`, `${a} – ${c} : {1} km`], [km * x, km * y],
  [E('Cherche ce que représente 1 cm', [`1 cm représente ${grand(km * 100000)} cm`, `${grand(km * 100000)} / ${grand(100000)} = ${km} km`], `1 km = ${grand(100000)} cm.`), E('Première distance', `${grand(x)} × ${km} = ${grand(x * km)} km`), E('Deuxième distance', `${grand(y)} × ${km} = ${grand(y * km)} km`)], DEUX);
export const vivrier = (lieu, recolte, surface, besoins) => calculer('agriculture', 3, `${lieu} récolte ${grand(recolte)} tonnes de céréales sur ${grand(surface)} hectares. Ses habitants ont besoin de ${grand(besoins)} tonnes. Calcule le rendement, puis dis comment est le bilan.${INVENTE}`,
  ['Rendement : {0} t/ha', 'Le bilan est {1}'], [recolte / surface, recolte < besoins ? 'déficitaire' : 'excédentaire'],
  [E('Calcule le rendement', `${grand(recolte)} / ${grand(surface)} = ${grand(recolte / surface)} t/ha`, 'Rendement = récolte / surface.'), E('Calcule le bilan', `${grand(recolte)} − ${grand(besoins)} = ${grand(recolte - besoins)} t`, 'Bilan = récolte − besoins.'), E('Dis ce que cela veut dire', recolte < besoins ? 'déficitaire' : 'excédentaire', recolte < besoins ? 'Il manque des céréales.' : 'Il reste des céréales à garder ou à vendre.')],
  { sel: { 1: ['déficitaire', 'excédentaire'] }, ...DEUX });
export const histo = (chapitre, quoi, titre, lignes, parCm, unite) => histogramme(chapitre, 3, `${quoi}${INVENTE}${tableau([titre, unite[0].toUpperCase() + unite.slice(1)], lignes.map(([n, v]) => [n, grand(v)]))}Construis l'histogramme.`, `${titre} (${unite})`, lignes, parCm, unite);
