// Les dix situations d'intégration des sujets KodaExam : une histoire, une seule consigne, aucune question pour guider.
// Nombres fixes. 3 points pour les calculs, 1 point pour la conclusion (toujours la dernière case).
// À faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { tableau } from './gabarits.js';
import { vec } from './gabarits2.js';
import { rt } from './outils.js';

const PREMIER = 'Trouve ce qu\'il faut calculer', FIN = 'Réponds à la question', ROUGE = 'var(--red)';
const REDIGE = 'Rédige ta réponse sur ta feuille, avec tes calculs et une phrase de conclusion.';
// a : une ligne par case ; la dernière est « Oui » ou « Non ».
const situation = (chapitre, contexte, q, a, v, s, redaction) => ({ contexte, questions: [{ chapitre, points: 4, note: REDIGE, q: `${q} Prouve-le par le calcul.`, a: a.join('<br>'), v, sel: { [v.length - 1]: ['Oui', 'Non'] }, s, redaction }] });

export const cantine = () => situation('systemes',
  'Un camion arrive à l\'école de Tougan. Il porte 45 sacs, pour une masse totale de 4 140 kg. Un sac de mil pèse 100 kg et un sac de maïs pèse 80 kg. Pour la cantine, l\'école a besoin d\'au moins 20 sacs de maïs. Le papier du chauffeur est mouillé : on ne peut plus lire le nombre de sacs de chaque sorte.',
  'Le camion apporte-t-il assez de maïs ?', ['Sacs de maïs dans le camion : {0}', 'Il y en a assez : {1}'], [18, 'Non'], [
    E(PREMIER, 'Le nombre de sacs de maïs', 'On le comparera à 20.'),
    E('Dis ce que tu cherches', ['x = nombre de sacs de mil', 'y = nombre de sacs de maïs']),
    E('Traduis en deux équations', ['x + y = 45', '100x + 80y = 4 140'], 'D\'abord les sacs, puis les kilogrammes.'),
    E('Exprime x avec y', 'x = 45 − y', 'L\'équation la plus simple.'),
    E('Remplace x dans la deuxième équation', ['100(45 − y) + 80y = 4 140', '4 500 − 100y + 80y = 4 140', '−20y = 4 140 − 4 500 = −360'], 'Il ne reste que y à trouver.'),
    E('Calcule y', 'y = −360 / (−20) = 18', 'Vérifie : 27 et 18, cela fait 45 sacs.'),
    E('Compare', '18 < 20', 'Il manque 2 sacs de maïs.'),
    E(FIN, 'Non, le camion n\'apporte pas assez de maïs')],
  ['Soit x le nombre de sacs de mil et y le nombre de sacs de maïs.', 'On a x + y = 45 et 100x + 80y = 4 140.', 'Comme x = 45 − y, on obtient −20y = −360, donc y = 18.', 'Le camion apporte 18 sacs de maïs. Il en faut au moins 20.', 'Donc le camion n\'apporte pas assez de maïs pour la cantine.']);

export const antenne = () => situation('pythagore',
  'À Gaoua, un technicien installe une antenne de 12 m de haut, bien droite sur un sol plat. Il la fixe avec 3 câbles. Chaque câble va, bien tendu, du sommet de l\'antenne à un crochet au sol, à 5 m du pied de l\'antenne. Il faut ajouter 1 m à chaque câble pour faire les nœuds. Le technicien a un rouleau de 40 m.',
  'Le rouleau est-il assez long pour les 3 câbles ?', ['Longueur d\'un câble tendu : {0} m', 'Longueur totale à couper : {1} m', 'Le rouleau est assez long : {2}'], [13, 42, 'Non'], [
    E(PREMIER, ['La longueur d\'un câble', 'Puis la longueur des 3 câbles'], 'On la comparera à 40 m.'),
    E('Trouve le triangle rectangle', 'L\'antenne, le sol et le câble', 'L\'antenne est droite : l\'angle droit est à son pied.', dessin.rectangle({ vif: ['BC'], cotes: { AB: '12 m', AC: '5 m', BC: 'câble ?' } })),
    E('Écris le théorème de Pythagore', 'BC² = AB² + AC²', '[BC], c\'est le câble.'),
    E('Remplace par les nombres', ['BC² = 12² + 5²', 'BC² = 144 + 25 = 169']),
    E('Prends la racine carrée', `BC = ${rt(169)} = 13 m`),
    E('Ajoute la longueur des nœuds', '13 + 1 = 14 m', 'Pour un seul câble.'),
    E('Calcule la longueur totale', '3 × 14 = 42 m', 'Il y a 3 câbles.'),
    E('Compare', '42 > 40', 'Il manque 2 m.', dessin.comparer(['Rouleau', 40, '40 m'], ['Longueur nécessaire', 42, '42 m'])),
    E(FIN, 'Non, le rouleau n\'est pas assez long')],
  ['L\'antenne, le sol et un câble forment un triangle rectangle. Le câble est l\'hypoténuse.', 'D\'après le théorème de Pythagore : BC² = 12² + 5² = 169, donc BC = 13 m.', 'Avec les nœuds, un câble demande 13 + 1 = 14 m. Pour 3 câbles, il faut 3 × 14 = 42 m.', 'Le rouleau mesure 40 m, et 42 > 40.', 'Donc le rouleau n\'est pas assez long.']);

