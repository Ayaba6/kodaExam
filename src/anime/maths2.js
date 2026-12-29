// Cours animés de maths : calcul littéral, Thalès, repère, droites, angles, trigonométrie.
export default String.raw`
== reduire-ordonner
# marche
[🥭  🍌  🥭  🍌  🥭]
awa~: Quel désordre ! Des mangues et des bananes partout.
[🥭  🥭  🥭 // 🍌  🍌]
prof: On range : les mangues ensemble, les bananes ensemble. C'est réduire !
# tableau
[~3x² + 2x + 5x + 4 // ~j:3x² + 7x + 4]
prof: Les x² avec les x², les x avec les x, les nombres avec les nombres.
[~2x² + 3x]
issa?: Et 2x² + 3x, ça fait 5x³ ?
? *Non, on ne peut pas réduire / Oui
+ Oui ! x² et x, ce sont deux fruits différents.
- Peut-on additionner une mangue et une banane ?
[~(x + 2)(3x − 1) // ~3x² − x + 6x − 2]
prof: Pour développer, chacun salue chacun : quatre produits.
[~3x² − x + 6x − 2]
awa?: Je réduis. Ça donne…
? 3x² + 7x − 2 / *3x² + 5x − 2
+ Bravo ! −1 + 6 = 5.
- −x, c'est −1x. Donc −1 + 6…
[~5 − 2x + x² // ↓ // ~j:x² − 2x + 5]
prof: Ordonner : la plus grande puissance passe devant.
= 🥭  Réduire : on range ce qui se ressemble.
= ~n:4 produits  (a + b)(c + d) donne quatre produits.
= ~n:x² − 2x + 5  Ordonner : la plus grande puissance d'abord.

== polynomes
$aire 120x120 = B:M-50 -50H20V20H-50Z ; V:M20 20H50V50H20Z ; J:M20 -50H50V20H20Z ; J:M-50 20H20V50H-50Z ; n:a²@-15,-15,22 ; n:ab@35,-15 ; n:ab@-15,35 ; n:b²@35,35
# champ
[$aire]
awa: Mon champ carré a pour côté a + b. Il a quatre morceaux !
prof: a², b², et deux morceaux ab. N'oublie pas les jaunes !
# tableau
[~(a + b)² = a² + 2ab + b²]
prof: Voilà l'identité : a², plus 2ab, plus b².
[~(x + 5)²]
issa?: Je développe. C'est…
? x² + 25 / *x² + 10x + 25
+ Oui ! 2 × x × 5 = 10x.
- Il manque les deux morceaux jaunes : 2ab.
[~(a − b)² = a² − 2ab + b²]
prof: Avec un moins, seul le 2ab change de signe.
[~(a − b)(a + b) = a² − b²]
prof*: Et ici, les morceaux du milieu s'annulent !
[~16x² − 25]
awa?: 16x² − 25, sous forme de produit ?
? *(4x − 5)(4x + 5) / (4x − 5)²
+ Bravo ! 16x², c'est 4x au carré. 25, c'est 5 au carré.
- C'est A² − B². Il faut un moins et un plus.
= $aire  (a + b)² : deux carrés et deux morceaux ab.
= ~r:2ab  Le piège : oublier 2ab.
= ~n:a² − b²  a² − b² = (a − b)(a + b)

== factoriser
# marche
[🎒  🎒  🎒]
awa: Trois sacs. Dans chaque sac, une mangue et une banane.
[~3  ×  🎒 // ~3  🥭  +  ~3  🍌]
prof: Factoriser, c'est remettre dans les sacs ce qui était sorti.
# tableau
[~3a + 3b = 3(a + b)]
prof: 3 est partout. C'est le facteur commun : il passe devant.
[~5x² + 10x]
issa?: Quel est le plus grand facteur commun ?
? 5 / *5x
+ Oui ! 5x² + 10x = 5x(x + 2).
- x aussi est dans les deux morceaux.
[~(x+1)(x+4) − (x+1)(3x−2) // ~j:(x + 1)[(x + 4) − (3x − 2)]]
prof: Un facteur peut être une parenthèse entière.
[~−(3x − 2) = −3x + 2]
prof!: Attention au moins : il change tous les signes !
[~x² + 6x + 9]
awa?: Pas de facteur commun. Je pense à une identité…
? *(x + 3)² / (x + 9)²
+ Bravo ! 3² = 9 et 2 × 3 = 6.
- 9 est le carré de quel nombre ?
= 🎒  Factoriser : trouver ce qui est commun et le mettre devant.
= ~r:−( … )  Un moins change tous les signes de la parenthèse.
= ~n:A² − B²  Pas de facteur commun ? Pense aux identités.

== thales
$arbre 190x110 = V:M42 -45L70 45H14Z ; g:M-85 45H80 ; m:M-40 45V8 ; j:M-85 45L42 -45 ; A@-88,57
$thales 180x130 = M-10 -52L-70 48H70Z ; r:M-34 -12H18 ; A@-10,-61 ; B@-80,54 ; C@80,54 ; r:M@-46,-14 ; r:N@30,-14
# champ
[$arbre]
issa?: Comment mesurer un arbre sans grimper ?
prof*: Avec un bâton et son ombre. C'est l'idée de Thalès !
# tableau
[$thales]
prof: (MN) est parallèle à (BC). Il y a un petit et un grand triangle.
[f:AM|AB  =  f:AN|AC  =  f:MN|BC]
prof: Les rapports sont égaux. Le petit en haut, le grand en bas.
[$thales  f:2|5  =  f:MN|10]
awa?: AM = 2, AB = 5 et BC = 10. MN = ?
? *4 cm / 25 cm
+ Oui ! 2 × 10 ÷ 5 = 4.
- Produit en croix : 2 fois 10, divisé par 5.
[$thales]
prof?: AM = 2 et MB = 3. Quelle longueur je mets en bas ?
? MB = 3 / *AB = 5
+ Bravo ! Les deux longueurs partent du sommet A.
- On part toujours du sommet A.
[r:(MN) parallèle à (BC)]
prof!: Dans ta copie, écris d'abord que les droites sont parallèles.
= $arbre  Deux droites parallèles ? Les longueurs sont proportionnelles.
= f:AM|AB  Le petit triangle en haut, le grand en bas.
= $thales  Toutes les longueurs partent du sommet A.

== thales-papillon
$pap 170x130 = M-28 -48L62 48M28 -48L-62 48 ; r:M-28 -48H28 ; b:M-62 48H62 ; A@16,-14 ; N@-38,-50 ; M@38,-50 ; B@-72,52 ; C@72,52
# champ
[🦋]
🦋*: Regarde mes deux ailes. Thalès marche aussi avec moi !
# tableau
[$pap]
prof: Deux droites se croisent en A. Deux parallèles les coupent.
[$pap  f:AM|AB  =  f:AN|AC  =  f:MN|BC]
prof: La petite aile en haut, la grande aile en bas.
[$pap  f:2|6  =  f:MN|9]
issa?: AM = 2, AB = 6, BC = 9. Et MN ?
? *3 cm / 27 cm
+ Oui ! 2 × 9 ÷ 6 = 3.
- 2 fois 9, puis divisé par 6.
[f:AM|AB  =  f:AC|AN]
prof?: J'ai écrit ces deux rapports. C'est juste ?
? Oui / *Non, un rapport est renversé
+ Bravo ! Petite aile en haut, partout : AN sur AC.
- AC est dans la grande aile. Doit-il être en haut ?
[$pap]
awa*: M et B sont sur la même droite, qui passe par A. Je suis les ailes !
= 🦋  Deux droites qui se croisent et deux parallèles : c'est Thalès.
= f:petite|grande  Toujours la petite aile en haut.
= $pap  Chaque longueur part du point A.

== thales-reciproque
$echelle 70x120 = m:M-22 55V-55M22 55V-55 ; j:M-22 35H22M-22 12H22M-22 -11H22M-22 -34H22
$thales 180x130 = M-10 -52L-70 48H70Z ; r:M-34 -12H18 ; A@-10,-61 ; B@-80,54 ; C@80,54 ; r:M@-46,-14 ; r:N@30,-14
# maison
[$echelle  🔨]
issa?: Sur mon échelle, les barreaux ont l'air parallèles. Mais en être sûr ?
# tableau
[$thales]
prof: On ne fait pas confiance à ses yeux. On calcule deux rapports.
[f:AM|AB  =  f:2|6  =  f:1|3]
prof: Le premier rapport : AM sur AB, simplifié. Un tiers.
[f:AN|AC  =  f:3|9  =  ~?]
awa?: Le second rapport, simplifié ?
? *1/3 / 3
+ Oui ! 3 sur 9, c'est un tiers. Les rapports sont égaux.
- Divise le haut et le bas par 3.
[f:1|3  =  f:1|3 // ~v:(MN) parallèle à (BC)]
prof*: Rapports égaux, points dans le même ordre : parallèles !
[f:2|5  ~et  f:3|8]
prof?: Et si je trouve 2/5 et 3/8 ?
? Parallèles / *Pas parallèles
+ Bravo ! 0,4 n'est pas égal à 0,375.
- 2 ÷ 5 = 0,4. Et 3 ÷ 8 = 0,375.
= $echelle  Pour prouver des parallèles : la réciproque de Thalès.
= ~n:2 rapports  On calcule chaque rapport séparément.
= ~n:même ordre  Les points doivent être dans le même ordre.

== partage-segment
$seg 200x50 = M-90 0H90M-90 -8V8M90 -8V8 ; g:M-54 -6V6M-18 -6V6M18 -6V6M54 -6V6 ; r:M-90 0H18 ; A@-90,22 ; r:M@18,22 ; B@90,22
# maison
[🥖]
awa: Un pain à couper en 5 parts égales. J'en veux 3 !
# tableau
[$seg // f:3|5]
prof: Le bas dit en combien de parts on coupe. Le haut, combien on en prend.
[$seg // ~AB = 10 cm]
prof?: AB fait 10 cm. Une part mesure…
? *2 cm / 5 cm
+ Oui ! 10 divisé en 5 parts.
- On coupe 10 cm en 5 parts.
[$seg // ~AM = 3 × 2 = 6 cm]
issa: Je prends 3 parts de 2 cm. AM = 6 cm.
[~AB = 12 cm   AM = 2/3 de AB]
awa?: Ici, AM mesure…
? 6 cm / *8 cm
+ Bravo ! 12 ÷ 3 = 4, puis 2 × 4 = 8.
- Une part : 12 divisé par 3. Et on en prend 2.
[📐  📏]
prof: Au compas : des parts égales sur une droite, puis des parallèles.
= 🥖  Le bas : combien de parts. Le haut : combien j'en prends.
= $seg  Cherche d'abord la longueur d'une seule part.
= ~n:MB = AB − AM  MB, c'est ce qui reste.

== repere
$rep 180x130 = g:M-80 50H85M-70 60V-60 ; r:M-50 30H40 ; b:M40 30V-40 ; j:M-50 30L40 -40 ; A@-60,22 ; B@50,-46 ; r:3@-5,43 ; b:4@52,-4
# ville
[🏠  →  🏫]
issa: Je suis en A, l'école est en B. Quelle distance à vol d'oiseau ?
# tableau
[~A(1 ; 2)   B(4 ; 6)]
prof: Le vecteur AB : arrivée moins départ. 4 − 1, et 6 − 2.
[$rep]
prof: 3 pas à droite, 4 pas en haut. Un triangle rectangle est caché !
[~AB = √(3² + 4²) // ~AB = √25]
awa?: Donc la distance AB est…
? *5 / 25
+ Oui ! C'est Pythagore.
- Il reste la racine à calculer.
[~r:Repère orthonormé !]
prof!: Pour une distance, le repère doit être orthonormé. Vérifie !
[~A(2 ; 3)   B(−1 ; 7)]
prof?: Le vecteur AB, ici ?
? *(−3 ; 4) / (3 ; −4)
+ Bravo ! −1 − 2 = −3, et 7 − 3 = 4.
- B moins A : −1 − 2 = ?
[~(−3)² = 9]
prof: Et au carré, −3 donne 9. Jamais −9 !
= 🏠  Vecteur AB : l'arrivée B moins le départ A.
= $rep  La distance, c'est Pythagore dans le repère.
= ~n:(−3)² = 9  Un carré est toujours positif.

== orthogonaux
$ortho 150x110 = r:M-50 40L-10 -40M-20 -31L-10 -40L-6 -27 ; b:M-50 40L50 40M39 33L50 40L39 47
$droit 130x110 = r:M-40 40V-45M-47 -34L-40 -45L-33 -34 ; b:M-40 40H55M44 33L55 40L44 47 ; M-40 25H-25V40
# maison
[🧱  📐]
issa?: Mon mur est-il bien droit ? Je n'ai pas d'équerre…
# tableau
[$droit]
prof: Deux vecteurs qui font un angle droit sont orthogonaux.
[~u (3 ; 2)   v (−4 ; 6) // ~3 × (−4) + 2 × 6]
prof: Le test : x fois x, plus y fois y.
[~−12 + 12 = 0]
awa*: Ça fait zéro. L'angle est droit !
[~u (1 ; 2)   v (4 ; −2)]
prof?: Et ces deux vecteurs ?
? *Orthogonaux / Pas orthogonaux
+ Oui ! 4 − 4 = 0.
- 1 × 4 = 4, et 2 × (−2) = −4.
[~r:croiser  =  colinéaires // ~v:ne pas croiser  =  orthogonaux]
prof!: Ne mélange pas : ici, on ne croise pas les lettres.
[~u (2 ; 3)   v (3 ; 2)]
issa?: 2 × 3 + 3 × 2 = 12. Alors ?
? Orthogonaux / *Pas orthogonaux
+ Bravo ! Il faut trouver exactement zéro.
- Pour un angle droit, la somme doit valoir 0.
= $droit  Orthogonaux : un angle droit.
= ~n:xx' + yy' = 0  Le test : x fois x, plus y fois y, égale zéro.
= ~r:≠ colinéaires  On ne croise pas, et le repère est orthonormé.

== quadrilatere
$mil 170x70 = M-70 20L70 -25 ; W:o-70,20,5 ; W:o70,-25,5 ; R:o0,-2,6 ; A@-70,36 ; B@70,-40 ; r:I@0,16
$para 170x100 = M-70 35L-35 -35H70L35 35Z ; A@-80,42 ; B@44,44 ; C@80,-38 ; D@-44,-40
# champ
[👦  ⚽  👧]
awa: Le ballon est juste au milieu de nous deux.
# tableau
[$mil]
prof: Le milieu, c'est la moyenne. La moyenne des x, puis des y.
[~A(1 ; 2)   B(5 ; −4) // ~x : (1 + 5) ÷ 2 = 3]
prof?: Et le y du milieu ?
? 3 / *−1
+ Oui ! 2 − 4 = −2, puis divisé par 2.
- 2 + (−4) = −2. Et la moitié ?
[$para // ~AB = DC]
prof: Vecteur AB = vecteur DC ? C'est un parallélogramme.
[$para  +  📐]
issa: S'il a en plus un angle droit, c'est un rectangle.
[$para  +  ~AB = AD]
prof?: Et s'il a deux côtés voisins égaux ?
? *Un losange / Un rectangle
+ Bravo ! Et avec les deux à la fois, c'est un carré.
- Rectangle, c'est l'angle droit.
= $mil  Le milieu : on additionne et on divise par 2.
= $para  AB = DC : parallélogramme.
= 📐  Angle droit : rectangle. Côtés égaux : losange. Les deux : carré.

== cercle
$cer 140x130 = o0,0,52 ; j:M-52 0H52L-20 -48Z ; R:o0,0,4 ; B@-62,0 ; C@62,0 ; A@-24,-59 ; r:I@0,14
# tableau
[~A(0;0)  B(6;0)  C(0;8)]
prof: Trois points. Quel triangle est-ce ? On calcule les côtés.
[~AB² = 36 // ~AC² = 64 // ~BC² = 100]
awa: J'ai les trois carrés : 36, 64 et 100.
[~36 + 64 = 100]
prof?: Que dit cette égalité ?
? *ABC est rectangle en A / ABC est isocèle
+ Oui ! C'est la réciproque de Pythagore.
- Isocèle, ce serait deux côtés égaux.
[$cer]
prof: Un triangle rectangle entre dans un cercle. L'hypoténuse est un diamètre !
[$cer // ~I = milieu de [BC]]
prof: Le centre est donc le milieu de l'hypoténuse.
[$cer // ~BC = 10]
issa?: L'hypoténuse mesure 10. Et le rayon ?
? 10 / *5
+ Bravo ! Le rayon, c'est la moitié du diamètre.
- 10, c'est le diamètre.
[👀  →  ~r:non !]
prof!: Et jamais « on voit que ». Il faut toujours calculer.
= ~n:3 côtés  Calcule les trois carrés, puis compare.
= $cer  L'hypoténuse est un diamètre du cercle.
= ~n:rayon = 10 ÷ 2  Le rayon est la moitié de l'hypoténuse.

== droites
$pente 180x110 = g:M-80 45H80M-60 52V-50 ; j:M-75 48L50 -45 ; r:M-20 7H15 ; b:M15 7V-19 ; r:1@-2,20 ; b:a@27,-6
# ville
[🚲 // $pente]
issa: Je monte la côte. Plus la pente est forte, plus c'est dur !
# tableau
[~y = ax + b // $pente]
prof: a, c'est la pente : j'avance de 1, je monte de a.
[~A(1 ; 3)   B(3 ; 7) // ~a  =  f:7 − 3|3 − 1  =  2]
prof: La pente : les y en haut, les x en bas.
[~3 = 2 × 1 + b]
awa?: Je remplace avec le point A. Donc b = ?
? *1 / 5
+ Oui ! La droite, c'est y = 2x + 1.
- 3 = 2 + b. Combien vaut b ?
[~y = 2x + 1 // ~y = 2x − 4]
prof: La même pente : ces droites sont parallèles.
[~y = 2x + 1]
prof?: La pente d'une droite perpendiculaire ?
? −2 / *−1/2
+ Bravo ! 2 × (−1/2) = −1.
- Le produit des deux pentes doit faire −1.
= $pente  a, c'est la pente : j'avance de 1, je monte de a.
= f:y − y|x − x  Pour a : les y en haut, les x en bas.
= ~n:a × a' = −1  Parallèles : même a. Perpendiculaires : produit −1.

== droites-points
$pt 180x100 = g:M-80 40H80M-60 48V-46 ; b:M-70 44L60 -42 ; V:o0,-2,6 ; R:o35,20,6 ; v:A@-14,-10 ; r:C@49,20
# ville
[🚌  →  🚏]
awa?: Mon arrêt est-il sur la ligne du bus ?
# tableau
[$pt // ~y = 3x − 1]
prof: L'équation est un test. On remplace x, et on regarde y.
[~A(2 ; 5) // ~3 × 2 − 1 = 5]
issa*: Je trouve 5, c'est bien le y de A. A est sur la droite !
[~C(1 ; 4)   et   y = 3x − 1]
awa?: Et C(1 ; 4) ?
? Il est sur la droite / *Il n'y est pas
+ Oui ! 3 − 1 = 2, et pas 4.
- 3 × 1 − 1 = 2. Est-ce que c'est 4 ?
[~y = ax + b  →  ~(1 ; a)]
prof: La droite a une flèche : son vecteur directeur est (1 ; a).
[~2x + 3y + 1 = 0]
prof?: Avec ax + by + c = 0, c'est (−b ; a). Ici ?
? *(−3 ; 2) / (2 ; 3)
+ Bravo ! b = 3, on met un moins devant.
- D'abord −b, puis a.
= 🚏  Remplace x : si tu trouves y, le point est sur la droite.
= ~n:(1 ; a)  Pour y = ax + b, la direction est (1 ; a).
= ~n:(−b ; a)  Pour ax + by + c = 0, la direction est (−b ; a).

== droites-tracer
$trace 180x120 = g:M-80 30H80M-40 55V-55 ; j:M-60 60L40 -50 ; R:o-40,38,6 ; R:o13,-20,6 ; r:−1@-56,34 ; r:B@27,-22
$descend 150x100 = g:M-65 30H65M-45 45V-45 ; r:M-60 -38L55 40
# maison
[📏  ✏️]
issa: Pour tracer une droite, il me faut combien de points ?
? 1 / *2
+ Oui ! Deux points suffisent.
- Par un seul point, il passe plein de droites.
# tableau
[~y = 2x − 1 // ~x = 0  →  y = −1 // ~x = 2  →  y = 3]
prof: Je choisis deux x faciles, et je calcule les y.
[$trace]
awa: Je place les deux points, et je trace à la règle.
[$trace // ~b = −1]
prof: À l'inverse, b se lit sur l'axe vertical, là où la droite le coupe.
[$trace // ~a = 2]
prof: Et a se lit en marchant : 1 pas à droite, 2 pas en haut.
[$descend]
prof?: Cette droite descend. Que dire de a ?
? a est positif / *a est négatif
+ Bravo ! Elle descend, donc a est négatif.
- Quand on avance, on perd de la hauteur.
= ~n:2 points  Deux points suffisent pour tracer une droite.
= $trace  b se lit sur l'axe vertical.
= $descend  a positif : ça monte. a négatif : ça descend.

== angles
$ang 140x140 = o0,0,56 ; b:M-43 36L0 0L43 36 ; r:M-43 36L0 -56L43 36 ; B:o0,0,4 ; A@-55,46 ; B@55,46 ; r:M@14,-64 ; b:O@0,-13
$dia 140x130 = o0,0,54 ; j:M-54 0H54 ; r:M-54 0L18 -51L54 0 ; A@-64,0 ; B@64,0 ; r:M@22,-61
# champ
[👀  →  🌳]
awa: Plus je m'éloigne de l'arbre, plus je le vois sous un petit angle.
# tableau
[$ang]
prof: En bleu, l'angle au centre. En rouge, l'angle inscrit. Même arc !
[$ang // ~inscrit = centre ÷ 2]
prof: Le rouge est plus loin : il vaut la moitié du bleu.
[$ang // ~AOB = 100°]
issa?: L'angle au centre fait 100°. Et l'angle AMB ?
? *50° / 200°
+ Oui ! L'angle inscrit est la moitié.
- L'angle inscrit est le plus petit.
[$ang]
prof: Deux angles inscrits qui regardent le même arc sont égaux.
[$dia]
prof?: Ici, [AB] est un diamètre. L'angle en M ?
? *90° / 45°
+ Bravo ! L'angle au centre est plat : 180. La moitié, 90.
- Au centre, l'angle est plat : 180°. Et la moitié ?
[r:même arc !]
prof!: Écris toujours : « ils interceptent le même arc ».
= $ang  Angle inscrit = angle au centre ÷ 2.
= $dia  Sur un diamètre, l'angle inscrit est droit.
= r:même arc  Écris toujours qu'ils interceptent le même arc.

== angles-figures
$iso 140x130 = o0,0,54 ; j:M0 0L-42 34H42Z ; J:o0,0,4 ; O@0,-12 ; A@-52,44 ; B@52,44
$quad 140x130 = o0,0,54 ; v:M-50 -20L10 -53L52 14L-20 50Z ; A@-61,-24 ; B@14,-63 ; C@63,18 ; D@-24,61
# tableau
[$iso]
prof: O est le centre. OA et OB sont deux rayons. Que remarques-tu ?
? *Le triangle est isocèle / Le triangle est rectangle
+ Oui ! Deux rayons sont toujours égaux.
- Deux rayons ont la même longueur.
[$iso // ~AOB = 100°]
awa?: L'angle en O fait 100°. Et les deux autres ?
[~180 − 100 = 80 // ~80 ÷ 2 = 40°]
prof: Il reste 80°, à partager en deux : 40° chacun.
[$quad]
prof: Quatre points sur un cercle : les angles opposés font 180° ensemble.
[$quad // ~A = 70°]
issa?: L'angle A fait 70°. Et l'angle C, en face ?
? 70° / *110°
+ Bravo ! 180 − 70 = 110.
- Ils ne sont pas égaux : leur somme fait 180.
[$iso  $quad]
prof*: Cherche toujours ces deux figures cachées dans le cercle !
= $iso  Deux rayons donnent un triangle isocèle.
= $quad  Angles opposés sur un cercle : leur somme fait 180°.
= ~n:180°  Dans tout triangle, les trois angles font 180°.

== trigo
$tri 170x120 = M-55 42H60L-55 -45Z ; M-55 30H-43V42 ; j:M60 42L-55 -45 ; A@-66,52 ; B@72,50 ; C@-66,-48 ; r:opposé@-62,0,12 ; b:adjacent@4,56,12 ; j:hypoténuse@26,-14,12
# ville
[🏠  ♿]
awa?: La rampe monte. Comment mesurer sa pente ? Avec l'angle !
# tableau
[$tri]
prof: Mets-toi en B et regarde : en face, à côté, et le plus long.
[~SOH  CAH  TOA]
prof*: La formule magique : SOH, CAH, TOA !
[f:adjacent|hypoténuse]
prof?: CAH : c'est quel rapport ?
? *Le cosinus / Le sinus
+ Oui ! C de CAH, comme cosinus.
- C de CAH : pense à la première lettre.
[~cos 60° = 0,5   BC = 10 // ~AB = 10 × 0,5 = 5 cm]
issa: AB est à côté, BC est l'hypoténuse. J'utilise le cosinus.
[~cos B = 1,3]
prof?: Un élève trouve cos B = 1,3. Possible ?
? Oui / *Non, jamais
+ Bravo ! Le bas est le plus grand côté : c'est toujours moins que 1.
- L'hypoténuse est le plus long côté. Elle est en bas.
[~cos² B + sin² B = 1]
prof: Et cette égalité est toujours vraie. Garde-la !
= $tri  Place-toi sur l'angle : opposé, adjacent, hypoténuse.
= ~n:SOH CAH TOA  Sinus, cosinus, tangente en trois mots.
= ~n:cos² + sin² = 1  Cosinus et sinus sont plus petits que 1.

== trigo-cotes
$tri 170x120 = M-55 42H60L-55 -45Z ; M-55 30H-43V42 ; A@-66,52 ; B@72,50 ; C@-66,-48 ; r:?@-68,0,20 ; b:10@4,57
# champ
[🌴]
issa: Je suis à 10 m du palmier. Je le vois sous un angle B.
# tableau
[$tri]
prof: Je connais le côté adjacent. Je cherche le côté opposé.
[$tri]
prof?: Pas d'hypoténuse ici. Quelle formule ?
? cos / sin / *tan
+ Oui ! TOA : opposé sur adjacent.
- Opposé et adjacent : c'est TOA.
[~tan B = 0,7 // ~AC = 10 × 0,7 = 7 m]
awa*: Le palmier dépasse mes yeux de 7 mètres !
[~cos B  =  f:AB|BC]
prof: Et pour trouver l'hypoténuse, on divise : BC = AB ÷ cos B.
[~AB = 6   cos B = 0,5]
awa?: Alors BC = ?
? 3 / *12
+ Bravo ! 6 ÷ 0,5 = 12. L'hypoténuse est la plus longue.
- L'hypoténuse ne peut pas être plus courte que AB.
= 🌴  Je note ce que je connais et ce que je cherche.
= ~n:TOA  Pas d'hypoténuse ? C'est la tangente.
= ~n:BC = AB ÷ cos B  Pour l'hypoténuse, on divise.

== trigo-angle
# ville
[♿ // ~?°]
awa?: Je connais deux côtés de la rampe. Et l'angle ?
# tableau
[~cos B  =  f:4,3|5  =  0,86]
prof: D'abord, on calcule le rapport des deux côtés.
[~cos 30° = 0,866 // ~r:0,86 // ~cos 31° = 0,857]
prof: Puis on cherche dans la table. 0,86 est entre les deux !
issa?: Donc l'angle B est…
? *Entre 30° et 31° / Exactement 30°
+ Oui ! On écrit : 30° < B < 31°.
- 0,86 n'est pas dans la table. Donne un encadrement.
[~angle ↑ // ~v:sinus ↑ // ~r:cosinus ↓]
prof!: Quand l'angle grandit, le sinus grandit, mais le cosinus diminue.
[~sin 20° = 0,342 // ~sin 21° = 0,358]
prof?: sin B = 0,35. L'angle est…
? *Entre 20° et 21° / Plus grand que 21°
+ Bravo ! 0,35 est entre 0,342 et 0,358.
- Compare 0,35 avec 0,358.
= ~n:rapport  D'abord le rapport des côtés.
= 📖  Puis la table : on encadre l'angle.
= ~r:cosinus ↓  Le cosinus diminue quand l'angle grandit.

== trigo-exactes
$demi 130x120 = M-50 45H50L0 -42Z ; r:M0 45V-42 ; 60°@-28,34,12 ; 30°@-9,-14,11 ; 1@25,57 ; 2@-34,-4
# tableau
[$demi]
prof: Coupe un triangle équilatéral en deux : 60° en bas, 30° en haut.
[~cos 60°  =  f:1|2]
prof: Le côté fait 2, la moitié fait 1. Donc cos 60° = 1/2.
[✋ // ~sin : √1  √2  √3 // ~÷ 2]
awa*: Mon astuce : 1, 2, 3 sous la racine, puis divisé par 2 !
[~sin 30° = 1/2 // ~sin 45° = √2/2 // ~sin 60° = √3/2]
prof: Voilà les sinus de 30, 45 et 60 degrés.
[~cos 30° = sin 60°]
prof: Pour les cosinus, on lit dans l'autre sens.
[~cos 30° = ?]
issa?: Donc cos 30° vaut…
? 1/2 / *√3/2
+ Oui ! Comme sin 60°.
- 1/2, c'est sin 30°. Le cosinus se lit à l'envers.
[~BC = 8   B = 30° // ~AB = 8 × √3/2]
awa?: AB, en valeur exacte ?
? *4√3 cm / 6,9 cm
+ Bravo ! On garde la racine quand on demande la valeur exacte.
- 6,9 est une valeur arrondie. On veut l'exacte.
= $demi  30° et 60° vont ensemble : sin de l'un = cos de l'autre.
= ✋  Sinus : √1, √2, √3, le tout divisé par 2.
= ~n:4√3  Valeur exacte : on garde la racine.
`;
