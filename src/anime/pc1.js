// Cours animés de physique-chimie.
export default String.raw`
== pc-poids
$balance 100x90 = G:M-40 10H40V35H-40Z ; m:M-45 5H45 ; w:2 kg@0,23,16
# champ
[🥭 // ↓]
🥭!: La Terre m'attire vers le bas. Cette force, c'est mon poids !
# labo
[🎒  →  ⚖️ // r:masse : 5 kg]
prof: La masse, c'est la quantité de matière. On la mesure avec une balance.
[👨‍🚀  🌙]
issa?: Sur la Lune, je saute très haut ! J'ai perdu de la masse ?
? Oui / *Non, seulement du poids
+ Oui ! La masse ne change pas. Le poids dépend du lieu.
- Ta matière est toujours là. C'est l'attraction qui change.
# tableau
[~P = m × g]
prof: Le poids : la masse en kilogrammes, fois g. Sur Terre, g vaut environ 10.
[~500 g = 0,5 kg]
prof!: Attention, piège ! Toujours convertir les grammes en kilogrammes.
[~m = 0,5 kg   g = 10 N/kg]
awa?: Le poids de mon sac ?
? 5 000 N / *5 N
+ Bravo ! 0,5 × 10 = 5 newtons.
- 0,5 fois 10, ça fait combien ?
= ⚖️  La masse, en kilogrammes : elle ne change jamais.
= 🥭  Le poids, en newtons : la force qui attire vers le bas.
= ~n:P = m × g  La masse toujours en kilogrammes.

== pc-poulies
$fixe 90x130 = g:M-40 -58H40 ; b:o0,-40,14 ; j:M-14 -40V20M14 -40V40 ; M:M-28 20H0V48H-28Z ; r:F@28,38
$mobile 90x130 = g:M-40 -58H40 ; j:M-14 -58V10M14 10V-50 ; b:o0,10,14 ; M:M-14 30H14V56H-14Z ; M0 24V30 ; r:F@28,-44
# champ
[$fixe]
issa: Au puits, je tire vers le bas, et le seau monte. Merci la poulie !
prof: Poulie fixe : elle change le sens de la force, pas sa valeur.
[$mobile]
prof: Poulie mobile : deux brins de corde portent la charge.
[$mobile  ~F = P ÷ 2]
awa*: Je force deux fois moins !
[$mobile  ~P = 500 N]
awa?: La charge pèse 500 N. Avec la poulie mobile, je tire avec…
? 500 N / *250 N
+ Oui ! 500 divisé par 2.
- Deux brins se partagent la charge.
[~h = 3 m]
prof?: La charge monte de 3 m. Combien de corde faut-il tirer ?
? *6 m / 3 m
+ Bravo ! Moins de force, mais deux fois plus de corde.
- On force deux fois moins : il faut tirer deux fois plus.
[~F × L = P × r]
prof: Et le treuil : plus la manivelle est longue, moins on force.
= $fixe  Poulie fixe : F = P. Seul le sens change.
= $mobile  Poulie mobile : F = P ÷ 2, mais deux fois plus de corde.
= ~n:F × L = P × r  Treuil : L est la manivelle, r est le tambour.

== pc-travail
# champ
[🐂  →  🛒]
issa: Le bœuf tire la charrette sur 30 mètres. Il travaille !
prof: En physique, une force travaille quand elle déplace un objet.
[🧱  →  ~0 m]
awa?: Je pousse un mur. Il ne bouge pas. Mon travail ?
? Très grand / *Zéro
+ Oui ! Pas de déplacement, pas de travail.
- Le mur a-t-il bougé ?
# tableau
[~W = F × d // ~200 × 30 = 6 000 J]
prof: Travail : force fois distance. Le résultat est en joules.
[🐢  ~60 s // 🐇  ~10 s]
prof: Même travail, mais plus vite : c'est la puissance qui change.
[~𝒫 = W ÷ t // ~6 000 J en 1 minute]
issa?: 6 000 joules en 1 minute. La puissance ?
? 6 000 W / *100 W
+ Bravo ! 1 minute, c'est 60 secondes : 6 000 ÷ 60.
- Convertis d'abord la minute en secondes.
[~𝒫 = F × v]
prof: À vitesse constante, on peut aussi faire : force fois vitesse.
= ~n:W = F × d  Travail en joules : force fois distance.
= 🐇  Puissance en watts : travail divisé par le temps.
= ⏱️  Le temps toujours en secondes.

== pc-mecanique
# ville
[🏍️  💨]
prof: Un objet qui bouge a de l'énergie cinétique.
# champ
[🌳 // 🥭]
🥭: Et moi, en haut, j'ai de l'énergie potentielle. Je peux tomber !
# tableau
[~Ec = m × v² ÷ 2 // ~Ep = m × g × h]
prof: Deux formules. La vitesse est au carré : elle compte beaucoup !
[🏍️  ~v × 2]
issa?: Je roule deux fois plus vite. Mon énergie cinétique est…
? Doublée / *Multipliée par 4
+ Oui ! Voilà pourquoi la vitesse est dangereuse.
- La vitesse est au carré : 2 × 2.
[~36 km/h ÷ 3,6 = 10 m/s]
prof!: Toujours des mètres par seconde. On divise par 3,6.
[~m = 2 kg   v = 3 m/s]
awa?: L'énergie cinétique ?
? *9 J / 18 J
+ Bravo ! 2 × 9 = 18, divisé par 2.
- N'oublie pas de diviser par 2.
# champ
[~Ep  →  ~Ec // 🥭  ↓]
prof: Quand la mangue tombe, le potentiel devient cinétique.
= 🏍️  Énergie cinétique : ça bouge. Ec = m × v² ÷ 2.
= 🥭  Énergie potentielle : c'est en hauteur. Ep = m × g × h.
= ~n:÷ 3,6  De km/h à m/s, on divise par 3,6.

== pc-rendement
# maison
[⚡  →  💡 // r:100 J reçus]
💡: Je reçois 100 joules. Mais je n'en rends pas 100 en lumière.
[💡  →  ☀️  +  🔥]
💡~: Je chauffe ! Une partie de l'énergie est perdue.
# tableau
[~r  =  f:énergie utile|énergie reçue]
prof: Le rendement : ce qui sert, divisé par ce qu'on a reçu.
[~utile 1 500 J // ~reçue 2 000 J]
awa?: Quel est le rendement ?
? *75 % / 133 %
+ Oui ! 1 500 ÷ 2 000 = 0,75.
- Plus de 100 %, c'est impossible. Retourne la division.
[~Eu = r × Er // ~r:80 % = 0,8]
prof!: Dans un calcul, 80 % s'écrit 0,8.
[~reçue 1 000 J   r = 60 %]
issa?: L'énergie utile est…
? *600 J / 60 000 J
+ Bravo ! 0,6 × 1 000. Et 400 joules sont perdus.
- Utilise 0,6 et pas 60.
= 💡  Une machine perd toujours de l'énergie, souvent en chaleur.
= f:utile|reçue  Le rendement : utile divisé par reçue.
= ~r:< 100 %  Il est toujours plus petit que 100 %.

== pc-moteur
$adm 100x130 = g:M-32 -45V50M32 -45V50M-32 -45H-20M-4 -45H32 ; B:M-28 -40H28V12H-28Z ; M:M-30 12H30V28H-30Z ; m:M0 28V55 ; j:M-12 -60V-34M-19 -42L-12 -34L-5 -42 ; r:M42 0V28M36 20L42 28L48 20
$com 100x130 = g:M-32 -45V50M32 -45V50M-32 -45H32 ; B:M-28 -40H28V-20H-28Z ; M:M-30 -20H30V-4H-30Z ; m:M0 -4V55 ; r:M42 28V0M36 8L42 0L48 8
$exp 100x130 = g:M-32 -45V50M32 -45V50M-32 -45H32 ; J:M-28 -40H28V0H-28Z ; R:M0 -40L8 -26L22 -28L12 -18L16 -4L0 -12L-16 -4L-12 -18L-22 -28L-8 -26Z ; M:M-30 4H30V20H-30Z ; m:M0 20V55 ; r:M42 0V28M36 20L42 28L48 20
$ech 100x130 = g:M-32 -45V50M32 -45V50M-32 -45H4M20 -45H32 ; G:M-28 -40H28V-14H-28Z ; M:M-30 -14H30V2H-30Z ; m:M0 2V55 ; k:M12 -36V-62M5 -54L12 -62L19 -54 ; r:M42 28V0M36 8L42 0L48 8
# ville
[🏍️]
issa?: Qu'est-ce qui se passe dans le moteur de ma moto ?
# labo
[$adm  b:1. Admission]
prof: Un : le piston descend. L'air et l'essence entrent.
[$com  j:2. Compression]
prof: Deux : tout est fermé. Le piston monte et serre les gaz.
[$exp  r:3. Explosion]
prof*: Trois : l'étincelle ! Les gaz poussent le piston. Boum !
[$ech  4. Échappement]
prof: Quatre : le piston monte et chasse la fumée.
[$adm  $com // $exp  $ech]
awa?: Quel temps fait avancer la moto ?
? Le 1er / *Le 3e
+ Oui ! Seule l'explosion pousse. C'est le temps moteur.
- Quand les gaz poussent-ils le piston ?
[$com]
prof?: Le piston monte, tout est fermé. Quel temps ?
? *Compression / Échappement
+ Bravo ! Les gaz sont serrés.
- À l'échappement, une soupape est ouverte.
[↑  ↓  →  ⚙️]
prof: La bielle et la manivelle changent ce va-et-vient en rotation.
= $adm  Admission, compression, explosion, échappement.
= $exp  Seul le 3e temps est moteur.
= ⚙️  Bielle-manivelle : le va-et-vient devient rotation.

== pc-circuits
$serie 160x100 = M-60 -30H60V35H-60Z ; R:M-14 -40H14V-20H-14Z ; J:o-30,35,12 ; J:o30,35,12 ; w:pile@0,-30,11 ; n:L1@-30,35,11 ; n:L2@30,35,11
$deriv 160x120 = M-60 -40H60V40H-60ZM-60 5H60 ; R:M-14 -50H14V-30H-14Z ; J:o0,5,12 ; J:o0,40,12 ; w:pile@0,-40,11 ; n:L1@0,5,11 ; n:L2@0,40,11
# maison
[🚰  →  💧  💧]
prof: Le courant, c'est comme l'eau dans un tuyau. L'intensité est le débit.
# labo
[$serie]
prof: En série : une seule boucle. L'intensité est la même partout.
[$deriv]
prof: En dérivation : le courant se partage entre les branches.
[$deriv  ~I = I₁ + I₂]
awa: Les intensités s'ajoutent, comme deux ruisseaux.
[$serie]
issa?: En série, la pile débite 0,2 A. Dans la lampe L2 ?
? 0,1 A / *0,2 A
+ Oui ! Une seule boucle, une seule intensité.
- En série, le courant ne se partage pas.
[b:ampèremètre : en série // r:voltmètre : en dérivation]
prof: L'ampèremètre dans la boucle. Le voltmètre à cheval sur l'appareil.
[$serie  ~U = U₁ + U₂]
prof?: Pile de 6 V, L1 reçoit 4 V. Et L2 ?
? *2 V / 6 V
+ Bravo ! En série, les tensions s'ajoutent : 4 + 2 = 6.
- Les deux tensions doivent faire 6 V ensemble.
= $serie  Série : même intensité, les tensions s'ajoutent.
= $deriv  Dérivation : même tension, les intensités s'ajoutent.
= ~n:A et V  Ampèremètre en série, voltmètre en dérivation.

== pc-ohm
$res 150x60 = M-70 0H-32M32 0H70 ; J:M-32 -14H32V14H-32Z ; n:R@0,0,18
$droite 140x110 = g:M-55 40H60M-55 40V-45 ; r:M-55 40L50 -35 ; U@-64,-42 ; I@64,52
# ville
[🚗  🚗  🚧  🚗]
awa: La route se resserre : les voitures passent moins vite.
# labo
[$res]
prof: Un résistor, c'est pareil. Il gêne le courant.
# tableau
[~U = R × I]
prof: La loi d'Ohm : U en volts, R en ohms, I en ampères.
[~30 mA = 0,03 A]
prof!: Piège ! Les milliampères se changent en ampères.
[~R = 200 Ω   I = 0,03 A]
issa?: La tension U ?
? *6 V / 6 000 V
+ Oui ! 200 × 0,03 = 6 volts.
- 200 × 0,03, avec des ampères.
[$droite]
prof: La courbe est une droite qui passe par zéro : c'est proportionnel.
[~U = 12 V   I = 2 A]
awa?: Je cherche R. Je fais…
? *12 ÷ 2 / 2 ÷ 12
+ Bravo ! R = U ÷ I = 6 ohms.
- R = U divisé par I.
= $res  La résistance gêne le courant. Elle se mesure en ohms.
= ~n:U = R × I  R = U ÷ I, et I = U ÷ R.
= ~n:mA → A  Divise les milliampères par 1 000.

== pc-associations
$s 160x50 = M-75 0H75 ; J:M-50 -12H-10V12H-50Z ; J:M10 -12H50V12H10Z ; n:R1@-30,0 ; n:R2@30,0
$d 160x90 = M-75 0H-50M50 0H75M-50 -25V25M50 -25V25M-50 -25H50M-50 25H50 ; J:M-22 -37H22V-13H-22Z ; J:M-22 13H22V37H-22Z ; n:R1@0,-25 ; n:R2@0,25
# ville
[🚧  →  🚧]
issa~: Deux barrages à la suite : je suis deux fois plus gêné.
# labo
[$s  ~R = R₁ + R₂]
prof: En série, les résistances s'ajoutent. C'est tout simple.
[$d]
awa: Deux chemins au lieu d'un : le courant passe mieux !
[$d // ~R  =  f:R₁ × R₂|R₁ + R₂]
prof: En dérivation : le produit, divisé par la somme.
[$d  ~6 Ω et 3 Ω]
awa?: 6 ohms et 3 ohms en dérivation ?
? 9 Ω / *2 Ω
+ Oui ! 18 ÷ 9 = 2.
- 9, c'est en série. Ici : 18 divisé par 9.
[~r:2 < 3 et 2 < 6]
prof!: Vérifie : en dérivation, le résultat est plus petit que les deux.
[$s  ~6 Ω et 3 Ω]
issa?: Et en série ?
? *9 Ω / 2 Ω
+ Bravo ! On ajoute, simplement.
- En série, on additionne.
= $s  Série : R = R₁ + R₂.
= $d  Dérivation : produit divisé par somme.
= ~n:plus petit  En dérivation, R est plus petite que chacune.

== pc-energie
# maison
[📺  💡  📱 // 🧾]
awa~: La facture de la SONABEL est chère. Qu'est-ce qu'on paie ?
prof: On paie l'énergie : la puissance, fois la durée.
# tableau
[~𝒫 = U × I // ~E = 𝒫 × t]
prof: Puissance en watts. Énergie : puissance fois temps.
[~50 W = 0,05 kW]
prof: Pour la facture, on compte en kilowatts et en heures.
[💨  ~50 W pendant 10 h]
issa?: Le ventilateur consomme…
? 500 kWh / *0,5 kWh
+ Oui ! 0,05 × 10 = 0,5 kilowattheure.
- Change d'abord les watts en kilowatts.
[~1 kWh  →  100 F]
prof: Ensuite, le prix : les kilowattheures fois le prix d'un seul.
[r:kW  b:kWh]
prof?: Lequel mesure l'énergie ?
? kW / *kWh
+ Bravo ! Le h, ce sont les heures.
- Il faut la durée dedans : cherche le h.
[🔥  💧  ☀️]
prof: Au Burkina, l'électricité vient du fuel, des barrages et du soleil.
= ~n:𝒫 = U × I  La puissance, en watts.
= ~n:E = 𝒫 × t  L'énergie, en kilowattheures : on la paie.
= ~n:÷ 1 000  Des watts aux kilowatts, on divise par 1 000.

== pc-chaleur
# maison
[🔥 // 🍵]
awa: Je fais chauffer l'eau du thé. Elle a besoin d'énergie.
prof: Plus il y a d'eau, et plus on la veut chaude, plus il en faut.
# tableau
[💧  ~1 kg : +1 °C // ~4 200 J]
prof: À retenir : 4 200 joules pour 1 kg d'eau et 1 degré.
[~Q = m × 4 200 × élévation]
prof: On multiplie : la masse, 4 200, et l'élévation de température.
[🌡️  ~20 °C  →  50 °C]
issa?: De 20 à 50 degrés. L'élévation est de…
? 50 °C / *30 °C
+ Oui ! 50 − 20 = 30.
- L'eau était déjà à 20 degrés.
[~2 × 4 200 × 30 // ~= 252 000 J]
awa: Pour 2 kg d'eau : 252 000 joules !
[🍼  ~1,5 L d'eau]
prof?: Et 1 litre et demi d'eau, quelle masse ?
? *1,5 kg / 150 g
+ Bravo ! 1 litre d'eau pèse 1 kilogramme.
- 1 litre d'eau, c'est 1 kilogramme.
= 💧  4 200 J pour chauffer 1 kg d'eau de 1 degré.
= 🌡️  Élévation : température finale moins départ.
= ~n:1 L = 1 kg  Un litre d'eau a une masse d'un kilogramme.

== pc-lentilles
$lent 190x110 = g:M-90 0H90 ; b:M0 -42Q16 0 0 42Q-16 0 0 -42 ; j:M-85 -28H0L88 28 ; j:M-85 0H88 ; j:M-85 28H0L88 -28 ; R:o44,0,4 ; r:F'@46,18 ; O@-10,12,12
$oeil 130x110 = o0,0,45 ; b:M-40 -20Q-30 0 -40 20Q-52 0 -40 -20 ; r:M40 -20Q48 0 40 20 ; r:rétine@32,46,13
# maison
[🔍  →  🐜]
issa*: Avec la loupe, la fourmi devient un éléphant !
# labo
[$lent]
prof: Une lentille convergente rassemble la lumière en un point : le foyer.
[$lent  ~C = 1 ÷ f]
prof: Plus le foyer est près, plus la lentille est forte. C'est la vergence.
[~20 cm = 0,2 m]
prof!: La distance f doit être en mètres. Toujours !
[~f = 0,2 m]
awa?: La vergence, en dioptries ?
? *5 / 0,05
+ Oui ! 1 ÷ 0,2 = 5 dioptries.
- 1 divisé par 0,2, en mètres.
[$oeil]
prof: Ton œil aussi a une lentille. L'image se forme sur la rétine.
[👓  $oeil]
prof?: Chez le myope, l'image se forme…
? *Devant la rétine / Derrière la rétine
+ Bravo ! Et derrière chez l'hypermétrope.
- Derrière, c'est l'hypermétrope.
= $lent  Les rayons parallèles passent par le foyer F'.
= ~n:C = 1 ÷ f  f en mètres, C en dioptries.
= 👓  Myope : devant la rétine. Hypermétrope : derrière.

== pc-lumiere
$prisme 180x110 = c:M0 -40L38 32H-38Z ; w:M-85 25L-18 0 ; g:M-85 25L-18 0 ; r:M20 0L85 -5 ; j:M22 4L85 12 ; v:M24 8L85 26 ; b:M26 12L85 40
$miroir 170x110 = b:M-70 40H70 ; g:M0 40V-45 ; j:M-60 -35L0 40L60 -35 ; i@-16,-12 ; r@16,-12 ; g:normale@0,-52,11
# champ
[🌧️  +  ☀️  →  🌈]
awa: La pluie et le soleil : un arc-en-ciel !
# labo
[$prisme]
prof: La lumière blanche cache toutes les couleurs. Le prisme les sépare.
[🍅]
🍅: Je renvoie le rouge et je garde le reste. Alors on me voit rouge !
[🍅  +  b:lumière bleue]
issa?: J'éclaire la tomate avec du bleu seulement. Je la vois…
? Bleue / *Noire
+ Oui ! Elle ne reçoit pas de rouge : elle ne renvoie rien.
- La tomate avale le bleu. Que renvoie-t-elle ?
[$miroir]
prof: Le miroir : l'angle qui arrive est égal à l'angle qui repart.
[$miroir]
prof!: On mesure l'angle depuis la normale, jamais depuis le miroir.
[~30° avec le miroir]
awa?: Le rayon fait 30° avec le miroir. L'angle i ?
? 30° / *60°
+ Bravo ! 90 − 30 = 60.
- i se mesure depuis la normale : 90 moins 30.
= $prisme  La lumière blanche est un mélange de couleurs.
= 🍅  Un objet a la couleur qu'il renvoie.
= $miroir  Miroir : i = r, mesurés depuis la normale.

== pc-air
$cinq 180x60 = B:M-85 -20H-55V20H-85Z ; B:M-50 -20H-20V20H-50Z ; B:M-15 -20H15V20H-15Z ; B:M20 -20H50V20H20Z ; R:M55 -20H85V20H55Z ; n:N₂@-70,0 ; n:N₂@-35,0 ; n:N₂@0,0 ; n:N₂@35,0 ; n:O₂@70,0
# champ
[🎈]
🎈: Je suis plein d'air. Mais l'air, c'est quoi ?
# labo
[$cinq]
prof: Cinq parts : quatre de diazote, une seule de dioxygène.
[$cinq  ~10 L]
issa?: 10 litres d'air. Combien de dioxygène ?
? *2 L / 8 L
+ Oui ! 10 ÷ 5 = 2. Et 8 litres de diazote.
- Une part sur cinq : 10 divisé par 5.
[💨  →  🎈]
prof: Un gaz se serre et s'étale. Ses molécules sont éloignées.
[⚗️  ⚪]
prof: Le dioxyde de carbone trouble l'eau de chaux. C'est son test !
[~2 L de dioxygène]
awa?: Il me faut 2 L de dioxygène. Combien d'air ?
? 0,4 L / *10 L
+ Bravo ! Dans ce sens, on multiplie par 5.
- Il faut plus d'air que de dioxygène.
[🔥  →  ~O₂]
prof: C'est le dioxygène qui fait vivre le feu, et nous aussi.
= $cinq  1/5 de dioxygène, 4/5 de diazote.
= 🎈  Un gaz est compressible et expansible.
= ⚪  Le CO₂ trouble l'eau de chaux.

== pc-chimie
# maison
[🍚  +  🥜  →  🍲]
awa: Dans la marmite, les ingrédients changent, mais rien ne disparaît.
# labo
[(r:C)  (H)  (H)  (H)  (H) // (b:O)  (b:O)]
(r:C): Nous, les atomes, on change seulement de partenaires !
# tableau
[~CH₄ + O₂ → CO₂ + H₂O]
prof: Le gaz brûle. Mais compte bien : il faut autant d'atomes des deux côtés.
[~4 H   →   2 H]
prof: 4 hydrogènes à gauche, 2 à droite. Il faut donc 2 fois H₂O.
[~CH₄ + O₂ → CO₂ + 2 H₂O]
issa?: À droite, il y a maintenant 4 O. À gauche, je mets…
? *2 O₂ / O₄
+ Oui ! On met un nombre devant, on ne change jamais la formule.
- On n'a pas le droit de changer une formule.
[~j:CH₄ + 2 O₂ → CO₂ + 2 H₂O]
prof*: L'équation est équilibrée !
[⚖️  ~10 g  →  ?]
prof?: 10 g de réactifs disparaissent. Quelle masse de produits ?
? Moins de 10 g / *10 g
+ Bravo ! La masse se conserve.
- Aucun atome ne se perd.
= (r:C)  Les atomes se réorganisent, ils ne se perdent pas.
= ~n:2 H₂O  On équilibre avec des nombres devant.
= ⚖️  Masse des réactifs = masse des produits.

== pc-ions
# labo
[(b:e⁻)  ↔  (Cu)]
(Cu): Je donne deux électrons. Me voilà ion !
[(Cu²⁺)  (v:Cl⁻)]
prof: Il a perdu du négatif, donc il est positif. C'est un cation.
(v:Cl⁻)*: Moi, j'ai gagné un électron : je suis négatif. Un anion !
[~Na⁺]
issa?: Na⁺, c'est un atome qui a…
? Gagné un électron / *Perdu un électron
+ Oui ! Il perd du négatif, il devient positif.
- L'électron est négatif. S'il part, que reste-t-il ?
[(b:Cu²⁺)  (v:Fe²⁺)  (w:Zn²⁺) // b:bleu  v:verdâtre  blanc]
prof: Le test à la soude : une couleur pour chaque ion.
[~Cu²⁺ + 2 Cl⁻]
prof: Une solution est neutre : il faut 2 Cl⁻ pour 1 Cu²⁺.
[🍋  ~pH 2 // 💧  ~pH 7 // 🧼  ~pH 10]
awa?: Le citron a un pH de 2. Il est…
? *Acide / Basique
+ Bravo ! Plus petit que 7 : acide. Le savon est basique.
- En dessous de 7, c'est acide.
= (Cu²⁺)  Cation : il a perdu des électrons, il est positif.
= (v:Cl⁻)  Anion : il a gagné des électrons, il est négatif.
= 🍋  pH : acide sous 7, neutre à 7, basique au-dessus.

== pc-electrolyse
$cuve 170x120 = c:M-60 -15V45H60V-15 ; C:M-57 0H57V42H-57Z ; g:M-30 -45V30 ; M:M22 -45H34V30H22Z ; n:−@-30,-54,18 ; r:+@28,-54,18 ; g:M-30 -48H-8M8 -48H28
# maison
[💍]
awa: Ma bague brille ! Pourtant, c'est juste un peu d'argent dessus.
# labo
[$cuve]
prof: On plonge la bague dans une cuve, et on fait passer le courant.
[$cuve]
prof: La bague est à la borne moins : c'est la cathode.
[~Cu²⁺ + 2 e⁻ → Cu]
prof: Là, les ions gagnent des électrons et deviennent du métal.
[$cuve]
issa?: Je veux argenter une cuillère. Je la mets à…
? *La cathode / L'anode
+ Oui ! Le métal se dépose toujours à la cathode.
- L'anode, elle, perd son métal.
# tableau
[~V = m ÷ ρ   puis   e = V ÷ S]
prof: L'épaisseur : d'abord le volume, puis on divise par la surface.
[~21 g   10,5 g/cm³]
awa?: Le volume d'argent ?
? 220 cm³ / *2 cm³
+ Bravo ! 21 ÷ 10,5 = 2.
- On divise la masse, on ne multiplie pas.
= 💍  L'objet à couvrir est la cathode, à la borne moins.
= ~n:Cu²⁺ + 2 e⁻ → Cu  À la cathode, l'ion devient métal.
= ~n:V = m ÷ ρ  Puis épaisseur = volume ÷ surface.

== pc-eau
$tubes 160x120 = c:M-60 0V50H60V0 ; C:M-40 -10H-16V40H-40Z ; C:M16 -30H40V40H16Z ; b:M-40 40V-50H-16V40 ; r:M16 40V-50H40V40 ; b:H₂@-28,-60,13 ; r:O₂@28,-60,13
# labo
[💧  +  ⚡]
💧!: Oh ! Le courant me coupe en deux gaz !
[$tubes]
prof: À gauche, le dihydrogène. À droite, le dioxygène.
[$tubes  ~2 pour 1]
prof: Il y a toujours deux fois plus de dihydrogène.
[~H₂ : 20 cm³]
issa?: J'ai 20 cm³ de dihydrogène. Et de dioxygène ?
? 40 cm³ / *10 cm³
+ Oui ! Deux fois moins.
- Le dioxygène est toujours le plus petit volume.
[💥  ~H₂ // 🔥  ~O₂]
prof: Les tests : H₂ fait une petite détonation, O₂ rallume la bûchette.
[🕯️]
awa?: La bûchette se rallume. C'est quel gaz ?
? *Dioxygène / Dihydrogène
+ Bravo ! Le dioxygène fait vivre le feu.
- Le dihydrogène, lui, détone.
# tableau
[~2 H₂O → 2 H₂ + O₂ // ~2 H₂ + O₂ → 2 H₂O]
prof: Et à l'envers, les deux gaz redonnent de l'eau : la synthèse.
= $tubes  Deux volumes de H₂ pour un volume de O₂.
= 💥  H₂ : petite détonation.
= 🔥  O₂ : la bûchette se rallume.

== pc-alcanes
$meth 100x100 = M0 0V-32M0 0V32M0 0H-32M0 0H32 ; K:o0,0,14 ; w:C@0,0 ; W:o0,-36,10 ; W:o0,36,10 ; W:o-36,0,10 ; W:o36,0,10 ; n:H@0,-36,12 ; n:H@0,36,12 ; n:H@-36,0,12 ; n:H@36,0,12
# maison
[🔥 // r:gaz butane]
awa: La bouteille de gaz de la cuisine contient du butane, un alcane.
# labo
[$meth]
prof: Un alcane : seulement du carbone et de l'hydrogène. Voici le méthane.
[~1 C : méthane // ~2 C : éthane // ~3 C : propane // ~4 C : butane]
issa*: Mon astuce : « Mon Élève Prend des Bananes » !
# tableau
[~C : n   →   H : 2n + 2]
prof: Pour n carbones, il y a 2n + 2 hydrogènes.
[~propane : 3 C]
awa?: Combien d'hydrogènes dans le propane ?
? 6 / *8
+ Oui ! 2 × 3 + 2 = 8. C'est C₃H₈.
- N'oublie pas les 2 hydrogènes des bouts.
[~alcane + O₂ → CO₂ + H₂O]
prof: Quand il brûle bien, il donne du gaz carbonique et de l'eau.
[~10 L de O₂]
issa?: Il faut 10 L de dioxygène. Quel volume d'air ?
? *50 L / 2 L
+ Bravo ! L'air contient 1/5 de dioxygène.
- L'air, c'est 5 fois plus.
= $meth  Un alcane : du carbone et de l'hydrogène seulement.
= ~n:2n + 2  Pour n carbones, 2n + 2 hydrogènes.
= 🔥  Combustion complète : CO₂ et eau.

== pc-oxydation
# champ
[🚲  +  💧  +  💨]
issa~: J'ai laissé mon vélo sous la pluie. Il est tout rouillé !
prof: Le fer a pris de l'oxygène à l'air humide. C'est une oxydation lente.
# labo
[(CuO)  (k:C)]
(k:C): Donne-moi ton oxygène !
(CuO)~: D'accord. Je redeviens du cuivre tout simple.
# tableau
[~2 CuO + C → 2 Cu + CO₂]
prof: CuO perd l'oxygène : il est réduit. C'est lui, l'oxydant.
[~oxydant : il donne O // ~réducteur : il prend O]
awa: L'oxydant donne, le réducteur prend.
[~2 CuO + C → 2 Cu + CO₂]
awa?: Alors, le carbone est…
? L'oxydant / *Le réducteur
+ Oui ! Il prend l'oxygène : il est oxydé.
- Le carbone prend l'oxygène.
[~Fe₂O₃ + 2 Al → Al₂O₃ + 2 Fe]
prof?: Ici, qui est l'oxydant ?
? *Fe₂O₃ / Al₂O₃
+ Bravo ! Il donne son oxygène, et il est à gauche.
- L'oxydant est toujours à gauche de la flèche.
= 🚲  Oxydation : gagner de l'oxygène, comme la rouille.
= (CuO)  L'oxydant donne l'oxygène : il est réduit.
= (k:C)  Le réducteur prend l'oxygène : il est oxydé.
`;
