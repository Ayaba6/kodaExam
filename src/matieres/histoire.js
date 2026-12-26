// Histoire-géographie 3e. Contenu à faire relire par un professeur.
import { Q, banque, f, grand, net } from './outils.js';

export default {
  'hg-guerre1': {
    cours: {
      idee: 'De 1914 à 1918, un conflit né en Europe devient mondial. Il fait des millions de morts et change la carte du monde.',
      regles: ['28 juin 1914 : assassinat de l\'archiduc François-Ferdinand à Sarajevo.', 'Triple Entente : France, Royaume-Uni, Russie. Triple Alliance : Allemagne, Autriche-Hongrie, Italie.', '1916 : bataille de Verdun. 1917 : entrée en guerre des États-Unis et révolutions russes.', '11 novembre 1918 : armistice. 28 juin 1919 : traité de Versailles.', 'Les colonies ont fourni des soldats, comme les tirailleurs, des vivres et des matières premières.'],
      methode: ['Distingue les causes profondes et la cause immédiate.', 'Place les grandes étapes sur une frise.', 'Classe les conséquences : humaines, matérielles, politiques.', 'Pour un document, donne sa nature, son auteur et sa date avant de l\'expliquer.'],
      exemple: ['Pourquoi la guerre éclate-t-elle en 1914 ?', 'Causes profondes : rivalités coloniales et économiques, nationalismes, course aux armements.', 'Cause immédiate : l\'attentat de Sarajevo.', 'Le jeu des alliances entraîne ensuite presque toute l\'Europe.'],
      pieges: ['L\'armistice arrête les combats ; le traité de paix vient après.', 'L\'Italie, membre de la Triple Alliance, a combattu aux côtés de l\'Entente à partir de 1915.'],
    },
    g: banque([
      Q('Quel événement est la cause immédiate de la Première Guerre mondiale ?', ['L\'attentat de Sarajevo', 'La bataille de Verdun', 'L\'invasion de la Pologne', 'Le traité de Versailles'], ['La cause immédiate est l\'événement qui déclenche la guerre.', 'Le 28 juin 1914, l\'héritier du trône d\'Autriche-Hongrie est assassiné à Sarajevo.', 'L\'Autriche-Hongrie attaque la Serbie et le jeu des alliances fait le reste.']),
      Q('Quels pays formaient la Triple Entente ?', ['La France, le Royaume-Uni et la Russie', 'L\'Allemagne, l\'Autriche-Hongrie et l\'Italie', 'La France, l\'Allemagne et la Russie', 'Les États-Unis, le Japon et la Chine'], ['En 1914, l\'Europe est partagée en deux systèmes d\'alliances.', 'L\'Allemagne, l\'Autriche-Hongrie et l\'Italie forment la Triple Alliance.', 'En face, la France, le Royaume-Uni et la Russie forment la Triple Entente.']),
      Q('À quelle date l\'armistice de la Première Guerre mondiale est-il signé ?', ['Le 11 novembre 1918', 'Le 28 juin 1914', 'Le 8 mai 1945', 'Le 28 juin 1919'], ['Un armistice est un accord qui arrête les combats.', 'Le 28 juin 1914 est l\'attentat de Sarajevo ; le 28 juin 1919, le traité de Versailles.', 'L\'armistice est signé le 11 novembre 1918, à Rethondes.']),
      Q('Quel traité règle le sort de l\'Allemagne en 1919 ?', ['Le traité de Versailles', 'Le traité de Rome', 'La charte de San Francisco', 'Les accords de Munich'], ['Après l\'armistice, les vainqueurs se réunissent à Paris.', 'L\'Allemagne perd des territoires, ses colonies et doit payer des réparations.', 'Ces conditions sont fixées par le traité de Versailles, le 28 juin 1919.']),
      Q('Quel pays entre en guerre en avril 1917 aux côtés de l\'Entente ?', ['Les États-Unis', 'L\'Espagne', 'La Suisse', 'La Turquie'], ['En 1917, l\'Allemagne attaque aussi les navires des pays neutres.', 'Les États-Unis, touchés dans leur commerce, déclarent la guerre à l\'Allemagne.', 'Leur aide en hommes et en matériel renforce l\'Entente.']),
      Q('Quelle organisation est créée après la guerre pour maintenir la paix ?', ['La Société des Nations', 'L\'ONU', 'L\'Union africaine', 'L\'OTAN'], ['L\'ONU et l\'OTAN sont nées après la Seconde Guerre mondiale.', 'En 1919, le président américain Wilson propose une ligue des États.', 'C\'est la Société des Nations, ou SDN, installée à Genève.']),
      Q('Quel a été le rôle des colonies africaines dans la Première Guerre mondiale ?', ['Fournir des soldats, des vivres et des matières premières', 'Rester sans aucun lien avec la guerre', 'Fournir seulement des armes modernes', 'Diriger les armées européennes'], ['Les métropoles manquent d\'hommes et de ressources.', 'Elles recrutent dans les colonies, souvent de force : ce sont les tirailleurs.', 'Elles réclament aussi des vivres et des matières premières, ce qui provoque des révoltes.']),
    ]),
  },
  'hg-guerre2': {
    cours: {
      idee: 'De 1939 à 1945, la guerre oppose les Alliés aux pays de l\'Axe. Elle est la plus meurtrière de l\'histoire et donne naissance à l\'ONU.',
      regles: ['Axe : Allemagne, Italie, Japon. Alliés : Royaume-Uni, URSS, États-Unis, France libre…', '1er septembre 1939 : l\'Allemagne envahit la Pologne.', '18 juin 1940 : appel du général de Gaulle. 7 décembre 1941 : attaque de Pearl Harbor.', '6 juin 1944 : débarquement en Normandie. 8 mai 1945 : fin de la guerre en Europe.', '6 et 9 août 1945 : bombes atomiques sur Hiroshima et Nagasaki. 2 septembre 1945 : capitulation du Japon signée.'],
      methode: ['Découpe la guerre : victoires de l\'Axe (1939-1942), tournant (1942-1943), victoire des Alliés (1944-1945).', 'Associe à chaque date un lieu et un camp.', 'Distingue la fin en Europe et la fin en Asie.', 'Conclus avec les conséquences : bilan humain, ONU, décolonisation.'],
      exemple: ['Pourquoi dit-on que la guerre devient mondiale en 1941 ?', 'En juin, l\'Allemagne attaque l\'URSS.', 'En décembre, le Japon attaque les États-Unis à Pearl Harbor.', 'On se bat désormais en Europe, en Afrique, en Asie et dans le Pacifique.'],
      pieges: ['Le 8 mai 1945 ne met pas fin à la guerre dans le Pacifique.', 'La SDN date de l\'après-1918, l\'ONU de 1945.'],
    },
    g: banque([
      Q('Quel événement déclenche la Seconde Guerre mondiale en Europe ?', ['L\'invasion de la Pologne par l\'Allemagne', 'L\'attaque de Pearl Harbor', 'L\'attentat de Sarajevo', 'Le débarquement en Normandie'], ['Hitler veut agrandir l\'Allemagne vers l\'est.', 'Le 1er septembre 1939, son armée envahit la Pologne.', 'Le 3 septembre, le Royaume-Uni et la France déclarent la guerre à l\'Allemagne.']),
      Q('Quels pays formaient l\'Axe ?', ['L\'Allemagne, l\'Italie et le Japon', 'La France, le Royaume-Uni et l\'URSS', 'Les États-Unis, la Chine et l\'Italie', 'L\'Allemagne, l\'URSS et la France'], ['Deux camps s\'opposent : l\'Axe et les Alliés.', 'Le Royaume-Uni, l\'URSS et les États-Unis sont du côté des Alliés.', 'L\'Axe réunit l\'Allemagne, l\'Italie et le Japon.']),
      Q('Que s\'est-il passé le 18 juin 1940 ?', ['Le général de Gaulle a appelé à continuer le combat', 'L\'Allemagne a capitulé', 'Les Alliés ont débarqué en Normandie', 'L\'ONU a été créée'], ['En juin 1940, la France est battue et Pétain demande l\'armistice.', 'De Gaulle, à Londres, refuse la défaite.', 'Le 18 juin, il lance à la radio son appel à continuer le combat.']),
      Q('Pourquoi les États-Unis entrent-ils en guerre en décembre 1941 ?', ['Le Japon a attaqué Pearl Harbor', 'L\'Allemagne a envahi la Pologne', 'L\'Italie a capitulé', 'La France a demandé l\'armistice'], ['Le Japon veut dominer l\'Asie et le Pacifique.', 'Le 7 décembre 1941, il attaque la base navale américaine de Pearl Harbor.', 'Les États-Unis lui déclarent la guerre le lendemain.']),
      Q('Sur quelles villes les bombes atomiques ont-elles été lancées en août 1945 ?', ['Hiroshima et Nagasaki', 'Tokyo et Pékin', 'Berlin et Hambourg', 'Hiroshima et Tokyo'], ['En août 1945, le Japon combat encore.', 'Les États-Unis bombardent Hiroshima le 6 août et Nagasaki le 9 août.', 'Le Japon annonce sa capitulation, signée le 2 septembre 1945.']),
      Q('Quel est le but principal de l\'ONU, créée en 1945 ?', ['Maintenir la paix et la sécurité dans le monde', 'Diriger tous les pays', 'Organiser les compétitions sportives', 'Partager les colonies'], ['La SDN n\'a pas su empêcher la guerre.', 'En 1945, les États signent la Charte des Nations unies à San Francisco.', 'Le premier but de l\'ONU est de maintenir la paix et la sécurité internationales.']),
      Q('Quelle conséquence la guerre a-t-elle eue dans les colonies ?', ['Elle a renforcé les demandes d\'indépendance', 'Elle a supprimé tout nationalisme', 'Elle a rendu les métropoles plus fortes', 'Elle n\'a eu aucun effet'], ['Des soldats des colonies se sont battus pour la liberté de l\'Europe.', 'Les métropoles sortent affaiblies de la guerre.', 'Les peuples colonisés réclament donc plus fort leur liberté : la décolonisation s\'accélère.']),
    ]),
  },
  'hg-hautevolta': {
    cours: {
      idee: 'La Haute-Volta, colonie française créée en 1919, devient indépendante en 1960 et prend le nom de Burkina Faso en 1984.',
      regles: ['1884-1885 : conférence de Berlin, qui fixe les règles du partage de l\'Afrique.', '1er mars 1919 : création de la colonie de Haute-Volta.', '5 septembre 1932 : la colonie est supprimée et partagée entre ses voisines. 4 septembre 1947 : elle est rétablie.', '11 décembre 1958 : proclamation de la République. 5 août 1960 : indépendance.', '4 août 1984 : la Haute-Volta devient le Burkina Faso, « pays des hommes intègres ».'],
      methode: ['Apprends les dates dans l\'ordre, sur une frise.', 'Associe chaque date à un mot : création, suppression, rétablissement, république, indépendance.', 'Explique le pourquoi, pas seulement le quand.', 'Cite un acteur : Maurice Yaméogo, Ouezzin Coulibaly, Thomas Sankara…'],
      exemple: ['Pourquoi la Haute-Volta est-elle supprimée en 1932 ?', 'La France traverse une crise économique et juge la colonie peu rentable.', 'Les colonies voisines ont besoin de main-d\'œuvre.', 'Son territoire est partagé entre la Côte d\'Ivoire, le Soudan français et le Niger.'],
      pieges: ['Le 11 décembre 1958 est la République ; le 5 août 1960 est l\'indépendance.', 'Le Soudan français est l\'actuel Mali, pas le Soudan d\'aujourd\'hui.'],
    },
    g: banque([
      Q('À quelle date la Haute-Volta devient-elle indépendante ?', ['Le 5 août 1960', 'Le 11 décembre 1958', 'Le 4 août 1984', 'Le 1er mars 1919'], ['Le 1er mars 1919 est la création de la colonie.', 'Le 11 décembre 1958, la République est proclamée, mais le pays reste lié à la France.', 'L\'indépendance est proclamée le 5 août 1960.']),
      Q('Qui est le premier président de la Haute-Volta indépendante ?', ['Maurice Yaméogo', 'Thomas Sankara', 'Sangoulé Lamizana', 'Ouezzin Coulibaly'], ['Ouezzin Coulibaly, grand homme politique, est mort en 1958, avant l\'indépendance.', 'Sangoulé Lamizana arrive au pouvoir en 1966 et Thomas Sankara en 1983.', 'Maurice Yaméogo proclame l\'indépendance en 1960 et devient le premier président.']),
      Q('Que se passe-t-il le 4 août 1984 ?', ['La Haute-Volta devient le Burkina Faso', 'La Haute-Volta devient indépendante', 'La colonie est supprimée', 'La République est proclamée'], ['Thomas Sankara dirige le pays depuis le 4 août 1983.', 'Un an plus tard, il change le nom hérité de la colonisation.', 'Burkina Faso signifie « pays des hommes intègres ».']),
      Q('Entre quelles colonies la Haute-Volta est-elle partagée en 1932 ?', ['La Côte d\'Ivoire, le Soudan français et le Niger', 'Le Ghana, le Togo et le Bénin', 'Le Sénégal, la Guinée et la Mauritanie', 'Le Mali, le Tchad et le Cameroun'], ['Le partage se fait entre des colonies françaises voisines.', 'Le Ghana actuel était britannique : il est exclu.', 'La Côte d\'Ivoire, le Soudan français (Mali actuel) et le Niger se partagent le territoire.']),
      Q('En quelle année la Haute-Volta est-elle rétablie dans ses limites de 1932 ?', ['En 1947', 'En 1919', 'En 1958', 'En 1960'], ['La colonie a été créée en 1919, puis supprimée en 1932.', 'Le Moogo Naaba et des hommes politiques demandent son retour.', 'Elle est rétablie par la loi du 4 septembre 1947.']),
      Q('Quel était l\'objet de la conférence de Berlin (1884-1885) ?', ['Fixer les règles du partage de l\'Afrique entre Européens', 'Accorder l\'indépendance aux colonies', 'Mettre fin à la Première Guerre mondiale', 'Créer l\'ONU'], ['À la fin du XIXe siècle, les pays européens se disputent l\'Afrique.', 'Bismarck, le chancelier allemand, réunit une conférence à Berlin.', 'On y fixe les règles de la conquête, sans aucun représentant africain.']),
      Q('Quelle grande révolte secoue l\'ouest de la future Haute-Volta en 1915-1916 ?', ['La guerre du Bani-Volta', 'La révolte des Maji-Maji', 'La guerre d\'Algérie', 'La révolte des Mau-Mau'], ['Pendant la guerre, la France impose le recrutement de soldats, l\'impôt et le travail forcé.', 'Des villages de la boucle du Mouhoun prennent les armes.', 'Cette révolte est la guerre du Bani-Volta. Les Maji-Maji et les Mau-Mau sont d\'Afrique de l\'Est.']),
    ]),
  },
  'hg-burkina': {
    cours: {
      idee: 'Le Burkina Faso est un pays sahélien et soudanien, sans accès à la mer, au cœur de l\'Afrique de l\'Ouest.',
      regles: ['Superficie : environ 274 000 km². Capitale : Ouagadougou.', 'Six voisins : Mali, Niger, Bénin, Togo, Ghana, Côte d\'Ivoire.', 'Relief peu élevé : le point culminant est le Ténakourou, 749 m.', 'Climat tropical à deux saisons ; les pluies diminuent du sud vers le nord.', 'Cours d\'eau : Mouhoun, Nakambé, Nazinon. Ressources : coton, élevage, or.'],
      methode: ['Situe d\'abord : continent, région, voisins.', 'Décris le milieu : relief, climat, eaux, végétation.', 'Explique les activités par le milieu.', 'Termine par les difficultés et les solutions.'],
      exemple: ['Pourquoi l\'enclavement est-il un problème ?', 'Le pays n\'a pas de port maritime.', 'Les marchandises passent par les ports des pays voisins.', 'Le transport est long et coûteux, donc les prix augmentent.'],
      pieges: ['Il pleut plus au sud-ouest qu\'au nord, et non l\'inverse.', 'Le Mouhoun est l\'ancienne Volta noire ; le Nakambé, l\'ancienne Volta blanche ; le Nazinon, l\'ancienne Volta rouge.'],
    },
    g: banque([
      Q('Combien de pays ont une frontière avec le Burkina Faso ?', ['6', '4', '5', '8'], ['On fait le tour de la carte : Mali au nord et à l\'ouest, Niger à l\'est.', 'Au sud : Bénin, Togo, Ghana et Côte d\'Ivoire.', 'Cela fait 2 + 4 = 6 pays.']),
      Q('Quel est le point culminant du Burkina Faso ?', ['Le Ténakourou', 'Le Kilimandjaro', 'Le mont Nimba', 'Le Pic du Nahouri'], ['Le Kilimandjaro est en Tanzanie et le mont Nimba à la frontière de la Côte d\'Ivoire, de la Guinée et du Liberia.', 'Le Pic du Nahouri est au Burkina, mais il est moins élevé.', 'Le Ténakourou, à l\'ouest, atteint 749 m.']),
      Q('Dans quelle partie du pays pleut-il le plus ?', ['Le sud-ouest', 'Le nord', 'Le nord-est', 'Le centre-nord'], ['Les pluies sont apportées par la mousson, un vent humide venu du golfe de Guinée.', 'En avançant vers le nord, la mousson perd son humidité.', 'Le sud-ouest est donc la région la plus arrosée.']),
      Q('Que signifie « pays enclavé » ?', ['Un pays sans accès à la mer', 'Un pays entouré de montagnes', 'Un pays sans voisins', 'Un pays très peuplé'], ['Le mot « enclavé » signifie enfermé dans les terres.', 'Le Burkina Faso n\'a pas de côte.', 'Il dépend donc des ports de ses voisins pour son commerce maritime.']),
      Q('Comment s\'appelait autrefois le Mouhoun ?', ['La Volta noire', 'La Volta blanche', 'La Volta rouge', 'Le Niger'], ['Trois cours d\'eau portaient le nom de Volta, d\'où « Haute-Volta ».', 'Le Nakambé était la Volta blanche et le Nazinon la Volta rouge.', 'Le Mouhoun était la Volta noire.']),
      Q('Quelle culture de rente est la plus importante au Burkina Faso ?', ['Le coton', 'Le mil', 'Le sorgho', 'Le cacao'], ['Une culture de rente est destinée à la vente, surtout à l\'exportation.', 'Le mil et le sorgho sont d\'abord des cultures vivrières ; le cacao demande un climat plus humide.', 'Le coton est la principale culture de rente du pays.']),
      Q('Quelle technique aide à retenir l\'eau et la terre dans les champs du Sahel ?', ['Les cordons pierreux', 'Le feu de brousse', 'La coupe des arbres', 'Le surpâturage'], ['Le feu de brousse, la coupe des arbres et le surpâturage laissent le sol nu.', 'Le vent et la pluie emportent alors la terre : c\'est l\'érosion.', 'Les cordons pierreux ralentissent l\'eau, qui s\'infiltre et dépose la terre.']),
    ]),
  },
  'hg-population': {
    cours: {
      idee: 'Pour décrire une population, on calcule sa densité et son accroissement naturel.',
      regles: ['Densité = nombre d\'habitants / superficie, en habitants par km² (hab./km²).', 'Taux de natalité = naissances / population × 1000, en pour mille (‰).', 'Taux de mortalité = décès / population × 1000, en pour mille (‰).', 'Taux d\'accroissement naturel = taux de natalité − taux de mortalité.', 'Pour passer de ‰ à %, on divise par 10.'],
      methode: ['Note les données et leurs unités.', 'Choisis la formule.', 'Calcule, puis écris l\'unité.', 'Commente : fort, moyen ou faible ?'],
      exemple: ['Une province a 200 000 habitants pour 4 000 km².', 'Densité = 200 000 / 4 000', 'Densité = 50 hab./km²'],
      pieges: ['Diviser la superficie par la population : c\'est l\'inverse.', 'Confondre pour cent (%) et pour mille (‰).'],
    },
    g(R) {
      const k = R(0, 3);
      if (k === 0) { const d = R(12, 180), s = 500 * R(2, 20); return { q: `Une province compte ${grand(d * s)} habitants pour une superficie de ${grand(s)} km². Calcule sa densité.`, a: '{0} hab./km²', v: [d], s: ['Densité = nombre d\'habitants / superficie.', `Densité = ${grand(d * s)} / ${grand(s)}`, `Densité = ${d} hab./km². En moyenne, ${d} personnes vivent sur chaque km².`] }; }
      if (k === 1) { const n = R(28, 46), m = R(7, 16); return { q: `Dans un pays, le taux de natalité est ${n} ‰ et le taux de mortalité ${m} ‰. Calcule le taux d'accroissement naturel en ‰, puis en %.`, a: '{0} ‰, soit {1} %', v: [n - m, net((n - m) / 10)], s: ['Accroissement naturel = taux de natalité − taux de mortalité.', `${n} − ${m} = ${n - m} ‰`, `On divise par 10 pour passer en % : ${f((n - m) / 10)} %`] }; }
      if (k === 2) { const t = R(25, 48), p = 1000 * R(5, 90); return { q: `Une commune de ${grand(p)} habitants a enregistré ${grand(t * p / 1000)} naissances dans l'année. Calcule le taux de natalité.`, a: '{0} ‰', v: [t], s: ['Taux de natalité = naissances / population × 1000.', `${grand(t * p / 1000)} / ${grand(p)} × 1000`, `Taux de natalité = ${t} ‰, soit ${t} naissances pour 1000 habitants.`] }; }
      const d = R(20, 150), s = 100 * R(5, 60);
      return { q: `Un département de ${grand(s)} km² a une densité de ${d} hab./km². Combien a-t-il d'habitants ?`, a: '{0} habitants', v: [d * s], s: ['De densité = habitants / superficie, on tire habitants = densité × superficie.', `${d} × ${grand(s)} = ${grand(d * s)}`, `Le département a ${grand(d * s)} habitants.`] };
    },
  },
  'hg-echelle': {
    cours: {
      idee: 'L\'échelle d\'une carte dit combien de fois la réalité a été réduite. Elle permet de calculer les vraies distances.',
      regles: ['Échelle 1/200 000 : 1 cm sur la carte représente 200 000 cm sur le terrain.', 'Distance réelle = distance sur la carte × dénominateur de l\'échelle.', 'Distance sur la carte = distance réelle / dénominateur.', '1 km = 100 000 cm.'],
      methode: ['Écris ce que représente 1 cm.', 'Convertis en kilomètres : on divise par 100 000.', 'Multiplie par la distance mesurée sur la carte.', 'Vérifie que le résultat est vraisemblable.'],
      exemple: ['Carte au 1/500 000, distance mesurée : 4 cm.', '1 cm représente 500 000 cm, soit 5 km.', '4 × 5 = 20', 'La distance réelle est 20 km.'],
      pieges: ['Oublier de convertir les centimètres en kilomètres.', 'Plus le dénominateur est grand, plus l\'échelle est petite et moins la carte est détaillée.'],
    },
    g(R, P) {
      const k = R(0, 2), km = P([1, 2, 5, 10, 20, 50]), e = km * 100000, c = R(2, 15), d = km * c;
      if (k === 0) return { q: `Sur une carte au 1/${grand(e)}, deux villes sont distantes de ${c} cm. Calcule la distance réelle en km.`, a: '{0} km', v: [d], near: (v) => (v[0] === c * e ? 'Ce résultat est en centimètres. Convertis en kilomètres.' : ''), s: [`1 cm sur la carte représente ${grand(e)} cm, soit ${km} km.`, `${c} × ${km} = ${d}`, `La distance réelle est ${d} km.`] };
      if (k === 1) return { q: `Deux villages sont distants de ${d} km. Quelle distance les sépare sur une carte au 1/${grand(e)} ?`, a: '{0} cm', v: [c], s: [`1 cm sur la carte représente ${grand(e)} cm, soit ${km} km.`, `${d} / ${km} = ${c}`, `Sur la carte, la distance est ${c} cm.`] };
      return { q: `Une distance réelle de ${d} km est représentée par ${c} cm sur une carte. Trouve l'échelle : écris le dénominateur.`, a: '1 / {0}', v: [e], near: (v) => (v[0] === km ? 'Tu as trouvé des kilomètres pour 1 cm. Convertis-les en centimètres.' : ''), s: [`1 cm représente ${d} / ${c} = ${km} km.`, `On convertit : ${km} km = ${grand(e)} cm.`, `L'échelle est 1/${grand(e)}.`] };
    },
  },
};
