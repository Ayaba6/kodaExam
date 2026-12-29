// Ce que le prof dit à chaque étape, comme en classe. Le calcul écrit, lui, vient toujours de la correction.
// Clé : le titre de l'étape, avec # à la place des nombres. Valeur : [avant, lignes, après].
// « lignes » : une phrase par calcul, où $ est le calcul lu. « après » : null pour ne rien dire, rien pour garder la raison de la correction.
// Une phrase peut être une fonction de c = { l: calculs, p: raison, d: y a-t-il un dessin, t: titre }.
import { DIRE, TEXTES } from './textes.js';
import { COMMUN_PC, PAROLES_PC, RETIENS_PC } from '../pc/paroles.js';
import { COMMUN_SVT, PAROLES_SVT, RETIENS_SVT } from '../svt/paroles.js';
import { COMMUN_HG, PAROLES_HG, RETIENS_HG } from '../hg/paroles.js';
import { COMMUN_FR, PAROLES_FR, RETIENS_FR } from '../fr/paroles.js';
import { COMMUN_EN, PAROLES_EN, RETIENS_EN } from '../en/paroles.js';
const nb = (t) => t.match(/−?\d+(?: \d{3})*(?:,\d+)?/g) ?? [];
const petit = (t) => t[0].toLowerCase() + t.slice(1);
const siDessin = (t) => (c) => (c.d ? t : null);
const point = (c) => c.t.match(/point ([A-Z])/)[1];
const diviseur = (c) => c.l[0].match(/ \/ \(?(−?[\d,]+)/)?.[1];

const cEst = (x) => x.replace(' = ', ', c\'est le ');

const COMMUN = {
  'Réponds par une phrase': ['On finit toujours par une phrase.'],
  'Résous pour chaque parenthèse': ['Je prends les parenthèses une par une.'],
  'Prends la racine carrée': ['Attention, ce n\'est pas fini. On a le carré, pas encore la réponse. Je prends la racine carrée.'],
  'Remplace par les nombres': ['Je remplace par les nombres.'],
  Calcule: ['Il ne reste que le calcul.'],
};

export const PAROLES = {
  'sommes-racines': {
    'Simplifie chaque racine': ['Les racines sont différentes. On ne peut pas encore les additionner. Alors je simplifie chacune.', [], 'Je divise par 4, 9, 25 ou 49, et je fais sortir les carrés.'],
    'Multiplie par le nombre de devant': ['Je regarde le nombre devant chaque racine.', [], (c) => (/Rien/.test(c.p) ? c.p : 'Je multiplie les nombres. La racine, elle, ne change pas.')],
    'Additionne les racines identiques': ['Maintenant, je mets ensemble les racines identiques.', [], (c) => (/nombre et/.test(c.p) ? 'C\'est le piège ! Un nombre et une racine, ça ne s\'additionne pas.' : 'Je compte les racines, comme on compte des mangues.')],
    'Écris la réponse': ['Et voici la réponse.', [], (c) => (/loin/.test(c.p) ? 'Je m\'arrête là. On ne peut pas aller plus loin.' : null)],
  },
  'developper-racines': {
    'Multiplie les nombres de devant': ['Je commence par les nombres qui sont devant les racines.'],
    'Multiplie sous les racines': ['Maintenant, les racines.', [], 'Une racine fois une racine, c\'est la racine du produit.'],
    'Simplifie la racine': ['Peut-on simplifier cette racine ? Oui.', [], 'Je divise par 4, 9, 25 ou 49, et je fais sortir les carrés.'],
    'Choisis la bonne identité': ['C\'est une parenthèse au carré. Je prends la bonne identité.'],
    'Reconnais la forme': ['Regarde : les mêmes nombres, mais un plus et un moins. C\'est une identité remarquable.'],
    'Calcule A²': ['Je calcule A au carré.'],
    'Calcule #AB': ['Maintenant, le double produit. Beaucoup d\'élèves l\'oublient.', [], 'La racine reste.'],
    'Calcule B²': ['Et B au carré.'],
    'Fais les quatre produits': ['Chaque terme de la première parenthèse multiplie chaque terme de la deuxième. Ça fait quatre produits.', [], siDessin('Dans le tableau, il y a une case pour chaque produit.')],
    'Réunis les nombres': ['Je mets les nombres ensemble.', [], null],
    'Réunis les racines': ['Puis je mets les racines ensemble.', [], null],
    'Écris la réponse': ['Et voici la réponse.', [], (c) => (/annulent/.test(c.p) ? 'Regarde : la racine a disparu. Les deux cases avec la racine s\'annulent.' : /×/.test(c.p) ? null : 'Les nombres ensemble, la racine à part. On ne peut pas les additionner.')],
  },
  'comparer-racines': {
    'Calcule les deux carrés': ['Lequel est le plus grand ? Avec des racines, ça ne se voit pas. Alors je calcule les carrés.'],
    'Compare les deux carrés': ['Maintenant, c\'est facile de comparer.', [], null],
    'Reviens aux nombres de départ': ['Je reviens aux nombres de départ.', [], 'Entre deux nombres positifs, le plus grand est celui qui a le plus grand carré.'],
    'Mets le signe − des deux côtés': ['Il reste le signe moins.', [], 'C\'est le piège ! Avec le signe moins, l\'ordre s\'inverse.'],
    'Cherche les carrés juste autour': ['Je cherche deux carrés : un juste avant, un juste après.'],
    'Encadre le nombre sous la racine': ['Je place le nombre entre les deux carrés.'],
    'Prends les trois racines': ['Je prends la racine partout.'],
    'Écris une valeur absolue': ['La racine d\'un carré, ce n\'est pas toujours le nombre. C\'est sa valeur absolue.', [], 'Pourquoi ? Parce qu\'une racine n\'est jamais négative.'],
    'Compare les deux nombres': ['Entre les barres, quel est le plus grand ? Je compare les carrés.', [], null],
    'Trouve le signe entre les barres': ['Donc, entre les barres, quel est le signe ?', [], (c) => (/positif/.test(c.l[0]) ? 'Un grand nombre moins un petit, c\'est positif.' : 'Un petit nombre moins un grand, c\'est négatif.')],
    'Enlève les barres': ['Je peux enlever les barres.', [], (c) => (/Déjà/.test(c.p) ? 'C\'était déjà positif. Donc on ne change rien.' : 'C\'était négatif. Donc on change tous les signes.')],
  },
  'carre-egal': {
    'Laisse x² tout seul': ['On veut d\'abord x au carré tout seul.'],
    'Regarde le signe du nombre': ['Avant de continuer, je regarde le signe.', [], (c) => (/positif/.test(c.l[0]) ? 'Donc il y a deux solutions : une positive et une négative.' : /négatif/.test(c.l[0]) ? 'C\'est le piège ! Un nombre fois lui-même, ça n\'est jamais négatif.' : 'Un seul nombre a pour carré zéro : c\'est zéro.')],
    'Prends la racine carrée': ['Quel nombre a ce carré ? Il y en a deux.', [], 'Un nombre et son opposé ont le même carré.'],
    'Simplifie la racine': ['Ce n\'est pas un carré parfait. Alors on garde une racine, et on la simplifie.', [], 'Je fais sortir les carrés, comme dans la première leçon.'],
    'Écris les solutions': ['J\'écris les deux solutions.', [], 'N\'oublie jamais la solution négative !'],
    'Compte les solutions': ['Donc, combien de solutions ?', [], null],
  },
  intervalles: {
    'Lis les deux bornes': ['Entre quels nombres se trouve x ? Je cherche les deux bornes.', [], (c) => (/∞/.test(c.l.join()) ? c.p : null)],
    'Regarde si chaque borne est prise': ['Pour chaque borne, je me demande : est-ce qu\'on la prend ?', [], (c) => (/∞/.test(c.l.join()) ? 'L\'infini n\'est pas un nombre. On ne le prend jamais. Regarde la droite.' : 'Avec « inférieur ou égal », on prend la borne. Sinon, elle est exclue. Rond plein : pris. Rond vide : exclu.')],
    'Écris l\'intervalle': ['J\'écris l\'intervalle, avec la plus petite borne à gauche.', [], (c) => (/∩/.test(c.l[0]) ? 'Chaque borne garde le crochet qu\'elle avait.' : 'Si la borne est prise, le crochet se ferme sur elle. Sinon, il lui tourne le dos.')],
    'Lis les deux crochets': ['Je regarde les crochets, un par un.', [], 'Le crochet se ferme sur le nombre : il est pris. Le crochet lui tourne le dos : il est exclu.'],
    'Choisis les deux signes': ['Maintenant, je choisis le bon signe pour chaque borne.', [(x) => (/≤/.test(x) ? `${x.split(' : ')[0]}, c'est inférieur ou égal.` : `${x.split(' : ')[0]}, c'est plus petit, sans égal.`), (x) => (/≤/.test(x) ? `${x.split(' : ')[0]}, c'est inférieur ou égal.` : `${x.split(' : ')[0]}, c'est plus petit, sans égal.`)], null],
    'Écris l\'encadrement': ['J\'écris x au milieu, entre les deux bornes.', [], 'Vérifie toujours : le plus petit nombre est à gauche.'],
    'Laisse les x au milieu': [(c) => `Au milieu, on veut seulement les x. Alors ${petit(c.p)}`, [], 'On fait la même chose à gauche, au milieu et à droite.'],
    'Divise par le nombre devant x': ['Je divise les deux bornes par le nombre devant x.', [], (c) => (/négatif/.test(c.p) ? `C'est le piège ! ${nb(c.p)[0]} est négatif. Donc l'ordre s'inverse.` : c.p)],
    'Range du plus petit au plus grand': ['Je range : la plus petite borne à gauche, la plus grande à droite.', [], (c) => (/change/.test(c.p) ? 'Regarde : chaque borne a changé de place, et elle a gardé son signe.' : c.p)],
    'Écris l\'ensemble des solutions': ['Je termine avec l\'intervalle.', [], siDessin('Sur la droite, c\'est toute la partie verte.')],
    'Dessine les deux intervalles': ['Je dessine I, et juste en dessous, je dessine J.', [], siDessin('La partie verte est dans les deux intervalles à la fois. C\'est elle qu\'on cherche.')],
    'Trouve où la partie commune commence': ['Pour être dans les deux, il faut avoir dépassé les deux débuts.'],
    'Trouve où elle finit': ['Et on s\'arrête à la première fin.'],
  },
  encadrements: {
    'Écris les deux encadrements': ['J\'écris les deux encadrements, l\'un sous l\'autre.', [], 'Comme ça, les bornes sont bien alignées.'],
    'Encadre −y': ['On cherche x moins y. C\'est x, plus l\'opposé de y. Alors j\'encadre d\'abord l\'opposé de y.', [], 'C\'est le piège ! Avec le signe moins, les bornes changent de place.'],
    'Additionne à gauche': ['J\'additionne les deux bornes de gauche.', [], null],
    'Additionne à droite': ['Je fais pareil avec les deux bornes de droite.', [], null],
    'Vérifie que tout est positif': ['On veut multiplier. Je regarde d\'abord si toutes les bornes sont positives.', [], (c) => (/longueurs/.test(c.p) ? 'Des longueurs, c\'est toujours positif. Et l\'aire, c\'est la longueur fois la largeur.' : 'Elles sont toutes positives. Donc on a le droit de multiplier.')],
    'Multiplie à gauche': ['Je multiplie les deux bornes de gauche. Ce sont les plus petites.', [], null],
    'Multiplie à droite': ['Je multiplie les deux bornes de droite. Ce sont les plus grandes.', [], null],
    'Écris la réponse': ['Et voici l\'encadrement.', [], 'Vérifie toujours : le plus petit nombre est à gauche.'],
  },
  'sans-barres': {
    'Écris la distance avec des barres': ['La distance de deux nombres, c\'est la valeur absolue de leur différence.', [], siDessin('Sur la droite, c\'est la longueur de la partie verte.')],
    'Calcule entre les barres': ['Je calcule d\'abord ce qu\'il y a entre les barres.'],
    'Enlève les barres': ['Je peux enlever les barres.', [], (c) => (/déjà/.test(c.p) ? 'C\'était déjà positif. Donc on ne change rien.' : 'Une distance n\'est jamais négative. Alors on enlève le signe moins.')],
    'Cherche où l\'intérieur vaut #': ['Entre les barres, le signe va changer quelque part. Où ? Là où ça vaut 0.', [], null],
    'Trouve le signe de chaque côté': ['Je regarde le signe à droite, puis à gauche de ce nombre.', [], (c) => (/qui est positif/.test(c.p) ? `${c.p} Donc le côté droit est positif.` : `Attention ! ${c.p} Donc c'est le côté gauche qui est positif.`)],
    'Côté positif : enlève les barres': ['Du côté positif, c\'est facile. J\'enlève les barres, et je ne change rien.', [], null],
    'Côté négatif : change tous les signes': ['Du côté négatif, j\'enlève les barres, et je change tous les signes.', [], 'Tous les signes, pas seulement le premier !'],
    'Ajoute le reste de l\'expression': ['N\'oublie pas ce qui était après les barres. Je l\'ajoute de chaque côté.'],
    'Écris la réponse': ['Et voilà la réponse.', [], 'Il y a une écriture pour chaque côté.'],
  },
  denominateur: {
    'Choisis par quoi multiplier': ['En bas, on ne veut pas de racine. Comment l\'enlever ?', [], 'Pourquoi ? Parce qu\'une racine fois elle-même donne un nombre sans racine.'],
    'Calcule en haut': ['Je commence par le haut.'],
    'Calcule en bas': [(c) => (c.p ? 'Maintenant, le bas. C\'est A − B, fois A + B. Donc ça donne A² − B².' : 'Maintenant, le bas.'), [], 'La racine du bas a disparu. C\'est ce qu\'on voulait.'],
    'Simplifie et réponds': ['Il reste à simplifier les nombres.', [], (c) => `${c.p} La racine, elle, ne bouge pas.`],
    'Trouve l\'expression conjuguée': ['En bas, il y a une racine et un nombre. Dans ce cas, on prend l\'expression conjuguée.', ['C\'est $.'], 'C\'est la même écriture, mais on change le signe du milieu.'],
    'Multiplie en haut et en bas': ['Je multiplie le haut et le bas par cette expression.', [], 'On fait pareil en haut et en bas. Donc le quotient ne change pas.'],
    'Simplifie avec le nombre du bas': ['Je divise le nombre du haut par le nombre du bas.', [], null],
    'Développe et réponds': [(c) => (nb(c.l[0])[0] === '1' ? 'Devant la parenthèse, c\'est 1. Donc rien ne change.' : 'Je développe pour finir.'), [], (c) => (nb(c.l[0])[0] === '1' ? null : `Attention : ${nb(c.l[0])[0]} multiplie les deux termes, pas seulement le premier.`)],
    'Multiplie les trois parties': [(c) => `Devant la racine, il y a ${nb(c.l[0])[0]}. Alors je multiplie les trois parties par ${nb(c.l[0])[0]}.`, [], (c) => (nb(c.l[0])[0][0] === '−' ? `C'est le piège ! ${nb(c.l[0])[0]} est négatif. Donc l'ordre s'inverse : regarde, les deux bornes ont changé de place.` : `${nb(c.l[0])[0]} est positif. Donc l'ordre ne change pas.`)],
    'Calcule les bornes': ['Je calcule à gauche et à droite.'],
    'Ajoute le même nombre partout': ['Il reste le nombre tout seul. Je l\'ajoute des deux côtés.', [], 'Ajouter ou enlever un nombre, ça ne change jamais l\'ordre.'],
    'Écris la réponse': ['Et voici l\'encadrement.', [], 'Vérifie toujours : le plus petit nombre est à gauche.'],
  },
  absolue: {
    'Enlève les barres : deux cas': [(c) => { const n = nb(c.l[0]).at(-1); return `La valeur absolue, c'est la distance à zéro. Quels nombres sont à ${n} de zéro ? Il y en a deux : ${n} et −${n}.`; }, ['Premier cas : $.', 'Deuxième cas : $.'], siDessin('Regarde : un nombre à droite de zéro, et un autre à gauche.')],
    'Résous le premier cas': ['Je prends le premier cas. Je veux x tout seul.'],
    'Résous le deuxième cas': ['Je fais le même travail pour le deuxième cas.'],
    'Écris les solutions': ['On a donc deux solutions.'],
    'Enlève les barres : un encadrement': [(c) => { const n = nb(c.l[0]).at(-1); return `La valeur absolue, c'est la distance à zéro. Ici, elle est de ${n}, au plus. Donc on reste entre −${n} et ${n}.`; }, [], siDessin('Sur la droite, c\'est toute la partie verte.')],
    'Laisse les x au milieu': [(c) => `Au milieu, on veut seulement les x. Alors ${petit(c.p)}`, [], 'On fait la même chose à gauche, au milieu et à droite.'],
    'Divise par le nombre devant x': [(c) => (/C'est 1/.test(c.p) ? 'Devant x, c\'est 1. Il n\'y a rien à diviser.' : 'Regarde le nombre devant x.'), [], (c) => (/C'est 1/.test(c.p) ? null : c.p.replace(/, (positif|négatif) : même ordre/, ', qui est $1. Donc l\'ordre ne change pas'))],
    'Écris l\'ensemble des solutions': ['Je termine avec l\'intervalle.', [], 'Les deux bornes sont des solutions. Donc les crochets se ferment sur elles.'],
    'Compare les deux nombres': ['Quel est le plus grand ? Avec une racine, ça ne se voit pas tout de suite. Alors je compare les carrés.', [], 'Entre deux nombres positifs, le plus grand est celui qui a le plus grand carré.'],
    'Trouve le signe entre les barres': ['Donc, entre les barres, quel est le signe ?', [], (c) => (/positif/.test(c.l[0]) ? 'Un grand nombre moins un petit, c\'est positif.' : 'Un petit nombre moins un grand, c\'est négatif.')],
    'Enlève les barres': ['Je peux enlever les barres.', [], (c) => (/Déjà/.test(c.p) ? 'C\'était déjà positif. Donc on ne change rien.' : 'C\'était négatif. Alors on change l\'ordre, pour avoir un résultat positif.')],
  },
  equations: {
    'Range : les x à gauche, les nombres à droite': ['Je mets les x d\'un côté, et les nombres de l\'autre.', [], 'Retiens bien : quand un terme change de côté, il change de signe.'],
    'Calcule chaque côté': ['Je calcule chaque côté.'],
    'Divise par le nombre devant x': [(c) => { const k = diviseur(c); return k ? `Devant x, il y a ${k}. Je divise les deux côtés par ${k}.` : 'Regarde le nombre devant x.'; }, [], (c) => { const k = diviseur(c); return /=/.test(c.l[0]) ? 'Et voilà, x est tout seul.' : k?.[0] === '−' ? `C'est le piège ! ${k} est négatif. Donc l'inégalité change de sens.` : c.p; }],
    'Écris l\'ensemble des solutions': ['J\'écris le résultat, puis l\'intervalle.', [], (c) => (/∞/.test(c.l.join()) ? 'Du côté de l\'infini, le crochet est toujours ouvert.' : c.p)],
    'Vérifie avec l\'énoncé': [(c) => `Ne t'arrête pas là ! Je remplace x par ${nb(c.l.at(-1))[0]} dans l'énoncé, pour vérifier.`, [], 'Avec cette vérification, tu es sûr de ta réponse.'],
    'Écris que les deux prix sont égaux': ['On cherche quand les deux prix sont les mêmes. Donc f(x) = g(x).', [], null],
    'Rappelle-toi la règle': ['On a un produit égal à 0. Il y a une règle pour ça.'],
    'Écris la réponse': ['On a donc deux solutions.'],
    'Calcule ce qui manque': ['Combien d\'argent manque-t-il ? On fait une soustraction.'],
    'Écris l\'inéquation': ['x, c\'est le nombre de sacs de mil à vendre en plus. Cet argent doit couvrir ce qui manque.', [], null],
    'Essaie avec des nombres entiers': ['On ne vend pas un morceau de sac. Alors j\'essaie des nombres entiers.', [], null],
  },
  polynomes: {
    'Choisis la bonne identité': [(c) => (/^\(A − B\)²/.test(c.l[0]) ? 'On a une différence, le tout au carré. Voici l\'identité qui correspond.' : /^\(A \+ B\)²/.test(c.l[0]) ? 'On a une somme, le tout au carré. Voici l\'identité qui correspond.' : 'Voici l\'identité qui correspond.')],
    'Calcule A²': ['D\'abord, A au carré.'],
    'Calcule #AB': ['Ensuite, le double produit : 2 fois A fois B.', [], 'C\'est lui qu\'on oublie le plus souvent. Fais attention !'],
    'Calcule B²': ['Et enfin, B au carré.'],
    'Écris la réponse': ['Je mets tout ensemble.', [], (c) => (c.d ? c.p.replace('Vérifie :', 'Regarde le tableau :') : c.p)],
    'Reconnais la forme': ['On a un carré, moins un autre carré. Il y a une identité pour ça.', [], null],
    'Trouve A': ['Qui est A ? Je cherche ce qui donne le premier terme, quand on le met au carré.'],
    'Trouve B': ['Et B ? Je me pose la même question pour le deuxième terme.'],
    'Remplace A et B': ['Je remplace A et B dans l\'identité.', [], (c) => (c.d ? 'Regarde le tableau : les deux cases avec x s\'annulent. C\'est bien ça.' : c.p)],
    'Cherche les deux carrés': ['Je cherche deux carrés dans l\'expression.'],
    'Vérifie le terme du milieu': ['Et le terme du milieu ? Il faut que ce soit 2 fois A fois B.'],
  },
  rationnelles: {
    'Rappelle-toi la règle': ['Dans un quotient, une chose est interdite.', [], 'Donc on cherche quand le bas vaut 0.'],
    'Écris le dénominateur égal à #': ['Je prends le bas, et j\'écris qu\'il vaut 0.', [], 'Pour qu\'un produit soit nul, il suffit qu\'une parenthèse soit nulle.'],
    'Écris la réponse': [(c) => (/pas définie/.test(c.l[0]) ? 'Ces deux valeurs sont interdites.' : 'Il reste une seule solution.'), [], (c) => (c.d ? 'Je les marque en rouge sur la droite.' : c.p)],
    'Factorise le haut': ['En haut, je vois un carré moins un carré. Je factorise.', [], null],
    'Remplace dans f(x)': ['Je remplace le haut par ce que je viens de trouver.'],
    'Cherche le facteur commun': ['Y a-t-il la même parenthèse en haut et en bas ? Oui.', ['La parenthèse $'], 'Alors on peut simplifier. On a le droit, car cette parenthèse n\'est pas nulle.'],
    'Simplifie et réponds': ['Voici ce qui reste.', [], (c) => `${c.p} Et surtout, ne simplifie pas les x entre eux.`],
    'Trouve d\'abord les valeurs interdites': ['Avant tout, je regarde le bas. Il ne doit jamais valoir 0.', [], siDessin('Je les marque en rouge, pour ne pas les oublier.')],
    'Écris le haut égal à #': ['Un quotient vaut 0 quand son haut vaut 0.', [], null],
    'Enlève la valeur interdite': ['Attention au piège ! Je compare avec les valeurs interdites.', [], 'Avec cette valeur, on diviserait par 0. Donc je l\'enlève.'],
  },
  systemes: {
    'Dis ce que tu cherches': [(c) => (/prix/.test(c.l[0]) ? 'On cherche deux prix. Je donne une lettre à chacun.' : 'On cherche deux nombres. Je donne une lettre à chacun.'), [cEst, cEst], siDessin('Sur le dessin, un rectangle, c\'est un cahier. Un trait rouge, c\'est un stylo.')],
    'Écris une équation pour chaque personne': ['Je traduis chaque achat par une équation.', [], 'Les cahiers plus les stylos, ça fait la somme payée.'],
    'Fabrique le même nombre de y': [(c) => (/déjà/.test(c.l[0]) ? 'Je veux faire disparaître les y.' : 'Je veux le même nombre de y dans les deux équations. Comme ça, je pourrai les faire disparaître.'), [], (c) => (/déjà/.test(c.l[0]) ? c.p : 'Quand on multiplie, on multiplie toute la ligne, même la somme payée.')],
    'Soustrais les deux équations': ['Maintenant, je soustrais. Les y s\'en vont.', [], null],
    'Remplace x pour trouver y': [(c) => `On connaît x. Je le remplace ${petit(c.p)}`, [], null],
    'Vérifie, puis réponds': ['Est-ce que ça marche aussi pour Issa ? Je vérifie.'],
    'Écris les deux équations': ['On sait deux choses : le nombre de sacs, et l\'argent reçu. Donc on écrit deux équations.', [], null],
    'Exprime x avec y': ['Je prends l\'équation la plus simple, et je laisse x tout seul.', [], null],
    'Remplace x dans la deuxième équation': ['Dans la deuxième équation, je mets cette expression à la place de x.', [], null],
    'Calcule y, puis x': ['Je trouve y. Ensuite, je reviens à x.'],
  },
  affines: {
    'Regarde de combien x augmente': ['Je compare les deux valeurs de x : arrivée moins départ.', [], null],
    'Regarde de combien f(x) change': ['Et f(x), de combien change-t-il ? Je garde le même ordre.', [], siDessin('En haut, ce que fait x. En bas, ce que fait f(x).')],
    'Calcule a': ['a, c\'est le changement de f(x), divisé par le changement de x.', [], null],
    'Trouve b avec une valeur connue': ['On connaît a. Pour trouver b, je prends une valeur de l\'énoncé.', [], null],
    'Vérifie avec l\'autre valeur, puis réponds': ['Je vérifie avec l\'autre valeur de l\'énoncé.', [, 'Donc $.']],
    'Écris le prix de la formule A': ['Avec la formule A, on paie seulement les kilomètres.'],
    'Écris le prix de la formule B': ['Avec la formule B, on paie les kilomètres, plus une somme au départ.'],
    'Calcule le prix de la formule A': ['Je remplace x par le nombre de kilomètres.'],
    'Calcule le prix de la formule B': ['Je fais pareil pour la formule B.', [], (c) => c.p && 'On multiplie d\'abord, on additionne ensuite.'],
    Compare: ['Alors, quelle formule coûte le moins cher ?'],
    'Trouve le nombre devant x': ['Je cherche le nombre devant x. C\'est lui qui décide.'],
    'Regarde son signe': ['Est-il positif ou négatif ?'],
  },
  pythagore: {
    'Repère l\'hypoténuse': ['Je cherche l\'hypoténuse. C\'est le côté en face de l\'angle droit.', [], (c) => (/On cherche/.test(c.p) ? c.p : 'C\'est toujours le plus long côté.')],
    'Écris le théorème de Pythagore': ['J\'écris le théorème de Pythagore. L\'hypoténuse est toute seule d\'un côté.'],
    'Isole le côté cherché': ['On cherche un petit côté. Donc, cette fois, on soustrait.', [], null],
    'Trouve le plus long côté': ['Je prends d\'abord le plus long côté.'],
    'Compare les carrés': ['Je calcule son carré. Puis j\'additionne les carrés des deux autres.'],
    'Trouve l\'angle droit': ['Et l\'angle droit ? Il est en face du plus long côté.', [], null],
  },
  trigo: {
    'Repère les trois côtés': [(c) => `Je me place à l'angle ${c.l.join().match(/(?:touche l'angle|sé à|cent à) ([A-Z])/)[1]}, et je regarde les trois côtés.`, [], siDessin('Si tu changes d\'angle, l\'opposé et l\'adjacent changent aussi. Fais attention !')],
    'Écris la formule': [(c) => (/^cos/.test(c.l[0]) ? 'Le côté adjacent et l\'hypoténuse : c\'est le cosinus.' : /^tan/.test(c.l[0]) ? 'Le côté opposé et le côté adjacent : c\'est la tangente.' : 'Le côté opposé et l\'hypoténuse : c\'est le sinus.'), [], null],
    'Écris la formule, puis remplace': [(c) => (/^cos/.test(c.l[0]) ? 'Le côté adjacent et l\'hypoténuse : c\'est le cosinus.' : /^sin/.test(c.l[0]) ? 'Le côté opposé et l\'hypoténuse : c\'est le sinus.' : 'Le côté opposé et le côté adjacent : c\'est la tangente.')],
    Calcule: ['Il reste à faire la division.', [], (c) => (/^cos/.test(c.l[0]) ? 'Pour un angle aigu, un cosinus est toujours entre 0 et 1.' : /^sin/.test(c.l[0]) ? 'Pour un angle aigu, un sinus est toujours entre 0 et 1.' : c.p)],
    'Note ce que tu connais': ['Qu\'est-ce qu\'on connaît ? Et qu\'est-ce qu\'on cherche ?'],
    'Isole ce que tu cherches': [(c) => `Je veux ${c.l[0].slice(0, 2)} tout seul.`],
    'Remplace et calcule': ['Je remplace par les nombres, et je calcule.'],
    'Écris la formule à connaître': ['Une formule relie le cosinus et le sinus. Apprends-la par cœur.', [], 'Elle est vraie pour tous les angles aigus.'],
    'Remplace ce que tu connais': ['Je mets le nombre que je connais.'],
    'Isole le carré cherché': ['Je laisse le carré cherché tout seul.'],
  },
  thales: {
    'Vérifie les conditions': ['Avant d\'utiliser Thalès, je vérifie que j\'ai le droit.', [], 'Écris toujours ces deux lignes sur ta copie.'],
    'Écris les trois rapports égaux': ['J\'écris les trois rapports. Le petit triangle en haut, le grand triangle en bas.', [], siDessin('Regarde bien les deux triangles sur le dessin.')],
    'Garde les deux rapports utiles': ['Je garde seulement les deux rapports qui servent.'],
    'Fais le produit en croix': ['Je fais le produit en croix.'],
    'Calcule et réponds': ['Il ne reste que le calcul.'],
  },
  angles: {
    'Regarde les sommets': ['Où sont les sommets des angles ? Au centre, ou sur le cercle ?', [], 'C\'est le sommet qui donne son nom à l\'angle.'],
    'Vérifie l\'arc': ['Est-ce que ces angles interceptent le même arc ? Je vérifie.'],
    'Écris la règle': ['Alors, on peut utiliser la règle.'],
    'Utilise le diamètre': ['Ici, [AB] est un diamètre du cercle. C\'est l\'information la plus importante.'],
    'Additionne les trois angles': ['Dans un triangle, les trois angles font toujours 180°.', [], null],
    'Remplace ce que tu connais': ['Je mets les angles que je connais.'],
    'Rappelle-toi la règle': ['On a un angle inscrit et un angle au centre. Il y a une règle.'],
  },
  solides: {
    'Écris la formule': ['Pyramide ou cône, c\'est la même formule.', [], 'Surtout, n\'oublie pas de diviser par 3.'],
    'Calcule l\'aire de la base': [(c) => (/carré/.test(c.p) ? 'La base est un carré : côté × côté.' : 'La base est un disque : π × rayon × rayon.'), [], null],
    'Remplace dans la formule': ['Je remplace dans la formule.'],
    'Écris la réponse': ['Et voici le volume.'],
    'Compare les hauteurs': ['Je compare les deux hauteurs : la petite sur la grande.', [], 'k, c\'est le rapport de réduction.'],
    'Choisis la règle pour les volumes': ['Pour un volume, on prend k au cube.', [], 'On multiplie par k trois fois : pour la longueur, la largeur et la hauteur.'],
    'Calcule le petit volume': ['Je multiplie le grand volume par ce nombre.'],
    'Calcule ce qui reste': ['Ce qui reste, c\'est le grand volume moins le petit.', [], null],
    'Trouve le rapport de réduction': ['Je cherche le rapport de réduction.'],
    'Utilise la règle des volumes': ['Pour un volume, on ne divise pas une fois, mais trois fois.', [], null],
    'Calcule le volume du cylindre': ['D\'abord, le cylindre.'],
    'Ajoute le volume du toit': ['Et j\'ajoute le toit.'],
  },
  repere: {
    'Calcule la première coordonnée du vecteur': ['Un vecteur, c\'est l\'arrivée moins le départ. Je commence par les x.', [], siDessin('Sur le dessin, on part de A et on arrive à B.')],
    'Calcule la deuxième coordonnée': ['Je fais la même chose avec les y.'],
    'Mets les deux coordonnées au carré': ['Pour la distance, je mets chaque coordonnée au carré.'],
    'Additionne, puis prends la racine': ['J\'additionne, puis je prends la racine carrée.'],
    'Fais la moyenne des x': ['Un milieu, c\'est une moyenne. D\'abord les x.', [], null],
    'Fais la moyenne des y': ['Ensuite, les y.'],
    'Écris la réponse': ['Et voilà le résultat.'],
    'Calcule EM²': ['Je calcule d\'abord la distance au carré.'],
    'Convertis en mètres': ['Sur ce plan, une unité vaut 100 mètres.', [], null],
    'Traduis la phrase': ['I est le milieu. Donc son x est la moyenne des deux autres x.'],
    'Calcule x': ['Je remplace pour trouver x.'],
    'Calcule y': ['Et je fais pareil pour y.'],
  },
  droites: {
    'Calcule la différence des y': ['Pour trouver a, je compare les deux points. D\'abord les y : B moins A.', [], siDessin('Sur le dessin, c\'est le déplacement vertical.')],
    'Calcule la différence des x': ['Ensuite les x, dans le même ordre.', [], null],
    'Calcule le coefficient directeur': ['a, c\'est la différence des y, divisée par la différence des x.', [], 'Les y en haut, les x en bas. Jamais l\'inverse !'],
    'Trouve b avec le point @': [(c) => `La droite passe par ${point(c)}. Donc je remplace x et y par les coordonnées de ${point(c)}.`, [], null],
    'Vérifie avec B, puis réponds': ['Je vérifie avec le point B.', [, 'Donc $.']],
    'Lis le coefficient directeur de (D)': ['Le coefficient directeur, c\'est le nombre devant x.', ['Ici, c\'est $.'], null],
    'Trouve celui de (L)': [(c) => (/Parallèles/.test(c.p) ? 'Les droites sont parallèles. Donc elles ont le même coefficient directeur.' : 'Les droites sont perpendiculaires. Donc le produit des deux coefficients fait −1.'), [], siDessin('Regarde les deux droites sur le dessin.')],
    'Trouve a': [(c) => (/Parallèles/.test(c.p) ? 'Les droites sont parallèles. Donc elles ont le même coefficient directeur.' : 'Les droites sont perpendiculaires. Donc le produit des deux coefficients fait −1.'), [], siDessin('Regarde les deux droites sur le dessin.')],
    'Écris la réponse': [(c) => (/^a = /.test(c.l[0]) ? 'J\'ai trouvé a et b.' : 'J\'écris l\'équation.')],
    'Garde les y à gauche': ['Je garde les y à gauche. Tout le reste passe à droite.'],
    'Divise par le nombre devant y': ['Regarde le nombre devant y.'],
    'Lis les deux coefficients directeurs': ['Je lis les deux nombres devant x.', [], null],
    'Compare-les': ['Est-ce qu\'ils sont égaux ? Est-ce que leur produit fait −1 ?', [], 'Si les coefficients sont égaux, les droites sont parallèles. Si leur produit fait −1, elles sont perpendiculaires.'],
  },
  cercle: {
    'Trouve l\'hypoténuse': ['Où est l\'hypoténuse ?', ['C\'est $.']],
    'Rappelle-toi la règle': ['Dans un triangle rectangle, le centre du cercle est facile à trouver.', [], null],
    'Calcule le centre I': ['Un milieu, c\'est une moyenne. Je fais les x, puis les y.', [], siDessin('Voilà I, juste au milieu de l\'hypoténuse.')],
    'Calcule le diamètre': ['L\'hypoténuse, c\'est aussi le diamètre du cercle. Je calcule sa longueur.', [], null],
    'Divise par # pour avoir le rayon': ['Le rayon, c\'est la moitié du diamètre.', [], null],
    'Calcule AB²': ['Pour chaque côté, je calcule le carré de sa longueur. D\'abord AB.', [], siDessin('Voici le triangle.')],
    'Calcule AC²': ['Ensuite, AC.'],
    'Calcule BC²': ['Et enfin, BC.'],
    'Cherche le plus grand': ['Quel est le plus grand des trois carrés ?'],
    'Trouve le plus grand carré': ['Quel est le plus grand des trois carrés ?'],
    'Additionne les deux autres': ['J\'additionne les deux autres. Est-ce que ça fait pareil ?'],
    Conclus: ['Je peux conclure.'],
    'Calcule le rayon': ['L\'hypoténuse, c\'est le diamètre. Le rayon, c\'est la moitié.', [], null],
  },
  stats: {
    'Multiplie chaque note par son effectif': ['Je multiplie chaque note par le nombre d\'élèves qui l\'ont eue.', [], siDessin('Chaque barre montre le nombre d\'élèves.')],
    Additionne: ['J\'additionne tout.'],
    'Divise par le nombre d\'élèves': [(c) => `Il y a ${nb(c.p)[0]} élèves. Donc je divise par ${nb(c.p)[0]}.`, [], null],
    'Compte ceux qui ont au moins #': [(c) => `Au moins ${nb(c.t)[0]}, ça veut dire ${nb(c.t)[0]} ou plus.`, [], siDessin('En rouge, ce sont les élèves qu\'on compte.')],
    'Transforme en pourcentage': ['Pour un pourcentage : la partie, divisée par le total, fois 100.', [], siDessin('En rouge, la partie. Toutes les cases, c\'est le total.')],
    'Cherche le plus grand effectif': ['Le mode, c\'est la note qui revient le plus souvent. Je cherche le plus grand effectif.'],
    'Lis la note correspondante': ['Quelle note correspond ?', [], 'Attention : le mode, c\'est la note, pas le nombre d\'élèves.'],
    'Écris la formule': ['J\'écris d\'abord la formule.'],
    Remplace: ['Je mets les nombres.'],
  },
  classes: {
    'Trouve le centre de chaque classe': ['Dans une classe, on ne connaît pas le temps exact de chaque élève. Alors on prend le milieu.', [], null],
    'Multiplie chaque centre par son effectif': ['Je multiplie chaque centre par le nombre d\'élèves de la classe.'],
    Additionne: ['J\'additionne tout.'],
    'Divise par le nombre d\'élèves': [(c) => `Il y a ${nb(c.p)[0]} élèves. Donc je divise par ${nb(c.p)[0]}.`, [], null],
    'Cherche le plus grand rectangle': ['La classe modale, c\'est celle du plus grand rectangle.', [], siDessin('Le voilà, en rouge.')],
    'Lis sa classe': ['Je lis en bas du rectangle.', [], 'Attention : on donne la classe, pas le nombre d\'élèves.'],
    'Compte à partir de # minutes': [(c) => `Au moins ${nb(c.t)[0]} minutes, ça veut dire ${nb(c.t)[0]} minutes ou plus.`],
    'Transforme en pourcentage': ['Pour un pourcentage : la partie, divisée par le total, fois 100.', [], siDessin('En rouge, la partie. Toutes les cases, c\'est le total.')],
  },
};

