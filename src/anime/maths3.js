// Cours animés de maths : fonctions, systèmes, statistiques, cercle, isométries, solides.
export default String.raw`
== rationnelles
# maison
[🍰  ÷  (r:0)]
(r:0): Partager un gâteau entre zéro personne ? Impossible !
# tableau
[f:x + 3|x − 2]
prof: Le bas d'une fraction ne doit jamais être zéro.
[~x − 2 = 0 // ~r:x = 2 : interdit]
prof: On cherche la valeur interdite : ici, c'est 2.
[f:x² − 9|(x − 3)(x + 1)]
awa?: Et ici, quelles valeurs sont interdites ?
? 3 seulement / *3 et −1
+ Oui ! Chaque facteur du bas peut faire zéro.
- Il y a deux facteurs en bas.
[f:(x − 3)(x + 3)|(x − 3)(x + 1)  =  f:x + 3|x + 1]
prof: Ensuite, on factorise en haut. (x − 3) est partout : on simplifie.
[f:x + 3|x + 1]
prof?: Peut-on encore simplifier les x ?
? *Non / Oui, il reste 3
+ Bravo ! On simplifie des facteurs, jamais des termes.
- x + 3 est une somme. Rien n'est multiplié.
= (r:0)  On ne divise jamais par zéro.
= ~n:d'abord  Les valeurs interdites, avant de simplifier.
= ~r:x + 3  On simplifie des facteurs, jamais les morceaux d'une somme.

== rationnelles-images
# labo
[(2)  →  ⚙️  →  (v:7)]
prof: La machine f reçoit un nombre et en rend un autre : son image.
# tableau
[~f(x)  =  f:x + 5|x − 1]
prof: Pour l'image de 2, je remplace x par 2.
[f:2 + 5|2 − 1  =  ~7]
issa: 7 sur 1. L'image de 2 est 7.
[(?)  →  ⚙️  →  (v:3)]
awa?: Et si on connaît la sortie, 3 ? On cherche l'entrée !
[~x + 5 = 3(x − 1) // ~x + 5 = 3x − 3]
prof: L'antécédent : on écrit f(x) = 3, et on résout.
[~−2x = −8]
awa?: Donc x = ?
? *4 / −4
+ Oui ! L'antécédent de 3 est 4.
- −8 divisé par −2 : moins par moins…
[~r:x ≠ 1]
prof?: Pourquoi x = 1 est interdit ?
? *Le bas serait zéro / 1 est trop petit
+ Bravo ! 1 − 1 = 0, en bas.
- Remplace x par 1 dans x − 1.
= ⚙️  Image : je remplace x et je calcule.
= (?)  Antécédent : je résous f(x) = k.
= ~r:bas ≠ 0  Vérifie que ta solution n'est pas interdite.

== systemes-directs
# marche
[🥭  +  🍊  =  ~50 F]
awa: Une mangue et une orange : 50 F. Combien coûte chacune ?
prof: Deux inconnues. Il faut donc une deuxième information !
# tableau
[~x + y = 5 // ~2x − y = 1]
prof: Regarde : +y en haut, −y en bas. Additionnons !
[~3x = 6 // ~j:x = 2]
issa*: y a disparu ! Il reste x = 2.
[~2 + y = 5]
awa?: Je reviens à la première ligne. y = ?
? *3 / 7
+ Oui ! La solution est (2 ; 3).
- 2 plus combien égale 5 ?
[~x + y = 4 // ~3x + 2y = 9]
prof: Ici, rien ne disparaît. Multiplie la première ligne par 2.
[~x + y = 4   × 2]
prof?: Qu'est-ce que j'obtiens ?
? 2x + 2y = 4 / *2x + 2y = 8
+ Bravo ! Toute la ligne est multipliée, à droite aussi.
- Le 4 de droite aussi est multiplié.
= 🍊  Deux inconnues : il faut deux équations.
= ~n:+y et −y  On fait disparaître une lettre.
= ~n:(2 ; 3)  On trouve l'autre, et on écrit le couple : x puis y.

== systemes-graphique
$croix 170x120 = g:M-75 45H75M-55 55V-50 ; r:M-70 50L50 -48 ; b:M-65 -40L65 42 ; J:o-3,-1,6 ; j:M@14,-6
$parall 160x100 = r:M-60 35L30 -40 ; b:M-20 40L65 -32
# ville
[🚶  →  ➕  ←  🚲]
issa: Deux routes se croisent. C'est là qu'on se retrouve !
# tableau
[$croix]
prof: Chaque équation est une droite. La solution : le point de rencontre.
[$croix // ~M(1 ; 2)]
prof: On lit x d'abord, puis y. Ici : (1 ; 2).
[~y = x + 1  →  1 + 1 = 2 // ~y = −x + 3  →  −1 + 3 = 2]
awa*: Je vérifie dans les deux équations. C'est bon !
[$parall]
prof?: Ces droites sont parallèles. Combien de solutions ?
? *Aucune / Une seule
+ Oui ! Elles ne se croisent jamais.
- Vont-elles se rencontrer un jour ?
[~y = 2x + 1 // ~2y = 4x + 2]
issa?: Et si c'est deux fois la même droite ?
? Une seule solution / *Une infinité
+ Bravo ! Tous les points sont communs.
- Tous leurs points sont en commun.
= $croix  La solution est le point de rencontre.
= $parall  Parallèles : aucune solution.
= ~n:vérifie !  Teste le couple dans les deux équations.

== systemes
# marche
[🎟️  🎟️ // r:adulte : x  b:enfant : y]
prof: Un problème ? D'abord, je donne un nom à chaque inconnue.
[~10 billets // ~4 adultes de plus]
awa: 10 billets en tout. 4 billets adultes de plus que d'enfants.
# tableau
[~x + y = 10 // ~x − y = 4]
issa: Deux phrases, deux équations.
[~2x = 14 // ~j:x = 7]
prof: J'additionne les deux lignes : y disparaît.
[~7 + y = 10]
awa?: Donc le nombre d'enfants, c'est…
? *3 / 17
+ Oui ! 7 adultes et 3 enfants.
- 7 plus combien égale 10 ?
[~y = 2x // ~x + y = 12 // ~x + 2x = 12]
prof: Autre méthode : si y = 2x, je le remplace directement.
[~3x = 12]
prof?: La solution (x ; y) est…
? (8 ; 4) / *(4 ; 8)
+ Bravo ! x = 4, puis y = 2 × 4 = 8.
- x d'abord : 12 ÷ 3 = 4. Puis y = 2x.
= 🎟️  Donne un nom aux inconnues, puis deux équations.
= ~n:combiner  J'additionne ou je soustrais pour éliminer.
= ~n:remplacer  Si y = 2x, je remplace y partout.

== affines-images
# labo
[(4)  →  ⚙️  →  (v:7) // ~×3   puis   −5]
prof: La machine f multiplie par 3, puis enlève 5.
# tableau
[~f(x) = 3x − 5 // ~f(4) = 3 × 4 − 5 = 7]
prof: L'image de 4 : je remplace x par 4. Je trouve 7.
[~f(x) = 3x − 5 // ~3x − 5 = 7]
awa: Dans l'autre sens, l'antécédent de 7 : je résous l'équation.
[~f(x) = 2x + 1]
issa?: L'image de 5, c'est…
? *11 / 2
+ Oui ! 2 × 5 + 1 = 11.
- Remplace x par 5, et calcule.
[~3x + 2 : affine // ~3x : linéaire // ~2 : constante]
prof: Trois familles : affine, linéaire si b = 0, constante si a = 0.
[~g(x) = −4x]
prof?: Et g(x) = −4x ?
? Constante / *Linéaire
+ Bravo ! Il n'y a rien après : b = 0.
- Constante, ce serait sans x.
= ⚙️  Image : j'entre x, je calcule f(x).
= (?)  Antécédent : je résous f(x) = k.
= ~n:b = 0  Linéaire : f(x) = ax, sans rien après.

== affines
$monte 160x100 = g:M-70 38H70M-45 46V-44 ; v:M-65 38L55 -42 ; V:o-45,25,5 ; v:b@-58,18
# ville
[🚕 // r:200 F au départ  b:150 F par km]
awa: 200 F au départ, et 150 F par kilomètre.
# tableau
[~f(x) = 150x + 200]
prof: C'est une application affine : a = 150 et b = 200.
[$monte]
prof: Son dessin est une droite. b, c'est la hauteur au départ.
[~f(1) = 5   f(3) = 11 // ~a  =  f:11 − 5|3 − 1]
awa?: Je calcule a. Il vaut…
? *3 / 6
+ Oui ! 6 divisé par 2 = 3.
- 6 en haut, 2 en bas.
[~5 = 3 × 1 + b // ~b = 2 // ~j:f(x) = 3x + 2]
prof: Puis je remplace pour trouver b. Voilà la formule !
[~f(x) = −2x + 9]
prof?: Cette application est-elle croissante ?
? Oui / *Non, décroissante
+ Bravo ! a = −2 est négatif : elle descend.
- Regarde le signe de a.
= 🚕  a : le prix par km. b : le prix au départ.
= f:f(x₂) − f(x₁)|x₂ − x₁  Pour a, garde le même ordre en haut et en bas.
= $monte  a positif : ça monte. a négatif : ça descend.

== affines-graphique
$lire 180x120 = g:M-75 45H80M-60 55V-55 ; j:M-70 40L60 -50 ; r:M10 45V-15 ; r:M10 -15H-60M-50 -21L-60 -15L-50 -9 ; r:2@10,57 ; r:3@-71,-15
$lire2 180x120 = g:M-75 45H80M-60 55V-55 ; j:M-70 40L60 -50 ; v:M-60 -15H10V45M4 35L10 45L16 35 ; v:3@-71,-15 ; v:2@10,57
# ville
[🚶  →  ⬆️  →  🏠]
issa: Pour aller chez Awa : tout droit, je tourne, tout droit !
# tableau
[$lire]
prof: Image de 2 : je pars de 2 en bas, je monte, je tourne à gauche.
[$lire // ~f(2) = 3]
awa: J'arrive à 3. L'image de 2 est 3 !
[$lire2]
prof: Antécédent de 3 : le chemin inverse. Je pars de l'axe vertical.
[$lire2]
prof?: Pour un antécédent, je pars de quel axe ?
? L'axe des x / *L'axe des y
+ Oui ! Et j'arrive sur l'axe des x.
- L'axe des x, c'est pour l'image.
[~M(2 ; 3) sur la droite]
awa?: L'antécédent de 3 est…
? *2 / 3
+ Bravo ! L'image de 2 est 3, l'antécédent de 3 est 2.
- On connaît y = 3. On cherche x.
= $lire  Image : de l'axe des x vers l'axe des y.
= $lire2  Antécédent : de l'axe des y vers l'axe des x.
= ➕  Toujours tout droit, en suivant les carreaux.

== affines-intervalles
$brise 170x110 = g:M-70 42H75M-55 50V-50 ; r:M-55 42L-10 -5 ; b:M-10 -5L70 -32 ; g:M-10 -5V42 ; 2@-10,55
# marche
[🚲 // r:300 F l'heure  b:puis 100 F]
issa: Louer ce vélo : 300 F l'heure. Après 2 heures, 100 F l'heure !
# tableau
[$brise]
prof: La règle change en route. Le dessin est une ligne brisée.
[~x ≤ 2 : f(x) = 3x // ~x ≥ 2 : f(x) = x + 4]
prof: Deux morceaux, deux formules. On choisit d'abord le morceau.
[~f(5) = ? // ~r:3x  v:x + 4]
awa?: Pour x = 5, quelle formule ?
? 3x / *x + 4
+ Oui ! 5 est plus grand que 2. f(5) = 9.
- 5 est-il plus petit que 2 ?
[~f(1) = ? // ~r:3x  v:x + 4]
issa?: Et f(1) ?
? *3 / 5
+ Bravo ! 1 est dans le premier morceau : 3 × 1.
- 1 ≤ 2 : c'est le premier morceau.
[$brise]
prof!: Et jamais les deux formules à la fois !
= 🚲  Parfois, la règle change en route.
= ~n:où est x ?  Cherche d'abord dans quel morceau est x.
= $brise  Le graphique est fait de plusieurs segments.

== stats
# maison
[🥭  🥭  🥭  🍊  🍊]
awa: 5 élèves choisissent un fruit. 3 mangues et 2 oranges.
# tableau
[~effectif : 3 // ~fréquence : 3/5 = 0,6 // ~60 %]
prof: L'effectif, c'est combien. La fréquence, c'est la part du total.
[~8  8  13  13  13]
prof: Des notes maintenant. 2 élèves ont 8, et 3 élèves ont 13.
[~2 × 8 + 3 × 13 = 55 // ~55 ÷ 5 = 11]
issa: Moyenne : je multiplie par l'effectif, j'additionne, je divise par 5.
[~8 + 13 = 21 // ~21 ÷ 2 = 10,5]
prof?: Un élève écrit ça. C'est juste ?
? Oui / *Non, il oublie les effectifs
+ Oui, tu as raison : il y a plus de 13 que de 8.
- Combien d'élèves ont 13 ?
[~8 : 2 élèves // ~13 : 3 élèves]
awa?: Le mode de cette série, c'est…
? *13 / 3
+ Bravo ! Le mode est la valeur, pas son effectif.
- 3, c'est l'effectif. On veut la valeur.
= 🥭  Effectif : combien de fois.
= ~n:÷ 5  Moyenne : valeurs × effectifs, divisé par le total.
= ~n:mode  Le mode : la valeur la plus fréquente.

== classes
$histo 170x100 = g:M-65 40H65 ; B:M-50 10H-10V40H-50Z ; R:M-10 -35H30V40H-10Z ; 0@-50,52 ; 10@-10,52 ; 20@30,52
# marche
[🥚  🥚  🥚  🥚 // 📦  📦]
awa: Trop d'œufs ! Je les range dans des boîtes. Voilà des classes.
# tableau
[~[0 ; 10[  [10 ; 20[]
prof: Chaque classe a un début et une fin.
[~[10 ; 20[]
issa?: La note 20 est dans cette classe ?
? Oui / *Non
+ Oui, tu as raison : le crochet tourne le dos à 20.
- Regarde le crochet du côté de 20.
[$histo]
prof: L'histogramme : un rectangle par classe. Le plus haut, c'est la classe modale.
[~centre de [10 ; 20[ : 15]
prof: Pour la moyenne, chaque classe devient son centre.
[~[0;10[ : 3  [10;20[ : 7 // ~(5 × 3 + 15 × 7) ÷ 10]
awa?: La moyenne vaut…
? *12 / 7
+ Bravo ! 15 + 105 = 120, divisé par 10.
- 15 + 105 = 120. Divise par 10.
= 📦  Une classe [10 ; 20[ contient 10, mais pas 20.
= ~n:(10 + 20) ÷ 2  On utilise le centre de la classe.
= $histo  La classe modale : le rectangle le plus haut.

== cumules
# champ
[👦  👧  👦  👧  👦]
prof: Rangez-vous du plus petit au plus grand !
[👦  👧  ⬇️  👧  👦]
prof: Celui du milieu, c'est la médiane.
# tableau
[~8  12  5  10  14]
awa?: La médiane de ces notes ? Que faire d'abord ?
? *Ranger les notes / Prendre celle du milieu
+ Oui ! On range toujours avant.
- 5 est au milieu, mais ce n'est pas rangé !
[~5  8  j:10  12  14]
issa*: Rangées : la médiane est 10.
[~note 8 : 3 élèves // ~note 10 : 4 élèves // ~j:au plus 10 : 7]
prof: Cumuler, c'est additionner au fur et à mesure.
[~8 : 3  10 : 4  12 : 5]
prof?: Combien d'élèves ont au moins 10 ?
? 4 / *9
+ Bravo ! 4 + 5 : ceux qui ont 10, et ceux qui ont plus.
- « Au moins 10 » : 10 et tout ce qui est plus grand.
= ~n:5 8 10 12 14  Médiane : je range, puis je prends le milieu.
= ~n:au plus  Cumul croissant : la valeur et les plus petites.
= ~n:au moins  Cumul décroissant : la valeur et les plus grandes.

== diagrammes
$camem 120x120 = g:o0,0,50 ; R:M0 0V-50A50 50 0 0 1 50 0Z ; B:M0 0H50A50 50 0 1 1 0 -50Z ; vélo@19,-19,11 ; à pied@-16,16,13
$barres 160x100 = g:M-65 40H65 ; B:M-55 15H-20V40H-55Z ; R:M-20 -35H15V40H-20Z ; V:M15 -8H50V40H15Z
# maison
[🍕]
issa: Une pizza à partager. Plus on est nombreux, plus la part est grosse !
# tableau
[$camem]
prof: Le diagramme circulaire : tout le disque fait 360 degrés.
[~360 ÷ 40 = 9°]
prof: 40 élèves dans la classe. Chacun a droit à 9 degrés.
[~10 élèves à vélo]
awa?: 10 élèves viennent à vélo. Quel angle ?
? *90° / 10°
+ Oui ! 10 × 9 = 90. Un quart du disque.
- Chaque élève compte pour 9 degrés.
[$barres]
prof: Pour l'histogramme, la hauteur montre l'effectif. Rectangles collés !
[$camem]
prof?: Comment vérifier que mes angles sont bons ?
? Leur somme fait 100 / *Leur somme fait 360°
+ Bravo ! Le tour complet.
- 100, c'est pour les pourcentages.
= 🍕  Un disque entier : 360 degrés.
= ~n:360 ÷ total  L'angle pour une personne, puis fois l'effectif.
= $barres  Histogramme : des rectangles collés.

== inequations-couple
$plan 170x120 = V:M-70 -50H-10L55 50H-70Z ; g:M-70 25H70M-40 50V-50 ; r:M-10 -50L55 50 ; W:o-40,25,5 ; O@-52,38
# champ
[🌾  🚧  🌾]
awa: La clôture coupe le champ en deux. De quel côté est ma chèvre ?
# tableau
[$plan]
prof: La droite coupe la feuille en deux. Un seul côté est solution.
[~2x + y − 4 < 0 // ~O : 0 + 0 − 4 = −4]
prof: Je teste un point facile : O, le zéro.
[~−4 < 0]
issa?: Donc O est solution ?
? *Oui / Non
+ Oui ! On garde le côté de O.
- −4 est-il plus petit que 0 ?
[~r:< ou > : droite exclue // ~v:≤ ou ≥ : droite comprise]
prof!: N'oublie pas de dire si la clôture est comprise.
[~x + y − 3 > 0]
awa?: Je teste O : −3 > 0. C'est faux. Je garde…
? Le côté de O / *L'autre côté
+ Bravo ! Le test est faux : on change de côté.
- O n'est pas solution. Alors son côté non plus.
= 🚧  La droite coupe le plan en deux côtés.
= $plan  Teste O : vrai, je garde son côté. Faux, l'autre.
= ~n:≤  Avec ≤ ou ≥, la droite est comprise.

== inequations-systeme
$deux 160x110 = V:o-20,0,42 ; B:o22,0,42 ; J:M1 -36A42 42 0 0 1 1 36A42 42 0 0 1 1 -36Z
# marche
[👕  +  👟 // r:pas plus de 5 000 F // b:au moins 2 t-shirts]
awa: Deux règles à respecter en même temps !
# tableau
[$deux]
prof: Une solution doit être dans les deux zones : la partie commune.
[~x + y − 5 < 0 // ~x − y > 0]
prof: Voici deux inéquations. Testons le couple (1 ; 2).
[~1 + 2 − 5 = −2 < 0   ✅ // ~1 − 2 = −1 > 0   ❌]
issa?: Vrai, puis faux. (1 ; 2) est-il solution ?
? Oui, à moitié / *Non
+ Oui, tu as raison : il faut tout respecter.
- Une seule règle cassée, et c'est perdu.
[~x + y − 5 < 0 // ~x − y > 0]
prof?: Et (3 ; 1) ?
? *Solution / Pas solution
+ Bravo ! −1 < 0 et 2 > 0 : les deux sont vraies.
- 3 + 1 − 5 = −1. Et 3 − 1 = 2.
[~n ≤ 4,6  →  4]
prof!: Pour des objets, on arrondit en dessous : 4 t-shirts, pas 4,6.
= $deux  Les solutions sont dans la partie commune.
= ✅  Toutes les inéquations doivent être vraies.
= 👕  Des objets ? Un nombre entier, arrondi en dessous.

== droite-cercle
$sec 150x110 = o0,0,42 ; r:M-65 22H65 ; j:M0 0V22 ; J:o0,0,4 ; j:d@9,11,12
$tan 150x110 = o0,0,42 ; v:M-65 42H65 ; j:M0 0V42 ; J:o0,0,4
$ext 150x120 = o0,-10,38 ; b:M-65 48H65 ; j:M0 -10V48 ; J:o0,-10,4
# ville
[⚽  ➖]
issa?: Mon ballon touche-t-il la ligne ?
# tableau
[$sec]
prof: On compare deux longueurs : la distance d au centre, et le rayon r.
[$sec // ~d < r : 2 points]
prof: d plus petite que r : la droite traverse. Elle est sécante.
[$tan // ~d = r : 1 point]
prof: d égale r : elle touche à peine. Elle est tangente.
[$ext]
awa?: Et si d est plus grande que r ?
? *Aucun point commun / Un point commun
+ Oui ! La droite est extérieure.
- La droite est trop loin du centre.
[$sec // ~r = 5   d = 3 // ~5² − 3² = 16]
prof: Pour la corde : Pythagore donne la moitié. √16 = 4.
[~moitié de la corde = 4 cm]
issa?: Donc la corde entière mesure…
? 4 cm / *8 cm
+ Bravo ! Deux moitiés de 4 cm.
- 4, c'est seulement la moitié.
= $sec  d < r : sécante, deux points.
= $tan  d = r : tangente, un seul point.
= $ext  d > r : extérieure, aucun point.

== tangente
$tang 170x120 = o-30,0,42 ; r:M12 -50V50 ; j:M-30 0H12 ; b:M-30 0L12 45 ; M4 0V8H12 ; O@-40,-8 ; T@24,0 ; P@24,46
# ville
[🚲]
awa: La roue touche la route en un seul point.
# tableau
[$tang]
prof: La tangente touche le cercle en T. Là, elle est perpendiculaire au rayon.
[$tang]
prof?: Où est l'angle droit du triangle OTP ?
? En O / *En T
+ Oui ! Au point de contact.
- L'angle droit est là où la droite touche le cercle.
[~OP² = OT² + PT²]
prof: Un angle droit ? Pythagore ! OP est l'hypoténuse.
[~OT = 3   OP = 5 // ~PT² = 25 − 9 = 16]
issa: PT est un petit côté : je soustrais.
awa?: Donc PT = ?
? *4 cm / 16 cm
+ Bravo ! √16 = 4.
- 16, c'est PT au carré.
[📐  $tang]
prof: Pour la tracer : l'équerre sur le rayon, au point T.
= $tang  La tangente est perpendiculaire au rayon, en T.
= ~n:Pythagore  Triangle OTP rectangle en T.
= 📐  Tracer : la perpendiculaire au rayon, au point T.

== isometries-images
$sym 170x100 = J:M-65 20L-35 -30L-25 20Z ; B:M65 20L35 -30L25 20Z ; g:M0 -45V45
$centre 170x100 = J:M-65 10L-35 -40L-25 10Z ; B:M65 -10L35 40L25 -10Z ; R:o0,0,5 ; r:I@0,-14
# maison
[$sym]
awa: Dans le miroir, je suis pareille, mais retournée !
# tableau
[⛷️  →  b:glisser // 🦋  →  j:plier // 🎡  →  v:tourner]
prof: Glisser, plier ou tourner : la figure ne se déforme pas.
[~M(3 ; 1) + u(2 ; 5) // ~N(5 ; 6)]
prof: Glisser, c'est la translation : j'ajoute le vecteur.
[~M(3 ; 1) // ~axe des x : (3 ; −1)]
prof: Plier sur l'axe des x : seul y change de signe.
[~M(3 ; 1) // ~axe des y : ?]
issa?: Et si je plie sur l'axe des y ?
? (3 ; −1) / *(−3 ; 1)
+ Oui ! C'est x qui change de signe.
- L'axe des y est vertical : on change de côté, à gauche.
[$centre // ~M(3 ; 1)   I(1 ; 2)]
awa?: Symétrie de centre I : I est au milieu. N = ?
? *(−1 ; 3) / (2 ; 1,5)
+ Bravo ! 2 × 1 − 3 = −1, et 2 × 2 − 1 = 3.
- I est le milieu de [MN], pas l'arrivée.
= ⛷️  Translation : on ajoute le vecteur.
= $sym  Axe des x : y change de signe. Axe des y : x change.
= $centre  Symétrie centrale : I est le milieu.

== isometries-proprietes
$tourne 170x100 = J:M-70 25L-35 -25L-25 25Z ; B:M25 -20L75 -10L65 25Z ; r:M-15 -30Q10 -45 25 -32M14 -38L25 -32L15 -26
# maison
[🚪  →  🚪]
issa: Je déplace la porte. Elle garde sa taille et sa forme !
# tableau
[$tourne]
prof: Longueurs, angles, aires, milieux : tout est conservé.
[~ABC  →  DEF // ~AB = 5 cm]
awa?: A donne D, B donne E. Combien mesure DE ?
? *5 cm / 10 cm
+ Oui ! Une isométrie garde les longueurs.
- La figure bouge, mais elle ne grandit pas.
[🔍  →  ~r:non !]
prof!: Un agrandissement change la taille : ce n'est pas une isométrie.
[~I  +  J  =  ~2 IJ]
prof: Deux symétries centrales, I puis J : on glisse de 2 fois IJ.
[~deux axes parallèles, 3 cm]
prof?: Deux axes parallèles, à 3 cm. On glisse de…
? 3 cm / *6 cm
+ Bravo ! Le double de la distance.
- C'est le double de la distance.
[~deux axes perpendiculaires // ↓ // ~symétrie centrale]
prof: Et deux axes perpendiculaires donnent une symétrie centrale.
= 🚪  Une isométrie garde longueurs, angles et aires.
= ~n:A → D  Suis l'ordre des lettres.
= ~n:× 2  Deux axes parallèles : on glisse du double.

== solides
$cone 110x120 = j:M-42 38L0 -50L42 38 ; j:o0,38,42,12 ; r:M0 -50V38 ; r:h@9,0
$cyl 110x120 = b:M-42 -38V38M42 -38V38 ; b:o0,38,42,12 ; b:o0,-38,42,12
$pyr 120x120 = v:M-50 30L10 48L50 18L0 -50ZM0 -50L10 48M50 18L-8 4L-50 30
# maison
[$cone  $cyl]
awa: Avec trois cônes de sable, je remplis un cylindre. Essaie !
# tableau
[$cone // f:base × hauteur|3]
prof: Voilà pourquoi on divise par 3. Pour la pyramide aussi !
[$pyr // ~base 36   hauteur 5]
issa?: Le volume de cette pyramide ?
? 180 cm³ / *60 cm³
+ Oui ! 36 × 5 = 180, divisé par 3.
- 180, c'est la boîte entière. Divise par 3.
[$cone // ~base = π × r²]
prof!: Pour un cône : le rayon, pas le diamètre !
[~× k  × k²  × k³]
prof: Une réduction : longueurs fois k, aires fois k², volumes fois k³.
[~k = 1/2]
prof?: Si k = 1/2, le volume est multiplié par…
? 1/2 / *1/8
+ Bravo ! 1/2 trois fois de suite.
- Volume : k fois k fois k.
= $cone  Volume = base × hauteur, divisé par 3.
= ~n:π × r²  La base d'un cône : utilise le rayon.
= ~n:k, k², k³  Longueur, aire, volume.

== solides-longueurs
$cone 130x130 = j:M-45 40L0 -50L45 40 ; j:o0,40,45,12 ; r:M0 -50V40H45 ; r:h@-10,0 ; b:M0 -50L45 40 ; b:g@34,-10 ; r:r@22,32,13
$boite 170x100 = M-65 -15H35V40H-65ZM-65 -15L-35 -40H65L35 -15M65 -40V15L35 40 ; r:M-65 40L65 -40
# maison
[📦  🥢]
issa?: Mon bâton entre-t-il dans le carton ? En diagonale, peut-être !
# tableau
[$cone]
prof: Dans un solide, cherche le triangle rectangle caché.
[$cone // ~g² = r² + h²]
prof: Dans le cône : le rayon, la hauteur, et la génératrice g.
[~r = 3   h = 4]
awa?: Rayon 3, hauteur 4. La génératrice ?
? *5 cm / 7 cm
+ Oui ! 9 + 16 = 25, et √25 = 5.
- On additionne les carrés, puis on prend la racine.
[$boite // ~d² = L² + l² + h²]
prof: Dans une boîte, la diagonale : trois carrés à additionner.
[~L = 2   l = 2   h = 1]
issa?: Ma boîte : 2, 2 et 1. La diagonale ?
? *3 / 9
+ Bravo ! 4 + 4 + 1 = 9, et √9 = 3.
- 9, c'est la diagonale au carré.
= $cone  Cône : g² = r² + h².
= $boite  Boîte : on additionne trois carrés.
= ~n:√  N'oublie pas la racine à la fin.

== solides-section
$coupe 140x130 = v:M-50 35L10 55L50 25L0 -55ZM0 -55L10 55M50 25L-8 8L-50 35 ; r:M-25 -10L5 0L25 -15L-4 -24Z
# maison
[🔪  🧀]
awa: Je coupe la pointe, bien à plat. La coupe a la même forme !
# tableau
[$coupe]
prof: La coupe est parallèle à la base. Même forme, en plus petit.
[~k  =  f:petite hauteur|grande hauteur]
prof: Le rapport k : on mesure toujours depuis le sommet.
[$coupe // ~hauteur 10, coupe à 5]
issa?: Combien vaut k ?
? *1/2 / 2
+ Oui ! 5 sur 10. k est plus petit que 1.
- C'est une réduction : k est plus petit que 1.
[~36 × 1/2 × 1/2 = 9 cm²]
prof: La base fait 36 cm². Une aire : on multiplie deux fois par k.
[~V = 80 cm³   k = 1/2]
awa?: Grande pyramide : 80 cm³. La petite ?
? 40 cm³ / *10 cm³
+ Bravo ! 80 × 1/2 × 1/2 × 1/2.
- Un volume : trois fois k.
= 🔪  Coupe parallèle à la base : même forme, plus petite.
= ~n:k depuis le sommet  Petite hauteur sur grande hauteur.
= ~n:k × k × k  Aire : deux fois k. Volume : trois fois k.
`;
