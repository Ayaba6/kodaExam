// Cours animés de géographie : l'Afrique, les organisations, l'échelle.
export default String.raw`
== hg-afrique-agriculture
# champ
[👨‍🌾  ⛏️  →  👨‍👩‍👧]
prof: L'agriculture traditionnelle : la daba, la pluie, pour la famille.
[🚜  💧  →  🚢]
prof: L'agriculture moderne : machines, irrigation, pour l'exportation.
[🚜  🌴  🌴  🌴  🚢]
issa?: Une grande plantation qui vend à l'Europe, c'est…
? Traditionnel / *Moderne
+ Oui ! De grandes surfaces et des machines.
- Traditionnel : petit champ, pour manger.
[☀️  🦗  r:nature // 💰  🔥  b:homme]
prof: Des problèmes de la nature, et des problèmes des hommes.
[🚢  →  🍚  🍞]
awa~: Alors beaucoup de pays achètent leur riz et leur blé ailleurs.
[🗺️  ✂️  →  👨‍🌾  👨‍🌾  👨‍🌾]
prof: La réforme agraire : partager les terres plus justement.
[🗺️  ✂️]
awa?: La réforme agraire change…
? *Le partage des terres / Le prix du riz
+ Bravo ! Chaque paysan peut cultiver.
- « Agraire » vient de « terre ».
= ⛏️  Traditionnelle : petite, pour la famille.
= 🚜  Moderne : grande, pour l'exportation.
= 🗺️  Réforme agraire : mieux partager les terres.

== hg-afrique-industrie
# carte
[$afrique  💎  🛢️]
$afrique: Mon sous-sol est un trésor ! Mais j'ai peu d'usines.
[🛢️  ~Nigeria, Angola // 💎  ~Botswana, RDC // ~j:or  bauxite : Guinée]
prof: Un pays, un minerai : apprends-les par deux.
[💎  →  🚢  →  💍  ~plus cher]
awa~: On vend le caillou, on rachète la bague.
[🛢️]
issa?: Quel pays produit beaucoup de pétrole ?
? *Le Nigeria / Le Burkina Faso
+ Oui ! Avec l'Angola, l'Algérie et la Libye.
- C'est le pays le plus peuplé d'Afrique.
[💰  ❌  👷  ❌  ⚡  ❌]
prof: Il manque des capitaux, des techniciens et de l'énergie.
[💎  →  🏭]
awa?: Avoir des mines, est-ce être industrialisé ?
? Oui / *Non, il faut transformer
+ Bravo ! L'industrie, c'est la transformation.
- Que fait une usine ?
[🏭  🎓  🤝  ZLECAf]
prof: Solutions : transformer sur place, former, un grand marché africain.
= 💎  Un sous-sol riche : pétrole, or, diamant, bauxite.
= 🏭  L'industrie transforme : une mine ne suffit pas.
= 🤝  ZLECAf : un grand marché africain.

== hg-organisations
# carte
[(j:CILSS)  (v:UMA) // (b:SADC)  (r:CEMAC)]
prof: Que de sigles ! Pour chacun : le nom, la région, le but.
[(j:CILSS)  ☀️  🌾]
(j:CILSS): 1973. Je lutte contre la sécheresse au Sahel. Siège : Ouagadougou.
[(v:UMA)  ~Maghreb, 1989]
(v:UMA): Algérie, Libye, Maroc, Mauritanie, Tunisie : cinq pays.
[(b:SADC)  ~Afrique australe, 1992]
(b:SADC): Moi, tout au sud. Mon siège est à Gaborone.
[(j:CILSS)]
issa?: Le CILSS s'occupe…
? Du commerce / *De la sécheresse
+ Oui ! Le S, c'est comme Sahel.
- Il est né après la grande sécheresse de 1973.
[(r:CEMAC)  ~Afrique centrale // ~franc CFA]
(r:CEMAC): Moi, c'est le centre de l'Afrique.
[(v:UMA)]
awa?: Quel pays est dans l'UMA ?
? *Le Maroc / Le Kenya
+ Bravo ! C'est le Maghreb.
- Le Kenya est à l'est.
[💰  ❌  😡]
prof: Leurs limites : peu d'argent, des disputes, des conflits.
= (j:CILSS)  Sécheresse au Sahel, siège à Ouagadougou.
= (v:UMA)  Maghreb : cinq pays, 1989.
= (b:SADC)  Afrique australe, siège à Gaborone.

== hg-echelle
$carte 150x90 = J:M-65 -35H65V35H-65Z ; M-65 -35H65V35H-65Z ; r:M-40 10H30 ; R:o-40,10,5 ; R:o30,10,5 ; r:7 cm@-5,-6,15 ; n:Ouaga@-40,26,12 ; n:Koupéla@32,26,12
# ville
[🗺️  🏍️]
issa?: Sur la carte, c'est tout petit. En vrai, c'est loin comment ?
# tableau
[~1 / 200 000 // ~1 cm  →  200 000 cm]
prof: L'échelle : 1 cm sur la carte vaut 200 000 cm sur le terrain.
[~200 000 cm = 2 km]
prof: Enlève cinq zéros : 100 000 centimètres font 1 kilomètre.
[$carte]
awa: Je mesure 7 centimètres sur la carte.
[~7 × 2 km]
awa?: La vraie distance ?
? *14 km / 7 km
+ Oui ! 7 fois 2 kilomètres.
- 1 cm vaut 2 km. Et 7 cm ?
[~échelle 1 / 500 000]
prof?: 1 cm vaut combien de kilomètres ?
? 50 km / *5 km
+ Bravo ! Cinq zéros en moins : 5.
- 500 000 : enlève cinq zéros.
[~10 km  →  ? cm]
prof: Dans l'autre sens, on divise : 10 km à cette échelle, c'est 2 cm.
= $carte  Distance réelle = carte × nombre du bas.
= ~n:− 5 zéros  De cm à km : enlève cinq zéros.
= 🗺️  Grand nombre en bas : carte moins détaillée.
`;
