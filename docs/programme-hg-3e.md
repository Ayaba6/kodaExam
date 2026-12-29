# Histoire-géographie 3e : le programme, les sujets et le plan de l'appli

## Le programme officiel

[Programmes et curricula d'histoire-géographie, premier cycle](https://drenanord.wordpress.com/wp-content/uploads/2015/01/programms-hist-geo.pdf), ministère de l'Enseignement du Burkina Faso, Inspection d'histoire-géographie, 2009. La partie 3e a été lue en entier : 50 h d'histoire, 48 h de géographie.

| Partie | Chapitre officiel | Dans l'appli |
|---|---|---|
| Histoire I. Impérialisme en Afrique | 1. Causes | `hg-imperialisme` |
| | 2. Explorations, congrès de Berlin | `hg-berlin` |
| | 3. Conquêtes et résistances en Afrique de l'Ouest | `hg-conquetes` |
| | 4. Conquêtes et résistances au Burkina | `hg-resistances` |
| | 5. Carte politique au début du XXe siècle | `hg-partage` |
| Histoire II. Le monde | 1 à 4. 1914-1918, Russie, 1929, fascismes | `hg-guerre1`, `hg-russie`, `hg-crise1929`, `hg-fascismes` |
| | 5 à 7. 1939-1945, l'Afrique dans la guerre, ONU | `hg-guerre2`, `hg-afriqueguerre`, `hg-onu` |
| Histoire III. Décolonisation | 1 à 4. Émancipation, anglophone, francophone, lusophone | `hg-emancipation`, `hg-anglophone`, `hg-francophone`, `hg-lusophone` |
| | 5. Burkina | `hg-hautevolta` |
| | 6 et 7. OUA et UA, problèmes sociopolitiques | `hg-ua`, `hg-conflits` |
| Géographie I. Burkina Faso | 1 à 3. Environnement, population, aménagement | `hg-burkina`, `hg-environnement`, `hg-population`, `hg-demographie`, `hg-amenagement` |
| | 4 à 9. Agriculture, élevage, artisanat, industrie, échanges, tourisme | `hg-agriculture`, `hg-elevage`, `hg-artisanat`, `hg-industrie`, `hg-echanges`, `hg-tourisme` |
| Géographie II. Afrique occidentale | 1 à 7 | `hg-ao-carte`, `hg-ao-milieux`, `hg-ao-population`, `hg-ao-agriculture`, `hg-ao-industrie`, `hg-ao-echanges`, `hg-integration` |
| Géographie III. Afrique | 1 à 6 | `hg-afrique`, `hg-afrique-population`, `hg-villes`, `hg-afrique-agriculture`, `hg-afrique-industrie`, `hg-organisations` |

Deux chapitres sont en plus : `hg-aes` (nouveau thème annoncé en 2026) et `hg-echelle` (lire une carte).

## La réforme d'octobre 2026

La presse annonce un nouveau guide pour les collèges et lycées ([RFI, allAfrica, 18 octobre 2026](https://fr.allafrica.com/stories/202610190447.html)). Des mots changent : « envahisseur » pour colonisateur, « espion » pour explorateur, « libération de l'Afrique » pour décolonisation, « groupe socioculturel » pour ethnie.
Des chapitres arrivent : Confédération des États du Sahel, pillage des ressources, chefs de la résistance.

- **Le guide n'a pas été trouvé.** On ne sait pas ce qui change en 3e, ni au BEPC de 2027.
- L'appli garde les mots des sujets connus. Le chapitre `hg-berlin` prévient l'élève.
- **À faire :** lire le guide avec un professeur, puis adapter les mots. Le chapitre sur les ressources n'est pas écrit.

## Les vrais sujets retrouvés

Épreuve de 2 heures : histoire 10 points, géographie 10 points. Coefficient 3 en 2021, 2022 et 2025, 2 en 2026.

| Année | Source |
|---|---|
| 2021 | [SujetsBF](https://sujetsbf.com/sujets/38d50a67-7cb6-4870-b4dd-65708972b782) |
| 2022 | [AlloSujets](https://allosujets.com/sujet/502bf7d2-9e1a-4f27-988b-ae566afc26f0) |
| 2025 | [AlloSujets](https://allosujets.com/sujet/ca631d0c-748e-4816-9639-4bbe4cb65265) |
| 2026 | [SujetsBF](https://sujetsbf.com/sujets/9c67d332-e17a-4950-a4c2-b55a0d3db2f5) |

- **2017 à 2020, 2023 et 2024 : pas retrouvés.** Un document Scribd parle de 2024, mais il n'a pas pu être lu. Les « corrigés 2019 et 2020 » de Scribd viennent du Bénin : écartés.
- **2021** : le texte trouvé est mal numérisé. Les points des deux vrai ou faux d'histoire et quelques chiffres du tableau sont à vérifier. L'année 2015, trop peu sûre, n'est pas reprise.
- **Corrigés** : aucun corrigé officiel trouvé. **Toutes les corrections sont les nôtres.** Un professeur d'histoire-géographie doit les relire.

Les années passées reprennent les vraies questions, leurs points et leurs réponses. Les documents des sujets et les corrections sont écrits par Kodaexam.

## Les 40 examens blancs de l'appli

- 4 d'après les années passées.
- 6 mélangés : des questions de 3 ou 4 années. Une question sert deux fois au plus. Avec 4 sujets, on ne peut pas en faire plus sans se répéter.
- 30 sujets Kodaexam. Les impairs suivent le BEPC 2026 : situation complexe en histoire (7), cours (3), géographie (10). Les pairs font l'inverse : cours (3), document d'histoire (7), exercice avec des nombres (3), situation en géographie (7).

L'élève rédige sur sa feuille, puis choisit les idées de sa réponse. L'appli note ces idées et montre un modèle de réponse. L'histogramme se trace sur la feuille : l'élève se note.
Les villages et les chiffres des calculs sont inventés, et l'énoncé le dit.

Le code est dans `src/hg/`. Le contrôle est dans `tests/sujets-hg.test.js`.
