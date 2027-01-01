# KodaExam

Appli de préparation au BEPC, 6 matières de 3e : cours, exercices corrigés étape par étape, examens blancs expliqués et bilan pour les parents. Le premier chapitre de chaque matière est gratuit, le reste coûte 2000 F par matière. Elle s'installe sur le téléphone et marche sans connexion.

React, Vite, Supabase.

## Lancer sur le PC

Il faut Node.js 22.12 ou plus récent.

```
npm install
npm run dev
```

Ouvrir http://localhost:5180. Sans Supabase, l'appli marche en mode invité : pas de compte, les résultats restent sur l'appareil.

## Brancher Supabase

1. Créer un projet sur supabase.com.
2. SQL Editor : coller tout le fichier `supabase/migrations/0001_initial.sql`, puis Run. Faire pareil avec `0002_matieres_paiements.sql`, puis `0003_codes.sql`, `0004_invitations.sql`, `0005_admin.sql`, `0006_professeur.sql`, `0007_photos.sql`, `0008_gerer_profs.sql` et `0009_relecture.sql`. Chaque fichier ne se lance qu'une fois.
3. Authentication > Sign In / Providers > Email : **désactiver « Confirm email »**. Les élèves n'ont pas besoin d'adresse e-mail.
4. Copier `.env.example` sous le nom `.env` et le remplir. Utiliser la clé publique (anon ou publishable), jamais la clé `service_role` ou secrète.
5. Relancer `npm run dev`.

`VITE_DOMAINE_COMPTES` doit être un domaine qui vous appartient et ne plus changer ensuite.

## Recevoir les paiements

Dans `.env` et sur Vercel (Settings > Environment Variables), remplir `VITE_WHATSAPP`, puis mettre `VITE_ESSAI=non` pour fermer les matières. Tant que `VITE_ESSAI` est vide, tout reste ouvert.

1. L'élève choisit ses matières dans l'appli et envoie le message WhatsApp déjà écrit.
2. Vous lui donnez le numéro, il fait le dépôt.
3. Une personne avec le rôle `admin` ouvre le menu **Codes**, choisit les matières payées, crée le code et l'envoie par WhatsApp.
4. L'élève touche le lien ou tape le code : ses matières s'ouvrent. Un code marche une seule fois.

Annuler un code déjà utilisé referme les matières chez l'élève.

Invitations : 5 amis inscrits avec le code ou le lien d'un élève, et qui ont fait 10 exercices chacun, lui donnent une matière au choix. L'administrateur peut la retirer dans le menu **Codes**.

Pour changer le prix : `src/lib/paiement.js` (affichage) **et** la table `matieres` (montant proposé) :

```sql
update public.matieres set prix = 2500;
```

Limite à connaître : pour marcher sans connexion, les cours sont dans l'appli elle-même. Le verrou suffit pour un usage normal, mais une personne qui sait lire le code du site peut retrouver le contenu sans payer.

## Les professeurs

1. L'administrateur ouvre **Profs**, « Ajouter un professeur », écrit le prénom et le numéro, et choisit ses matières. Le compte est créé tout de suite. Si la personne en a déjà un, « Il a déjà un compte » lui donne seulement l'accès.
2. Il lui envoie son numéro et son code secret par WhatsApp. Ce code ne s'affiche qu'une fois.
3. Le professeur voit alors ses élèves abonnés (prénom, école, résultats dans sa matière, jamais le numéro) et corrige les cours : titres, cours à lire, phrases du cours animé, exercices.