export const marigot = () => situation('thales-papillon',
  'Des élèves de Diébougou veulent connaître la largeur d\'un marigot, sans le traverser. Un arbre est au point B, sur l\'autre rive. Le point C est juste en face, sur leur rive : la droite (BC) est perpendiculaire à la rive. Ils marchent le long de la rive : 20 m de C à A, puis encore 5 m, tout droit, de A à N. Ils quittent alors la rive à angle droit, en tournant le dos au marigot, et marchent jusqu\'au point M, aligné avec A et B. Ils mesurent MN = 6 m. Le village possède un pont en bois de 25 m, à poser de C à B.',
  'Le pont est-il assez long pour traverser le marigot ?', ['Largeur du marigot : BC = {0} m', 'Le pont est assez long : {1}'], [24, 'Oui'], [
    E(PREMIER, 'La longueur BC', 'C\'est la largeur du marigot. On la comparera à 25 m.'),
    E('Dessine la situation', ['B : l\'arbre', 'C, A et N : sur la rive', 'M : le dernier point'], 'Les droites (BM) et (CN) se coupent en A.', dessin.marigot('?', '6 m', '20 m', '5 m')),
    E('Vérifie les conditions', ['A est sur (BM) et sur (CN)', '(MN) est parallèle à (BC)'], 'Les deux sont perpendiculaires à la rive.'),
    E('Écris les rapports égaux', 'MN / BC = AN / AC', 'C\'est le théorème de Thalès.'),
    E('Remplace par les nombres', '6 / BC = 5 / 20'),
    E('Fais le produit en croix', 'BC = 6 × 20 / 5 = 24 m', 'On multiplie en diagonale, puis on divise.'),
    E('Compare', '24 < 25', 'Le pont dépasse de 1 m.', dessin.comparer(['Pont', 25, '25 m'], ['Largeur du marigot', 24, '24 m'])),
    E(FIN, 'Oui, le pont est assez long')],
  ['Les droites (BM) et (CN) se coupent en A. (MN) et (BC) sont perpendiculaires à la rive, donc elles sont parallèles.', 'D\'après le théorème de Thalès : 6 / BC = 5 / 20.', 'BC = 6 × 20 / 5 = 24 m.', 'Le pont mesure 25 m, et 24 < 25.', 'Donc le pont est assez long pour traverser le marigot.']);

export const reservoir = () => situation('solides',
  'Un village près de Djibo construit un réservoir d\'eau en forme de cône, la pointe en bas. Son rayon est de 2 m et sa hauteur de 3 m. Le village compte 150 habitants, et chacun utilise 80 litres d\'eau par jour. On prendra π = 3,14. 1 m³ contient 1 000 litres.',
  'Un réservoir plein suffit-il au village pour une journée ?', ['Volume du réservoir : {0} m³', 'Eau utilisée en un jour : {1} m³', 'Le réservoir suffit : {2}'], [12.56, 12, 'Oui'], [
    E(PREMIER, ['Le volume du réservoir', 'L\'eau utilisée en un jour'], 'On comparera les deux.'),
    E('Écris la formule', 'V = aire de la base × hauteur / 3', 'Un cône, dessiné ici la pointe en haut.', dessin.cone('2 m', '3 m')),
    E('Calcule l\'aire de la base', '3,14 × 2 × 2 = 12,56 m²', 'Un disque : π × rayon × rayon.'),
    E('Remplace dans la formule', 'V = 12,56 × 3 / 3 = 12,56 m³'),
    E('Calcule l\'eau utilisée', ['150 × 80 = 12 000 litres', '12 000 / 1 000 = 12 m³'], 'On met les deux volumes en m³.'),
    E('Compare', '12,56 > 12', 'Il reste un peu d\'eau.', dessin.comparer(['Réservoir', 12.56, '12,56 m³'], ['Eau utilisée', 12, '12 m³'])),
    E(FIN, 'Oui, un réservoir plein suffit')],
  ['Le réservoir est un cône. Son volume est V = 3,14 × 2² × 3 / 3 = 12,56 m³.', 'En un jour, le village utilise 150 × 80 = 12 000 litres, soit 12 m³.', 'On a 12,56 > 12.', 'Donc un réservoir plein suffit au village pour une journée.']);

