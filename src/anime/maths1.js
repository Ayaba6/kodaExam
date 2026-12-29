// Cours animés de maths : nombres, racines, équations, vecteurs, Pythagore.
export default String.raw`
== intervalles
$axe 200x50 = M-95 0H95 ; r:M-50 0H50 ; −2@-50,24 ; 5@50,24 ; R:o-50,0,7 ; R:o50,0,7
$ouvert 200x50 = M-95 0H-57 ; M50 0H95 ; r:M-43 0H50 ; −2@-50,24 ; 5@50,24 ; r:o-50,0,7 ; R:o50,0,7
$infini 200x50 = M-95 0H95 ; v:M-20 0H95 ; 3@-20,24 ; V:o-20,0,7 ; v:M82 -9L95 0L82 9
# marche
[🥭  🥭  🥭 // r:entre 2 et 5 mangues]
awa: J'achète entre 2 et 5 mangues. C'est déjà un intervalle !
# tableau
[$axe // ~[−2 ; 5]]
prof: Un intervalle, c'est un morceau de la droite graduée.
[$axe // ~[−2 ; 5] // ~j:crochets fermés]
prof: Le crochet est comme une main. S'il tient la borne, elle est prise.
[$ouvert // ~]−2 ; 5]]
prof: Ici, le crochet tourne le dos à −2. La borne −2 est exclue.
[~−2 < x ≤ 5]
issa?: −2 < x ≤ 5. Quel intervalle j'écris ?
? *]−2 ; 5] / [−2 ; 5[
+ Oui ! −2 est exclu, 5 est pris.
- Le signe < exclut la borne. Le signe ≤ la prend.
[$infini // ~[3 ; +∞[]
prof!: Personne n'attrape l'infini : son crochet est toujours ouvert.
[~x < 4]
awa?: Et x < 4, comment ça s'écrit ?
? ]−∞ ; 4] / *]−∞ ; 4[
+ Bravo ! 4 est exclu, et l'infini reste ouvert.
- Regarde le signe : 4 est-il pris ?
= $axe  Crochet tourné vers l'intérieur : la borne est prise.
= $ouvert  Crochet tourné vers l'extérieur : la borne est exclue.
= $infini  Du côté de l'infini, le crochet est toujours ouvert.

== encadrements
# marche
[🍚  +  🐟 // r:200 à 300 F  b:100 à 400 F]
awa: Le riz coûte entre 200 et 300 F. Le poisson, entre 100 et 400 F.
awa?: Combien je vais payer en tout ?
? *Entre 300 et 700 F / Entre 100 et 300 F
+ Oui ! 200 + 100 au moins, et 300 + 400 au plus.
- Additionne les deux petits prix, puis les deux grands.
# tableau
[~2 < x < 5 // ~1 < y < 3 // ~j:3 < x + y < 8]
prof: Pour une somme, on additionne à gauche, puis à droite.
[~1 < y < 3 // ↓ // (−3)  ~< −y <  (o:−1)]
prof!: Pour une différence, attention ! On retourne d'abord y.
(−3)*: Avec le signe moins, l'ordre se renverse. Je passe devant !
[~2 < x < 5 // ~−3 < −y < −1 // ~j:−1 < x − y < 4]
prof: Ensuite on additionne : 2 − 3 = −1, et 5 − 1 = 4.
[~3 < a < 4 // ~2 < b < 5]
issa?: Et a × b, avec des nombres positifs ?
? *Entre 6 et 20 / Entre 5 et 9
+ Bravo ! 3 × 2 = 6 à gauche, 4 × 5 = 20 à droite.
- 5 et 9, c'est la somme. Ici, on multiplie.
= 🍚  Somme : gauche avec gauche, droite avec droite.
= (−3)  Différence : on encadre d'abord −y, et l'ordre se renverse.
= ×  Produit : on multiplie les bornes, si tout est positif.

== absolue
$route 210x60 = M-100 10H100 ; 🏠@0,-10,30 ; −5@-80,30 ; 0@0,30 ; 5@80,30 ; r:M-80 10H0 ; v:M0 10H80
# champ
[$route // 👦  👧]
prof: La maison est à zéro. Awa est à 5, Issa est à −5.
awa?: Qui est le plus loin de la maison ?
? Awa / Issa / *Personne
+ Oui ! Ils sont tous les deux à 5 pas de la maison.
- Compte les pas jusqu'à la maison, des deux côtés.
# tableau
[~|5| = 5 // ~|−5| = 5]
prof: La valeur absolue, c'est la distance à zéro.
[(−5)  →  (v:5)]
(−5)*: Entre les deux barres, je laisse mon signe moins à la porte !
[~|x − 3| = 5 // ~x − 3 = 5 // ~x − 3 = −5]
prof: Une distance de 5, c'est possible à droite et à gauche. Deux cas !
[~x = 8   ou   x = −2]
issa*: Je trouve 8 et −2. Deux solutions !
[~|x| = −4]
prof?: Et |x| = −4, combien de solutions ?
? *Aucune / Deux : 4 et −4
+ Bravo ! Une distance n'est jamais négative.
- Une distance peut-elle être négative ?
= $route  La valeur absolue, c'est la distance à zéro.
= (v:5)  |X| = 5 donne deux cas : X = 5 ou X = −5.
= (−5)  Une valeur absolue n'est jamais négative.

== sans-barres
$dist 200x60 = M-95 5H95 ; r:M-60 5H40 ; −2@-60,28 ; 3@40,28 ; R:o-60,5,6 ; R:o40,5,6 ; r:5@-10,-12,20
$deux 200x70 = M-95 5H95 ; v:M0 5H95 ; r:M-95 5H0 ; W:o0,5,6 ; 3@0,28 ; r:négatif@-50,-12 ; v:positif@50,-12
# ville
[$dist]
awa: Du kilomètre −2 au kilomètre 3, il y a 5 kilomètres.
# tableau
[~|−2 − 3| = 5]
prof: Distance entre a et b : la valeur absolue de leur différence.
[~|7 − 12|]
issa?: La distance entre 7 et 12 ?
? −5 / *5
+ Oui ! Une distance est toujours positive.
- Une distance ne peut pas être négative.
[~|2x − 6| // ~2x − 6 = 0  →  x = 3]
prof: Pour enlever les barres, cherche où ça change de signe : ici, 3.
[$deux // ~|2x − 6|]
prof: À droite de 3, c'est positif : j'enlève les barres, c'est tout.
[$deux // ~−2x + 6]
prof!: À gauche, c'est négatif : je change tous les signes !
[~x ≤ 5 // ~|x − 5| = ?]
awa?: Si x est plus petit que 5, |x − 5| = ?
? *−x + 5 / −x − 5
+ Bravo ! Les deux signes ont changé.
- Change aussi le signe du 5.
= $dist  Distance entre a et b : |a − b|.
= $deux  Cherche où l'expression change de signe.
= ~r:−2x + 6  Si c'est négatif, change tous les signes.

== sommes-racines
# marche
[🥭  🥭  +  🥭  🥭  🥭 // ~5 mangues]
awa: 2 mangues et 3 mangues, ça fait 5 mangues. Facile !
[🥭  🥭  +  🍌  🍌  🍌]
issa?: Mais 2 mangues et 3 bananes ? Ça ne se mélange pas.
# tableau
[~2√3 + 5√3 = 7√3 // ~2√3 + 5√7]
prof: Les racines, c'est pareil. On additionne seulement les identiques.
[~√12 + √75]
issa~: √12 et √75 ne sont pas identiques. C'est fini ?
[~√12 = √(4 × 3) = 2√3 // ~√75 = √(25 × 3) = 5√3]
prof: Non ! Simplifie d'abord. Regarde : elles cachent toutes les deux √3.
[~2√3 + 5√3 − √3]
awa?: 2√3 + 5√3 − √3, ça fait combien ?
? 7√3 / *6√3
+ Oui ! √3, c'est une seule √3 : 2 + 5 − 1 = 6.
- √3 tout seul compte pour 1.
[~√9 + √16]
prof?: Et √9 + √16 ?
? *7 / √25
+ Bravo ! 3 + 4 = 7. On n'ajoute jamais sous la racine.
- Calcule chaque racine, puis additionne.
= 🥭  On additionne seulement les racines identiques.
= ~n:√12 = 2√3  Avant d'additionner, on simplifie chaque racine.
= ~r:√9 + √16  On n'ajoute jamais sous la racine : 3 + 4 = 7.

== developper-racines
$porte 90x70 = b:M-30 30V-30H30V30 ; √@0,0,34
# maison
[$porte  (5)]
(5): Je vis sous une racine. Quand je me multiplie par moi-même, je sors !
# tableau
[~√5 × √5 = 5]
prof: Une racine au carré redevient un nombre. C'est magique !
[~(√5 + 3)² // ~= (√5)² + 2 × √5 × 3 + 3²]
prof: On développe comme avec des x : A², puis 2AB, puis B².
[~(√5)² = 5 // ~2 × √5 × 3 = 6√5 // ~3² = 9]
issa: 5, puis 6√5, puis 9.
[~5 + 6√5 + 9]
awa?: Qu'est-ce que je peux additionner ?
? *14 + 6√5 / 20√5
+ Oui ! Les nombres ensemble. La racine reste à part.
- 14 est un nombre, 6√5 est une racine. Ça ne se mélange pas.
[~(2√3)²]
prof?: Piège ! Combien fait (2√3)² ?
? 6 / *12
+ Bravo ! 2² = 4, et 4 × 3 = 12.
- Le 2 aussi est au carré : 4 × 3.
[~(√7 − 2)(√7 + 2) = 7 − 4 = 3]
prof*: Et avec A − B et A + B, les racines disparaissent !
= (5)  Une racine fois elle-même redevient un nombre.
= ~r:2AB  Dans (A + B)², n'oublie jamais 2AB.
= ~n:(2√3)² = 12  Le nombre de devant aussi est au carré.

== denominateur
$frac 90x80 = M-32 0H32 ; 6@0,-20,24 ; r:√3@0,22,24
# maison
[$frac // r:interdit en bas]
prof: Règle de politesse : pas de racine en bas dans la réponse.
issa?: Comment je la fais partir ?
# tableau
[f:6|√3  ×  f:√3|√3]
prof: Multiplie en haut et en bas par √3. La fraction ne change pas.
[f:6 × √3|3  =  ~2√3]
awa*: En bas, √3 × √3 = 3. La racine est partie !
[f:10|√5  =  ~?]
prof?: À toi : 10 divisé par √5 ?
? *2√5 / 2
+ Oui ! 10√5 divisé par 5, ça fait 2√5.
- Multiplie en haut et en bas par √5.
[f:4|√5 − 1  ×  f:√5 + 1|√5 + 1]
prof!: Et si le bas est √5 − 1 ? On appelle son jumeau : √5 + 1.
[~(√5 − 1)(√5 + 1) // ~= 5 − 1 = 4]
issa: Le bas devient 4. Il reste √5 + 1.
[~√7 + 2]
prof?: Quel est le jumeau de √7 + 2 ?
? *√7 − 2 / √2 + 7
+ Bravo ! On change seulement le signe du milieu.
- On garde les nombres, on change le signe du milieu.
= $frac  Pas de racine en bas dans une réponse finale.
= f:√3|√3  On multiplie en haut et en bas par la même racine.
= ~n:√5 + 1  Le jumeau de √5 − 1 est √5 + 1 : il fait partir la racine.

== comparer-racines
# champ
[(3√2)  (b:4)]
(3√2): Je suis plus grand que toi !
(b:4)!: Prouve-le ! On ne voit pas bien combien tu vaux.
# tableau
[~(3√2)² = 9 × 2 = 18 // ~4² = 16]
prof: On compare les carrés. Au carré, les racines disparaissent.
[~18 > 16 // ~j:3√2 > 4]
awa*: 18 est plus grand que 16. Donc 3√2 gagne !
[~2√5   et   5]
prof?: Lequel est le plus grand : 2√5 ou 5 ?
? *5 / 2√5
+ Oui ! 4 × 5 = 20, et 5² = 25.
- (2√5)² = 4 × 5 = 20. Et 5² ?
[~3 < 4 // ~r:−3 > −4]
prof!: Avec un signe moins, l'ordre s'inverse.
[~√((1 − √2)²)]
prof?: 1 − √2 est négatif. Que vaut la racine de son carré ?
? 1 − √2 / *√2 − 1
+ Bravo ! Une racine est toujours positive.
- Une racine ne peut pas donner un nombre négatif.
= (3√2)  Pour comparer deux nombres positifs, compare leurs carrés.
= ~r:−3 > −4  Avec le signe moins, l'ordre s'inverse.
= ~n:√(x²) = |x|  Une racine est toujours positive.

== carre-egal
$pre 100x100 = V:M-45 -45H45V45H-45Z ; n:25 m²@0,0,20
# champ
[$pre]
awa: Mon jardin carré mesure 25 mètres carrés. Son côté ? 5 mètres !
# tableau
[(5)  (o:−5) // ~5² = 25   (−5)² = 25]
(o:−5): Et moi ? (−5) × (−5) = 25 aussi. Ne m'oublie pas !
[~x² = 25 // ~j:x = 5   ou   x = −5]
prof: x² = 25 a deux solutions : 5 et −5.
[~2x² − 6 = 44 // ~2x² = 50 // ~x² = 25]
prof: D'abord, laisse x² tout seul. Ensuite, prends les racines.
[~x² = 49]
issa?: Quelles sont les solutions de x² = 49 ?
? 7 seulement / *−7 et 7
+ Oui ! Toujours deux, quand le nombre est positif.
- Et −7 au carré, ça fait combien ?
[~x² = −9]
prof?: Et x² = −9 ?
? *Aucune solution / −3 et 3
+ Bravo ! Un carré n'est jamais négatif.
- 3 fois 3 = 9, et −3 fois −3 = 9 aussi. Jamais −9.
[~k > 0 : deux // ~k = 0 : une seule // ~k < 0 : aucune]
prof: Regarde le nombre de droite : il te dit combien de solutions.
= (o:−5)  N'oublie jamais la solution négative.
= ~n:x² seul  D'abord x² tout seul, ensuite la racine.
= ~r:x² = −9  Un carré n'est jamais négatif : aucune solution.

== vecteurs-chasles
$trajet 200x120 = r:M-80 40L0 -40M-12 -36L0 -40L-2 -27 ; b:M0 -40L80 40M68 36L80 40L78 27 ; A@-88,54 ; B@0,-54 ; C@88,54
$direct 200x120 = g:M-80 40L0 -40L80 40 ; v:M-80 40H80M68 33L80 40L68 47 ; A@-88,54 ; B@0,-54 ; C@88,54
$para 190x110 = M-75 40L-35 -35H75L35 40Z ; r:M-75 40H35 ; v:M-75 40L-35 -35 ; j:M-75 40L75 -35 ; A@-84,50 ; B@42,50 ; C@84,-40 ; D@-42,-44
# ville
[🏠  →  🏫  →  🏪]
issa: Je vais de la maison à l'école, puis de l'école à la boutique.
# tableau
[$trajet]
prof: Un vecteur, c'est un trajet. A vers B, puis B vers C.
[$direct // ~AB + BC = AC]
prof: Au total, je suis allé de A à C. C'est la relation de Chasles !
[~A(B) + (B)C = AC]
awa: La lettre du milieu est la même. Elle disparaît.
[~MN + NP]
prof?: Vecteur MN plus vecteur NP ?
? *Le vecteur MP / Le vecteur NM
+ Oui ! N est au milieu, il disparaît.
- Tu pars de M, tu passes par N. Où arrives-tu ?
[~−CB = BC]
prof: Un signe moins ? On fait demi-tour : on échange les lettres.
[$para]
prof?: ABCD est un parallélogramme. Le vecteur AB est égal à…
? CD / *DC
+ Bravo ! AB et DC vont dans le même sens.
- Regarde les flèches : de C vers D, on va en arrière.
= $direct  Chasles : AB + BC = AC. La lettre du milieu disparaît.
= ~n:−CB = BC  Un signe moins : on échange les lettres.
= $para  Parallélogramme ABCD : AB = DC, dans cet ordre.

== vecteurs-calcul
$pas 170x110 = g:M-70 40H80M-60 48V-48 ; r:M-60 40H20 ; b:M20 40V-20 ; v:M-60 40L20 -20M6 -17L20 -20L15 -7 ; 4@-20,53 ; 3@31,10
# champ
[$pas]
awa: 4 pas à droite, 3 pas en haut. Voilà mon vecteur : (4 ; 3).
# tableau
[~A(1 ; 2)   B(5 ; 3) // ~AB : (5 − 1 ; 3 − 2) // ~j:AB : (4 ; 1)]
prof: Vecteur AB : l'arrivée moins le départ.
[~A(2 ; 1)   B(3 ; 6)]
issa?: Et ici, le vecteur AB ?
? *(1 ; 5) / (−1 ; −5)
+ Oui ! 3 − 2 = 1, et 6 − 1 = 5.
- L'arrivée, c'est B. Fais B moins A.
[~u (2 ; 1) // ~2u (4 ; 2)]
prof: Doubler un vecteur ? On multiplie x, et aussi y.
[~2u (4 ; 2) // ~v (3 ; −4) // ~j:2u + v (7 ; −2)]
prof: Pour additionner : les x ensemble, puis les y ensemble.
[~u (1 ; 3) // ~v (2 ; −5)]
awa?: À moi : u + v ?
? *(3 ; −2) / (3 ; 8)
+ Bravo ! 1 + 2 = 3, et 3 − 5 = −2.
- 3 + (−5), ce n'est pas 8. Attention au signe.
= $pas  Un vecteur : combien à droite, combien en haut.
= ~n:B − A  Vecteur AB : arrivée moins départ.
= ~n:x avec x  On calcule les x d'un côté, les y de l'autre.

== colineaires
$paral 180x90 = r:M-70 20L-20 -20M-33 -18L-20 -20L-25 -7 ; b:M-20 40L70 -32M57 -30L70 -32L65 -20
$aligne 180x70 = g:M-85 25L85 -25 ; W:o-70,20,5 ; W:o-10,3,5 ; W:o65,-19,5 ; A@-70,-2 ; B@-10,-18 ; C@62,-38
# ville
[🚲  →  🚲  →]
issa: Deux vélos sur la même route : ils ont la même direction.
# tableau
[$paral]
prof: Deux vecteurs de même direction sont colinéaires.
[~u (2 ; 3)   v (4 ; 6) // ~2 × 6 = 12 // ~3 × 4 = 12]
prof: Le test : on croise les produits. C'est égal ? Colinéaires !
awa*: 12 et 12. Ils sont colinéaires !
[~u (1 ; 2)   v (3 ; 5)]
prof?: Et ceux-là ?
? Oui, colinéaires / *Non
+ Oui ! 1 × 5 = 5, mais 2 × 3 = 6. Ce n'est pas égal.
- Croise : 1 × 5, puis 2 × 3.
[$aligne // ~AB et AC colinéaires]
prof: Pour prouver que trois points sont alignés, teste AB et AC.
[$aligne]
issa?: Quels vecteurs je choisis ?
? *Deux qui partent du même point / N'importe lesquels
+ Bravo ! AB et AC partent tous les deux de A.
- AB et AC ont un point commun. Lequel ?
= $paral  Colinéaires : la même direction.
= ~n:x × y' = y × x'  Le test : on croise, et on compare.
= $aligne  AB et AC colinéaires : A, B et C sont alignés.

== equations
$bal 180x90 = m:M0 40V-20M-70 -20H70M-20 40H20 ; g:M-70 -20L-88 14H-52ZM70 -20L52 14H88Z
# marche
[⚖️ // r:x + 3  =  b:8]
awa: Une équation, c'est une balance. Les deux côtés pèsent pareil.
[r:x  =  b:5]
prof: J'enlève 3 des deux côtés. Il reste x = 5.
# tableau
[~2x + 1 = 7 // ~2x = 6 // ~j:x = 3]
prof: J'enlève 1, puis je divise par 2. Toujours des deux côtés !
[~3x − 2 = 10]
issa?: Et 3x − 2 = 10 ?
? *x = 4 / x = 8/3
+ Oui ! 3x = 12, donc x = 4.
- −2 passe de l'autre côté et devient +2.
[~−2x ≤ 6 // ~r:x ≥ −3]
prof!: Attention ! Diviser par un nombre négatif retourne le signe.
[~−3x < 12]
awa?: Alors, −3x < 12 donne…
? x < −4 / *x > −4
+ Bravo ! On divise par −3 : le signe se retourne.
- On divise par un nombre négatif. Que fait le signe ?
[~S = ]−4 ; +∞[]
prof: Et une inéquation se finit par un intervalle.
= ⚖️  Ce que tu fais à gauche, fais-le à droite.
= ~r:−2x ≤ 6  Diviser par un négatif retourne le signe.
= ~n:]−4 ; +∞[  Une inéquation donne un intervalle.

== equations-fractions
# maison
[🍞  →  f:1|2  f:1|3]
awa~: Une moitié plus un tiers, ça fait cinq. Je déteste les fractions !
prof*: Alors, on les fait disparaître !
# tableau
[f:x|2  +  f:x|3  =  ~5]
prof?: Quel nombre se divise par 2 et par 3 ?
? 5 / *6
+ Oui ! 6 = 2 × 3. C'est notre nombre magique.
- 5 divisé par 2 ne tombe pas juste.
[~×6 // ~3x + 2x = 30]
prof: On multiplie tout par 6. Même le 5 de droite !
[~5x = 30 // ~j:x = 6]
issa*: Plus de fractions ! x = 6.
[f:x|4  +  f:x|2  =  ~3]
awa?: Ici, je multiplie par 4. J'obtiens…
? *x + 2x = 12 / x + 2x = 3
+ Bravo ! 3x = 12, donc x = 4.
- Tu as oublié de multiplier le 3 de droite.
[~−(x + 1) = −x − 1]
prof!: Un moins devant une fraction change tous les signes du haut.
= ~n:×6  Multiplie tout par un nombre divisible par les dénominateurs.
= ~r:5 → 30  N'oublie pas le nombre de droite.
= f:x|2  Après, c'est une équation ordinaire.

== equations-produit
# maison
[(x − 3)  ×  (r:x + 4)  =  ~0]
(x − 3): Notre produit vaut zéro. L'un de nous deux est nul !
(r:x + 4)!: C'est toi, ou c'est moi ?
# tableau
[~(x − 3)(x + 4) = 0 // ~x − 3 = 0   ou   x + 4 = 0]
prof: On écrit les deux cas. Une équation devient deux petites équations.
[~j:x = 3   ou   x = −4]
issa*: Deux solutions : 3 et −4 !
[~(x − 5)(2x + 6) = 0]
prof?: Les solutions de celle-ci ?
? *5 et −3 / −5 et 3
+ Oui ! x = 5, et 2x = −6 donne x = −3.
- x − 5 = 0 donne x = 5, pas −5.
[~x² + 7x = 0 // ~x(x + 7) = 0]
prof!: Ici, ne divise jamais par x ! Mets x en facteur.
[~x(x + 7) = 0]
awa?: Et les solutions sont…
? −7 seulement / *0 et −7
+ Bravo ! x = 0 compte aussi.
- Le premier facteur, c'est x. Il peut valoir 0.
= (x − 3)  Produit nul : un des facteurs est nul.
= ~n:deux cas  Une équation produit donne deux petites équations.
= ~r:÷ x  Ne divise jamais par x : tu perds la solution 0.

== problemes
# ville
[🚕 // r:300 F  +  b:100 F par km]
issa: Le taxi demande 300 F, puis 100 F par kilomètre.
[💰 // ~1 000 F]
issa?: J'ai 1 000 F. Jusqu'où je peux aller ?
# tableau
[~x = nombre de km]
prof: Première chose : donne un nom à ce que tu cherches.
[~300 + 100x ≤ 1 000]
prof: Puis traduis la phrase. « Ne pas dépasser », c'est ≤.
[~100x ≤ 700]
awa?: Donc x est plus petit ou égal à…
? *7 / 10
+ Oui ! 700 divisé par 100. Issa peut faire 7 km.
- N'oublie pas d'enlever les 300 F du début.
[~r:x = 7 // ~v:Il peut faire 7 km au maximum.]
prof!: x = 7, ce n'est pas la réponse. Finis par une phrase !
[r:Awa a 5 ans de plus qu'Issa]
prof?: Issa a x ans. Quel est l'âge d'Awa ?
? *x + 5 / 5x
+ Bravo ! « De plus que », on ajoute.
- 5x, c'est cinq fois plus. Ici, c'est 5 de plus.
= 🚕  Donne d'abord un nom : x = ce que je cherche.
= ~n:≤  « Au maximum » : ≤. « De plus que » : on ajoute.
= ~v:7 km  Finis par une phrase, avec l'unité.

== pythagore
$echelle 130x130 = m:M45 60V-50 ; g:M-50 60H60 ; j:M-35 60L45 -30 ; 4 m@66,15 ; 3 m@5,74 ; ?@-10,0,20
$tri 150x110 = M-55 40H55L-55 -40Z ; M-55 28H-43V40 ; A@-66,50 ; B@-66,-46 ; C@66,48 ; j:M-55 -40L55 40
# maison
[$echelle]
issa?: Le mur fait 4 m. Mon échelle est à 3 m du mur. Quelle longueur ?
# tableau
[$tri]
prof: Un angle droit ! Le côté en face, le plus long, c'est l'hypoténuse.
[$tri // ~BC² = AB² + AC²]
prof: Pythagore : le carré du grand est la somme des deux autres carrés.
[~BC² = 3² + 4² // ~BC² = 9 + 16 = 25]
awa: 9 plus 16, ça fait 25.
[~BC² = 25]
prof?: Alors, BC mesure…
? 25 m / *5 m
+ Oui ! √25 = 5. L'échelle mesure 5 mètres.
- 25, c'est le carré. Prends la racine !
[$tri // ~BC = 13   AB = 5]
prof?: Ici, on cherche un petit côté. AC² = ?
? 13² + 5² / *13² − 5²
+ Bravo ! 169 − 25 = 144. AC = 12.
- Un petit côté : on part du grand, et on soustrait.
= $echelle  Un angle droit ? Pense à Pythagore.
= $tri  Hypoténuse : on additionne les deux carrés.
= ~n:√25 = 5  N'oublie pas la racine à la fin.

== pythagore-reciproque
$corde 160x110 = j:M-50 40H30L-50 -40Z ; 3@-64,0 ; 4@-10,54 ; 5@6,-10 ; r:M-50 28H-38V40
$carre 110x110 = M-40 -40H40V40H-40Z ; j:M-40 40L40 -40 ; a@0,53 ; a√2@-12,-8
$equi 120x110 = M-50 40H50L0 -46Z ; r:M0 40V-46 ; a@-36,-10 ; a/2@25,53
# champ
[$corde]
awa: Le maçon fait un triangle de 3, 4 et 5 avec sa corde. L'angle est droit !
# tableau
[~5² = 25 // ~3² + 4² = 9 + 16 = 25]
prof: Il vérifie : 25 = 25. Égalité ! Donc le triangle est rectangle.
[~6   8   11]
prof?: Côtés 6, 8 et 11. Rectangle ?
? Oui / *Non
+ Oui, tu as raison : 121 n'est pas égal à 36 + 64 = 100.
- 11² = 121. Et 6² + 8² = 36 + 64 ?
[~r:Commence par le plus long côté]
prof!: Toujours le plus long côté tout seul d'un côté.
[$carre]
prof: Dans un carré de côté a, la diagonale est a√2.
[$equi]
prof: Dans un triangle équilatéral, la hauteur est a√3 divisé par 2.
[~carré de côté 5 cm]
issa?: La diagonale de ce carré ?
? *5√2 cm / 10 cm
+ Bravo ! Le côté fois √2.
- La diagonale est plus courte que deux côtés.
= $corde  L'égalité est vraie ? Le triangle est rectangle.
= $carre  Diagonale du carré : a√2.
= $equi  Hauteur du triangle équilatéral : a√3 / 2.

== relations-metriques
$haut 190x120 = M-80 40H80L-22 -48Z ; r:M-22 -48V40 ; B@-90,48 ; C@90,48 ; A@-22,-60 ; H@-22,54
# maison
[⛺  $haut]
awa: Ma tente fait un triangle. Le piquet du milieu, c'est la hauteur !
# tableau
[$haut]
prof: L'angle A est droit. La hauteur tombe en H.
[$haut // ~BC × AH = AB × AC]
prof: Première formule : grand côté fois hauteur = petit fois petit.
[~10 × AH = 6 × 8]
prof?: BC = 10, AB = 6 et AC = 8. Combien vaut AH ?
? *4,8 / 48
+ Oui ! 48 divisé par 10.
- 48, c'est 10 fois AH. Divise encore.
[$haut // ~AH² = BH × CH]
prof: La hauteur au carré, c'est morceau fois morceau.
[$haut // ~AB² = BH × BC]
prof: Et un côté au carré, c'est son morceau fois le grand côté.
[~BH = 4   CH = 9]
issa?: BH = 4 et CH = 9. Et AH ?
? 36 / *6
+ Bravo ! AH² = 36, donc AH = 6.
- 36, c'est AH au carré.
= $haut  Il faut un angle droit et sa hauteur.
= ~n:BC × AH = AB × AC  Grand côté fois hauteur = petit fois petit.
= ~n:AH² = BH × CH  Morceau fois morceau. Puis la racine.

== projection
$mangue 170x120 = g:M-75 45H75 ; 🥭@0,-35,30 ; r:M0 -15V45 ; M0 35H10V45 ; M@26,-35 ; H@0,58
$ombre 170x110 = M-60 40H70 ; b:M-55 20L50 -35 ; g:M-55 20V40M50 -35V40 ; r:M-55 40H50 ; A@-66,14 ; B@60,-42 ; H@-55,54 ; K@50,54
# champ
[$mangue]
issa: Une mangue tombe tout droit. Elle touche le sol en H.
prof: H est le projeté de M. C'est le chemin le plus court vers le sol.
# tableau
[$ombre]
prof: Un bâton AB a une ombre HK. L'ombre est plus courte que le bâton.
[~HK = AB × rapport // ~HK = 10 × 0,6 = 6 cm]
prof: On multiplie par le rapport. Il est toujours entre 0 et 1.
[~AB = 20 cm   rapport 0,5]
awa?: Et ici, l'ombre mesure…
? *10 cm / 40 cm
+ Oui ! 20 × 0,5 = 10.
- L'ombre n'est jamais plus longue que le bâton.
[~HK = 6   rapport 0,3]
prof?: Ici, on connaît l'ombre. AB = ?
? 6 × 0,3 / *6 ÷ 0,3
+ Bravo ! Pour revenir au bâton, on divise : 20.
- Le bâton est plus long que l'ombre.
= $mangue  Projeter, c'est descendre tout droit, à angle droit.
= $ombre  L'ombre = le bâton × le rapport.
= ~n:0 à 1  Le rapport est entre 0 et 1.
`;