Sur la ligne de chaque professeur : **Voir** ses fichiers, **Modifier** (prénom, école, matières, nouveau code secret), **Bloquer** (il perd ses droits tout de suite, rien n'est effacé) et **Supprimer** (ses changements et ses photos restent, sans son nom).

Ce qu'il publie arrive chez les élèves à leur prochaine ouverture de l'appli avec du réseau. Chaque version est gardée, et le cours d'origine reste dans nos fichiers. Les examens blancs, les dessins et le texte des exercices tirés au hasard (maths, calculs) ne se modifient pas ici.

Le professeur qui manque de temps envoie des **Photos** de ses feuilles (cours, exercices, sujets d'examen), pour une leçon, un chapitre ou toute la matière. L'administrateur les reçoit dans **Profs**, « Photos des professeurs » : il les voit, les télécharge, les met au propre et répond. Elles sont dans le rangement privé `photos-profs` de Supabase. Effacer les envois terminés libère de la place.

## Donner un rôle

Seul l'administrateur se nomme encore à la main.

Après la création du compte de la personne, dans SQL Editor (exemple avec le 70 00 00 00) :

```sql
update public.profils set role = 'admin'
where id = (select id from auth.users where email like '22670000000@%');
```

Rôles : `eleve`, `professeur` (voit ses abonnés, corrige les cours de ses matières, ajoute des chapitres et des leçons), `admin` (gère les élèves et les codes ; il ne voit pas les écrans d'élève). Les erreurs signalées par les élèves et les professeurs, et l'avancée de la relecture, se lisent dans **Profs > Relecture**.

## Code secret oublié

Le plus simple : Admin, Élèves, la fiche de l'élève, « Créer un nouveau code ». Sinon, à la main :

Il n'y a pas de SMS pour l'instant. Après avoir vérifié que la personne est bien l'élève, dans SQL Editor :

```sql
update auth.users set encrypted_password = extensions.crypt('NOUVEAU_CODE', extensions.gen_salt('bf'))
where email like '22670000000@%';
```

## Mettre en ligne

Envoyer le dossier sur GitHub, l'importer dans Vercel et y ajouter toutes les variables du fichier `.env`.

## Où modifier quoi

- `src/matieres/liste.js` : matières et chapitres. En maths, `PROGRAMME` range les leçons par trimestre et par chapitre (voir `docs/programme-maths-3e.md`)
- `src/matieres/physique.js`, `mecanique.js`, `chimie.js`, `svt.js`, `francais.js`, `histoire.js`, `anglais.js` : cours et exercices
- `src/maths/cours.js` et `generateurs.js` : cours et exercices de maths
- `src/maths/suite.js` : cours et exercices des 9 chapitres ajoutés d'après les vrais sujets
- `src/maths/reels.js` : les leçons ajoutées au chapitre 1, « Nombres réels »
- `src/maths/radicaux.js` : les leçons ajoutées au chapitre 2, « Racine carrée »
- `src/maths/trimestre1.js`, `trimestre2.js`, `trimestre3.js` : les 38 leçons des chapitres 3 à 19 ; leurs cours, méthodes et paroles du prof sont dans `src/maths/textes.js`
- `src/maths/prof.js` : la leçon du prof, tirée de chaque correction ; `ecriture.js` : les traits de la main ; `paroles.js` et `parolesMaths.js` : les phrases du prof, étape par étape ; `voix.js` : la lecture des signes de maths
- `src/pc/paroles.js`, `voix.js` : les phrases du prof et la lecture des unités et des formules en physique-chimie
- `src/composants/Prof.jsx` : le lecteur (main, voix, pause), dans le cours, les exercices et les examens, en maths et en physique-chimie
- `src/maths/bepc.js` : sujet type BEPC de 2 heures (questions à choix et exercices guidés de 4 points) ; `integration.js` : les situations d'intégration de 2026, sans questions guidées
- `src/maths/astuces.js` : une astuce par leçon de maths, montrée dans le cours et comme premier indice ; `src/composants/Lecon.jsx` : le cours en cartes ; `src/composants/Etoiles.jsx` : les 3 étoiles d'une leçon
- `src/pc/` : les astuces, les idées à toucher et les films de la physique-chimie, au même modèle que les maths
- `src/svt/idees.js`, `films.js`, `paroles.js`, `voix.js` : les 29 dessins à toucher de la SVT, ses films, et ce que le prof animé dit dans les chapitres et les examens
- `src/fr/corriges.js`, `src/en/corriges.js` : le corrigé des vraies feuilles de français et d'anglais, avec leurs numéros, affiché par `src/composants/Corrige.jsx`
- `src/hg/idees.js`, `cartes.js`, `films.js`, `paroles.js`, `voix.js` : les 45 dessins à toucher de l'histoire-géographie, ses cartes simplifiées, ses films, et ce que dit le prof animé
- `src/hg/` : les 39 chapitres ajoutés en histoire-géographie, une astuce par chapitre et les 40 examens blancs (`sujets.js`, `annales.js`, `kodaexam1.js`, `kodaexam2.js`, `calculs.js`) ; programme, sources et années manquantes dans `docs/programme-hg-3e.md`
- `src/en/` : 31 des 36 chapitres d'anglais (les 5 autres sont dans `src/matieres/anglais.js`), leurs méthodes et une astuce par chapitre ; 40 examens blancs avec nos textes : `annales.js` (7 d'après le BEPC, 2014 à 2026), `melanges.js` (10 mélangés), `kodaexam1.js` à `kodaexam4.js` (23 KodaExam) ; `gabarits.js` : modèles de questions, réponses à écrire et grilles du writing ; `paroles.js` : ce que dit le prof ; `voix.js` et `lexique.js` : quels mots sont lus par la voix française ou anglaise ; programme, sujets trouvés et années manquantes dans `docs/programme-anglais-3e.md`
- `src/fr/idees.js`, `films.js`, `paroles.js`, `voix.js` : les 36 dessins à toucher du français, ses 6 films, et ce que dit le prof animé
- `src/en/idees.js`, `films.js` : les 36 dessins à toucher de l'anglais et ses 7 films, aux mêmes modèles que le français
- `src/maths/idees/` : l'idée de chaque leçon de maths, à toucher (démonstration, dessin, missions), et dans `films.js` les 21 leçons qui se regardent d'abord : le dessin se construit ou il bouge ; `src/composants/Idee.jsx` : l'écran commun
- `src/anime/` : les cours animés des 229 chapitres : 3 écrits à la main (`racines.js`, `svt-digestion.js`, `hg-guerre1.js`), les autres par paquets (`maths1.js`, `pc1.js`…) dans le format court expliqué dans `ecrire.js` ; `src/composants/Anime.jsx` (le lecteur), `Perso.jsx` (Awa, Issa, Madame Zongo), `src/lib/parler.js` (la voix). L'élève choisit « Animé » ou « À lire »
- `src/maths/sujets.js` : la liste des 40 examens blancs et leurs textes d'accueil ; `annales.js` : les 20 sujets de 2017 à 2026, avec les nombres, l'ordre des questions, les choix et les réponses du vrai sujet (`POINTS_CHOISIS` : 2018, où les points sont de nous), phrases et corrections de KodaExam ; `gabarits.js`, `gabarits2.js` (calcul, fonctions), `gabarits3.js` (géométrie, statistiques), `gabarits4.js` et `gabarits5.js` : leurs questions à paramètres ; `kodaexam.js` : les 10 sujets KodaExam ; `situations.js` : leurs 10 situations concrètes ; `src/pages/Examens.jsx` : la liste ; `src/lib/notes.js` : les notes, gardées sur le téléphone. `tests/sujets.test.js` contrôle le barème et les réponses
- `src/pc/sujets.js` : les 40 examens blancs de physique-chimie (2017 à 2026, 10 mélangés, 18 créés) ; `annales1.js` et `annales2.js` (les années passées, avec les vrais nombres), `kodaexam.js`, `kodaexamCours.js` et `situations.js` (les sujets créés), `gabarits.js` (modèles de questions), `figures.js` (dessins), `parolesExamens.js` (mots du prof)
- `src/matieres/lots.js` : charge une matière seulement quand l'élève l'ouvre ; `src/<matière>/lot.js` : tout ce qu'une matière contient ; `src/lib/lot.js` : ce qu'un écran appelle pour l'attendre. Un écran ne doit jamais importer directement un cours ou un examen : `tests/lots.test.js` le refuse
- `src/matieres/retouches.js` : ce que les professeurs changent, posé par-dessus nos cours ; `src/lib/retouches.js` : le lire en ligne et le garder sur le téléphone ; `src/anime/retoucher.js` : les phrases des cours animés ; `src/prof/` : l'espace du professeur. Changer l'ordre des exercices d'une leçon dans nos fichiers décalerait les corrections des professeurs : ajouter à la fin
- `src/lib/plan.js` : le programme jour par jour jusqu'au BEPC, refait chaque matin avec le travail fait ; `src/lib/reglages.js` : la date, le temps et les jours choisis, gardés sur le téléphone ; `src/pages/Programme.jsx` et `src/pages/Entrainement.jsx` (3 questions d'examen par chapitre)
- `src/matieres/bareme.js` : points de chaque chapitre au BEPC, écrit par `tests/bareme.test.js`. Après un changement dans les examens : `ECRIRE=1 node --test tests/bareme.test.js`
- `src/matieres/examens.js` : les examens blancs par matière ; `fabrique.js` : ce qu'ils ont en commun
- `src/matieres/dessins.js` : petits dessins des corrections, donnés en 4e argument de `E(faire, calcul, pourquoi, dessin)`
- `src/matieres/methodes.js` : la méthode de chaque type d'exercice (étapes fixes), affichée dans le cours et suivie par chaque correction ; `tests/methodes.test.js` refuse tout écart
- `src/pages/Accueil.jsx` : page d'accueil
- `src/pages` : écrans
- Pour l'instant, toutes les matières sont ouvertes, même dans le site publié. Ajoute `VITE_ESSAI=non` dans `.env` pour les refermer.
- `tests/programme.test.js` : retrouve chaque réponse des chapitres 3 à 19 depuis l'énoncé seul
- `npm test` : contrôle les réponses de tous les types d'exercices
