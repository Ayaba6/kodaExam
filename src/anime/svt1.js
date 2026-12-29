// Cours animés de SVT.
export default String.raw`
== svt-cellule
$cellule 130x110 = P:o0,0,58,46 ; r:o0,0,58,46 ; O:o0,0,18 ; n:noyau@0,0,11 ; n:cytoplasme@0,31,11
$tissu 150x90 = P:M-65 -38H65V38H-65Z ; r:M-65 -38H65V38H-65ZM-22 -38V38M22 -38V38M-65 0H65 ; O:o-43,-19,7 ; O:o0,-19,7 ; O:o43,-19,7 ; O:o-43,19,7 ; O:o0,19,7 ; O:o43,19,7
# champ
[🏠  =  🧱  🧱  🧱]
awa: Une maison est faite de briques. Et mon corps ?
# labo
[$cellule]
$cellule: De moi ! La cellule, la plus petite partie vivante.
[$cellule]
prof: Elle a une membrane autour, un cytoplasme et un noyau.
[$tissu]
prof: Des cellules semblables, ensemble, forment un tissu.
[$tissu  →  ❤️]
issa: Des tissus forment un organe, comme le cœur.
[👄  →  🍽️ // r:appareil digestif]
prof: Et des organes qui travaillent ensemble forment un appareil.
[$goutte]
awa?: Le sang est liquide. C'est quand même…
? *Un tissu / Une cellule
+ Oui ! Un tissu liquide : plein de cellules.
- Le sang contient des millions de cellules.
[r:tissu  b:cellule // v:appareil  organe]
prof?: Range du plus petit au plus grand !
? *Cellule, tissu, organe, appareil / Tissu, cellule, appareil, organe
+ Bravo ! Comme les briques, le mur, la chambre, la maison.
- Commence par la brique : la cellule.
= $cellule  La cellule : membrane, cytoplasme, noyau.
= $tissu  Tissu : des cellules semblables, un même travail.
= ❤️  Organe : des tissus. Appareil : des organes ensemble.

== svt-squelette
$os 60x130 = w:M0 -45V45 ; W:M-6 -42H6V42H-6Z ; W:o-8,-48,10 ; W:o8,-48,10 ; W:o-8,48,10 ; W:o8,48,10 ; n:M-6 -40V40M6 -40V40
$dos 60x130 = m:M0 -58V58 ; P:M-12 -56H12V-44H-12Z ; P:M-14 -38H14V-26H-14Z ; P:M-15 -20H15V-8H-15Z ; P:M-15 -2H15V10H-15Z ; P:M-14 16H14V28H-14Z ; P:M-13 34H13V46H-13Z
$coude 130x120 = W:M-12 -58H6V-6H-12Z ; g:M-12 -58V-6M6 -58V-6 ; W:M-2 10L50 34L44 48L-8 26Z ; g:M-2 10L50 34M-8 26L44 48 ; c:M-15 -4Q-3 8 10 -4 ; r:M-20 -8Q-24 16 -14 26M14 -8L18 14
# maison
[💀]
💀*: N'aie pas peur ! Je suis en toi. Sans moi, tu serais une flaque.
💀: Je soutiens, je protège, et je permets de bouger.
# labo
[r:tête  b:tronc  v:membres]
prof: Le squelette a trois parties : la tête, le tronc et les membres.
[$dos  ~33 vertèbres]
prof: La colonne : 33 vertèbres empilées. Et 12 paires de côtes devant.
[$os  b:long // r:court  v:plat]
prof: Os longs comme le fémur, courts comme les vertèbres, plats comme le crâne.
[$coude]
prof: Là où deux os se touchent, c'est une articulation.
[$coude]
issa?: Le coude, c'est une articulation…
? *Mobile / Fixe
+ Oui ! Et les os du crâne, eux, sont soudés : fixe.
- Plie ton bras. Ça bouge ?
[🎒  →  $dos]
awa~: Mon sac est lourd, d'un seul côté. Mon dos se tord !
prof?: Une déviation sur le côté, ça s'appelle…
? La cyphose / *La scoliose
+ Bravo ! La cyphose, c'est le dos rond.
- La cyphose, c'est le dos rond.
= 💀  Le squelette soutient, protège et permet le mouvement.
= $coude  Articulation : mobile, semi-mobile ou fixe.
= $dos  Tiens-toi droit : scoliose, lordose, cyphose.

== svt-os
$long 150x80 = P:M-48 -13H48V13H-48Z ; J:M-46 -5H46V5H-46Z ; m:M-48 -13H48M-48 13H48 ; P:o-56,-11,14 ; P:o-56,11,14 ; P:o56,-11,14 ; P:o56,11,14 ; r:M-42 -14V14M42 -14V14 ; n:diaphyse@0,28,12 ; n:épiphyse@-52,34,11
# champ
[👶  →  👦  →  👨]
issa: Tu grandis, donc tes os grandissent. Un os est vivant !
# labo
[$long]
prof: Un os long : deux bouts, les épiphyses, et un milieu, la diaphyse.
[$long]
prof: En rouge, le cartilage de conjugaison : c'est là qu'il s'allonge.
[$long  👨]
awa?: L'adulte n'a plus ce cartilage. Alors…
? *Il ne grandit plus / Il grandit encore
+ Oui ! Plus de cartilage de conjugaison, plus de croissance.
- C'est lui qui fait allonger l'os.
[~1/3 osséine : souple // ~2/3 minéraux : dur]
prof: Un os est dur et souple : un tiers d'osséine, deux tiers de minéraux.
[🥛  🐟  ☀️]
prof: Pour des os solides : du calcium et de la vitamine D.
[👶  ~os mous]
issa?: Un enfant manque de vitamine D. Ses os se déforment. C'est…
? *Le rachitisme / Le gigantisme
+ Bravo ! Le soleil et le lait l'évitent.
- Le gigantisme, c'est grandir trop.
[🤕 // r:ouverte  b:fermée]
prof: Os cassé ? Fracture ouverte si la peau est percée, sinon fermée.
= $long  Épiphyses aux bouts, diaphyse au milieu.
= r:cartilage  Cartilage de conjugaison : longueur. Périoste : épaisseur.
= 🥛  Calcium et vitamine D : pas de rachitisme.

== svt-muscle
$plie 130x120 = R:M-46 -34Q-14 -66 6 -22L-4 -10Q-20 -26 -44 -18Z ; p:M-52 -26L2 -6L26 -52 ; P:o30,-58,9 ; b:M-46 -14Q-20 8 4 4 ; n:biceps@-16,-60,12 ; n:triceps@-24,20,12
$tendu 150x80 = p:M-65 -8H60 ; P:o64,-8,9 ; r:M-60 -16Q-25 -26 2 -13 ; B:M-60 0Q-25 26 4 0Z ; n:biceps@-26,-32,12 ; n:triceps@-26,30,12
# champ
[💪]
💪*: C'est moi qui bouge ! Les os, eux, ne font que suivre.
# labo
[$plie]
prof: Tu plies le bras : le biceps se contracte, le triceps se relâche.
[$tendu]
awa?: Et quand je tends le bras ?
? Le biceps se contracte / *Le triceps se contracte
+ Oui ! Ils travaillent toujours en sens contraire.
- Ils font l'inverse de la flexion.
[⚡  →  💪]
prof: Le muscle répond, se contracte, puis reprend sa forme.
[r:excitabilité // b:contractilité // v:élasticité]
prof: Ce sont ses trois propriétés.
[❤️]
❤️: Moi aussi je suis un muscle. Mais je bats sans te demander !
[❤️]
issa?: Le cœur est donc un muscle…
? *Involontaire / Volontaire
+ Bravo ! Rouge, mais involontaire.
- Peux-tu arrêter ton cœur quand tu veux ?
[🍬  +  ~O₂ // →  💪  →  ~CO₂]
prof: Au travail, il brûle du glucose avec du dioxygène.
= 💪  Le muscle est actif : il se contracte et tire sur l'os.
= $plie  Flexion : biceps contracté, triceps relâché.
= ❤️  Volontaire : les membres. Involontaire : cœur et viscères.

== svt-nerveux
$arc 190x80 = g:M-70 0H70 ; R:o-78,0,9 ; J:o0,0,16 ; B:o78,0,9 ; n:peau@-74,24,12 ; n:moelle@0,30,12 ; n:muscle@72,24,12 ; r:M-55 -8L-40 0L-55 8 ; b:M35 -8L50 0L35 8
# maison
[🔥  ✋]
awa!: Aïe ! Ma main est partie avant que je réfléchisse !
prof: C'est un réflexe : rapide, automatique, involontaire.
# labo
[🧠]
🧠: Moi, je commande les gestes que tu décides. Pas celui-là !
[$arc]
prof: Le message part de la peau et va vers la moelle épinière.
[$arc]
prof: La moelle répond tout de suite au muscle : retire-toi !
[r:nerf sensitif : vers le centre // b:nerf moteur : vers le muscle]
prof: L'aller, c'est le nerf sensitif. Le retour, le nerf moteur.
[$arc]
issa?: Dans ce réflexe, qui commande ?
? Le cerveau / *La moelle épinière
+ Oui ! Pas besoin d'attendre le cerveau.
- Le cerveau est trop loin. Regarde au milieu.
[⚽  👟]
awa?: Et shooter dans un ballon, c'est commandé par…
? *Le cerveau / La moelle
+ Bravo ! Tu l'as décidé : c'est volontaire.
- Je décide de shooter. Qui décide ?
= ✋  Réflexe : rapide, automatique, involontaire.
= $arc  Peau, nerf sensitif, moelle, nerf moteur, muscle.
= 🧠  Mouvement volontaire : c'est le cerveau.

== svt-reflexe
# labo
[(⚡)]
(⚡)*: Je suis l'influx nerveux. Je cours dans tes nerfs !
[🌹  →  👃  →  🧠]
prof: Sentir : le message monte vers le cerveau.
[🧠  →  💪]
prof: Vouloir : le message descend du cerveau vers le muscle.
[✋  →  j:moelle  →  💪]
prof: Réagir : le message passe par la moelle, sans attendre le cerveau.
[🧠  ↔  🤚]
issa?: Mon cerveau gauche commande ma main…
? Gauche / *Droite
+ Oui ! Les nerfs se croisent.
- Les nerfs croisent dans le bulbe.
[🤸 // r:cervelet]
prof: Le cervelet garde ton équilibre. Le bulbe s'occupe du souffle et du cœur.
[🤸]
awa?: Je marche sur un mur sans tomber. Grâce à…
? *Mon cervelet / Mon bulbe
+ Bravo ! Équilibre et coordination.
- Le bulbe, c'est la respiration et le cœur.
[😴  →  🧠]
prof: Pour protéger tout ça : dors assez, pas d'alcool, pas de drogue.
= 👃  Sentir : du sens vers le cerveau.
= 💪  Vouloir : du cerveau vers le muscle.
= ✋  Réagir : par la moelle, plus vite.

== svt-oeil
$oeil 160x120 = o0,0,50 ; b:M-46 -20Q-62 0 -46 20 ; B:o-32,0,7,17 ; r:M34 -36Q56 0 34 36 ; n:cornée@-52,-42,12 ; b:cristallin@-14,28,12 ; r:rétine@58,-40,12
# champ
[📷  =  👁️]
👁️: Je suis un appareil photo vivant !
# labo
[$oeil]
prof: La lumière traverse la cornée, puis le cristallin.
[$oeil  ~j:rétine]
prof: L'image se forme au fond, sur la rétine.
[👁️  →  🧠]
prof!: Mais c'est le cerveau qui voit ! L'œil envoie le message.
[👁️  ~cônes : couleurs // 🌙  ~bâtonnets : nuit]
prof: Sur la rétine : les cônes pour les couleurs, les bâtonnets pour la nuit.
[🚌  ~???]
issa~: Je vois bien de près, mais le bus au loin est flou.
awa?: Issa est…
? *Myope / Hypermétrope
+ Oui ! L'image se forme devant sa rétine.
- L'hypermétrope voit mal de près.
[👓]
prof: On corrige la myopie avec un verre divergent.
[👴  📖]
prof?: Grand-père tend le bras pour lire. Avec l'âge, c'est…
? Le daltonisme / *La presbytie
+ Bravo ! Son cristallin n'accommode plus assez.
- Le daltonisme, c'est confondre des couleurs.
= $oeil  Cornée, cristallin, puis l'image sur la rétine.
= 🧠  L'œil reçoit la lumière. Le cerveau voit.
= 👓  Myope : mal de loin. Hypermétrope : mal de près.

== svt-aliments
# marche
[🍚  🥜  🍗  🥕  🥭]
awa*: J'ai faim ! Mais pourquoi manger de tout ?
[🍚  🍞  →  ⚡]
🍚*: Moi, le riz, je donne de l'énergie. Les glucides, c'est moi !
[🥚  🍗  🐟  →  💪]
prof: Les protides construisent le corps : œuf, viande, poisson, haricot.
[🥕  🥭  🥬  →  🛡️]
prof: Les vitamines et les sels minéraux gardent en bonne santé.
[🥚  🍚  🥕]
issa?: Je veux grandir. Quel aliment construit mon corps ?
? Le riz / *L'œuf
+ Oui ! Les protides sont les bâtisseurs.
- Le riz donne surtout de l'énergie.
# labo
[🍠  +  ~j:eau iodée  →  ~b:bleu]
prof: Au labo : l'eau iodée devient bleu-violet avec l'amidon.
[👶 // r:ventre gonflé]
prof: Un enfant sans protides a le ventre gonflé : c'est le kwashiorkor.
[👶  ~r:manque de tout]
awa?: Et s'il manque de tout, et qu'il est très maigre ?
? *Le marasme / Le béribéri
+ Bravo ! Le béribéri, c'est le manque de vitamine B₁.
- Le béribéri, c'est une vitamine qui manque.
= 🍚  Glucides et lipides : l'énergie.
= 🥚  Protides : ils construisent le corps.
= 🥕  Vitamines, minéraux, eau : la bonne santé.

== svt-dents
$dent 100x130 = W:M-34 -40Q-30 -58 -8 -50Q8 -58 32 -44Q42 -10 26 10L16 54Q8 20 0 18Q-8 20 -16 54L-28 8Q-42 -14 -34 -40Z ; n:M-34 -40Q-30 -58 -8 -50Q8 -58 32 -44Q42 -10 26 10L16 54Q8 20 0 18Q-8 20 -16 54L-28 8Q-42 -14 -34 -40Z ; J:M-22 -34Q0 -42 22 -34Q28 -10 16 6H-18Q-30 -10 -22 -34Z ; R:M-10 -22H10V2L4 12H-4L-10 2Z ; n:émail@-20,-61,11 ; n:pulpe@30,30,11
# maison
[🍖  🦷]
🦷: Je coupe, je déchire, je broie. Nous sommes 32 chez l'adulte !
# labo
[$dent]
prof: Dehors l'émail, très dur. Puis l'ivoire. Au centre, la pulpe, sensible.
[🍬  →  $dent]
prof!: Le sucre nourrit les microbes. Ils percent l'émail : la carie !
[$dent]
awa?: Quand la carie fait-elle très mal ?
? Dans l'émail / *Dans la pulpe
+ Oui ! Là où sont les nerfs. N'attends pas : va au dentiste.
- L'émail ne sent rien.
[👄  →  r:bol alimentaire // j:estomac  →  chyme // v:intestin grêle  →  chyle]
prof: À chaque étape, son produit : bol, chyme, chyle.
[j:estomac]
issa?: Que sort-il de l'estomac ?
? *Le chyme / Le chyle
+ Bravo ! Et le chyle est dans l'intestin grêle.
- Le chyle vient plus tard, dans l'intestin grêle.
[(v:bile)]
(v:bile): Je viens du foie. Je n'ai pas d'enzyme, mais j'aide !
[🦷  ~matin et soir]
prof: Brosse tes dents, ou utilise un bâtonnet propre, chaque jour.
= $dent  Émail, ivoire, pulpe.
= 👄  Bouche : bol. Estomac : chyme. Intestin grêle : chyle.
= 🍬  Le sucre et les microbes font la carie.

== svt-sang
$rouge 60x60 = R:o0,0,26 ; r:o0,0,26 ; r:o0,0,12
# labo
[(r:O₂)  →  $rouge]
$rouge*: Taxi ! Globule rouge. Je transporte le dioxygène partout !
[(w:blanc)]
(w:blanc)!: Halte aux microbes ! Je suis le globule blanc, le soldat.
[$pansement]
prof: Et les plaquettes bouchent les trous : le sang coagule.
[~j:plasma  $rouge  (w:blanc)  $pansement]
prof: Le liquide jaune qui nous porte tous, c'est le plasma.
[$rouge  (w:blanc)  $pansement]
awa?: Je me coupe. Qui arrête le sang ?
? Les globules blancs / *Les plaquettes
+ Oui ! Elles forment un caillot.
- Les globules blancs combattent les microbes.
[❤️  →  r:artère // ❤️  ←  b:veine]
prof: L'artère part du cœur. La veine y revient. C'est tout !
[~O  →  tous // ~tous  →  AB]
prof: Les groupes : O donne à tous, AB reçoit de tous.
[~A reçoit de…]
issa?: Je suis du groupe A. Je peux recevoir de…
? *A et O / A et B
+ Bravo ! Son groupe, et O qui donne à tous.
- B est incompatible avec A.
= $rouge  Globule rouge : il transporte le dioxygène.
= (w:blanc)  Globule blanc : il défend. Plaquettes : elles bouchent.
= ❤️  Artère : part du cœur. Veine : revient au cœur.

== svt-anomalies
$faucille 60x60 = R:M-20 -18Q22 -10 18 22Q0 0 -20 -18Z ; r:M-20 -18Q22 -10 18 22
$rouge 60x60 = R:o0,0,24 ; r:o0,0,11
# ville
[🏥  $goutte]
prof: Avant de donner du sang, on vérifie deux choses.
[r:1. groupe ABO // b:2. Rhésus]
prof: Le groupe, et le Rhésus. Les deux, toujours !
# labo
[$rouge  $rouge  $rouge // r:sang incompatible]
prof!: Sang incompatible : les globules se collent en paquets. Danger de mort !
[~Rh⁺  →  Rh⁻  ❌]
prof: On ne donne pas de sang Rhésus plus à une personne Rhésus moins.
[~donneur A⁺ // ~receveur A⁻]
issa?: Même groupe A. La transfusion est-elle possible ?
? Oui / *Non
+ Oui, tu as raison : le Rhésus ne va pas.
- Regarde aussi le plus et le moins.
[$rouge  →  $faucille]
$faucille~: Je devrais être rond. J'ai la forme d'une faucille, je coince !
[👨  👩  →  👶]
prof: C'est la drépanocytose. Les parents la transmettent : héréditaire.
[$pansement  ~⏳]
awa?: Chez un autre malade, le sang coagule très lentement. C'est…
? *L'hémophilie / La drépanocytose
+ Bravo ! Elle aussi est héréditaire.
- La drépanocytose, ce sont les globules en faucille.
= $goutte  Transfusion : groupe ET Rhésus.
= $faucille  Drépanocytose : globules en faucille, maladie héréditaire.
= $pansement  Hémophilie : le sang coagule très lentement.

== svt-coeur
$coeur 130x130 = B:M-4 -52H-46V-6H-4Z ; B:M-4 0H-46Q-46 44 -4 56Z ; R:M4 -52H46V-6H4Z ; R:M4 0H46Q46 44 4 56Z ; n:OD@-25,-29,14 ; n:VD@-25,20,14 ; n:OG@25,-29,14 ; n:VG@25,20,14
# champ
[❤️]
❤️*: Boum boum ! 70 fois par minute. Je suis une double pompe.
# labo
[$coeur]
prof: Quatre chambres : deux oreillettes en haut, deux ventricules en bas.
[$coeur]
prof!: Sur le dessin, la droite du cœur est à ta gauche. Attention !
[$coeur  →  b:poumons]
prof: Le côté droit envoie le sang bleu chercher du dioxygène.
[$coeur  →  r:tout le corps]
prof: Le côté gauche envoie le sang rouge dans tout le corps.
[$coeur]
issa?: Quel vaisseau part du ventricule gauche ?
? *L'aorte / L'artère pulmonaire
+ Oui ! L'aorte nourrit tout le corps.
- L'artère pulmonaire part du ventricule droit.
[❤️  r:systole : je serre // ❤️  b:diastole : je me repose]
prof: Systole, il se contracte. Diastole, il se repose.
[🧂  🚬  →  ❤️]
prof?: Pour garder un bon cœur, il vaut mieux…
? *Bouger, peu de sel, pas de tabac / Manger très salé
+ Bravo ! Ton cœur te dira merci.
- Trop de sel fait monter la tension.
= $coeur  Droite : vers les poumons. Gauche : vers tout le corps.
= ❤️  Systole : contraction. Diastole : repos.
= r:aorte  L'aorte part du ventricule gauche.

== svt-respiration
$poumons 140x130 = c:M0 -60V-20M0 -20L-26 0M0 -20L26 0 ; P:M-10 -10Q-58 -22 -56 46Q-30 56 -12 36Z ; P:M10 -10Q58 -22 56 46Q30 56 12 36Z ; c:M0 -60V-18L-30 14M0 -18L30 14 ; r:M-60 58Q0 40 60 58 ; n:trachée@28,-50,11 ; r:diaphragme@0,60,11
# champ
[(b:air)  →  👃]
(b:air): Je suis l'air. J'entre par le nez. Suis-moi !
# labo
[$poumons]
prof: Nez, trachée, bronches, puis de tout petits sacs : les alvéoles.
[(r:O₂)  →  $goutte // (g:CO₂)  ←  $goutte]
(r:O₂)*: Dans l'alvéole, je saute dans le sang !
(g:CO₂): Et moi, le dioxyde de carbone, je sors.
[$poumons]
prof: J'inspire : le diaphragme s'abaisse, la poitrine s'agrandit.
[$poumons]
awa?: Où se font les échanges de gaz ?
? *Dans les alvéoles / Dans la trachée
+ Oui ! Entre les alvéoles et le sang.
- La trachée est seulement un tuyau.
[🍬  +  ~O₂  →  ⚡]
prof: Dans les cellules, le dioxygène brûle le glucose : voilà l'énergie !
[💨]
issa?: L'air que je souffle contient-il encore du dioxygène ?
? Non, plus du tout / *Oui, un peu moins
+ Bravo ! Il en reste, et il y a plus de CO₂.
- On n'utilise pas tout le dioxygène.
= $poumons  Nez, trachée, bronches, alvéoles.
= (r:O₂)  Le dioxygène passe de l'air au sang.
= ⚡  Glucose + dioxygène : énergie, CO₂ et eau.

== svt-poumons
$vol 180x110 = G:M-70 30H-30V50H-70Z ; g:M-75 50H75 ; V:M-70 10H-30V30H-70Z ; B:M-70 2H-30V10H-70Z ; R:M-70 -18H-30V2H-70Z ; n:résiduel 1,5 L@25,40,13 ; n:réserve 1,5 L@25,20,13 ; b:courant 0,5 L@25,5,13 ; r:complémentaire 1,5 L@28,-12,12
# champ
[💨]
issa: Je souffle à fond. Mes poumons sont vides !
prof!: Non ! Il reste toujours de l'air : l'air résiduel.
# labo
[$vol]
prof: En respirant calmement, tu bouges un demi-litre : l'air courant.
[$vol]
prof: Inspire fort : plus 1,5 litre. Souffle fort : encore 1,5 litre.
[~0,5 + 1,5 + 1,5]
awa?: Ma capacité vitale, c'est…
? *3,5 L / 5 L
+ Oui ! Sans l'air résiduel.
- Additionne : 0,5 + 1,5 + 1,5.
[~3,5 + 1,5 = 5 L]
prof: Avec l'air résiduel, la capacité totale est de 5 litres.
[🌊  🔥  →  😵]
prof: Noyade, fumée, gaz : sans dioxygène, c'est l'asphyxie.
[😵]
issa?: Quelqu'un étouffe dans la fumée. D'abord, je…
? *Le sors du danger et j'appelle / Lui donne à boire
+ Bravo ! Puis la respiration artificielle, si tu l'as apprise.
- Il faut d'abord de l'air pur.
= $vol  Capacité vitale : 3,5 L. Totale : 5 L.
= ~n:résiduel  Il reste toujours environ 1,5 L d'air.
= 😵  Asphyxie : sortir du danger, appeler, secourir.

== svt-urinaire
$rein 140x130 = R:M-22 -50Q-62 -52 -56 -18Q-50 14 -26 2Q-34 -20 -22 -50Z ; R:M22 -50Q62 -52 56 -18Q50 14 26 2Q34 -20 22 -50Z ; j:M-26 -18Q-8 0 -10 26M26 -18Q8 0 10 26 ; J:M-22 26H22Q24 50 6 54H-6Q-24 50 -22 26Z ; j:M0 54V62 ; n:rein@-42,-60,12 ; n:vessie@0,40,11
# maison
[$goutte  →  🧹  →  $goutte]
prof: Le sang ramasse les déchets. Qui le nettoie ?
# labo
[$rein]
prof: Les reins ! Ils filtrent le sang et fabriquent l'urine.
[$rein]
prof: Des reins, l'urine descend par les uretères jusqu'à la vessie.
[~uretère : rein → vessie // ~urètre : vers dehors]
prof!: Uretère et urètre : une lettre change tout !
[~urine : eau, sels, urée]
prof: L'urine normale contient de l'eau, des sels et de l'urée. Pas de sucre !
[🍬  →  ~urine]
awa?: On trouve du glucose dans l'urine. Cela peut annoncer…
? *Le diabète / La grippe
+ Oui ! C'est la glycosurie.
- Trop de sucre dans le sang : quelle maladie ?
[💧  🏃  →  💦]
prof: La peau aussi rejette des déchets, par la sueur.
[💧]
issa?: Pour aider mes reins, je dois…
? *Boire beaucoup d'eau / Manger très salé
+ Bravo ! Surtout quand il fait chaud.
- Trop de sel fatigue les reins.
= $rein  Rein, uretère, vessie, urètre.
= 🧹  Le rein filtre : il garde l'utile, il rejette les déchets.
= 🍬  Du glucose dans l'urine : signe possible de diabète.

== svt-puberte
# maison
[👦  →  👨 // 👧  →  👩]
prof: Entre 10 et 16 ans, le corps change. C'est la puberté. C'est normal !
[👦  ~voix, barbe, épaules]
issa: Ma voix devient grave, et un peu de barbe arrive.
[👧  ~seins, hanches, règles]
awa: Chez moi, les seins poussent et les premières règles arrivent.
# labo
[(b:hormone)]
(b:hormone)*: C'est moi qui donne le signal. Je voyage dans le sang !
[👨  b:testostérone // 👩  r:œstrogènes  r:progestérone]
prof: Chez l'homme, la testostérone. Chez la femme, œstrogènes et progestérone.
[~présent à la naissance : primaire // ~vient à la puberté : secondaire]
prof: Un caractère secondaire apparaît à la puberté.
[🧔]
issa?: La barbe est donc un caractère sexuel…
? Primaire / *Secondaire
+ Oui ! Elle n'est pas là à la naissance.
- Un bébé a-t-il une barbe ?
[b:testicule  r:ovaire]
prof?: Que fabrique le testicule ?
? *Des spermatozoïdes et une hormone / Des ovules
+ Bravo ! Il a deux rôles. L'ovaire aussi.
- Les ovules viennent de l'ovaire.
= 👦  La puberté : le corps devient capable de se reproduire.
= (b:hormone)  Des hormones commandent ces changements.
= ~n:secondaire  Primaire : à la naissance. Secondaire : à la puberté.

== svt-reproduction
$ovule 70x70 = R:o0,0,28 ; J:o0,0,10 ; r:o0,0,28
$sperme 60x30 = B:o16,0,9,7 ; b:M8 0Q-2 -8 -10 0T-26 0
$uterus 160x120 = P:M-26 -34H26Q30 20 10 46H-10Q-30 20 -26 -34Z ; r:M-26 -30Q-60 -48 -66 -14M26 -30Q60 -48 66 -14 ; O:o-64,-4,10 ; O:o64,-4,10 ; n:utérus@0,-4,12 ; n:ovaire@62,16,11 ; r:trompe@48,-50,11
# labo
[$uterus]
prof: Chaque mois, un ovaire libère un ovule. C'est l'ovulation.
[$ovule]
$ovule: Bonjour ! J'attends dans la trompe.
[$sperme  $sperme  →  $ovule]
prof: Des millions de spermatozoïdes. Un seul entre : c'est la fécondation.
[$uterus]
issa?: Où a lieu la fécondation ?
? Dans l'utérus / *Dans la trompe
+ Oui ! Ensuite, l'œuf descend vers l'utérus.
- L'ovule attend dans la trompe.
[$uterus  →  r:nidation]
prof: L'embryon se fixe dans la paroi de l'utérus : la nidation.
[📅  ~28 jours // ~28 − 14 = 14]
prof: L'ovulation arrive environ 14 jours avant les règles suivantes.
[📅  ~cycle de 30 jours]
awa?: Pour un cycle de 30 jours, l'ovulation est vers le jour…
? *16 / 14
+ Bravo ! 30 − 14 = 16.
- Compte 14 jours avant la fin : 30 − 14.
[📅  ~r:pas sûr]
prof!: Mais le cycle varie : compter les jours ne protège pas.
= $ovule  Fécondation : dans la trompe.
= $uterus  Nidation : l'embryon se fixe dans l'utérus.
= 📅  Ovulation : environ 14 jours avant les règles suivantes.

== svt-grossesse
$bebe 130x130 = C:o0,0,56 ; b:o0,0,56 ; P:o-6,-16,18 ; P:o4,16,24,18 ; r:M26 14Q44 6 46 -24 ; R:M34 -46Q56 -40 54 -10L42 -20Z ; n:placenta@28,-60,12
# maison
[🤰  ~9 mois]
awa: Tante est enceinte. Le bébé restera 9 mois dans son ventre.
# labo
[~œuf  →  embryon  →  fœtus]
prof: D'abord un œuf, puis un embryon, puis un fœtus.
[$bebe]
prof: Il flotte dans une poche d'eau. Elle le protège des chocs.
[$bebe]
prof: Le placenta apporte dioxygène et nourriture, et retire les déchets.
[$bebe]
issa?: Le sang de la mère se mélange-t-il à celui du bébé ?
? Oui / *Non
+ Oui, tu as raison : ils se touchent presque, mais ne se mélangent pas.
- Le placenta sert de barrière et d'échange.
[🏥  →  👶]
prof: Le jour venu : le col s'ouvre, les eaux partent, le bébé sort.
[🍼  j:colostrum]
prof: Le premier lait est jaune : le colostrum. Il protège le bébé.
[🤱]
awa?: Pendant 6 mois, le bébé doit boire…
? *Le lait maternel seulement / Du lait et de la bouillie
+ Bravo ! Il contient tout ce qu'il faut, même l'eau.
- Avant 6 mois, rien d'autre que le lait maternel.
= $bebe  Le placenta nourrit, le liquide protège.
= 👶  Ouverture du col, sortie du bébé, puis du placenta.
= 🤱  Colostrum, puis lait maternel seul pendant 6 mois.

== svt-contraception
# maison
[👨  👩  👶 // 📅]
prof: Une famille peut choisir quand avoir un enfant. C'est la contraception.
# labo
[r:barrière // b:hormones // v:naturelle // définitive]
prof: Plusieurs familles de méthodes. Chacune bloque une étape.
[💊]
💊: Moi, la pilule, je bloque l'ovulation. Il faut me prendre chaque jour.
[(j:préservatif)]
(j:préservatif)*: Et moi, je suis une barrière. J'arrête aussi les infections !
[💊  (j:préservatif)]
issa?: Qui protège aussi du VIH ?
? La pilule / *Le préservatif
+ Oui ! C'est le seul.
- La pilule n'arrête aucune infection.
[📅  🌡️  ~r:peu sûr]
prof: Compter les jours ou prendre la température : peu sûr.
[~r:ligature, vasectomie]
awa?: Ces deux opérations sont…
? Temporaires / *En général définitives
+ Bravo ! On y réfléchit bien avant.
- Ce sont des opérations.
[🏥  💬]
prof: Le meilleur conseil, c'est à la formation sanitaire. Et c'est discret.
= 💊  Hormonale : elle bloque l'ovulation.
= (j:préservatif)  Le seul qui protège aussi du VIH.
= 🏥  Demande conseil à un agent de santé.

== svt-avortement
# labo
[~r:fin de la grossesse // ~avant que le fœtus puisse vivre seul]
prof: L'avortement, c'est la fin d'une grossesse trop tôt.
[v:spontané  r:provoqué]
prof: Spontané : la fausse couche, sans le vouloir. Provoqué : volontaire.
[🏥  🤕]
awa?: Une femme malade perd son bébé, sans le vouloir. C'est un avortement…
? *Spontané / Clandestin
+ Oui ! Il faut quand même consulter.
- Clandestin veut dire : fait en cachette.
[r:en cachette  →  $goutte  😷]
prof!: En cachette, c'est très dangereux : sang, infection, stérilité, mort.
[⚖️  $bf]
prof: Au Burkina, la loi l'interdit, sauf dans quelques cas précis.
[😢  💔  🏫]
prof: Il y a aussi les regrets, le rejet, l'école abandonnée.
[💬  👨‍👩‍👧]
issa?: Pour prévenir, le mieux est de…
? *S'informer et en parler / Se cacher
+ Bravo ! Abstinence, contraception, dialogue avec les parents.
- Rester seul avec le problème, c'est dangereux.
= v:spontané  Fausse couche : consulter quand même.
= r:clandestin  En cachette : hémorragie, infection, mort.
= 💬  Prévenir : s'informer, en parler, se protéger.

== svt-microbes
$coque 50x50 = V:o0,0,20
$bacille 70x40 = R:M-22 -12H22Q34 0 22 12H-22Q-34 0 -22 -12Z
$spirale 80x40 = o:M-34 0Q-26 -22 -17 0T0 0T17 0T34 0
# labo
[🔬]
awa: Une goutte d'eau sale. Regarde dans le microscope !
[$coque  $bacille  $spirale]
$coque: Je suis ronde : un coque. Nous sommes des bactéries.
$bacille: Moi, un bâtonnet : un bacille.
[(r:virus)]
(r:virus)*: Et moi, le plus petit de tous. Je vis dans tes cellules !
[🍞  🍶]
prof: Tous ne sont pas méchants : la levure fait lever le pain.
[$bacille]
issa?: Un microbe en forme de bâtonnet, c'est…
? *Un bacille / Un coque
+ Oui ! Bacille, bâtonnet : ça commence pareil.
- Le coque est rond.
[$coque  →  $coque  $coque]
prof: Une bactérie se coupe en deux, puis en deux. En un jour : des millions !
[$coque  ~r:sans dioxygène]
awa?: Un microbe qui vit sans dioxygène est…
? Aérobie / *Anaérobie
+ Bravo ! Le a et le n veulent dire « sans ».
- Aérobie : avec de l'air.
= $coque  Coque : ronde. Bacille : bâton. Spirochète : spirale.
= (r:virus)  Le virus est le plus petit, il vit dans une cellule.
= 🍞  Certains microbes sont utiles, comme la levure.

== svt-infection
# champ
[🤕  $pansement]
issa~: Je suis tombé. La plaie est sale !
# labo
[(v:microbe)  (v:microbe)]
(v:microbe)*: La peau est ouverte ! Entrons !
[(v:microbe)  ~rouge, chaud, gonflé]
prof: Première réaction : l'inflammation. Rougeur, chaleur, douleur.
[(w:blanc)  →  (v:microbe)]
(w:blanc): Je sors du vaisseau, et je mange les microbes !
[(w:blanc)  ←  (v:microbe)]
prof: Manger les microbes, c'est la phagocytose.
[~pus]
awa?: Le pus dans la plaie, c'est…
? *Des microbes et des globules blancs morts / Du lait
+ Oui ! La trace de la bataille.
- C'est ce qui reste après la bataille.
[(v:microbe)  →  $goutte // ~r:septicémie]
prof!: Si les microbes passent dans le sang, c'est la septicémie. Grave !
[🧼  →  🤕]
prof?: Laver et désinfecter une plaie, c'est…
? L'asepsie / *L'antisepsie
+ Bravo ! L'asepsie, c'est avant : empêcher les microbes de venir.
- L'asepsie, c'est avant, pour éviter.
= (w:blanc)  Phagocytose : le globule blanc mange le microbe.
= ~n:rouge, chaud  L'inflammation est la première réaction.
= 🧼  Asepsie : éviter. Antisepsie : tuer les microbes.

== svt-immunite
$anti 60x60 = b:M0 24V0L-16 -20M0 0L16 -20
# labo
[🏰]
prof: Ton corps est une forteresse. Le mur, c'est la peau.
[(w:mangeur)  →  (v:microbe)]
(w:mangeur): Deuxième ligne : je mange ce qui passe.
[(b:lymphocyte B)  →  $anti  $anti]
(b:lymphocyte B)*: Moi, je fabrique des anticorps, sur mesure !
[$anti  →  (v:microbe)]
prof: Chaque anticorps attaque un seul type de microbe, comme une clé.
[💉]
prof: Le vaccin montre un microbe sans danger. Le corps s'entraîne.
[💉  ~vaccin  ou  sérum]
issa?: Je suis en bonne santé. Je veux me protéger pour longtemps.
? *Le vaccin / Le sérum
+ Oui ! Préventif et durable.
- Le sérum agit vite, mais pas longtemps.
[(r:VIH)  →  (b:lymphocyte T4)]
(r:VIH): Moi, j'attaque les chefs de la défense : les T4.
[💊  →  (r:virus)]
awa?: Un antibiotique tue-t-il un virus ?
? Oui / *Non, seulement les bactéries
+ Bravo ! N'en prends jamais sans avis médical.
- Contre un virus, il ne fait rien.
= 🏰  La peau d'abord, puis les globules blancs.
= $anti  Un anticorps vise un seul microbe.
= 💉  Vaccin : avant, durable. Sérum : pendant, rapide.

== svt-maladies
# nuit
[🦟]
🦟*: Bzzz ! Je pique la nuit. Mais je ne suis que le transporteur !
[🦟  →  (r:plasmodium)  →  🤒]
(r:plasmodium): Le vrai coupable du paludisme, c'est moi !
# maison
[🛏️  🕸️  ❌  🦟]
prof: Dors sous une moustiquaire imprégnée. Vide les eaux qui dorment.
[🦟  (r:plasmodium)]
issa?: L'agent causal du paludisme, c'est…
? Le moustique / *Le plasmodium
+ Oui ! Le moustique est le vecteur : il transporte.
- Le moustique transporte. Qui rend malade ?
# labo
[😷  →  r:tuberculose // 🐕  →  b:rage // 🔩  →  v:tétanos]
prof: La toux transmet la tuberculose. La morsure, la rage. La plaie sale, le tétanos.
[~VIH : rapports, sang, mère → enfant]
prof: Le VIH passe par trois voies seulement.
[🤝  🍽️  🦟]
awa?: Peut-on attraper le VIH en serrant la main ?
? Oui / *Non
+ Bravo ! Ni la main, ni le repas, ni le moustique.
- Relis les trois voies.
[😷  ~2 semaines]
prof: Tu tousses depuis plus de deux semaines ? Va au centre de santé.
= 🦟  Le moustique transporte. Le plasmodium rend malade.
= 🛏️  Moustiquaire, eau stagnante vidée : pas de palu.
= 🤝  Le VIH ne passe pas par la main ni par le repas.

== svt-vaccins
# maison
[👶  💉]
awa~: Mon petit frère pleure. Pourquoi le piquer ? Il n'est pas malade !
# labo
[💉  →  (b:défense)]
💉: Je lui montre un microbe affaibli. Son corps apprend à se battre.
(b:défense)*: Je m'en souviendrai pendant des années !
[🧪  →  $anti  $anti]
$anti 50x60 = b:M0 24V0L-16 -20M0 0L16 -20
prof: Le sérum, lui, apporte des anticorps déjà prêts. C'est immédiat.
[💉  v:lent, durable // 🧪  r:rapide, court]
prof: Vaccin : lent mais durable. Sérum : rapide mais court.
[🤕  ~plaie sale]
issa?: Je me blesse avec un clou rouillé. Il faut agir vite.
? *Du sérum / Un vaccin seulement
+ Oui ! Souvent les deux ensemble : la sérovaccination.
- Le vaccin met des semaines à agir.
[💉  ~rappel]
prof: Une piqûre de rappel, et la mémoire du corps reste fraîche.
[🤒  →  💉]
prof?: Un vaccin peut-il soigner une maladie déjà là ?
? Oui / *Non
+ Bravo ! Le vaccin, c'est avant.
- Il sert à prévenir.
= 💉  Vaccin : préventif, actif, durable.
= 🧪  Sérum : curatif, immédiat, environ trois semaines.
= 👶  Au Burkina, les vaccins des enfants sont gratuits.

== svt-alcool
# ville
[🍺]
🍺*: Avec moi, tu te sens fort !
prof!: C'est faux ! L'alcool ralentit le cerveau et les réflexes.
[🍺  →  🏍️  →  💥]
prof: Au guidon, on freine trop tard. C'est l'accident.
# labo
[🍺  ~d'un coup : aigu // 🍺  ~chaque jour : chronique]
prof: Trop d'un coup : l'ivresse. Tous les jours : la dépendance.
[~foie : cirrhose // ~estomac : ulcère // ~nerfs : tremblements]
prof: À la longue, il détruit le foie, l'estomac et les nerfs.
[(r:foie)]
(r:foie)~: C'est moi qui nettoie l'alcool. Je n'en peux plus !
[(r:foie)]
issa?: La maladie du foie due à l'alcool ?
? *La cirrhose / L'asthme
+ Oui ! Le foie devient dur et ne travaille plus.
- L'asthme touche les poumons.
# maison
[🍺  🍶  ~dolo]
awa?: Et le dolo, il contient de l'alcool ?
? *Oui / Non
+ Bravo ! Comme la bière. La loi l'interdit aux mineurs.
- Il est fermenté : il contient de l'alcool.
[✋  🍺]
issa*: On m'en propose ? Je dis non. C'est moi, le plus fort !
= 🍺  L'alcool ralentit : c'est un dépresseur.
= (r:foie)  Cirrhose du foie, ulcère, tremblements.
= ✋  Savoir dire non dès la première fois.

== svt-tabac
# ville
[🚬]
🚬*: Essaie-moi, juste une fois…
prof!: C'est son piège ! La nicotine rend dépendant très vite.
# labo
[🚬  →  r:nicotine  b:goudron // v:monoxyde de carbone]
prof: Trois poisons dans la fumée. Chacun a sa victime.
[r:nicotine  →  ❤️ // b:goudron  →  $poumon]
$poumon 90x90 = K:M-6 -30Q-40 -40 -38 24Q-20 34 -8 20Z ; K:M6 -30Q40 -40 38 24Q20 34 8 20Z ; g:M0 -42V-10
prof: La nicotine fatigue le cœur. Le goudron se colle dans les poumons.
[$poumon]
issa?: Quel produit donne le cancer du poumon ?
? La nicotine / *Les goudrons
+ Oui ! Ils se collent et abîment les cellules.
- La nicotine rend dépendant.
[👶  💨  👨]
awa~: Papa fume, et c'est moi qui tousse !
prof: Tu es un fumeur passif : tu risques les mêmes maladies.
[🤰  🚬]
prof?: Une femme enceinte fume. Son bébé risque…
? *De naître trop petit / Rien du tout
+ Bravo ! Et de naître trop tôt.
- Le bébé reçoit les poisons par le sang.
[🚭]
issa*: Chicha, cigarette électronique ? Non plus !
= r:nicotine  Elle rend dépendant et fatigue le cœur.
= $poumon  Les goudrons donnent des cancers.
= 👶  Le fumeur passif est malade aussi.

== svt-drogues
# ville
[😎  →  💊]
issa~: Un grand m'a dit : « Prends ça, tu vas réussir ton examen. »
prof!: Non, Issa ! Une drogue change ton cerveau et te rend prisonnier.
# labo
[🐢  ~dépresseur : ralentit // 🐇  ~stimulant : accélère // 🌀  ~perturbateur : déforme]
prof: Trois familles : elles ralentissent, accélèrent, ou déforment tout.
[🌿  ~cannabis]
awa?: Le cannabis fait voir des choses fausses. C'est…
? *Un perturbateur / Un stimulant
+ Oui ! Il déforme la réalité.
- Le stimulant accélère.
[💊  →  💊  💊  💊]
prof: Le corps s'habitue : il en veut toujours plus. C'est l'accoutumance.
[⛓️  🧠]
🧠~: Je ne peux plus m'en passer. Je suis dépendant !
[☕  v:licite // 🌿  r:illicite]
prof: Certaines sont permises, comme le café. D'autres sont interdites.
[🐇  ~cocaïne]
prof?: La cocaïne appartient à quelle famille ?
? *Stimulant / Perturbateur
+ Bravo ! Elle accélère, et elle détruit.
- Elle ne déforme pas, elle accélère.
[⚽  📚  👫]
issa*: Je dis non. J'ai le foot, mes amis et mes études !
= 🐇  Dépresseur, stimulant, perturbateur.
= ⛓️  Dépendance : on ne peut plus s'en passer.
= ⚽  Refuser la première fois, choisir ses amis.
`;
