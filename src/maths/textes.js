// Les textes des leçons de trimestre1.js, trimestre2.js et trimestre3.js : cours, méthodes, et ce que dit le prof.
// methodes : [quand l'utiliser, étape 1, étape 2…]. Les étapes sont exactement les titres écrits par les générateurs.
// retiens : ce que le prof répète à la fin, selon les étapes de l'exercice. DIRE : sa phrase au début de chaque étape.
// Contenu à faire relire par le professeur de maths.
const V = (x) => `<span class="vec">${x}</span>`, rt = (x) => `<span class="rac">√<span class="r">${x}</span></span>`;

export const TEXTES = {
  // 1er trimestre
  'vecteurs-chasles': {
    cours: {
      idee: 'Un vecteur, c\'est un trajet. Aller de A à B, puis de B à C, c\'est aller de A à C.',
      regles: [`Relation de Chasles : ${V('AB')} + ${V('BC')} = ${V('AC')}`, `Vecteur opposé : −${V('AB')} = ${V('BA')}`, `Vecteur nul : ${V('AA')} = ${V('0')}`, `ABCD est un parallélogramme : ${V('AB')} = ${V('DC')} et ${V('AB')} + ${V('AD')} = ${V('AC')}`],
      exemple: [`Simplifie ${V('AB')} − ${V('CB')}.`, `−${V('CB')} = ${V('BC')}`, `${V('AB')} + ${V('BC')} = ${V('AC')}`],
      pieges: [`Dans le parallélogramme ABCD, ${V('AB')} = ${V('DC')}, et pas ${V('CD')}.`, 'Pour utiliser Chasles, la lettre du milieu doit être la même.', 'Oublier d\'échanger les lettres quand il y a un signe −.'],
    },
    methodes: [['Simplifier une somme de vecteurs', 'Enlève les signes −', 'Range les vecteurs bout à bout', 'Garde la première et la dernière lettre'], ['Trouver un vecteur égal', 'Fais la figure', 'Cherche le côté parallèle', 'Respecte le sens'], ['Additionner deux vecteurs qui partent du même point', 'Fais la figure', 'Remplace un des vecteurs', 'Mets-les bout à bout']],
    retiens: [[/bout à bout$/, 'on met les vecteurs bout à bout, et on garde le départ et l\'arrivée'], [/sens/, 'deux vecteurs égaux ont la même direction, le même sens et la même longueur']],
  },
  'vecteurs-calcul': {
    cours: {
      idee: 'Avec les coordonnées, on calcule sur les vecteurs comme sur les nombres : les x d\'un côté, les y de l\'autre.',
      regles: [`${V('AB')} a pour coordonnées (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>)`, 'Multiplier un vecteur par k : on multiplie x et y par k.', 'Additionner deux vecteurs : on additionne les x, puis les y.'],
      exemple: [`${V('u')}(2 ; 1) et ${V('v')}(3 ; −4). Calcule 2${V('u')} + ${V('v')}.`, `2${V('u')} a pour coordonnées (4 ; 2)`, 'x : 4 + 3 = 7', 'y : 2 − 4 = −2', `2${V('u')} + ${V('v')} a pour coordonnées (7 ; −2)`],
      pieges: ['Multiplier x, et oublier y.', 'Pour un vecteur, c\'est arrivée moins départ.', 'Un nombre négatif se met entre parenthèses.'],
    },
    methodes: [['Calculer une somme de vecteurs', 'Multiplie les coordonnées de u', 'Multiplie les coordonnées de v', 'Additionne les x, puis les y', 'Écris la réponse'], ['Trouver un point avec un vecteur', 'Calcule les coordonnées de AB', 'Multiplie par le nombre de devant', 'Ajoute les coordonnées de A', 'Écris la réponse']],
    retiens: [[/Additionne/, 'les x avec les x, les y avec les y'], [/Ajoute/, 'on part du point, et on ajoute le vecteur']],
  },
  colineaires: {
    cours: {
      idee: 'Deux vecteurs sont colinéaires quand ils ont la même direction. Leurs coordonnées sont alors proportionnelles.',
      regles: [`${V('u')}(x ; y) et ${V('v')}(x' ; y') sont colinéaires si x × y' = y × x'.`, `A, B et C sont alignés si ${V('AB')} et ${V('AC')} sont colinéaires.`, `(AB) et (CD) sont parallèles si ${V('AB')} et ${V('CD')} sont colinéaires.`],
      exemple: [`${V('u')}(2 ; 3) et ${V('v')}(4 ; 6) sont-ils colinéaires ?`, '2 × 6 = 12', '3 × 4 = 12', 'Les deux produits sont égaux : ils sont colinéaires.'],
      pieges: ['Multiplier x par x\' : il faut croiser.', 'Colinéaires ne veut pas dire égaux.', 'Pour des points alignés, les deux vecteurs partent du même point.'],
    },
    methodes: [['Deux vecteurs sont-ils colinéaires ?', 'Multiplie en croix', 'Compare les deux produits', 'Conclus'], ['Trouver la coordonnée qui manque', 'Écris la condition', 'Calcule le produit connu', 'Divise pour trouver m'], ['Trois points sont-ils alignés ?', 'Calcule les coordonnées de AB', 'Calcule les coordonnées de AC', 'Multiplie en croix', 'Compare les deux produits', 'Conclus']],
    paroles: { 'Écris la condition': 'Pour des vecteurs colinéaires, les deux produits en croix sont égaux.' },
    retiens: [[/coordonnées/, 'trois points alignés, ce sont deux vecteurs colinéaires'], [/./, 'colinéaires, les produits en croix sont égaux']],
  },
  'equations-fractions': {
    cours: {
      idee: 'On n\'aime pas les fractions dans une équation. On multiplie tout par un nombre bien choisi, et elles disparaissent.',
      regles: ['On cherche un nombre divisible par tous les dénominateurs.', 'On multiplie chaque terme par ce nombre, à gauche et à droite.', 'Ensuite, c\'est une équation ordinaire.', 'Dans une inéquation, diviser par un nombre négatif inverse l\'ordre.'],
      exemple: ['Résous x / 2 + x / 3 = 5.', 'On multiplie tout par 6 : 3x + 2x = 30', '5x = 30', 'x = 6'],
      pieges: ['Oublier de multiplier le nombre de droite.', 'Un signe − devant une fraction change tous les signes du haut.', 'Oublier d\'inverser l\'ordre quand on divise par un nombre négatif.'],
    },
    methodes: [['Équation avec x sur un nombre', 'Cherche un dénominateur commun', 'Multiplie tout par ce nombre', 'Réduis chaque côté', 'Divise par le nombre devant x', 'Écris la réponse'], ['Équation avec des parenthèses en haut', 'Cherche un dénominateur commun', 'Multiplie tout par ce nombre', 'Développe', 'Range et réduis', 'Divise par le nombre devant x'], ['Inéquation avec des fractions', 'Cherche un dénominateur commun', 'Multiplie tout par ce nombre', 'Réduis chaque côté', 'Divise par le nombre devant x', 'Écris l\'ensemble des solutions']],
    retiens: [[/ensemble/, 'diviser par un nombre négatif change l\'ordre'], [/./, 'on multiplie tout, même le nombre de droite']],
  },
  'equations-produit': {
    cours: {
      idee: 'Quand un produit vaut 0, un de ses facteurs vaut 0. Une équation difficile devient alors deux équations faciles.',
      regles: ['A × B = 0 donne A = 0 ou B = 0.', 'A² = k², avec k positif, donne A = k ou A = −k.', 'ax² + bx = x(ax + b) : on met x en facteur.'],
      exemple: ['Résous (x − 3)(2x + 8) = 0.', 'x − 3 = 0 donne x = 3', '2x + 8 = 0 donne x = −4', 'S = {−4 ; 3}'],
      pieges: ['Développer le produit : on perd la solution facile.', 'Diviser par x : on perd la solution 0.', 'Oublier −k quand on a un carré.'],
    },
    methodes: [['Un produit égal à 0', 'Rappelle-toi la règle', 'Résous la première équation', 'Résous la deuxième équation', 'Écris les solutions'], ['Un carré égal à un nombre', 'Écris les deux cas', 'Résous la première équation', 'Résous la deuxième équation', 'Écris les solutions'], ['Des x² et des x, sans nombre seul', 'Mets x en facteur', 'Rappelle-toi la règle', 'Résous la première équation', 'Résous la deuxième équation', 'Écris les solutions']],
    paroles: { 'Rappelle-toi la règle': 'On a un produit égal à 0. C\'est une très bonne nouvelle.' },
    retiens: [[/facteur/, 'on ne divise jamais par x, on met x en facteur'], [/cas/, 'un carré donne deux cas, plus et moins'], [/./, 'un produit est nul quand un de ses facteurs est nul']],
  },
  problemes: {
    cours: {
      idee: 'Un problème, c\'est une équation cachée dans une phrase. On appelle x ce qu\'on cherche, puis on traduit.',
      regles: ['« De plus que » : on ajoute.', '« Au maximum », « ne pas dépasser » : ≤', '« Moins cher que » : &lt;', 'On finit par une phrase, avec l\'unité.'],
      exemple: ['Un taxi demande 300 F, puis 100 F par km. J\'ai 1 000 F. Combien de km ?', '300 + 100x ≤ 1 000', '100x ≤ 700', 'x ≤ 7', 'Je peux faire 7 km au maximum.'],
      pieges: ['Oublier de dire ce que représente x.', 'S\'arrêter à x, sans répondre à la question.', 'Garder un nombre à virgule pour des objets entiers.'],
    },
    methodes: [['Traduire un problème', 'Choisis l\'inconnue', 'Traduis la phrase', 'Résous', 'Réponds par une phrase']],
    retiens: [[/./, 'on choisit x, on traduit, on résout, et on répond par une phrase']],
  },
  'relations-metriques': {
    cours: {
      idee: 'Dans un triangle rectangle, la hauteur qui part de l\'angle droit donne trois formules très rapides.',
      regles: ['ABC est rectangle en A, et [AH] est la hauteur.', 'BC × AH = AB × AC', 'AB² = BH × BC et AC² = CH × BC', 'AH² = BH × CH'],
      exemple: ['AB = 6 cm, AC = 8 cm, BC = 10 cm. Calcule AH.', '10 × AH = 6 × 8', '10 × AH = 48', 'AH = 4,8 cm'],
      pieges: ['Ces formules marchent seulement si l\'angle A est droit.', 'AH² = BH × CH : n\'oublie pas la racine carrée à la fin.', 'BH est un morceau de l\'hypoténuse, pas l\'hypoténuse entière.'],
    },
    methodes: [['Trouver une longueur en divisant', 'Repère ce que tu connais', 'Choisis la formule', 'Remplace par les nombres', 'Calcule et réponds'], ['Trouver une longueur avec un carré', 'Repère ce que tu connais', 'Choisis la formule', 'Remplace par les nombres', 'Prends la racine carrée']],
    paroles: { 'Choisis la formule': 'Il y a trois formules avec la hauteur. Je prends celle où je connais tout, sauf une longueur.' },
    retiens: [[/racine/, 'la formule donne un carré, alors on finit par la racine'], [/./, 'hypoténuse fois hauteur, c\'est le produit des deux autres côtés, et un côté au carré, c\'est son morceau fois l\'hypoténuse']],
  },
  'pythagore-reciproque': {
    cours: {
      idee: 'Pythagore marche dans les deux sens. Si l\'égalité est vraie, alors le triangle est rectangle.',
      regles: ['On compare le carré du plus long côté avec la somme des deux autres carrés.', 'C\'est égal : le triangle est rectangle, en face du plus long côté.', `Diagonale d'un carré de côté a : a${rt(2)}`, `Hauteur d'un triangle équilatéral de côté a : a${rt(3)}/2`],
      exemple: ['AB = 3 cm, AC = 4 cm, BC = 5 cm. Le triangle est-il rectangle ?', 'BC² = 25', 'AB² + AC² = 9 + 16 = 25', 'C\'est égal : ABC est rectangle en A.'],
      pieges: ['Commencer par un petit côté.', 'Comparer les longueurs au lieu de leurs carrés.', 'Dans le triangle équilatéral, prendre le côté entier au lieu de la moitié.'],
    },
    methodes: [['Un triangle est-il rectangle ?', 'Repère le plus long côté', 'Calcule son carré', 'Additionne les deux autres carrés', 'Compare, puis conclus'], ['Diagonale d\'un carré, hauteur d\'un triangle équilatéral', 'Trouve le triangle rectangle', 'Écris le théorème de Pythagore', 'Remplace par les nombres', 'Simplifie la racine']],
    paroles: { 'Compare, puis conclus': 'Je compare les deux résultats.' },
    retiens: [[/plus long/, 'on commence toujours par le plus long côté'], [/./, 'on cherche d\'abord un triangle rectangle caché dans la figure']],
  },
  projection: {
    cours: {
      idee: 'Projeter un point, c\'est descendre tout droit sur la droite, comme une mangue qui tombe sur le sol.',
      regles: ['H est le projeté orthogonal de M sur (D) : H est sur (D), et (MH) est perpendiculaire à (D).', 'La distance de M à (D) est la longueur MH.', 'Longueur projetée = longueur × rapport de projection.', 'Le rapport est le cosinus de l\'angle des deux droites. Il va de 0 à 1.'],
      exemple: ['AB = 10 cm et le rapport est 0,6. Calcule HK.', 'HK = AB × rapport', 'HK = 10 × 0,6 = 6 cm'],
      pieges: ['Une projection n\'est jamais plus longue que le segment.', 'La distance à une droite se mesure avec un angle droit.', 'Pour retrouver AB, on divise, on ne multiplie pas.'],
    },
    methodes: [['Utiliser le rapport de projection', 'Note ce que tu connais', 'Écris la formule', 'Isole ce que tu cherches', 'Remplace et calcule'], ['Distance d\'un point à une droite', 'Trouve la bonne longueur', 'Écris le théorème de Pythagore', 'Remplace par les nombres', 'Prends la racine carrée']],
    retiens: [[/bonne longueur/, 'la distance à une droite, c\'est le chemin perpendiculaire'], [/./, 'longueur projetée, égale longueur fois rapport']],
  },

  // 2e trimestre
  'reduire-ordonner': {
    cours: {
      idee: 'Réduire, c\'est mettre ensemble ce qui se ressemble, comme on range les mangues avec les mangues.',
      regles: ['Les x² avec les x², les x avec les x, les nombres avec les nombres.', '(a + b)(c + d) = ac + ad + bc + bd', 'Ordonner : la plus grande puissance de x d\'abord.', 'P(2) : on remplace x par 2.'],
      exemple: ['Développe (x + 2)(3x − 1).', '3x² − x + 6x − 2', '3x² + 5x − 2'],
      pieges: ['Additionner un x² et un x.', 'Oublier un des quatre produits.', '(−3)² = 9, et pas −9.'],
    },
    methodes: [['Réduire et ordonner', 'Regroupe les x²', 'Regroupe les x', 'Regroupe les nombres', 'Écris dans l\'ordre'], ['Développer deux parenthèses', 'Fais les quatre produits', 'Regroupe les x', 'Écris dans l\'ordre'], ['Calculer une valeur', 'Remplace x par le nombre', 'Calcule le carré', 'Calcule les produits', 'Additionne et réponds']],
    retiens: [[/quatre/, 'quatre produits, puis on réduit'], [/Remplace/, 'un nombre négatif se met entre parenthèses'], [/./, 'on n\'additionne que ce qui se ressemble']],
  },
  factoriser: {
    cours: {
      idee: 'Factoriser, c\'est le contraire de développer : on transforme une somme en produit.',
      regles: ['ka + kb = k(a + b)', 'A² + 2AB + B² = (A + B)²', 'A² − 2AB + B² = (A − B)²', 'A² − B² = (A − B)(A + B)'],
      exemple: ['Factorise (x + 1)(x + 4) − (x + 1)(3x − 2).', '(x + 1)[(x + 4) − (3x − 2)]', '(x + 1)(x + 4 − 3x + 2)', '(x + 1)(−2x + 6)'],
      pieges: ['Oublier de changer tous les signes après un −.', 'S\'arrêter avant d\'avoir sorti le plus grand facteur.', 'A² + B² ne se factorise pas.'],
    },
    methodes: [['Une parenthèse se répète', 'Trouve le facteur commun', 'Mets-le devant', 'Réduis le crochet', 'Écris la réponse'], ['Un nombre et x en commun', 'Trouve le facteur commun', 'Mets-le devant', 'Écris la réponse'], ['Trois termes : un carré parfait', 'Reconnais la forme', 'Trouve A et B', 'Vérifie 2AB', 'Écris la réponse'], ['Un carré moins un carré', 'Reconnais la forme', 'Trouve A et B', 'Remplace A et B', 'Écris la réponse']],
    paroles: { 'Reconnais la forme': 'Je ne vois pas de facteur commun. Alors je pense aux identités remarquables.' },
    retiens: [[/commun/, 'on cherche toujours d\'abord un facteur commun'], [/./, 'sans facteur commun, on pense aux identités remarquables']],
  },
  'thales-papillon': {
    cours: {
      idee: 'Deux droites qui se croisent, coupées par deux parallèles, dessinent un papillon. Thalès marche encore.',
      regles: ['(BM) et (CN) se coupent en A, et (MN) est parallèle à (BC).', 'AM/AB = AN/AC = MN/BC', 'Les longueurs d\'un triangle sont en haut, celles de l\'autre en bas.'],
      exemple: ['AM = 2 cm, AB = 6 cm, BC = 9 cm. Calcule MN.', '2/6 = MN/9', 'MN = 2 × 9 / 6 = 3 cm'],
      pieges: ['Mélanger les deux triangles dans une fraction.', 'Dans chaque rapport, les longueurs partent de A.', 'Oublier d\'écrire que les droites sont parallèles.'],
    },
    methodes: [['Calculer une longueur dans un papillon', 'Vérifie les conditions', 'Écris les trois rapports égaux', 'Garde les deux rapports utiles', 'Fais le produit en croix', 'Calcule et réponds']],
    paroles: { 'Vérifie les conditions': 'Je regarde la figure. On dirait un papillon. Je vérifie que j\'ai le droit d\'utiliser Thalès.' },
    retiens: [[/./, 'un triangle en haut, l\'autre triangle en bas']],
  },
  'thales-reciproque': {
    cours: {
      idee: 'Si les deux rapports sont égaux et si les points sont dans le même ordre, alors les droites sont parallèles.',
      regles: ['On calcule AM/AB, puis AN/AC.', 'Rapports égaux et points dans le même ordre : (MN) est parallèle à (BC).', 'Rapports différents : les droites ne sont pas parallèles.'],
      exemple: ['AM = 2, AB = 6, AN = 3, AC = 9. (MN) et (BC) sont-elles parallèles ?', 'AM/AB = 2/6 = 1/3', 'AN/AC = 3/9 = 1/3', 'C\'est égal : elles sont parallèles.'],
      pieges: ['Utiliser les parallèles dans le calcul : c\'est ce qu\'on veut prouver.', 'Comparer des fractions sans les simplifier.', 'Oublier l\'ordre des points.'],
    },
    methodes: [['Prouver que deux droites sont parallèles', 'Vérifie l\'ordre des points', 'Calcule le premier rapport', 'Calcule le deuxième rapport', 'Compare, puis conclus']],
    paroles: { 'Compare, puis conclus': 'Je compare les deux fractions simplifiées.' },
    retiens: [[/./, 'rapports égaux, droites parallèles']],
  },
  'partage-segment': {
    cours: {
      idee: 'Pour placer un point aux 3/5 d\'un segment, on coupe le segment en 5 parts égales, et on en prend 3.',
      regles: ['Le bas de la fraction donne le nombre de parts.', 'Le haut dit combien on en prend.', 'Sur la feuille : on reporte des longueurs égales au compas sur une demi-droite, puis on trace des parallèles.'],
      exemple: ['AB = 10 cm et AM = 3/5 de AB. Calcule AM.', 'Une part : 10 / 5 = 2 cm', 'AM = 3 × 2 = 6 cm'],
      pieges: ['Diviser par le haut de la fraction quand on connaît AB.', 'Oublier que MB, c\'est ce qui reste.'],
    },
    methodes: [['Placer un point sur un segment', 'Partage le segment', 'Place le point M', 'Calcule une part', 'Calcule et réponds']],
    retiens: [[/./, 'on trouve toujours d\'abord une part']],
  },
  orthogonaux: {
    cours: {
      idee: 'Dans un repère orthonormé, un petit calcul suffit pour savoir si un angle est droit.',
      regles: [`${V('u')}(x ; y) et ${V('v')}(x' ; y') sont orthogonaux si x × x' + y × y' = 0.`, `(AB) et (AC) sont perpendiculaires si ${V('AB')} et ${V('AC')} sont orthogonaux.`],
      exemple: [`${V('u')}(3 ; 2) et ${V('v')}(−4 ; 6) sont-ils orthogonaux ?`, '3 × (−4) = −12', '2 × 6 = 12', '−12 + 12 = 0', 'La somme est 0 : ils sont orthogonaux.'],
      pieges: ['Croiser les produits : ça, c\'est pour les vecteurs colinéaires.', 'Oublier un signe −.', 'Le repère doit être orthonormé.'],
    },
    methodes: [['Deux vecteurs sont-ils orthogonaux ?', 'Multiplie les x, puis les y', 'Additionne les deux produits', 'Conclus'], ['Trouver la coordonnée qui manque', 'Écris la condition', 'Range et réduis', 'Divise pour trouver m'], ['Deux droites sont-elles perpendiculaires ?', 'Calcule les coordonnées de AB', 'Calcule les coordonnées de AC', 'Multiplie les x, puis les y', 'Additionne les deux produits', 'Conclus']],
    paroles: { 'Écris la condition': 'Pour des vecteurs orthogonaux, la somme des deux produits vaut 0.' },
    retiens: [[/./, 'orthogonaux, la somme des produits vaut 0']],
  },
  quadrilatere: {
    cours: {
      idee: 'Avec les coordonnées, on prouve la nature d\'une figure sans la mesurer.',
      regles: ['Milieu de [AB] : la moyenne des x, puis la moyenne des y.', `ABCD est un parallélogramme si ${V('AB')} = ${V('DC')}.`, 'Parallélogramme avec un angle droit : rectangle.', 'Parallélogramme avec deux côtés qui se suivent égaux : losange.', 'Les deux à la fois : carré.'],
      exemple: ['A(1 ; 2) et B(5 ; −4). Calcule le milieu I.', 'x : (1 + 5) / 2 = 3', 'y : (2 − 4) / 2 = −1', 'I(3 ; −1)'],
      pieges: ['Soustraire au lieu d\'additionner pour un milieu.', `Écrire ${V('AB')} = ${V('CD')} : c'est ${V('DC')}.`, 'Répondre « rectangle » quand c\'est un carré.'],
    },
    methodes: [['Calculer un milieu', 'Calcule le x du milieu', 'Calcule le y du milieu', 'Écris la réponse'], ['Trouver le quatrième sommet', 'Traduis avec des vecteurs', 'Calcule les coordonnées de AB', 'Trouve les coordonnées de D', 'Écris la réponse'], ['Trouver la nature d\'un parallélogramme', 'Compare deux côtés qui se suivent', 'Cherche un angle droit', 'Conclus']],
    retiens: [[/milieu/, 'un milieu, c\'est une moyenne'], [/Traduis/, 'dans le parallélogramme, le vecteur A B est égal au vecteur D C'], [/./, 'on regarde les côtés, puis l\'angle droit']],
  },
  'droites-points': {
    cours: {
      idee: 'L\'équation d\'une droite est un test. Un point est sur la droite si ses coordonnées vérifient l\'équation.',
      regles: ['A est sur (D) si son y est égal à a × x + b.', 'y = ax + b : (1 ; a) est un vecteur directeur.', 'ax + by + c = 0 : (−b ; a) est un vecteur directeur.', 'Avec un vecteur directeur (p ; q), le coefficient directeur est q/p.'],
      exemple: ['A(2 ; 5) est-il sur la droite y = 3x − 1 ?', '3 × 2 − 1 = 5', 'C\'est bien le y de A : A est sur la droite.'],
      pieges: ['Échanger x et y du point.', 'Oublier le signe − dans (−b ; a).', 'Diviser x par y au lieu de y par x.'],
    },
    methodes: [['Un point est-il sur la droite ?', 'Prends le x du point', 'Calcule y avec l\'équation', 'Compare avec le y du point', 'Conclus'], ['Trouver un vecteur directeur', 'Lis les deux nombres', 'Écris un vecteur directeur', 'Ramène x à 1'], ['Équation avec un point et un vecteur', 'Calcule le coefficient directeur', 'Trouve b avec le point A', 'Écris la réponse']],
    paroles: { 'Trouve b avec le point @': 'Il manque b. Je mets les coordonnées de A dans l\'équation.' },
    retiens: [[/Compare/, 'on remplace x, et on compare avec y'], [/Ramène/, 'avec a x plus b y plus c égale 0, le vecteur directeur est moins b, et a'], [/./, 'on trouve d\'abord a, ensuite b']],
  },
  'droites-tracer': {
    cours: {
      idee: 'Deux points suffisent pour tracer une droite. Et sur un dessin, a et b se lisent directement.',
      regles: ['Pour tracer : on choisit deux valeurs de x, et on calcule y.', 'b se lit sur l\'axe vertical, quand x = 0.', 'a : quand on avance de 1 à droite, on monte ou on descend de a.', 'a positif : la droite monte. a négatif : elle descend.'],
      exemple: ['Trace y = 2x − 1.', 'x = 0 donne y = −1', 'x = 2 donne y = 2 × 2 − 1 = 3', 'La droite passe par A(0 ; −1) et B(2 ; 3).'],
      pieges: ['Placer y avant x.', 'Échanger a et b.', 'Oublier le signe − quand la droite descend.'],
    },
    methodes: [['Tracer une droite', 'Calcule un premier point', 'Calcule un deuxième point', 'Place les deux points', 'Trace la droite'], ['Lire une équation sur un dessin', 'Lis b sur l\'axe vertical', 'Avance d\'un carreau à droite', 'Compte de combien on monte', 'Écris la réponse']],
    retiens: [[/Lis/, 'b se lit sur l\'axe vertical, et a, c\'est de combien on monte'], [/./, 'deux points suffisent pour tracer une droite']],
  },
  'angles-figures': {
    cours: {
      idee: 'Un cercle cache souvent un triangle isocèle ou deux angles qui se complètent.',
      regles: ['Quatre points sur un cercle : deux angles opposés font 180°.', 'Deux rayons forment un triangle isocèle.', 'Angle au centre = 2 × angle inscrit, pour le même arc.', 'Dans un triangle, les trois angles font 180°.'],
      exemple: ['O est le centre, et AOB = 100°. Calcule OAB.', 'OA = OB : le triangle est isocèle.', '180 − 100 = 80', 'OAB = 80 / 2 = 40°'],
      pieges: ['Croire que deux angles opposés sont égaux : leur somme fait 180°.', 'Oublier de diviser par 2 dans le triangle isocèle.', 'Doubler l\'angle au centre au lieu de l\'angle inscrit.'],
    },
    methodes: [['Quatre points sur un cercle', 'Regarde les deux angles', 'Écris la règle', 'Calcule'], ['Un triangle avec deux rayons', 'Regarde les deux rayons', 'Additionne les trois angles', 'Divise par 2'], ['Un triangle, puis l\'angle au centre', 'Additionne les trois angles', 'Calcule l\'angle inscrit', 'Écris la règle', 'Calcule']],
    retiens: [[/rayons/, 'deux rayons, c\'est un triangle isocèle'], [/Regarde/, 'quatre points sur un cercle, les angles opposés font 180'], [/./, 'l\'angle au centre est le double de l\'angle inscrit']],
  },
  'trigo-cotes': {
    cours: {
      idee: 'Trois formules, trois côtés. On choisit la formule qui contient ce qu\'on connaît et ce qu\'on cherche.',
      regles: ['cos B = adjacent / hypoténuse', 'sin B = opposé / hypoténuse', 'tan B = opposé / adjacent', 'Pas d\'hypoténuse dans l\'exercice : on prend la tangente.'],
      exemple: ['AB = 10 cm et tan B = 0,7. ABC est rectangle en A. Calcule AC.', 'tan B = AC / AB', 'AC = 10 × 0,7 = 7 cm'],
      pieges: ['Regarder depuis le mauvais angle.', 'Multiplier au lieu de diviser pour l\'hypoténuse.', 'Trouver une hypoténuse plus courte qu\'un autre côté.'],
    },
    methodes: [['Calculer un côté ou une tangente', 'Repère les trois côtés', 'Écris la formule', 'Isole ce que tu cherches', 'Remplace et calcule']],
    paroles: { 'Écris la formule': 'Je choisis la formule qui contient mes deux côtés.' },
    retiens: [[/./, 'on nomme les côtés avant de choisir la formule']],
  },
  'trigo-angle': {
    cours: {
      idee: 'Quand on connaît deux côtés, on calcule le cosinus ou le sinus. La table donne ensuite l\'angle.',
      regles: ['On calcule le rapport des deux côtés.', 'On cherche ce nombre dans la table.', 'Si le nombre n\'est pas dans la table, on donne un encadrement.', 'Quand l\'angle grandit, le sinus grandit et le cosinus diminue.'],
      exemple: ['cos B = 0,86. La table donne cos 30° = 0,866 et cos 31° = 0,857.', '0,857 &lt; 0,86 &lt; 0,866', '30° &lt; B &lt; 31°'],
      pieges: ['Lire la ligne du sinus à la place du cosinus.', 'Écrire l\'encadrement à l\'envers avec le cosinus.', 'Prendre un rapport plus grand que 1 : c\'est impossible.'],
    },
    methodes: [['Trouver un angle avec une table', 'Repère les trois côtés', 'Écris la formule', 'Calcule le rapport', 'Cherche l\'angle dans la table'], ['Encadrer un angle', 'Cherche les deux valeurs voisines', 'Range les trois valeurs', 'Écris l\'encadrement']],
    paroles: { 'Écris la formule': 'Je choisis la formule qui contient mes deux côtés.' },
    retiens: [[/encadrement/, 'le cosinus diminue quand l\'angle grandit'], [/./, 'on calcule le rapport, puis on lit la table']],
  },
  'trigo-exactes': {
    cours: {
      idee: 'Pour 30°, 45° et 60°, on connaît les valeurs exactes. Elles tombent souvent au BEPC.',
      regles: [`cos 30° = sin 60° = ${rt(3)}/2`, `cos 45° = sin 45° = ${rt(2)}/2`, 'cos 60° = sin 30° = 1/2', `tan 60° = ${rt(3)} et tan 45° = 1`, 'Si deux angles font 90°, le sinus de l\'un est le cosinus de l\'autre.', 'tan B = sin B / cos B'],
      exemple: ['BC = 8 cm est l\'hypoténuse, et B = 30°. Calcule AB.', 'cos B = AB / BC', `AB = 8 × ${rt(3)}/2 = 4${rt(3)} cm`],
      pieges: ['Remplacer la racine par un nombre à virgule quand on demande la valeur exacte.', 'Confondre sin 30° et cos 30°.', 'Mettre le cosinus en haut dans la tangente.'],
    },
    methodes: [['Longueur avec un angle de 30°, 45° ou 60°', 'Repère les trois côtés', 'Écris la formule', 'Lis la valeur exacte', 'Calcule et réponds'], ['Deux angles qui font 90°', 'Additionne les deux angles', 'Utilise la règle', 'Écris la réponse'], ['Tangente avec le sinus et le cosinus', 'Écris la formule', 'Remplace par les nombres', 'Simplifie et réponds']],
    paroles: { 'Écris la formule': 'J\'écris la formule avec les lettres, avant les nombres.' },
    retiens: [[/valeur exacte/, 'les valeurs exactes s\'apprennent par cœur'], [/deux angles/, 'si deux angles font un angle droit, on échange sinus et cosinus'], [/./, 'la tangente, c\'est le sinus sur le cosinus']],
  },
  'rationnelles-images': {
    cours: {
      idee: 'Pour une image, on remplace x. Pour un antécédent, on résout une équation.',
      regles: ['Le bas ne doit jamais valoir 0.', 'Image de 2 : on calcule f(2).', 'Antécédent de 3 : on résout f(x) = 3.', 'A/B = k donne A = k × B.'],
      exemple: ['f(x) = (x + 5)/(x − 1). Trouve l\'antécédent de 3.', 'x + 5 = 3(x − 1)', 'x + 5 = 3x − 3', '−2x = −8', 'x = 4'],
      pieges: ['Confondre image et antécédent.', 'Garder une solution interdite.', 'Oublier les parenthèses autour du bas.'],
    },
    methodes: [['Calculer une image', 'Remplace x par le nombre', 'Calcule le haut', 'Calcule le bas', 'Simplifie et réponds'], ['Trouver un antécédent', 'Écris l\'équation', 'Fais le produit en croix', 'Range et réduis', 'Divise et vérifie']],
    retiens: [[/équation/, 'antécédent, on cherche x'], [/./, 'image, on remplace x en haut et en bas']],
  },
  'systemes-directs': {
    cours: {
      idee: 'Deux inconnues, deux équations. On fait disparaître une lettre, on trouve l\'autre, puis on revient.',
      regles: ['Combinaison : on fabrique le même nombre de y, puis on additionne ou on soustrait.', 'Substitution : on remplace y par son expression.', 'La solution est un couple (x ; y), qui vérifie les deux équations.'],
      exemple: ['Résous x + y = 5 et 2x − y = 1.', 'On additionne : 3x = 6', 'x = 2', '2 + y = 5 donne y = 3', 'S = {(2 ; 3)}'],
      pieges: ['Multiplier seulement le début de la ligne.', 'Trouver x et oublier y.', 'Écrire le couple à l\'envers.'],
    },
    methodes: [['Les y ont le même signe', 'Fabrique le même nombre de y', 'Soustrais les deux équations', 'Trouve x', 'Remplace x pour trouver y', 'Écris le couple solution'], ['Les y ont des signes différents', 'Fabrique le même nombre de y', 'Additionne les deux équations', 'Trouve x', 'Remplace x pour trouver y', 'Écris le couple solution'], ['Une équation donne déjà y', 'Remplace y par son expression', 'Développe et réduis', 'Trouve x', 'Remplace x pour trouver y', 'Écris le couple solution'], ['Tester un couple', 'Remplace dans la première équation', 'Remplace dans la deuxième équation', 'Conclus']],
    retiens: [[/Conclus/, 'un couple solution marche dans les deux équations'], [/./, 'on élimine une lettre, puis on trouve l\'autre']],
  },
  'systemes-graphique': {
    cours: {
      idee: 'Chaque équation est une droite. La solution du système, c\'est le point où les deux droites se croisent.',
      regles: ['Droites sécantes : un seul couple solution.', 'Droites parallèles et différentes : aucune solution.', 'Droites confondues : une infinité de solutions.'],
      exemple: ['Résous y = x + 1 et y = −x + 3.', 'Les droites se coupent au point M(1 ; 2).', 'On vérifie : 1 + 1 = 2 et −1 + 3 = 2', 'S = {(1 ; 2)}'],
      pieges: ['Lire y avant x.', 'Oublier de vérifier par le calcul.', 'Même coefficient directeur ne suffit pas pour dire « même droite » : compare aussi b.'],
    },
    methodes: [['Lire la solution sur un graphique', 'Écris y = ax + b pour chaque droite', 'Cherche le point commun', 'Lis ses coordonnées', 'Vérifie par le calcul'], ['Compter les solutions', 'Écris y = ax + b pour chaque droite', 'Compare les coefficients directeurs', 'Conclus']],
    retiens: [[/commun/, 'la solution, c\'est le point commun aux deux droites'], [/./, 'même direction, on compare ensuite b']],
  },

  // 3e trimestre
  'affines-images': {
    cours: {
      idee: 'Une application est une machine : on entre x, elle rend f(x).',
      regles: ['Affine : f(x) = ax + b', 'Linéaire : f(x) = ax, donc b = 0', 'Constante : f(x) = b, donc a = 0', 'Image de k : on calcule f(k).', 'Antécédent de k : on résout f(x) = k.'],
      exemple: ['f(x) = 3x − 5. Trouve l\'antécédent de 7.', '3x − 5 = 7', '3x = 12', 'x = 4'],
      pieges: ['Confondre image et antécédent.', 'Dire « affine » et oublier de dire « linéaire » quand b = 0.', 'Faire l\'addition avant la multiplication.'],
    },
    methodes: [['Calculer une image', 'Remplace x par le nombre', 'Fais la multiplication', 'Termine le calcul'], ['Trouver un antécédent', 'Écris l\'équation', 'Range et réduis', 'Divise et réponds'], ['Trouver une application linéaire', 'Écris la forme de f(x)', 'Remplace par la valeur connue', 'Divise pour trouver a', 'Calcule et réponds'], ['Reconnaître la nature', 'Réduis l\'expression', 'Compare avec ax + b', 'Conclus']],
    retiens: [[/Termine/, 'image, on remplace x'], [/équation/, 'antécédent, on cherche x'], [/forme/, 'linéaire, il n\'y a pas de b'], [/./, 'sans b, elle est linéaire']],
  },
  'affines-graphique': {
    cours: {
      idee: 'Sur un graphique, on se promène : on part d\'un axe, on va à la droite, puis on va à l\'autre axe.',
      regles: ['Image : on part de l\'axe des x, on finit sur l\'axe des y.', 'Antécédent : on part de l\'axe des y, on finit sur l\'axe des x.', 'On se déplace toujours tout droit, sans biais.'],
      exemple: ['La droite passe par M(2 ; 3).', 'L\'image de 2 est 3.', 'L\'antécédent de 3 est 2.'],
      pieges: ['Partir du mauvais axe.', 'Oublier le signe − à gauche ou en bas.', 'Mal compter les carreaux.'],
    },
    methodes: [['Lire une image', 'Pars du nombre sur l\'axe des x', 'Va tout droit jusqu\'à la droite', 'Lis sur l\'axe des y'], ['Lire un antécédent', 'Pars du nombre sur l\'axe des y', 'Va tout droit jusqu\'à la droite', 'Lis sur l\'axe des x']],
    retiens: [[/^Lis sur l'axe des y/, 'image, on part de x et on lit y'], [/./, 'antécédent, on part de y et on lit x']],
  },
  'affines-intervalles': {
    cours: {
      idee: 'Parfois, la règle change en route. Par exemple, un tarif baisse après quelques heures.',
      regles: ['On regarde d\'abord dans quel morceau se trouve x.', 'On utilise seulement l\'expression de ce morceau.', 'Le graphique est fait de plusieurs segments ou demi-droites.'],
      exemple: ['Si x ≤ 2, f(x) = 3x. Si x ≥ 2, f(x) = x + 4. Calcule f(5).', '5 &gt; 2 : on prend f(x) = x + 4', 'f(5) = 5 + 4 = 9'],
      pieges: ['Prendre le mauvais morceau.', 'Additionner les deux expressions.', 'Oublier que les premières heures gardent l\'ancien prix.'],
    },
    methodes: [['Calculer avec une règle par morceaux', 'Choisis le bon morceau', 'Écris l\'expression', 'Remplace x', 'Calcule et réponds']],
    retiens: [[/./, 'on choisit le morceau avant de calculer']],
  },
  cumules: {
    cours: {
      idee: 'Cumuler, c\'est additionner au fur et à mesure. On sait alors combien d\'élèves ont « au plus » ou « au moins » une note.',
      regles: ['Effectif cumulé croissant : cette valeur et toutes les plus petites.', 'Effectif cumulé décroissant : cette valeur et toutes les plus grandes.', 'Fréquence cumulée = effectif cumulé / effectif total.', 'Médiane : la valeur du milieu, quand tout est rangé.'],
      exemple: ['Notes : 8 ; 12 ; 5 ; 10 ; 14. Trouve la médiane.', 'On range : 5 ; 8 ; 10 ; 12 ; 14', 'La troisième note est au milieu.', 'Médiane : 10'],
      pieges: ['Chercher la médiane sans ranger les valeurs.', 'Confondre médiane et moyenne.', 'Oublier la valeur elle-même dans le cumul.'],
    },
    methodes: [['Calculer un effectif cumulé', 'Choisis les lignes à additionner', 'Additionne les effectifs', 'Divise par l\'effectif total', 'Transforme en pourcentage'], ['Trouver une médiane', 'Range les valeurs', 'Cherche la place du milieu', 'Lis la médiane']],
    retiens: [[/médiane/, 'on range d\'abord, on prend le milieu ensuite'], [/./, 'croissant, on additionne les plus petites valeurs']],
  },
  diagrammes: {
    cours: {
      idee: 'Un diagramme montre les nombres avec des formes. Plus il y a de monde, plus la part est grande.',
      regles: ['Diagramme circulaire : le disque entier fait 360°.', 'Angle d\'une part = 360 / effectif total × effectif.', 'Histogramme, classes de même largeur : la hauteur est proportionnelle à l\'effectif.'],
      exemple: ['10 élèves sur 40 viennent à vélo. Quel est l\'angle ?', '360 / 40 = 9° par élève', '10 × 9 = 90°'],
      pieges: ['Prendre 100 au lieu de 360.', 'Oublier de vérifier que tous les angles font 360°.', 'Laisser un espace entre les rectangles d\'un histogramme.'],
    },
    methodes: [['Trouver l\'angle d\'une part', 'Trouve l\'angle pour une personne', 'Multiplie par l\'effectif', 'Écris la réponse'], ['Retrouver un effectif', 'Trouve l\'angle pour une personne', 'Divise l\'angle de la part', 'Écris la réponse'], ['Hauteur dans un histogramme', 'Lis l\'échelle', 'Cherche l\'opération', 'Divise et réponds']],
    retiens: [[/échelle/, 'la hauteur dépend de l\'échelle'], [/./, 'on cherche d\'abord l\'angle pour une seule personne']],
  },
  'inequations-couple': {
    cours: {
      idee: 'Une droite coupe la feuille en deux. Les solutions de l\'inéquation sont tous les points d\'un seul côté.',
      regles: ['On trace la droite ax + by + c = 0.', 'On teste un point facile, par exemple O(0 ; 0).', 'Si le test est vrai, on garde le côté de ce point. Sinon, l\'autre côté.', '≤ ou ≥ : la droite est comprise. &lt; ou &gt; : elle est exclue.'],
      exemple: ['O est-il solution de 2x + y − 4 &lt; 0 ?', '2 × 0 + 0 − 4 = −4', '−4 &lt; 0 : c\'est vrai.', 'On garde le côté de O.'],
      pieges: ['Choisir un côté sans tester.', 'Oublier de dire si la droite est comprise.', 'Si la droite passe par O, teste un autre point.'],
    },
    methodes: [['Tester un couple', 'Remplace x et y', 'Compare avec 0', 'Conclus'], ['Choisir le bon demi-plan', 'Trace la droite', 'Teste l\'origine', 'Compare avec 0', 'Choisis le bon côté']],
    paroles: { 'Trace la droite': 'Je remplace l\'inégalité par égal. J\'obtiens une droite.' },
    retiens: [[/côté/, 'on trace, on teste un point, on garde le bon côté'], [/./, 'on remplace, puis on regarde si l\'inégalité est vraie']],
  },
  'inequations-systeme': {
    cours: {
      idee: 'Un système demande plusieurs choses à la fois. Une solution doit tout respecter.',
      regles: ['Un couple est solution si toutes les inéquations sont vraies.', 'Sur le dessin, les solutions sont dans la partie commune.', 'Un budget se traduit par ≤.'],
      exemple: ['(1 ; 2) est-il solution de x + y − 5 &lt; 0 et x − y &gt; 0 ?', '1 + 2 − 5 = −2 : c\'est vrai.', '1 − 2 = −1 : c\'est faux.', 'Le couple n\'est pas solution.'],
      pieges: ['S\'arrêter après la première inéquation vraie.', 'Oublier d\'arrondir en dessous pour des objets.', 'Inverser x et y dans le couple.'],
    },
    methodes: [['Tester un couple', 'Teste la première inéquation', 'Teste la deuxième inéquation', 'Conclus'], ['Respecter un budget', 'Traduis en inéquation', 'Remplace x', 'Isole y', 'Réponds par une phrase']],
    retiens: [[/Teste/, 'il faut que tout soit vrai en même temps'], [/./, 'la dépense ne dépasse jamais l\'argent']],
  },
  'droite-cercle': {
    cours: {
      idee: 'Pour savoir si une droite touche un cercle, on compare deux longueurs : la distance au centre et le rayon.',
      regles: ['d &lt; r : droite sécante, 2 points communs.', 'd = r : droite tangente, 1 point commun.', 'd &gt; r : droite extérieure, aucun point commun.', 'La perpendiculaire menée du centre coupe la corde en son milieu.'],
      exemple: ['r = 5 cm et d = 3 cm. Calcule la corde AB.', 'HB² = 25 − 9 = 16, donc HB = 4 cm', 'AB = 2 × 4 = 8 cm'],
      pieges: ['Comparer avec le diamètre au lieu du rayon.', 'Oublier de multiplier par 2 pour la corde.', 'Mesurer la distance sans angle droit.'],
    },
    methodes: [['Trouver la position', 'Note le rayon et la distance', 'Compare d et r', 'Conclus'], ['Calculer une corde', 'Trouve le triangle rectangle', 'Écris le théorème de Pythagore', 'Calcule la moitié de la corde', 'Multiplie par 2']],
    retiens: [[/corde/, 'Pythagore donne la moitié de la corde'], [/./, 'on compare la distance avec le rayon']],
  },
  tangente: {
    cours: {
      idee: 'Une tangente touche le cercle en un seul point. Là, elle est perpendiculaire au rayon.',
      regles: ['(PT) est tangente en T : l\'angle OTP est droit.', 'Le triangle OTP est donc rectangle en T.', 'OP² = OT² + PT²', 'Pour tracer : on fait la perpendiculaire au rayon, au point T.'],
      exemple: ['OT = 3 cm et OP = 5 cm. Calcule PT.', 'PT² = 25 − 9 = 16', 'PT = 4 cm'],
      pieges: ['Mettre l\'angle droit au centre O : il est en T.', 'Additionner quand on cherche un petit côté.', 'Oublier que OT est un rayon.'],
    },
    methodes: [['Calculer une longueur', 'Trouve l\'angle droit', 'Écris le théorème de Pythagore', 'Remplace par les nombres', 'Prends la racine carrée'], ['Calculer un angle', 'Trouve l\'angle droit', 'Additionne les trois angles', 'Calcule']],
    retiens: [[/./, 'une tangente est perpendiculaire au rayon']],
  },
  'isometries-images': {
    cours: {
      idee: 'Une isométrie déplace une figure sans la déformer : on glisse, on plie ou on tourne.',
      regles: [`Translation de vecteur ${V('u')} : on ajoute les coordonnées de ${V('u')}.`, 'Symétrie de centre I : I est le milieu de [MN].', 'Symétrie d\'axe des x : y change de signe.', 'Symétrie d\'axe des y : x change de signe.', 'Quart de tour autour de O : on échange x et y, et un signe change.'],
      exemple: ['M(3 ; 1) et I(1 ; 2). Trouve l\'image N de M par la symétrie de centre I.', 'x : 2 × 1 − 3 = −1', 'y : 2 × 2 − 1 = 3', 'N(−1 ; 3)'],
      pieges: ['Mettre le centre au bout, au lieu du milieu.', 'Changer la mauvaise coordonnée dans une symétrie d\'axe.', 'Tourner dans le mauvais sens.'],
    },
    methodes: [['Translation : on glisse', 'Traduis avec un vecteur', 'Ajoute les coordonnées du vecteur', 'Écris la réponse'], ['Symétrie centrale : demi-tour', 'Traduis avec un milieu', 'Calcule les coordonnées', 'Écris la réponse'], ['Symétrie d\'axe : on plie', 'Imagine un pli sur l\'axe', 'Garde une coordonnée, change l\'autre', 'Écris la réponse'], ['Rotation : quart de tour', 'Fais le quart de tour', 'Échange les deux coordonnées', 'Écris la réponse']],
    retiens: [[/vecteur/, 'une translation, on ajoute le vecteur'], [/milieu/, 'le centre est au milieu'], [/pli/, 'une seule coordonnée change de signe'], [/./, 'pour un quart de tour, on échange x et y, et un signe change']],
  },
  'isometries-proprietes': {
    cours: {
      idee: 'La figure bouge, mais elle garde sa taille et sa forme. Tout ce qu\'on mesure reste pareil.',
      regles: ['Une isométrie conserve les longueurs, les angles, les aires, les milieux et le parallélisme.', `Symétrie de centre I, puis de centre J : translation de vecteur 2${V('IJ')}.`, 'Deux symétries d\'axes parallèles : translation, longueur 2 × la distance des axes.', 'Deux symétries d\'axes perpendiculaires : symétrie centrale.'],
      exemple: ['ABC a pour image DEF par une rotation. AB = 5 cm. Donne DE.', 'A donne D, et B donne E.', 'DE = AB = 5 cm'],
      pieges: ['Mal associer les points : on suit l\'ordre des lettres.', 'Oublier de doubler la distance.', 'Un agrandissement n\'est pas une isométrie.'],
    },
    methodes: [['Utiliser la conservation', 'Fais correspondre les points', 'Rappelle-toi la règle', 'Écris la réponse'], ['Faire deux symétries de suite', 'Regarde les deux transformations', 'Choisis la règle', 'Calcule et réponds']],
    paroles: { 'Rappelle-toi la règle': 'Je me rappelle la leçon.' },
    retiens: [[/points/, 'une isométrie ne change ni les longueurs, ni les angles, ni les aires'], [/./, 'deux symétries de suite, on double la distance']],
  },
  'solides-longueurs': {
    cours: {
      idee: 'Dans un solide, on cherche un triangle rectangle caché. Ensuite, c\'est Pythagore.',
      regles: ['Pavé droit : diagonale² = longueur² + largeur² + hauteur²', 'Cône : génératrice² = rayon² + hauteur²', 'Pyramide régulière : la hauteur est perpendiculaire à la base.', 'Du centre d\'un carré au milieu d\'un côté : la moitié du côté.'],
      exemple: ['Un cône : rayon 3 cm, hauteur 4 cm. Calcule sa génératrice.', 'g² = 9 + 16 = 25', 'g = 5 cm'],
      pieges: ['Confondre la hauteur et la génératrice.', 'Prendre le côté entier au lieu de la moitié.', 'Oublier la racine carrée à la fin.'],
    },
    methodes: [['Calculer une longueur dans un solide', 'Trouve le triangle rectangle', 'Écris le théorème de Pythagore', 'Remplace par les nombres', 'Prends la racine carrée']],
    paroles: { 'Trouve le triangle rectangle': 'Un solide, c\'est difficile à voir. Je cherche un triangle rectangle caché dedans.' },
    retiens: [[/./, 'dans un solide, on cherche le triangle rectangle caché']],
  },
  'solides-section': {
    cours: {
      idee: 'On coupe une pyramide parallèlement à sa base. La coupe est la même forme, en plus petit.',
      regles: ['Rapport k = petite hauteur / grande hauteur', 'Longueurs : × k', 'Aires : × k × k', 'Volumes : × k × k × k', 'On part toujours du sommet pour la petite hauteur.'],
      exemple: ['Hauteur 10 cm, coupe à 5 cm du sommet, base de 36 cm². Aire de la coupe ?', 'k = 5/10 = 1/2', '36 × 1/2 × 1/2 = 9 cm²'],
      pieges: ['Multiplier une aire une seule fois par k.', 'Prendre la distance à la base au lieu de la distance au sommet.', 'Trouver une section plus grande que la base.'],
    },
    methodes: [['Calculer dans une section', 'Compare les hauteurs', 'Choisis la règle', 'Calcule et réponds']],
    retiens: [[/./, 'une fois pour une longueur, deux fois pour une aire, trois fois pour un volume']],
  },
};

// Une phrase par étape. Une leçon peut avoir la sienne, dans « paroles ».
export const DIRE = {
  // La situation d'intégration du BEPC : une histoire, sans questions pour guider.
  'Trouve ce qu\'il faut calculer': 'Aucune question ne nous guide. Alors je relis la fin, et je me demande : qu\'est-ce que je dois trouver pour répondre ?',
  'Traduis en deux équations': 'On sait deux choses. Donc on écrit deux équations.', 'Calcule y': 'Je divise pour trouver y.', Compare: 'Maintenant, je compare.',
  'Réponds à la question': 'Et je n\'oublie pas de répondre à la question, avec une phrase.', 'Calcule le prix total': 'J\'ai la longueur. Maintenant, je calcule le prix.', 'Calcule le volume nécessaire': 'Et combien de sable faut-il pour la commande ?',
  'Calcule la baisse du prix': 'Je calcule d\'abord la baisse.', 'Calcule le prix à payer': 'J\'enlève la baisse.', 'Calcule l\'argent économisé': 'Je calcule l\'argent qu\'elle va mettre de côté.', 'Ajoute l\'argent du départ': 'Attention, elle avait déjà de l\'argent. Je l\'ajoute.',
  'Multiplie chaque masse par son effectif': 'Je multiplie chaque masse par le nombre de mangues.', 'Divise par le nombre de mangues': 'Pour la moyenne, je divise par le nombre de mangues.',
  'Dessine la situation': 'Je fais un dessin. On voit deux triangles, un petit et un grand.', 'Écris les rapports égaux': 'J\'écris les rapports. Le petit triangle en haut, le grand triangle en bas.',
  // Les examens blancs.
  'Lis le coefficient directeur': 'Maintenant, je lis le nombre devant x.', 'Développe le haut': 'En haut, c\'est une identité remarquable.', 'Repère le plus grand effectif': 'Je cherche le plus grand effectif.',
  'Enlève la fraction': 'La fraction me gêne. Je l\'enlève.', 'Calcule la moitié de la diagonale': 'Il me faut la moitié de la diagonale.', 'Cherche la même parenthèse': 'Je veux retrouver la même parenthèse dans le deuxième terme.', 'Remplace dans P(x)': 'Je remplace.',
  'Écris les deux égalités': 'Deux vecteurs égaux ont les mêmes coordonnées. J\'écris donc deux égalités.', 'Place chaque point': 'Je place les points un par un.', 'Utilise la question d\'avant': 'La question d\'avant va m\'aider.', 'Trace le cercle': 'Je prends le compas.',
  'Cherche où chaque intérieur vaut #': 'Il y a deux valeurs absolues. Je cherche où chacune change de signe.', 'À gauche : les deux sont négatifs': 'Je commence à gauche. Les deux intérieurs sont négatifs.', 'Au milieu : un seul est négatif': 'Au milieu, le premier est positif, le deuxième est négatif.', 'À droite : les deux sont positifs': 'À droite, les deux sont positifs.',
  'Regarde le nombre devant x': 'Pour le sens, je regarde seulement le nombre devant x.', 'Prends le morceau de gauche': 'Je choisis le bon morceau. Ici, c\'est celui de gauche.', 'Prends le morceau du milieu': 'Ces deux nombres sont au bord du morceau du milieu.', 'Prends le morceau de droite': 'Et pour finir, le morceau de droite.',
  'Place les quatre points': 'Je place les quatre points que j\'ai calculés.', 'Relie les points à la règle': 'Je prends la règle, et je relie les points.',
  'Écris la réponse': 'Et voici la réponse.', Conclus: 'Je peux conclure.', 'Calcule et réponds': 'Je termine le calcul.', 'Simplifie et réponds': 'Je simplifie, et j\'ai fini.',
  'Enlève les signes −': 'Je regarde d\'abord s\'il y a un signe moins.', 'Range les vecteurs bout à bout': 'Je mets les vecteurs à la suite, comme les étapes d\'un voyage.', 'Garde la première et la dernière lettre': 'Je garde le départ et l\'arrivée.',
  'Fais la figure': 'Je commence par un dessin. Avec un dessin, on ne se trompe pas.', 'Cherche le côté parallèle': 'Je cherche le côté qui est en face.', 'Respecte le sens': 'Attention au sens de la flèche.', 'Remplace un des vecteurs': 'Les deux vecteurs partent du même point. J\'en remplace un.', 'Mets-les bout à bout': 'Maintenant, ils se suivent.',
  'Multiplie les coordonnées de u': 'Je m\'occupe du premier vecteur.', 'Multiplie les coordonnées de v': 'Je m\'occupe du deuxième vecteur.', 'Additionne les x, puis les y': 'J\'additionne. Je ne mélange pas les x et les y.',
  'Calcule les coordonnées de AB': 'Je calcule le vecteur A B. C\'est arrivée moins départ.', 'Calcule les coordonnées de AC': 'Je fais pareil pour le vecteur A C.', 'Multiplie par le nombre de devant': 'Je regarde le nombre devant le vecteur.', 'Ajoute les coordonnées de A': 'Je pars du point A, et j\'ajoute le vecteur.',
  'Multiplie en croix': 'Je multiplie en croix.', 'Compare les deux produits': 'Je compare les deux résultats.', 'Calcule le produit connu': 'Je calcule le côté où il n\'y a pas de m.', 'Divise pour trouver m': 'Il reste une petite équation.',
  'Cherche un dénominateur commun': 'Ces fractions nous gênent. Je cherche un nombre pour les faire disparaître.', 'Multiplie tout par ce nombre': 'Je multiplie tout. Je dis bien tout, à gauche et à droite.', 'Réduis chaque côté': 'Je compte les x.', 'Divise par le nombre devant x': 'Je divise les deux côtés par le nombre devant x.',
  Développe: 'J\'enlève les parenthèses.', 'Range et réduis': 'Je range. Les x d\'un côté, les nombres de l\'autre.', 'Écris l\'ensemble des solutions': 'J\'écris l\'ensemble des solutions, avec les bons crochets.',
  'Résous la première équation': 'Je prends la première équation.', 'Résous la deuxième équation': 'Je passe à la deuxième équation.', 'Écris les solutions': 'J\'ai mes deux solutions. Je les range.', 'Écris les deux cas': 'Quel nombre au carré donne ce résultat ? Attention, il y en a deux.', 'Mets x en facteur': 'Je vois un x dans les deux termes. Je le mets devant.',
  'Choisis l\'inconnue': 'Je lis bien la question. Qu\'est-ce qu\'on cherche ? Je l\'appelle x.', 'Traduis la phrase': 'Je transforme la phrase en écriture de maths.', Résous: 'Maintenant, je résous.',
  'Repère ce que tu connais': 'Je regarde ce que l\'exercice me donne.', 'Note ce que tu connais': 'Je note ce que l\'exercice me donne.', 'Choisis la formule': 'Je choisis la bonne formule.', 'Écris la formule': 'J\'écris la formule de la leçon.', 'Isole ce que tu cherches': 'Je veux ce que je cherche, tout seul à gauche.', 'Remplace et calcule': 'Je remplace par les nombres, et je calcule.',
  'Repère le plus long côté': 'Je commence toujours par le plus long côté.', 'Calcule son carré': 'Je calcule son carré, et je le garde.', 'Additionne les deux autres carrés': 'Je prends les deux autres côtés. J\'additionne leurs carrés.', 'Trouve le triangle rectangle': 'Je cherche un triangle rectangle dans la figure.', 'Écris le théorème de Pythagore': 'Triangle rectangle, donc je pense à Pythagore.', 'Simplifie la racine': 'Je simplifie la racine, comme on a appris.', 'Trouve la bonne longueur': 'La distance d\'un point à une droite, c\'est quoi exactement ?',
  'Regroupe les x²': 'Je commence par les x au carré.', 'Regroupe les x': 'Je mets les x ensemble.', 'Regroupe les nombres': 'Il reste les nombres seuls.', 'Écris dans l\'ordre': 'J\'écris tout dans l\'ordre.', 'Fais les quatre produits': 'Je multiplie chaque terme par chaque terme. Il y a quatre produits.', 'Remplace x par le nombre': 'Je remplace chaque x par le nombre.', 'Calcule le carré': 'Je commence par le carré.', 'Calcule les produits': 'Ensuite, les multiplications.', 'Additionne et réponds': 'Et je finis par les additions.',
  'Trouve le facteur commun': 'Je cherche ce qui se répète dans les deux termes.', 'Mets-le devant': 'Je le mets devant.', 'Réduis le crochet': 'Je réduis ce qui est dans le crochet.', 'Trouve A et B': 'Je cherche qui est A, et qui est B.', 'Vérifie #AB': 'Je vérifie le terme du milieu. C\'est important.', 'Remplace A et B': 'Je remplace A et B dans la formule.',
  'Écris les trois rapports égaux': 'J\'écris les trois rapports de Thalès.', 'Garde les deux rapports utiles': 'Je garde seulement ce qui me sert.', 'Fais le produit en croix': 'Je fais le produit en croix.', 'Vérifie l\'ordre des points': 'Je regarde d\'abord l\'ordre des points.', 'Calcule le premier rapport': 'Je calcule le premier rapport.', 'Calcule le deuxième rapport': 'Je calcule le deuxième rapport.',
  'Partage le segment': 'Je lis le bas de la fraction. C\'est le nombre de parts.', 'Place le point @': 'Je lis le haut de la fraction. C\'est le nombre de parts à prendre.', 'Calcule une part': 'Combien mesure une seule part ?',
  'Multiplie les x, puis les y': 'Je multiplie les x ensemble, puis les y ensemble.', 'Additionne les deux produits': 'J\'additionne les deux résultats.', 'Calcule le x du milieu': 'Je calcule la moyenne des x.', 'Calcule le y du milieu': 'Je fais pareil avec les y.', 'Traduis avec des vecteurs': 'Un parallélogramme, ça se traduit avec deux vecteurs égaux.', 'Trouve les coordonnées de D': 'Je cherche maintenant le point D.', 'Compare deux côtés qui se suivent': 'Je calcule les carrés de deux côtés qui se suivent.', 'Cherche un angle droit': 'Est-ce qu\'il y a un angle droit ? Je fais le test.',
  'Prends le x du point': 'Je prends le x du point.', 'Calcule y avec l\'équation': 'Je mets ce x dans l\'équation.', 'Compare avec le y du point': 'Est-ce le y du point ?', 'Lis les deux nombres': 'Je lis les nombres devant x et devant y.', 'Écris un vecteur directeur': 'J\'écris un vecteur directeur de la droite.', 'Ramène x à #': 'Je veux 1 à la place de x. Alors je divise.', 'Calcule le coefficient directeur': 'Je trouve d\'abord a.',
  'Calcule un premier point': 'Je prends le x le plus facile, 0.', 'Calcule un deuxième point': 'Il me faut un autre point.', 'Place les deux points': 'Je place les deux points dans le repère.', 'Trace la droite': 'Je prends ma règle.', 'Lis b sur l\'axe vertical': 'Je regarde où la droite coupe l\'axe vertical.', 'Avance d\'un carreau à droite': 'Je pose mon doigt sur ce point, et j\'avance d\'un carreau.', 'Compte de combien on monte': 'Je compte de combien je monte, ou de combien je descends.',
  'Regarde les deux angles': 'Je regarde où sont les deux angles.', 'Regarde les deux rayons': 'Je vois deux rayons du même cercle.', 'Écris la règle': 'J\'écris la règle de la leçon.', 'Additionne les trois angles': 'Je pense à la somme des angles d\'un triangle.', 'Divise par #': 'Je partage en deux.', 'Calcule l\'angle inscrit': 'Je calcule le troisième angle.',
  'Repère les trois côtés': 'Je me place sur l\'angle, et je nomme les côtés.', 'Calcule le rapport': 'Je divise.', 'Cherche l\'angle dans la table': 'Je cherche ce nombre dans la table.', 'Cherche les deux valeurs voisines': 'Je cherche dans la table les deux nombres juste autour.', 'Range les trois valeurs': 'Je range les trois nombres.', 'Écris l\'encadrement': 'Je reviens aux angles.', 'Lis la valeur exacte': 'Je me rappelle le tableau des valeurs exactes.', 'Additionne les deux angles': 'J\'additionne les deux angles, pour voir.', 'Utilise la règle': 'Alors j\'utilise la règle.',
  'Calcule le haut': 'Je calcule le haut.', 'Calcule le bas': 'Je calcule le bas.', 'Écris l\'équation': 'J\'écris l\'équation à résoudre.', 'Divise et vérifie': 'Je divise, puis je vérifie que j\'ai le droit.', 'Divise et réponds': 'Je divise, et j\'ai la réponse.',
  'Fabrique le même nombre de y': 'Je veux le même nombre de y dans les deux lignes.', 'Soustrais les deux équations': 'Je soustrais, et les y s\'en vont.', 'Additionne les deux équations': 'J\'additionne, et les y s\'en vont.', 'Trouve x': 'Je trouve x.', 'Remplace x pour trouver y': 'Je connais x. Je le remplace pour trouver y.', 'Écris le couple solution': 'J\'écris le couple, dans le bon ordre.', 'Remplace dans la première équation': 'J\'essaie le couple dans la première équation.', 'Remplace dans la deuxième équation': 'J\'essaie aussi dans la deuxième.', 'Remplace y par son expression': 'On connaît déjà y. Je le remplace.', 'Développe et réduis': 'J\'enlève la parenthèse, et je réduis.',
  'Écris y = ax + b pour chaque droite': 'Je mets chaque équation sous la même forme.', 'Cherche le point commun': 'Je cherche où les droites se croisent.', 'Lis ses coordonnées': 'Je lis les coordonnées de ce point.', 'Vérifie par le calcul': 'Un dessin peut tromper. Alors je vérifie.', 'Compare les coefficients directeurs': 'Je compare les nombres devant x.',
  'Écris la forme de f(x)': 'J\'écris la forme d\'une application linéaire.', 'Remplace par la valeur connue': 'Je mets la valeur que je connais.', 'Divise pour trouver a': 'Je divise, et je trouve a.', 'Fais la multiplication': 'Je multiplie d\'abord.', 'Termine le calcul': 'Je termine.', 'Réduis l\'expression': 'Je regarde si on peut réduire.', 'Compare avec ax + b': 'Je cherche a, puis b.',
  'Pars du nombre sur l\'axe des x': 'Je pose mon doigt sur l\'axe des x.', 'Pars du nombre sur l\'axe des y': 'Je pose mon doigt sur l\'axe des y.', 'Va tout droit jusqu\'à la droite': 'J\'avance jusqu\'à toucher la droite.', 'Lis sur l\'axe des x': 'Je vais à l\'axe des x, et je lis.', 'Lis sur l\'axe des y': 'Je vais à l\'axe des y, et je lis.',
  'Choisis le bon morceau': 'La règle change en route. Je cherche le bon morceau.', 'Écris l\'expression': 'J\'écris l\'expression de ce morceau.', 'Remplace x': 'Je remplace x.',
  'Range les valeurs': 'Je range tout, du plus petit au plus grand.', 'Cherche la place du milieu': 'Je cherche la place du milieu.', 'Lis la médiane': 'Je compte jusqu\'à cette place.', 'Choisis les lignes à additionner': 'Croissant ou décroissant ? Je choisis les bonnes lignes.', 'Additionne les effectifs': 'J\'additionne les effectifs.', 'Divise par l\'effectif total': 'Je divise par le nombre total d\'élèves.', 'Transforme en pourcentage': 'Je multiplie par 100.',
  'Trouve l\'angle pour une personne': 'Quel angle pour une seule personne ?', 'Multiplie par l\'effectif': 'Je multiplie par le nombre de personnes.', 'Divise l\'angle de la part': 'Je divise l\'angle de la part.', 'Lis l\'échelle': 'Je lis l\'échelle.', 'Cherche l\'opération': 'Je réfléchis. Multiplier ou diviser ?',
  'Remplace x et y': 'Je remplace x et y par les nombres du couple.', 'Compare avec #': 'Je compare le résultat avec 0.', 'Teste l\'origine': 'Je teste le point O. Avec lui, c\'est facile.', 'Choisis le bon côté': 'Je sais maintenant quel côté garder.', 'Teste la première inéquation': 'J\'essaie la première inéquation.', 'Teste la deuxième inéquation': 'J\'essaie aussi la deuxième.', 'Traduis en inéquation': 'Je traduis le budget.', 'Isole y': 'Je veux y tout seul.',
  'Note le rayon et la distance': 'Je note les deux longueurs.', 'Compare d et r': 'Je compare la distance et le rayon.', 'Calcule la moitié de la corde': 'Je calcule la moitié de la corde.', 'Multiplie par #': 'Attention, ce n\'est pas fini.', 'Trouve l\'angle droit': 'Je cherche l\'angle droit.',
  'Traduis avec un vecteur': 'Je traduis la translation avec un vecteur.', 'Ajoute les coordonnées du vecteur': 'J\'ajoute le vecteur aux coordonnées de M.', 'Traduis avec un milieu': 'Une symétrie centrale, c\'est une histoire de milieu.', 'Calcule les coordonnées': 'Je calcule les deux coordonnées.', 'Imagine un pli sur l\'axe': 'J\'imagine que je plie la feuille.', 'Garde une coordonnée, change l\'autre': 'Une coordonnée ne change pas. L\'autre change de signe.', 'Fais le quart de tour': 'Je tourne la feuille d\'un quart de tour.', 'Échange les deux coordonnées': 'J\'échange x et y, et je fais attention au signe.',
  'Fais correspondre les points': 'Qui va sur qui ? Je suis l\'ordre des lettres.', 'Regarde les deux transformations': 'Je regarde ce qu\'on fait, une étape après l\'autre.', 'Choisis la règle': 'Je choisis la bonne règle.', 'Compare les hauteurs': 'Je calcule le rapport des deux hauteurs.',
};