export const maillots = () => situation('affines',
  'Une classe de 3e de Léo veut commander 40 maillots. L\'atelier A demande 2 500 F par maillot. L\'atelier B demande 15 000 F pour préparer le dessin, puis 2 000 F par maillot. La classe a réuni 96 000 F.',
  'La classe a-t-elle assez d\'argent pour commander les 40 maillots dans un des deux ateliers ?', ['Prix à l\'atelier A : {0} F', 'Prix à l\'atelier B : {1} F', 'La classe a assez d\'argent : {2}'], [100000, 95000, 'Oui'], [
    E(PREMIER, 'Le prix des 40 maillots dans chaque atelier', 'On les comparera à 96 000 F.'),
    E('Écris le prix de x maillots', ['Atelier A : 2 500x', 'Atelier B : 2 000x + 15 000'], 'Le dessin se paie une seule fois.'),
    E('Remplace x par le nombre', ['A : 2 500 × 40 = 100 000 F', 'B : 2 000 × 40 + 15 000 = 95 000 F'], 'Ici, x = 40.'),
    E('Compare', '95 000 < 96 000 < 100 000', 'Seul l\'atelier B convient.', dessin.comparer(['Argent de la classe', 96000, '96 000 F'], ['Prix à l\'atelier B', 95000, '95 000 F'])),
    E(FIN, 'Oui, la classe a assez d\'argent à l\'atelier B')],
  ['Pour x maillots, l\'atelier A demande 2 500x et l\'atelier B demande 2 000x + 15 000.', 'Pour 40 maillots : A demande 2 500 × 40 = 100 000 F.', 'B demande 2 000 × 40 + 15 000 = 95 000 F.', 'La classe a 96 000 F, et 95 000 < 96 000.', 'Donc la classe a assez d\'argent, si elle choisit l\'atelier B.']);

const ATTENTE = [['[0 ; 20[', 10], ['[20 ; 40[', 15], ['[40 ; 60[', 20], ['[60 ; 80[', 5]];
export const attente = () => situation('classes',
  `Le centre de santé de Pô veut que ses malades attendent, en moyenne, moins de 40 minutes. Un infirmier note le temps d'attente de 50 malades.${tableau(['Temps (min)', 'Malades'], ATTENTE)}`,
  'Avec les centres des classes, dis si le centre de santé a atteint son but.', ['Temps d\'attente moyen : {0} minutes', 'Le but est atteint : {1}'], [38, 'Oui'], [
    E(PREMIER, 'Le temps d\'attente moyen', 'On le comparera à 40 minutes.'),
    E('Calcule chaque centre', ['(0 + 20) / 2 = 10', '(20 + 40) / 2 = 30', '(40 + 60) / 2 = 50', '(60 + 80) / 2 = 70'], 'Le centre remplace toute la classe.'),
    E('Multiplie chaque valeur par son effectif', ['10 × 10 = 100', '30 × 15 = 450', '50 × 20 = 1 000', '70 × 5 = 350'], 'L\'effectif, c\'est le nombre de malades.', dessin.histogramme([0, 20, 40, 60, 80], [10, 15, 20, 5], 'Malades')),
    E('Additionne les résultats', '100 + 450 + 1 000 + 350 = 1 900'),
    E('Divise et réponds', '1 900 / 50 = 38 minutes', 'Il y a 50 malades.'),
    E('Compare', '38 < 40', 'L\'attente est plus courte que la limite.'),
    E(FIN, 'Oui, le but est atteint')],
  ['Les centres des classes sont 10, 30, 50 et 70.', 'Total : 10 × 10 + 30 × 15 + 50 × 20 + 70 × 5 = 1 900 minutes.', 'Temps moyen : 1 900 / 50 = 38 minutes.', 'On a 38 < 40.', 'Donc le centre de santé a atteint son but.']);