// La dernière phrase de la leçon : ce qu'il faut garder en tête. La première règle dont une étape de l'exercice porte le titre gagne.
const RETIENS = {
  'sommes-racines': [[/./, 'on additionne seulement les racines identiques']],
  'developper-racines': [[/sous les racines/, 'les nombres avec les nombres, les racines avec les racines'], [/2AB/, 'n\'oublie pas le double produit'], [/Reconnais/, 'A moins B, fois A plus B, c\'est A au carré moins B au carré'], [/quatre/, 'quatre produits, puis on réunit ce qui se ressemble']],
  'comparer-racines': [[/Mets le signe/, 'avec le signe moins, l\'ordre s\'inverse'], [/deux carrés/, 'pour comparer des racines, on compare les carrés'], [/trois racines/, 'cherche les deux carrés juste autour'], [/valeur absolue/, 'la racine d\'un carré, c\'est une valeur absolue']],
  'carre-egal': [[/Compte/, 'un carré n\'est jamais négatif'], [/./, 'il y a deux solutions, un nombre et son opposé']],
  intervalles: [[/crochets|bornes/, 'borne prise, le crochet se ferme sur elle'], [/Divise/, 'diviser par un nombre négatif change l\'ordre'], [/commune/, 'la partie commune, c\'est là où les deux sont ensemble']],
  encadrements: [[/^Encadre −y/, 'pour une différence, on encadre d\'abord l\'opposé'], [/^Additionne/, 'gauche avec gauche, droite avec droite'], [/^Multiplie/, 'on multiplie seulement quand tout est positif']],
  'sans-barres': [[/distance/, 'une distance n\'est jamais négative'], [/intérieur/, 'du côté négatif, on change tous les signes']],
  denominateur: [[/conjuguée|Choisis/, 'pas de racine en bas dans une réponse'], [/trois parties/, 'multiplier par un nombre négatif change l\'ordre']],
  absolue: [[/./, 'une valeur absolue, c\'est une distance. Elle n\'est jamais négative']],
  equations: [[/^Range/, 'qui change de côté change de signe'], [/parenthèse/, 'un produit est nul quand un de ses facteurs est nul']],
  polynomes: [[/./, 'cherche toujours qui est A et qui est B']],
  rationnelles: [[/./, 'le bas ne vaut jamais 0']],
  systemes: [[/Fabrique|Remplace/, 'on élimine une lettre, puis on trouve l\'autre']],
  affines: [[/^Calcule a$/, 'on trouve d\'abord a, ensuite b'], [/son signe/, 'a positif, la droite monte. a négatif, la droite descend']],
  pythagore: [[/^Isole/, 'pour un petit côté, on soustrait'], [/théorème/, 'pour l\'hypoténuse, on additionne'], [/Compare/, 'pour la réciproque, on commence par le plus long côté']],
  trigo: [[/formule à connaître/, 'cosinus au carré plus sinus au carré, ça fait 1'], [/côtés|connais/, 'on regarde toujours depuis l\'angle de la question']],
  thales: [[/./, 'le petit triangle en haut, le grand triangle en bas']],
  angles: [[/diamètre/, 'avec un diamètre, on a un angle droit'], [/règle/, 'l\'angle au centre est le double de l\'angle inscrit']],
  solides: [[/aire de la base/, 'pour une pyramide ou un cône, on divise par 3'], [/volumes$/, 'pour un volume, le rapport compte trois fois']],
  repere: [[/vecteur/, 'arrivée moins départ'], [/moyenne|Traduis/, 'un milieu, c\'est une moyenne']],
  droites: [[/Trouve (celui|a$)/, 'parallèles, même coefficient. Perpendiculaires, produit égal à −1'], [/coefficient directeur$/, 'on trouve d\'abord a, ensuite b'], [/devant y/, 'il faut y tout seul à gauche']],
  cercle: [[/hypoténuse|centre I/, 'le centre est au milieu de l\'hypoténuse'], [/deux autres/, 'on compare le plus grand carré avec la somme des deux autres']],
  stats: [[/^Multiplie/, 'on multiplie, on additionne, puis on divise'], [/mode|note correspondante/, 'le mode, c\'est la valeur, pas l\'effectif']],
  classes: [[/centre/, 'on travaille avec le centre de chaque classe'], [/Lis sa classe/, 'la classe modale a le plus grand effectif']],
};
export function finDe(id, titres, texte = '') {
  const lu = (RETIENS_PC[id] ?? RETIENS_SVT[id] ?? RETIENS_HG[id] ?? RETIENS_FR[id] ?? RETIENS_EN[id])?.find(([motif]) => motif.test(`${titres.join(' ')} ${texte}`))?.[1];
  const libre = titres.includes('Trouve ce qu\'il faut calculer') && 'on cherche d\'abord ce qu\'il faut calculer, et on finit par une phrase';
  const mot = lu || libre || (RETIENS[id] ?? TEXTES[id]?.retiens)?.find(([motif]) => titres.some((t) => motif.test(t)))?.[1];
  return `C'est fini.${mot ? ` Retiens bien : ${mot}.` : ''} Maintenant, refais-le seul sur ta feuille.`;
}

