// Le plan de chaque chapitre : l'idée, les règles, la méthode, un exemple, les pièges.
// Contenu à faire relire par le professeur de maths.
const r = (x) => `<span class="rac">√<span class="r">${x}</span></span>`;

export const COURS = {
  racines: {
    idee: `La racine carrée d'un nombre positif a est le nombre positif dont le carré est a. Par exemple ${r(49)} = 7, car 7² = 49.`,
    regles: [
      `Si a ≥ 0 : (${r('a')})² = a`,
      `Si a ≥ 0 et b ≥ 0 : ${r('a × b')} = ${r('a')} × ${r('b')}`,
      `Si a ≥ 0 et b > 0 : ${r('a / b')} = ${r('a')} / ${r('b')}`,
      `Pour tout réel x : ${r('x²')} = |x|`,
    ],
    methode: ['Cherche le plus grand carré parfait qui divise le nombre : 4, 9, 16, 25, 36, 49, 64, 81…', 'Sépare la racine en deux.', 'Calcule la racine du carré parfait et garde l\'autre.'],
    exemple: [`Simplifie ${r(75)}.`, `75 = 25 × 3`, `${r(75)} = ${r(25)} × ${r(3)} = 5${r(3)}`],
    pieges: [`${r('a + b')} n'est pas égal à ${r('a')} + ${r('b')}. Ainsi ${r('9 + 16')} = 5, mais ${r(9)} + ${r(16)} = 7.`, 'On n\'additionne que des racines identiques, comme des x.'],
  },
  equations: {
    idee: 'Résoudre une équation, c\'est trouver toutes les valeurs de x qui rendent l\'égalité vraie. Une inéquation a souvent une infinité de solutions, qu\'on écrit sous forme d\'intervalle.',
    regles: ['On peut ajouter ou soustraire un même nombre des deux côtés.', 'On peut multiplier ou diviser les deux côtés par un même nombre non nul.', 'Dans une inéquation, multiplier ou diviser par un nombre négatif change le sens de l\'inégalité.', 'Un produit est nul si l\'un au moins de ses facteurs est nul.'],
    methode: ['Regroupe les x d\'un côté et les nombres de l\'autre, en changeant leur signe.', 'Réduis chaque côté.', 'Divise par le coefficient de x.', 'Vérifie en remplaçant x dans l\'énoncé.'],
    exemple: ['Résous −2x + 5 ≤ 11.', '−2x ≤ 11 − 5, soit −2x ≤ 6', 'On divise par −2, le sens change : x ≥ −3', 'S = [−3 ; +∞['],
    pieges: ['Oublier de changer le sens quand on divise par un nombre négatif.', 'Oublier de changer le signe d\'un terme qui passe de l\'autre côté.'],
  },
  polynomes: {
    idee: 'Développer, c\'est transformer un produit en somme. Factoriser, c\'est faire le chemin inverse : transformer une somme en produit.',
    regles: ['(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²', '(a − b)(a + b) = a² − b²', 'k(a + b) = ka + kb'],
    methode: ['Pour factoriser, cherche d\'abord un facteur commun.', 'Sinon, reconnais une identité remarquable.', 'Écris clairement qui est a et qui est b.', 'Remplace dans la formule, avec des parenthèses.'],
    exemple: ['Factorise 16x² − 25.', '16x² = (4x)² et 25 = 5²', '16x² − 25 = (4x − 5)(4x + 5)'],
    pieges: ['(a + b)² n\'est pas a² + b² : il manque 2ab.', '(3x)² = 9x², et non 3x².'],
  },
  systemes: {
    idee: 'Un système de deux équations à deux inconnues demande le couple (x ; y) qui vérifie les deux équations à la fois.',
    regles: ['Par combinaison : on multiplie les équations pour éliminer une inconnue.', 'Par substitution : on exprime une inconnue en fonction de l\'autre, puis on remplace.', 'Graphiquement : la solution est le point commun des deux droites, s\'il existe.'],
    methode: ['Dans un problème, commence par dire ce que représentent x et y.', 'Écris une équation par phrase utile.', 'Résous par combinaison ou par substitution.', 'Vérifie dans les deux équations, puis réponds par une phrase.'],
    exemple: ['Résous x + y = 10 et x − y = 4.', 'On additionne : 2x = 14, donc x = 7', 'On remplace : 7 + y = 10, donc y = 3', 'S = {(7 ; 3)}'],
    pieges: ['Multiplier toute l\'équation, y compris le nombre de droite.', 'Écrire le couple dans le bon ordre : x d\'abord.'],
  },
  affines: {
    idee: 'Une application affine associe à x le nombre ax + b. Sa représentation graphique est une droite.',
    regles: ['f(x) = ax + b ; si b = 0, f est linéaire.', 'a = [f(x₂) − f(x₁)] / (x₂ − x₁), avec x₁ ≠ x₂', 'Si a > 0, f est croissante. Si a < 0, f est décroissante. Si a = 0, f est constante.', 'b = f(0) : la droite coupe l\'axe des ordonnées au point (0 ; b).'],
    methode: ['Calcule a avec les deux valeurs données.', 'Remplace a et une des valeurs dans f(x) = ax + b pour trouver b.', 'Écris f(x), puis vérifie avec l\'autre valeur.'],
    exemple: ['f est affine, f(1) = 5 et f(3) = 11.', 'a = (11 − 5) / (3 − 1) = 6 / 2 = 3', '5 = 3 × 1 + b, donc b = 2', 'f(x) = 3x + 2'],
    pieges: ['Garder le même ordre en haut et en bas dans le calcul de a.', 'Mettre des parenthèses autour des nombres négatifs.'],
  },
  pythagore: {
    idee: 'Dans un triangle rectangle, le carré de l\'hypoténuse est égal à la somme des carrés des deux autres côtés.',
    regles: ['Si ABC est rectangle en A, alors BC² = AB² + AC².', 'Réciproque : si BC² = AB² + AC², alors ABC est rectangle en A.', 'L\'hypoténuse est le côté opposé à l\'angle droit. C\'est le plus long.'],
    methode: ['Repère l\'angle droit, puis l\'hypoténuse.', 'Écris l\'égalité avec les lettres.', 'Remplace, puis isole la longueur cherchée.', 'Prends la racine carrée.'],
    exemple: ['ABC est rectangle en A, AB = 3 cm et AC = 4 cm.', 'BC² = 3² + 4² = 9 + 16 = 25', `BC = ${r(25)} = 5 cm`],
    pieges: ['Pour un côté de l\'angle droit, on soustrait : AC² = BC² − AB².', 'Oublier la racine carrée à la fin.'],
  },
  thales: {
    idee: 'Quand une droite coupe deux côtés d\'un triangle parallèlement au troisième, les longueurs sont proportionnelles.',
    regles: ['Si M ∈ [AB], N ∈ [AC] et (MN) // (BC), alors AM / AB = AN / AC = MN / BC.', 'Réciproque : si M ∈ [AB], N ∈ [AC] et AM / AB = AN / AC, alors (MN) // (BC).'],
    methode: ['Vérifie et écris les conditions : points alignés et droites parallèles.', 'Écris l\'égalité des trois rapports.', 'Garde les deux rapports utiles et remplace.', 'Calcule avec le produit en croix.'],
    exemple: ['(MN) // (BC), AM = 2 cm, AB = 5 cm et BC = 10 cm.', '2 / 5 = MN / 10', 'MN = 2 × 10 / 5 = 4 cm'],
    pieges: ['Prendre MB à la place de AM : les longueurs partent du sommet A.', 'Oublier de dire que les droites sont parallèles.'],
  },
  repere: {
    idee: 'Dans un repère, les coordonnées permettent de calculer un vecteur. Si le repère est orthonormé, elles donnent aussi les distances.',
    regles: ['Vecteur AB : (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>)', `En repère orthonormé : AB = ${r('(x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²')}`, 'Milieu de [AB] : ((x<sub>A</sub> + x<sub>B</sub>) / 2 ; (y<sub>A</sub> + y<sub>B</sub>) / 2)'],
    methode: ['Calcule les coordonnées du vecteur : arrivée moins départ.', 'Élève chaque coordonnée au carré et additionne.', 'Prends la racine carrée.'],
    exemple: ['A(1 ; 2) et B(4 ; 6) dans un repère orthonormé.', 'Vecteur AB : (4 − 1 ; 6 − 2) = (3 ; 4)', `AB = ${r('3² + 4²')} = ${r(25)} = 5`],
    pieges: ['Faire « départ moins arrivée » : on obtient le vecteur BA.', '(−3)² = 9, et non −9.'],
  },
  stats: {
    idee: 'Une série statistique résume beaucoup de données avec quelques nombres : effectif, fréquence, moyenne.',
    regles: ['Fréquence = effectif de la valeur / effectif total', 'Pourcentage = fréquence × 100', 'Moyenne = somme des (valeur × effectif) / effectif total', 'Le mode est la valeur qui a le plus grand effectif.'],
    methode: ['Calcule l\'effectif total.', 'Multiplie chaque valeur par son effectif et additionne.', 'Divise par l\'effectif total.', 'Vérifie que la moyenne est entre la plus petite et la plus grande valeur.'],
    exemple: ['2 élèves ont 8 et 3 élèves ont 13.', 'Effectif total : 2 + 3 = 5', 'Moyenne = (2 × 8 + 3 × 13) / 5 = 55 / 5 = 11'],
    pieges: ['Faire la moyenne des valeurs sans tenir compte des effectifs.', 'Confondre le mode (la valeur) et son effectif.'],
  },
};