const TABLE = [['3°', '0,052'], ['4°', '0,070'], ['5°', '0,087'], ['6°', '0,105']];
export const rampe = () => situation('trigo-angle',
  `Le collège de Manga construit une rampe pour les élèves en fauteuil roulant. La rampe mesure 7,5 m de long et monte de 0,6 m. Pour la sécurité, l'angle entre la rampe et le sol ne doit pas dépasser 5°.${tableau(['Angle', 'Sinus'], TABLE)}`,
  'La rampe respecte-t-elle la règle de sécurité ?', ['Sinus de l\'angle : {0}', 'L\'angle est entre {1}° et {2}°', 'La rampe respecte la règle : {3}'], [0.08, 4, 5, 'Oui'], [
    E(PREMIER, 'L\'angle entre la rampe et le sol', 'On le comparera à 5°.'),
    E('Trouve le triangle rectangle', ['Hypoténuse : la rampe, 7,5 m', 'Opposé à l\'angle : la hauteur, 0,6 m'], 'On regarde depuis l\'angle C, au sol.', dessin.rectangle({ angle: 'C', vif: ['AB', 'BC'], cotes: { AB: '0,6 m', BC: '7,5 m' } })),
    E('Écris la formule', 'sin C = AB / BC', 'Sinus = opposé / hypoténuse.'),
    E('Remplace et calcule', 'sin C = 0,6 / 7,5 = 0,08'),
    E('Cherche les deux valeurs voisines', ['0,070 < 0,08 < 0,087', 'L\'angle est entre 4° et 5°'], 'On lit dans la table.'),
    E('Compare', 'angle C < 5°', 'L\'angle ne dépasse pas la limite.'),
    E(FIN, 'Oui, la rampe respecte la règle')],
  ['La rampe, le sol et la hauteur forment un triangle rectangle. La rampe est l\'hypoténuse.', 'sin C = 0,6 / 7,5 = 0,08.', 'Dans la table, 0,070 < 0,08 < 0,087. L\'angle est donc entre 4° et 5°.', 'Il ne dépasse pas 5°.', 'Donc la rampe respecte la règle de sécurité.']);

export const relais = () => { const P = { I: [1, 2], A: [4, 6], B: [-1, -1], C: [6, 4] }; return situation('cercle',
  'Une antenne de téléphone est placée au point I(1 ; 2), dans un repère orthonormé où l\'unité est 1 km. Elle couvre tout ce qui est à 5 km ou moins. Trois villages sont aux points A(4 ; 6), B(−1 ; −1) et C(6 ; 4).',
  'Les trois villages sont-ils tous couverts par l\'antenne ?', ['IA² = {0}', 'IB² = {1}', 'IC² = {2}', 'Les trois villages sont couverts : {3}'], [25, 13, 29, 'Non'], [
    E(PREMIER, ['Les distances IA, IB et IC'], 'On les comparera à 5 km.'),
    E('Calcule le carré de chaque distance', ['IA² = (4 − 1)² + (6 − 2)² = 9 + 16 = 25', 'IB² = (−1 − 1)² + (−1 − 2)² = 4 + 9 = 13', 'IC² = (6 − 1)² + (4 − 2)² = 25 + 4 = 29'], 'Différence des x au carré, plus celle des y.'),
    E('Calcule le carré du rayon', '5² = 25', 'On compare les carrés : pas besoin de racine.'),
    E('Compare', ['A : 25 = 25, couvert', 'B : 13 < 25, couvert', 'C : 29 > 25, trop loin'], 'Couvert : dans le cercle, ou sur le cercle.', dessin.repere(P, [], [], { cercle: [1, 2, 5] })),
    E(FIN, 'Non, le village C n\'est pas couvert')],
  ['IA² = 3² + 4² = 25, donc IA = 5 km.', 'IB² = (−2)² + (−3)² = 13. IC² = 5² + 2² = 29.', 'L\'antenne couvre 5 km, et 5² = 25.', 'A et B sont couverts, car 25 = 25 et 13 < 25. Mais 29 > 25 : C est trop loin.', 'Donc les trois villages ne sont pas tous couverts.']); };

