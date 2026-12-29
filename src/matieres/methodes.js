// La méthode de chaque type d'exercice : toujours les mêmes étapes, dans le même ordre.
// Le cours affiche ces étapes et chaque correction les suit. tests/methodes.test.js refuse tout écart.
import { TEXTES } from '../maths/textes.js';
import { MATIERES } from './liste.js';
import { METHODES_FR } from '../fr/methodes.js';
import { METHODES_EN } from '../en/methodes.js';

const M = (quand, ...etapes) => ({ quand, etapes });

// Méthodes communes à plusieurs chapitres.
const CALCUL = ['Note ce que tu connais', 'Écris la formule', 'Isole ce que tu cherches', 'Remplace et calcule'];
const LECON = ['Trouve les mots importants', 'Rappelle-toi la leçon', 'Donne la réponse'];
const INDICE = ['Trouve l\'indice', 'Applique la règle', 'Donne la réponse'];
const PASSIF = ['Trouve le nouveau sujet', 'Regarde le temps du verbe', 'Écris la phrase'];
const PAROLES = ['Regarde le verbe du début', 'Choisis le mot de liaison', 'Change les personnes et les temps', 'Écris la phrase'];
const lecon = [M('Répondre à une question de cours', ...LECON)], indice = [M('Compléter ou choisir', ...INDICE)];

