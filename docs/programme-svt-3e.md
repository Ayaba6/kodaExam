# SVT 3e : le programme, les sujets et le plan de l'appli

## Le programme officiel

[Programme de SVT de 3e](https://drenanord.wordpress.com/wp-content/uploads/2015/01/programme-svt-3c3a8me.pdf), ministère des Enseignements secondaire et supérieur du Burkina Faso, Inspection de SVT, juillet 2010. Lu en entier.
On ne sait pas s'il existe une version plus récente. Les sujets jusqu'en 2026 suivent toujours ce plan.

| Thème | Chapitre officiel | Dans l'appli |
|---|---|---|
| Introduction | Organisation interne d'un mammifère | `svt-cellule` |
| I. Relation | 1. Squelette, articulations, os | `svt-squelette`, `svt-os` |
| | 2. Le muscle | `svt-muscle` |
| | 3. Système nerveux | `svt-nerveux`, `svt-reflexe` |
| | 4. L'œil | `svt-oeil` |
| II. Nutrition | 1. Les aliments, hygiène alimentaire | `svt-aliments` |
| | 2. Appareil digestif, digestion | `svt-digestion`, `svt-dents` |
| | 3. Le sang, les groupes sanguins | `svt-sang`, `svt-anomalies` |
| | 4. Appareil circulatoire | `svt-coeur` |
| | 5. Appareil respiratoire | `svt-respiration`, `svt-poumons` |
| | 6. Appareil urinaire, excrétion | `svt-urinaire` |
| III. Reproduction | 1. Caractères sexuels | `svt-puberte` |
| | 2. Fonctionnement, maternité | `svt-reproduction`, `svt-grossesse` |
| | 3. Contraception | `svt-contraception` |
| | 4. Avortement | `svt-avortement` |
| IV. Microbiologie | 1. Les microbes | `svt-microbes` |
| | 2. Défense antimicrobienne | `svt-infection`, `svt-immunite` |
| | 3. Maladies microbiennes | `svt-maladies` |
| | 4. Sérum et vaccins | `svt-vaccins` |
| V. Fléaux sociaux | 1. Alcoolisme | `svt-alcool` |
| | 2. Tabagisme | `svt-tabac` |
| | 3. Autres toxicomanies | `svt-drogues` |

## Les vrais sujets retrouvés

Épreuve de 1 h 30, notée sur 20, sans calculatrice. Coefficient 3 jusqu'en 2024, 2 en 2026. Jusqu'en 2019, l'élève choisit entre deux sujets.

| Année | Source |
|---|---|
| 2017, sujets 1 et 2 | [SujetsBF](https://sujetsbf.com/sujets/4454e605-1198-400e-bfa1-0c25444a0871), [recueil Scribd](https://fr.scribd.com/document/960082758/Sujet-svt-bepc) |
| 2018, sujets 1 et 2 | [recueil Scribd](https://fr.scribd.com/document/960082758/Sujet-svt-bepc) (annales d'un professeur) |
| 2019, sujets 1 et 2 | [AlloSujets](https://allosujets.com/sujet/f24a35fe-4f89-4bf0-82d8-a787b8bd7cff) |
| 2021 | [AlloSujets](https://allosujets.com/sujet/df0b831d-c233-46c1-ad02-9d28f0b09f91) |
| 2022 | [AlloSujets](https://allosujets.com/sujet/bb1b7035-f41a-4ac5-baaa-25f98b65fb7a) |
| 2023 | AlloSujets |
| 2024 | AlloSujets |
| 2026 | [AlloSujets](https://allosujets.com/sujet/982db9c1-cf12-44b8-947b-84f3b355a250) |

- **2020** : deux sujets sont annoncés sur eLearning Burkina, mais le site renvoie aujourd'hui vers un autre site. Pas lus.
- **2025** : aucun sujet officiel trouvé. Un « sujet probable » existe, il ne compte pas.
- **Corrigés** : aucun corrigé officiel trouvé. **Toutes les corrections sont les nôtres** et doivent être relues par un professeur de SVT.

Les années passées reprennent les vraies questions : ordre, choix, lettres, points et réponses. Les phrases et les corrections sont écrites par nous, pour que l'élève vérifie avec sa feuille.

## Les 40 examens blancs de l'appli

- 11 d'après les années passées. Pour 2017 (deux sujets), une partie des points est notre choix.
- 10 mélangés : des exercices entiers, pris dans des années différentes. Chaque exercice sert une seule fois.
- 19 sujets Kodaexam, au format 2026 : 3 + 3,5 + 3 + 3 + 2,5 + 5 points.

Le code est dans `src/svt/`. Le contrôle est dans `tests/sujets-svt.test.js`.

## Ce qui tombe le plus souvent (11 sujets)

Digestion, os et articulations, reproduction, sérum et vaccins, puis système nerveux, sang et cœur.
Types de questions : « Qui suis-je ? », vrai ou faux, choix multiple, texte à trous, mots à relier, dessin à annoter ou à faire. En 2026 : une situation d'intégration de 5 points.