export const engrais = () => situation('problemes',
  'Le champ de Mariam, à Houndé, est un rectangle. Son périmètre est de 260 m, et sa longueur mesure 30 m de plus que sa largeur. Pour cette culture, il faut 30 kg d\'engrais pour 1 000 m². Mariam a deux sacs de 50 kg.',
  'Mariam a-t-elle assez d\'engrais pour tout le champ ?', ['Largeur : {0} m', 'Longueur : {1} m', 'Engrais nécessaire : {2} kg', 'Mariam en a assez : {3}'], [50, 80, 120, 'Non'], [
    E(PREMIER, ['Les deux côtés, puis l\'aire du champ', 'Puis l\'engrais nécessaire'], 'On le comparera à l\'engrais de Mariam.'),
    E('Dis ce que tu cherches', ['x = largeur du champ', 'x + 30 = longueur du champ']),
    E('Écris l\'équation', '2(x + x + 30) = 260', 'Périmètre = 2 × (longueur + largeur).'),
    E('Résous l\'équation', ['2x + 30 = 130', '2x = 100, donc x = 50'], 'On divise d\'abord les deux côtés par 2.'),
    E('Calcule l\'aire du champ', ['Longueur : 50 + 30 = 80 m', 'Aire : 80 × 50 = 4 000 m²']),
    E('Calcule l\'engrais nécessaire', '4 000 / 1 000 × 30 = 120 kg', 'Il faut 30 kg pour 1 000 m².'),
    E('Compare', ['2 × 50 = 100 kg', '100 < 120'], 'Il lui manque 20 kg.', dessin.comparer(['Engrais de Mariam', 100, '100 kg'], ['Engrais nécessaire', 120, '120 kg'])),
    E(FIN, 'Non, Mariam n\'a pas assez d\'engrais')],
  ['Soit x la largeur. La longueur est x + 30.', '2(x + x + 30) = 260 donne 2x + 30 = 130, donc x = 50.', 'Le champ mesure 80 m sur 50 m. Son aire est 80 × 50 = 4 000 m².', 'Il faut 4 000 / 1 000 × 30 = 120 kg d\'engrais. Mariam en a 2 × 50 = 100 kg.', 'Donc Mariam n\'a pas assez d\'engrais.']);

export const tuyau = () => { const P = { P: [-2, 1], R: [4, 4], E: [10, 8] }; return situation('colineaires',
  'À Boulsa, on veut relier un puits, un réservoir et une école avec un tuyau. Sur un plan muni d\'un repère, le puits est au point P(−2 ; 1), le réservoir au point R(4 ; 4) et l\'école au point E(10 ; 8). Le plombier n\'a que des tuyaux droits, sans coude : les trois points doivent être sur une même droite.',
  'Un seul tuyau droit peut-il passer par les trois points ?', [`${vec('PR')} ( {0} ; {1} )`, `${vec('PE')} ( {2} ; {3} )`, 'Un seul tuyau droit suffit : {4}'], [6, 3, 12, 7, 'Non'], [
    E(PREMIER, 'Est-ce que P, R et E sont alignés ?', 'On compare deux vecteurs qui partent de P.', dessin.repere(P, [['P', 'R', ROUGE], ['P', 'E']])),
    E('Calcule le premier vecteur', ['x : 4 − (−2) = 6', 'y : 4 − 1 = 3', `${vec('PR')}(6 ; 3)`], 'Arrivée moins départ.'),
    E('Calcule le deuxième vecteur', ['x : 10 − (−2) = 12', 'y : 8 − 1 = 7', `${vec('PE')}(12 ; 7)`]),
    E('Fais les produits en croix', ['6 × 7 = 42', '3 × 12 = 36']),
    E('Compare', '42 > 36', 'Les produits sont différents : pas colinéaires.'),
    E(FIN, 'Non, un seul tuyau droit ne suffit pas')],
  [`${vec('PR')}(4 + 2 ; 4 − 1), donc ${vec('PR')}(6 ; 3).`, `${vec('PE')}(10 + 2 ; 8 − 1), donc ${vec('PE')}(12 ; 7).`, '6 × 7 = 42 et 3 × 12 = 36. Les produits sont différents.', 'Les vecteurs ne sont pas colinéaires, donc P, R et E ne sont pas alignés.', 'Donc un seul tuyau droit ne peut pas passer par les trois points.']); };