export const METHODES = {
  // Les leçons de trimestre1.js, trimestre2.js et trimestre3.js écrivent leurs étapes avec leur cours, dans textes.js.
  ...Object.fromEntries(Object.entries(TEXTES).map(([id, t]) => [id, t.methodes.map((m) => M(...m))])),
  // Mathématiques
  racines: [
    M('Simplifier une racine', 'Divise par 4, 9, 25 ou 49', 'Fais sortir chaque carré', 'Laisse le reste sous la racine', 'Multiplie ce qui est sorti'),
    M('Additionner deux racines', 'Simplifie la première racine', 'Simplifie la deuxième racine', 'Additionne les racines identiques', 'Écris la réponse'),
  ],
  denominateur: [
    M('Il y a une racine seule en bas', 'Choisis par quoi multiplier', 'Calcule en haut', 'Calcule en bas', 'Simplifie et réponds'),
    M('Il y a une racine et un nombre en bas', 'Trouve l\'expression conjuguée', 'Multiplie en haut et en bas', 'Calcule en bas', 'Simplifie avec le nombre du bas', 'Développe et réponds'),
    M('Encadrer une expression', 'Multiplie les trois parties', 'Calcule les bornes', 'Ajoute le même nombre partout', 'Écris la réponse'),
  ],
  'sommes-racines': [
    M('Additionner trois racines', 'Simplifie chaque racine', 'Multiplie par le nombre de devant', 'Additionne les racines identiques', 'Écris la réponse'),
  ],
  'developper-racines': [
    M('Multiplier deux racines', 'Multiplie les nombres de devant', 'Multiplie sous les racines', 'Simplifie la racine', 'Écris la réponse'),
    M('Développer un carré', 'Choisis la bonne identité', 'Calcule A²', 'Calcule 2AB', 'Calcule B²', 'Écris la réponse'),
    M('Mêmes nombres, signes différents', 'Reconnais la forme', 'Calcule A²', 'Calcule B²', 'Écris la réponse'),
    M('Deux parenthèses différentes', 'Fais les quatre produits', 'Réunis les nombres', 'Réunis les racines', 'Écris la réponse'),
  ],
  'comparer-racines': [
    M('Comparer deux nombres positifs', 'Calcule les deux carrés', 'Compare les deux carrés', 'Reviens aux nombres de départ'),
    M('Comparer deux nombres négatifs', 'Calcule les deux carrés', 'Compare les deux carrés', 'Reviens aux nombres de départ', 'Mets le signe − des deux côtés'),
    M('Encadrer une racine entre deux entiers', 'Cherche les carrés juste autour', 'Encadre le nombre sous la racine', 'Prends les trois racines'),
    M('La racine d\'un carré', 'Écris une valeur absolue', 'Compare les deux nombres', 'Trouve le signe entre les barres', 'Enlève les barres'),
  ],
  'carre-egal': [
    M('Le nombre est un carré parfait', 'Laisse x² tout seul', 'Regarde le signe du nombre', 'Prends la racine carrée', 'Écris les solutions'),
    M('Le nombre n\'est pas un carré parfait', 'Laisse x² tout seul', 'Regarde le signe du nombre', 'Simplifie la racine', 'Écris les solutions'),
    M('Compter les solutions', 'Laisse x² tout seul', 'Regarde le signe du nombre', 'Compte les solutions'),
  ],
  intervalles: [
    M('Une inégalité devient un intervalle', 'Lis les deux bornes', 'Regarde si chaque borne est prise', 'Écris l\'intervalle'),
    M('Un intervalle devient une inégalité', 'Lis les deux crochets', 'Choisis les deux signes', 'Écris l\'encadrement'),
    M('Il y a une expression au milieu', 'Laisse les x au milieu', 'Divise par le nombre devant x', 'Range du plus petit au plus grand', 'Écris l\'ensemble des solutions'),
    M('Trouver la partie commune', 'Dessine les deux intervalles', 'Trouve où la partie commune commence', 'Trouve où elle finit', 'Écris l\'intervalle'),
  ],
  encadrements: [
    M('Encadrer une somme', 'Écris les deux encadrements', 'Additionne à gauche', 'Additionne à droite', 'Écris la réponse'),
    M('Encadrer une différence', 'Encadre −y', 'Additionne à gauche', 'Additionne à droite', 'Écris la réponse'),
    M('Encadrer un produit', 'Vérifie que tout est positif', 'Multiplie à gauche', 'Multiplie à droite', 'Écris la réponse'),
  ],
  'sans-barres': [
    M('Calculer une distance', 'Écris la distance avec des barres', 'Calcule entre les barres', 'Enlève les barres'),
    M('Il y a seulement des barres', 'Cherche où l\'intérieur vaut 0', 'Trouve le signe de chaque côté', 'Côté positif : enlève les barres', 'Côté négatif : change tous les signes', 'Écris la réponse'),
    M('Il y a autre chose après les barres', 'Cherche où l\'intérieur vaut 0', 'Trouve le signe de chaque côté', 'Côté positif : enlève les barres', 'Côté négatif : change tous les signes', 'Ajoute le reste de l\'expression', 'Écris la réponse'),
  ],
  absolue: [
    M('Écrire un nombre sans les barres', 'Compare les deux nombres', 'Trouve le signe entre les barres', 'Enlève les barres'),
    M('Résoudre avec le signe =', 'Enlève les barres : deux cas', 'Résous le premier cas', 'Résous le deuxième cas', 'Écris les solutions'),
    M('Résoudre avec le signe ≤', 'Enlève les barres : un encadrement', 'Laisse les x au milieu', 'Divise par le nombre devant x', 'Écris l\'ensemble des solutions'),
  ],
  equations: [
    M('Résoudre une équation', 'Range : les x à gauche, les nombres à droite', 'Calcule chaque côté', 'Divise par le nombre devant x', 'Vérifie avec l\'énoncé'),
    M('Résoudre une inéquation', 'Range : les x à gauche, les nombres à droite', 'Calcule chaque côté', 'Divise par le nombre devant x', 'Écris l\'ensemble des solutions'),
  ],
  polynomes: [
    M('Développer un carré', 'Choisis la bonne identité', 'Calcule A²', 'Calcule 2AB', 'Calcule B²', 'Écris la réponse'),
    M('Factoriser', 'Reconnais la forme', 'Trouve A', 'Trouve B', 'Remplace A et B'),
  ],
  rationnelles: [
    M('Trouver les valeurs interdites', 'Rappelle-toi la règle', 'Écris le dénominateur égal à 0', 'Résous pour chaque parenthèse', 'Écris la réponse'),
    M('Simplifier f(x)', 'Factorise le haut', 'Remplace dans f(x)', 'Cherche le facteur commun', 'Simplifie et réponds'),
    M('Résoudre f(x) = 0', 'Trouve d\'abord les valeurs interdites', 'Écris le haut égal à 0', 'Résous pour chaque parenthèse', 'Enlève la valeur interdite', 'Écris la réponse'),
  ],
  systemes: [M('Trouver deux prix', 'Dis ce que tu cherches', 'Écris une équation pour chaque personne', 'Fabrique le même nombre de y', 'Soustrais les deux équations', 'Remplace x pour trouver y', 'Vérifie, puis réponds')],
  affines: [M('Trouver a et b', 'Regarde de combien x augmente', 'Regarde de combien f(x) change', 'Calcule a', 'Trouve b avec une valeur connue', 'Vérifie avec l\'autre valeur, puis réponds')],
  pythagore: [
    M('Calculer l\'hypoténuse', 'Repère l\'hypoténuse', 'Écris le théorème de Pythagore', 'Remplace par les nombres', 'Prends la racine carrée'),
    M('Calculer un petit côté', 'Repère l\'hypoténuse', 'Écris le théorème de Pythagore', 'Isole le côté cherché', 'Remplace par les nombres', 'Prends la racine carrée'),
  ],
  trigo: [
    M('Calculer un cosinus ou un sinus', 'Repère les trois côtés', 'Écris la formule', 'Remplace par les nombres', 'Calcule'),
    M('Calculer une longueur', 'Note ce que tu connais', 'Écris la formule', 'Isole ce que tu cherches', 'Remplace et calcule'),
    M('Passer du sinus au cosinus', 'Écris la formule à connaître', 'Remplace ce que tu connais', 'Isole le carré cherché', 'Prends la racine carrée'),
  ],
  thales: [M('Calculer une longueur', 'Vérifie les conditions', 'Écris les trois rapports égaux', 'Garde les deux rapports utiles', 'Fais le produit en croix', 'Calcule et réponds')],
  angles: [
    M('Calculer un angle inscrit', 'Regarde les sommets', 'Vérifie l\'arc', 'Écris la règle', 'Calcule'),
    M('Calculer un angle au centre', 'Regarde les sommets', 'Vérifie l\'arc', 'Écris la règle', 'Calcule'),
    M('Il y a un diamètre', 'Utilise le diamètre', 'Additionne les trois angles', 'Remplace ce que tu connais', 'Calcule'),
  ],
  solides: [
    M('Calculer un volume', 'Écris la formule', 'Calcule l\'aire de la base', 'Remplace dans la formule', 'Écris la réponse'),
    M('Le solide est coupé', 'Compare les hauteurs', 'Choisis la règle pour les volumes', 'Calcule le petit volume', 'Calcule ce qui reste'),
  ],
  repere: [M('Calculer un vecteur et une distance', 'Calcule la première coordonnée du vecteur', 'Calcule la deuxième coordonnée', 'Mets les deux coordonnées au carré', 'Additionne, puis prends la racine')],
  droites: [
    M('On donne deux points', 'Calcule la différence des y', 'Calcule la différence des x', 'Calcule le coefficient directeur', 'Trouve b avec le point A', 'Vérifie avec B, puis réponds'),
    M('Droite parallèle ou perpendiculaire', 'Lis le coefficient directeur de (D)', 'Trouve celui de (L)', 'Trouve b avec le point A', 'Écris la réponse'),
    M('Passer à y = ax + b', 'Garde les y à gauche', 'Divise par le nombre devant y', 'Écris la réponse'),
  ],
  cercle: [
    M('Montrer qu\'un triangle est rectangle', 'Calcule AB²', 'Calcule AC²', 'Calcule BC²', 'Cherche le plus grand', 'Additionne les deux autres'),
    M('Trouver le cercle circonscrit', 'Trouve l\'hypoténuse', 'Rappelle-toi la règle', 'Calcule le centre I', 'Calcule le diamètre', 'Divise par 2 pour avoir le rayon'),
  ],
  stats: [M('Calculer une moyenne et un pourcentage', 'Multiplie chaque note par son effectif', 'Additionne', 'Divise par le nombre d\'élèves', 'Compte ceux qui ont au moins 10', 'Transforme en pourcentage')],
  classes: [
    M('Calculer une moyenne', 'Trouve le centre de chaque classe', 'Multiplie chaque centre par son effectif', 'Additionne', 'Divise par le nombre d\'élèves'),
    M('Trouver la classe modale et un pourcentage', 'Cherche le plus grand rectangle', 'Lis sa classe', 'Compte à partir de 20 minutes', 'Transforme en pourcentage'),
  ],
  // Physique-chimie (physique.js, mecanique.js, chimie.js)
  'pc-poids': [M('Calculer un poids ou une masse', ...CALCUL)],
  'pc-travail': [M('Calculer un travail ou une puissance', ...CALCUL)],
  'pc-ohm': [M('Calculer U, R ou I', ...CALCUL)],
  'pc-associations': [
    M('Calculer la résistance équivalente', 'Reconnais le montage', 'Écris la formule', 'Remplace et calcule'),
    M('Trouver ensuite l\'intensité', 'Reconnais le montage', 'Calcule la résistance équivalente', 'Isole ce que tu cherches', 'Remplace et calcule'),
  ],
  'pc-energie': [
    M('Calculer une puissance ou une énergie', ...CALCUL),
    M('Calculer un prix à payer', 'Calcule la puissance de toutes les lampes', 'Calcule la durée totale', 'Calcule l\'énergie', 'Calcule le prix'),
  ],
  'pc-lentilles': [M('Calculer C, f ou G', ...CALCUL)],
  'pc-chimie': [M('Équilibrer une équation', 'Compte les atomes au départ', 'Équilibre un élément à la fois', 'Écris l\'équation', 'Vérifie en recomptant')],
  'pc-poulies': [M('Calculer une force', ...CALCUL)],
  'pc-mecanique': [M('Calculer une énergie', ...CALCUL)],
  'pc-rendement': [M('Calculer un rendement ou une énergie', ...CALCUL)],
  'pc-moteur': lecon,
  'pc-circuits': [M('Calculer une intensité ou une tension', ...CALCUL)],
  'pc-chaleur': [M('Calculer une quantité de chaleur', ...CALCUL)],
  'pc-lumiere': [...lecon, M('Calculer un angle avec un miroir', 'Trace la normale', 'Calcule l\'angle d\'incidence', 'Écris la loi de la réflexion', 'Donne la réponse')],
  'pc-air': [...lecon, M('Calculer un volume d\'air', 'Partage l\'air en cinq parts', 'Calcule le volume cherché', 'Vérifie ou termine')],
  'pc-ions': [...lecon, M('Rendre une solution neutre', 'Lis la charge de chaque ion', 'Cherche le même total', 'Trouve les deux nombres', 'Vérifie et réponds')],
  'pc-electrolyse': [...lecon, M('On donne la masse : trouver l\'épaisseur', 'Note ce que tu connais', 'Calcule le volume', 'Calcule l\'épaisseur'), M('On donne l\'épaisseur : trouver la masse', 'Note ce que tu connais', 'Calcule le volume', 'Calcule la masse')],
  'pc-eau': [...lecon, M('Électrolyse : trouver un volume de gaz', 'Écris l\'équation', 'Compare les deux gaz', 'Calcule et réponds'), M('Synthèse : trouver le gaz qui reste', 'Écris l\'équation', 'Cherche le gaz en trop', 'Calcule ce qui est utilisé', 'Calcule ce qui reste')],
  'pc-alcanes': [...lecon, M('Trouver la formule d\'un alcane', 'Écris la formule générale', 'Écris l\'égalité', 'Calcule n', 'Écris la formule et le nom'), M('Trouver le volume d\'air d\'une combustion', 'Équilibre l\'équation', 'Compare les deux gaz', 'Calcule le volume de dioxygène', 'Calcule le volume d\'air')],
  'pc-oxydation': [...lecon, M('Trouver l\'oxydant ou le réducteur', 'Cherche qui perd des atomes O', 'Cherche qui gagne des atomes O', 'Donne la réponse'), M('Calculer des masses', 'Range les masses dans un tableau', 'Calcule la première masse', 'Calcule la deuxième masse')],
  // SVT
  ...Object.fromEntries(MATIERES.find((m) => m.id === 'svt').chapitres.map((c) => [c.id, lecon])),
  'svt-reproduction': [...lecon, M('Trouver le jour de l\'ovulation', 'Note la durée du cycle', 'Retire 14 jours', 'Écris la réponse')],
  // Histoire-géographie
  ...Object.fromEntries(MATIERES.find((m) => m.id === 'hg').chapitres.map((c) => [c.id, lecon])),
  'hg-population': [M('Calculer une densité ou un taux', ...CALCUL)],
  'hg-echelle': [M('Utiliser l\'échelle d\'une carte', 'Cherche ce que représente 1 cm', 'Fais le calcul', 'Écris la réponse')],
  // Français
  ...METHODES_FR,
  'fr-participe': [M('Accorder un participe passé', 'Cherche l\'auxiliaire', 'Cherche le mot qui commande l\'accord', 'Accorde et écris')],
  'fr-voix': [M('Changer de voix', ...PASSIF), M('Reconnaître la voix', ...INDICE)],
  'fr-discours': [M('Changer de discours', ...PAROLES), M('Reconnaître le discours', ...INDICE)],
  'fr-propositions': indice, 'fr-figures': [M('Reconnaître une figure de style', ...INDICE)],
  'fr-conjugaison': [M('Conjuguer un verbe', 'Cherche ce qui commande le temps', 'Trouve le radical et la terminaison', 'Écris le verbe'), M('Reconnaître un mode ou une valeur', ...INDICE)],
  // Anglais
  ...METHODES_EN,
  'en-present': indice, 'en-conditionals': indice, 'en-comparatives': indice,
  'en-passive': [M('Changer de voix', ...PASSIF), M('Compléter ou choisir', ...INDICE)],
  'en-reported': [M('Rapporter des paroles', ...PAROLES), M('Compléter ou choisir', ...INDICE)],
};