// « 6 × 4 = 24 » se dit « 6 fois 4, ça fait 24 » : seulement quand un vrai calcul donne un nombre.
export function parler(ligne) {
  const m = ligne.split(' = '), avant = m.at(-2)?.replace(/^.* : /, '').replace(/⟦|⟧/g, '');
  if (m.length < 2 || !/^−?\d[\d ]*(,\d+)?( ?(cm|m)[²³]?| F|°| ?%| unités| minutes| (?:N|k?g|k?J|k?W|kWh|V|A|Ω|δ|L|°C|m\/s|s|h))?\.?$/.test(m.at(-1)) || !/^[^\p{L}]*$/u.test(avant) || !/ [+−×/] |√/.test(avant)) return ligne;
  return `${m.slice(0, -1).join(' = ')}, ça fait ${m.at(-1)}`;
}

export const cleDe = (titre) => titre.replace(/point [A-Z]$/, 'point @').replace(/\d+/g, '#');
export function paroleDe(id, titre) {
  if (id.startsWith('pc-')) return PAROLES_PC[id]?.[cleDe(titre)] ?? COMMUN_PC[cleDe(titre)];
  if (id.startsWith('svt-')) return PAROLES_SVT[id]?.[cleDe(titre)] ?? COMMUN_SVT[cleDe(titre)];
  if (id.startsWith('hg-')) return PAROLES_HG[id]?.[cleDe(titre)] ?? COMMUN_HG[cleDe(titre)];
  if (id.startsWith('fr-')) return titre.startsWith('«') ? COMMUN_FR['«'] : PAROLES_FR[id]?.[cleDe(titre)] ?? COMMUN_FR[cleDe(titre)];
  if (id.startsWith('en-')) return PAROLES_EN[id]?.[cleDe(titre)] ?? COMMUN_EN[cleDe(titre)];
  const p = PAROLES[id]?.[cleDe(titre)] ?? TEXTES[id]?.paroles?.[cleDe(titre)] ?? COMMUN[cleDe(titre)] ?? DIRE[cleDe(titre)];
  return typeof p === 'string' ? [p] : p;
}

// Les phrases d'une étape : { avant, lignes, apres }. Sans parole écrite, on garde les mots de la correction.
export function parolesEtape(id, titre, l, p, d) {
  const [avant = `${titre}.`, lignes = [], apres] = paroleDe(id, titre) ?? [], c = { l, p, d, t: titre }, dire = (x) => (typeof x === 'function' ? x(c) : x);
  const phrase = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);
  return { avant: dire(avant), lignes: l.map((x, k) => phrase(typeof lignes[k] === 'function' ? lignes[k](x) : (lignes[k] ?? '$').replace(/\.$/, '').replace('$', () => parler(x)))), apres: apres === undefined ? p : dire(apres) };
}
