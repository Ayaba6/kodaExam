# Français 3e : le programme, les sujets et le plan de l'appli

État au 29 décembre 2026 : recherche faite, les 36 chapitres sont écrits. Les 40 examens blancs sont écrits : 12 « D'après le BEPC » (`src/fr/annales1.js`, `annales2.js`), 10 mélangés (`sujets.js`) et 18 Kodaexam (`kodaexam1.js` à `kodaexam3.js`). Reste la relecture par un professeur de français.

## Le programme officiel

[Programme de français, premier cycle](https://drenanord.wordpress.com/wp-content/uploads/2015/01/program-franc3a7ais-1er-cycle.pdf), ministère des Enseignements du Burkina Faso, Inspection de français, 2010. La partie 3e a été lue (pages 103 à 149).

Le programme part de ce que l'élève doit savoir **écrire**. La grammaire, le vocabulaire, la conjugaison et l'orthographe servent à écrire. Pour la langue, il renvoie aussi aux leçons de 6e, 5e et 4e.

| Objectif officiel de 3e | Outils de langue demandés |
|---|---|
| 1. Lettre privée ou officielle | Registres, attributs du sujet et du COD, voix, cause et conséquence, degrés de l'adjectif, adverbe, discours direct et indirect, mots à plusieurs sens, temps composés, conditionnel, majuscules, participe passé |
| 2. Récit avec portrait ou dialogue | Passé simple et imparfait, comparaison, groupe nominal développé, adjectifs de couleur, verbes pronominaux, pronoms, ponctuation, sujet inversé |
| 3. Suite d'un texte | Mots de liaison, phrase complexe, avant / après / en même temps, figures de style, phrase nominale, synonymes et antonymes |
| 4. Scène avant un texte | Les mêmes outils |
| 5. Texte argumentatif | Idée défendue, arguments, exemples, but, opposition, hypothèse, concordance des temps |
| 6. Dialogue argumenté | Discours rapporté, verbes de parole, interjections |

Œuvres à lire : *Gouverneurs de la rosée*, *Une si longue lettre*, *Les Mots*, *Le Petit Prince*. Aucun des sujets lus ne pose de question sur ces livres.

## Les vrais sujets retrouvés : 12 sur 20

Chaque sujet passé a deux choses dans l'appli : le sujet à faire (nos textes, mais les vrais mots de vocabulaire, choix et points), et le corrigé numéroté de la vraie feuille (`src/fr/corriges.js`). Les textes d'auteur et les dictées ne sont pas recopiés. Il manque dans les corrigés les dictées et le sujet 2 de rédaction de 2025. Erreurs des feuilles : le vocabulaire fait 19 points en 2022 et 22 en 2023.

| Année | 1er tour | 2nd tour | Corrigé |
|---|---|---|---|
| 2017 | oui | oui | officiel, les deux |
| 2018 | oui | oui | officiel, les deux |
| 2019 | oui | oui | officiel pour le 1er tour, avec un trou |
| 2020 | non | non | |
| 2021 | non | non | |
| 2022 | oui | non | non |
| 2023 | oui | non | non |
| 2024 | oui | oui | non |
| 2025 | oui | non | non |
| 2026 | oui | non | non |

Sources :

- 2017 à 2019 : [Annales de français 3e du ministère, copie Scribd](https://fr.scribd.com/document/1054594007/Annales-Francais-3e), avec corrigés et conseils. Il y a aussi 2013, 2015 et 2016.
- 2023 : [Scribd](https://fr.scribd.com/document/727018564/BEPC-2023), avec la dictée.
- 2017, 2022, 2024 (deux tours), 2025, 2026 : [AlloSujets](https://allosujets.com/pays/burkina-faso/bepc/francais).
- 2019, les deux tours : [1er tour](https://epreuvesetcorriges.com/categories/burkina-faso/examens/bepc/1492-epreuve-bepc-texte-d-etude-1er-tour-burkina-2019), [2nd tour](https://epreuvesetcorriges.com/categories/burkina-faso/examens/bepc/1493-epreuve-bepc-texte-d-etude-2eme-tour-burkina-2019). Scans lus le 29 décembre 2026. Le site les nomme « texte d'étude », pas « français ».

Encore introuvables après une deuxième recherche, le 29 décembre 2026 : 2020 (deux tours), 2021 (deux tours), et le 2nd tour de 2022, 2023, 2025 et 2026. Non lus : fomesoutra (trop de demandes), orniformation (certificat périmé), sujetsbf.com (refuse les lectures automatiques), concoursbf.app (textes dans son appli).

### Le 2nd tour 2019, question par question

Texte : une épouse qui a appris seule et dirige un grand magasin, racontée par son mari.

- Grammaire 30 : degré de l'adjectif, au choix 4 ; phrase au passé simple 4 ; phrase minimale 4 ; négation restrictive remplacée par un adverbe 4 ; phrase au type interrogatif, registre soutenu 5 ; nature et fonction d'un pronom 4 ; analyse logique d'une phrase 5.
- Vocabulaire 30 : adjectifs dérivés de 6 mots 6 ; homonymes de 3 mots 6 ; vrai ou faux synonymes, antonymes, paronymes 6 ; sens de 2 expressions 4 ; décomposer 2 mots 4 ; un mot dans un autre sens 4.
- Compréhension 40 : vrai ou faux 8 ; deux adjectifs pour l'héroïne 4 ; relever 2 expressions 6 ; question à justifier 10 ; deux avantages de l'instruction des femmes, 6 lignes 12.

Pièges :

- Sur AlloSujets, le « français 2023 » est en réalité le sujet de **physique-chimie**.
- Un recueil Scribd avec « BEPC 2021 à 2025 corrigé » (n° 1001378155) n'a pas le format burkinabè : écarté.
- Un « méga recueil BEPC 2026 » (n° 1038046171) n'est pas officiel et ne suit pas le format : écarté.
- Dans les annales, le corrigé 2019 ne donne pas la transformation à la voix active, ni les deux phrases de conjugaison. Il reste des fautes de frappe : on vérifie chaque réponse.

## L'épreuve

| | 1er tour, 2017 à 2025 | 1er tour, 2026 | 2nd tour, 2017 à 2024 |
|---|---|---|---|
| Durée | 2 h, plus la dictée | 2 h | 1 h 30 |
| Coefficient | 4, plus 1 pour la dictée | 3 (langue 2, rédaction 1) | 5 |
| Orthographe | dictée sur 20 | **6 points dans l'épreuve** | non |
| Grammaire | 20 | 10 | 30 |
| Vocabulaire | 20 | 10 | 30 |
| Conjugaison | dans la grammaire | **4 points à part** | dans la grammaire |
| Compréhension | 10 | 10 | 40, avec un court avis à écrire |
| Rédaction | 30, 2 sujets au choix | 1 h, 2 sujets au choix | non |

- La dictée à part est vue en 2019, 2022, 2023 et 2024 ; les annales la décrivent aussi.
- **En 2026, la dictée semble avoir disparu.** Le sujet a une partie orthographe, et son coefficient 3 est le total annoncé par la presse pour le français. Aucun texte officiel trouvé ne le confirme.
- La note de la rédaction 2026 n'est pas lisible sur la copie trouvée.
- Le format du 2nd tour 2026 n'est pas connu.

## Ce qui tombe le plus (11 sujets)

| Question | Combien de fois |
|---|---|
| Mots dérivés, famille ou formation d'un mot | 11 sur 11 |
| Champ lexical | 10 sur 11 |
| Nature et fonction des mots soulignés | 9 sur 11, et 8 sur 8 au 1er tour |

Rédaction, 16 sujets proposés en 8 ans au 1er tour : **argumentation 6, dialogue 4, récit 3, portrait 2, suite de texte 1. Lettre : 0.** La lettre reste au programme.

## Le plan : 36 chapitres

**Les 36 sont écrits.** Les 6 premiers sont dans `src/matieres/francais.js`, les 30 autres dans `src/fr/` (`grammaire.js`, `verbes.js`, `textes.js`). L'ordre et les noms sont dans `src/matieres/liste.js`. Les phrases d'exemple sont de nous : celles des sujets officiels n'ont pas été reprises.

- **Grammaire (13)** : nature des mots ; fonctions ; groupe nominal développé ; types et formes de phrases ; registres de langue ; voix (`fr-voix`) ; mise en relief ; degrés de l'adjectif ; pronoms ; propositions (`fr-propositions`) ; cause, conséquence, but, opposition, condition, temps ; passer du groupe nominal à la subordonnée ; discours direct et indirect (`fr-discours`).
- **Conjugaison (4)** : temps simples (`fr-conjugaison`) ; temps composés ; conditionnel, subjonctif, impératif ; valeurs et concordance des temps.
- **Orthographe (6)** : participe passé (`fr-participe`) ; verbes pronominaux ; accords du verbe et de l'adjectif ; homophones ; ponctuation et majuscules ; réussir la dictée.
- **Vocabulaire (4)** : formation et familles de mots ; synonymes, antonymes, homonymes, paronymes ; champ lexical, sens propre et figuré ; figures de style (`fr-figures`).
- **Lire (2)** : comprendre un texte et lui donner un titre ; types de textes.
- **Écrire (7)** : lettre privée ; lettre officielle ; récit avec portrait ; récit avec dialogue ; suite ou scène d'avant ; texte argumentatif ; dialogue argumenté.

## Le plan : 40 examens blancs

- **12** d'après les années passées : 8 du 1er tour, 4 du 2nd tour.
- **10** mélangés : 7 du 1er tour, 3 du 2nd tour. La compréhension reste avec son texte. Les autres questions viennent d'au moins 3 années.
- **18** sujets Kodaexam : 13 au format 2026, 5 au format du 2nd tour.

On reprend le plan, les notions et les points. **On ne copie pas les textes** : ils sont tirés de livres protégés. Chaque examen aura un texte écrit par Kodaexam, avec des personnages et des lieux d'ici.

L'appli ne peut pas noter seule une rédaction. L'élève écrit sur sa feuille, puis coche une grille (introduction, idées, langue, présentation) et lit un modèle. La dictée peut être lue par la voix du téléphone.

Un professeur de français doit relire les corrections : en français, plusieurs réponses sont souvent justes.
