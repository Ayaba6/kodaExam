// Ce que le prof dit en physique-chimie. Même forme que dans maths/paroles.js : titre → [avant, lignes, après].
// Une phrase peut dépendre de c = { l: calculs, p: raison, d: dessin, t: titre }.
const dit = (x, c) => (typeof x === 'function' ? x(c) : x);
const si = (motif, oui, non) => (c) => dit(motif.test(`${c.l.join(' ')} ${c.p}`) ? oui : non, c);

import { PAROLES_EXAMENS } from './parolesExamens.js';

// Les étapes qui reviennent dans plusieurs chapitres, et celles des examens blancs.
export const COMMUN_PC = {
  ...PAROLES_EXAMENS,
  'Note ce que tu connais': ['Je lis l\'énoncé, et je note ce qu\'il me donne, avec les unités.'],
  'Écris la formule': ['Quelle formule relie tout ça ? Je l\'écris.'],
  'Isole ce que tu cherches': [si(/donne déjà/, 'Ce que je cherche est-il déjà tout seul ?', 'Ce que je cherche n\'est pas tout seul. Je change la formule.'), [], (c) => (/Rien/.test(c.p) ? 'Oui. Donc il n\'y a rien à changer.' : c.p)],
  'Remplace et calcule': ['Je remplace les lettres par les nombres, et je calcule.'],
  'Trouve les mots importants': ['Je relis la question. Quels sont les mots importants ?', [], 'Toi aussi, souligne-les dans la question.'],
  'Rappelle-toi la leçon': ['Que dit la leçon là-dessus ? J\'écris ce qu\'il faut savoir.'],
  'Donne la réponse': ['Maintenant, je peux répondre.'],
};

export const PAROLES_PC = {
  'pc-poids': {
    'Note ce que tu connais': ['Masse ou poids ? Je regarde l\'unité. Des kilogrammes, c\'est une masse. Des newtons, c\'est un poids.'],
    'Écris la formule': ['Le poids, c\'est la masse fois g.', [], 'P est en newtons, et m est en kilogrammes.'],
    'Isole ce que tu cherches': [si(/donne déjà/, 'Je cherche P. Est-il déjà tout seul ?', 'Je cherche m. Elle n\'est pas toute seule : g la multiplie.'), [], (c) => (/Rien/.test(c.p) ? 'Oui. Donc il n\'y a rien à changer.' : 'Pour enlever g, on divise par g.')],
  },
  'pc-poulies': {
    'Écris la formule': [si(/× L/, 'C\'est un treuil. Il a une manivelle et un rayon. Voici sa règle.', si(/2/, 'C\'est une poulie mobile. Elle monte avec la charge.', 'C\'est une poulie fixe. Elle ne monte pas avec la charge.'))],
  },
  'pc-travail': {
    'Écris la formule': [si(/𝒫/u, 'La puissance, c\'est le travail divisé par la durée.', 'Le travail, c\'est la force fois la distance.')],
    'Isole ce que tu cherches': [si(/donne déjà/, 'Ce que je cherche est-il déjà tout seul ?', 'Je cherche W. Mais il est divisé par t.'), [], (c) => (/Rien/.test(c.p) ? 'Oui. Donc il n\'y a rien à changer.' : 'Pour enlever t, on multiplie par t.')],
  },
  'pc-mecanique': {
    'Écris la formule': [si(/en bas/, 'En tombant, l\'énergie change de forme. Ici, elle ne se perd pas.', si(/Ep/, 'L\'objet est en hauteur. C\'est de l\'énergie potentielle.', 'L\'objet bouge. C\'est de l\'énergie cinétique.'))],
    'Remplace et calcule': [si(/²/, 'Je remplace par les nombres. Attention : je calcule d\'abord le carré.', 'Je remplace les lettres par les nombres, et je calcule.')],
  },
  'pc-rendement': {
    'Écris la formule': ['Le rendement compare l\'énergie utile et l\'énergie reçue.', [], 'L\'énergie utile en haut. L\'énergie reçue en bas.'],
  },
  'pc-moteur': {},
  'pc-circuits': {
    'Écris la formule': [si(/calibre/, 'L\'aiguille tout au bout, c\'est le calibre. Je fais un produit en croix.', si(/Us/, 'Deux résistances se partagent la tension. C\'est un diviseur de tension.', si(/U₁/, 'Les appareils sont à la suite. C\'est un montage en série.', 'Le courant a deux chemins. C\'est un montage en dérivation.'))), [], (c) => (/calibre/.test(c.l[0]) ? null : c.p)],
  },
  'pc-ohm': {
    'Écris la formule': ['Tension, résistance, intensité : une seule loi les relie.'],
  },
  'pc-associations': {
    'Reconnais le montage': ['Je suis le courant avec le doigt. Combien de chemins a-t-il ?'],
    'Écris la formule': [si(/×/, 'En dérivation, on ne peut pas juste additionner. Voici la formule.', 'En série, c\'est le cas le plus simple.')],
    'Calcule la résistance équivalente': ['Je remplace toutes les résistances par une seule. C\'est la résistance équivalente.'],
    'Isole ce que tu cherches': ['J\'ai la résistance. Je cherche l\'intensité, avec la loi d\'Ohm.'],
  },
  'pc-energie': {
    'Écris la formule': [si(/E =/, 'L\'énergie, c\'est la puissance fois la durée.', 'La puissance, c\'est la tension fois l\'intensité.'), [], (c) => (/E =/.test(c.l[0]) ? 'Plus l\'appareil marche longtemps, plus il consomme.' : c.p)],
    'Calcule la puissance de toutes les lampes': ['Je commence par toutes les lampes ensemble.'],
    'Calcule la durée totale': ['Combien d\'heures en tout ? Les heures par jour, fois le nombre de jours.', [], null],
    'Calcule l\'énergie': ['L\'énergie, c\'est la puissance fois la durée.'],
    'Calcule le prix': ['Il reste le prix. Je multiplie par le prix d\'un kilowattheure.'],
  },
  'pc-chaleur': {
    'Note ce que tu connais': [si(/Élévation/, 'Je note ce que l\'énoncé me donne. L\'élévation, c\'est la température de la fin moins celle du début.', 'Je note ce que l\'énoncé me donne, avec les unités.')],
    'Écris la formule': ['Pour chauffer de l\'eau, c\'est toujours cette formule.'],
  },
  'pc-lentilles': {
    'Écris la formule': [si(/image/, 'Le grandissement compare la taille de l\'image et celle de l\'objet.', 'La vergence et la distance focale vont ensemble : l\'une est l\'inverse de l\'autre.')],
  },
  'pc-lumiere': {
    'Trace la normale': ['Avant de calculer, je trace la normale. C\'est elle qui sert à mesurer les angles.'],
    'Calcule l\'angle d\'incidence': ['L\'angle donné est avec le miroir. Moi, je veux l\'angle avec la normale.', [], null],
    'Écris la loi de la réflexion': ['Et voici la loi du miroir.'],
  },
  'pc-air': {
    'Partage l\'air en cinq parts': ['Je partage l\'air en cinq parts égales.'],
    'Calcule le volume cherché': ['Maintenant, je compte les parts qu\'il me faut.'],
    'Vérifie ou termine': [si(/retrouve/, 'Je vérifie en additionnant.', 'Il reste une dernière chose à calculer.')],
  },
  'pc-chimie': {
    'Compte les atomes au départ': ['Avant tout, je compte les atomes. À gauche, puis à droite.'],
    'Équilibre un élément à la fois': ['Je prends un seul élément, et je l\'équilibre. Ensuite, je passe au suivant.'],
    'Écris l\'équation': ['J\'écris l\'équation, avec les nombres que j\'ai trouvés.', [], 'Le nombre devant multiplie toute la formule. Les petits nombres, eux, ne changent jamais.'],
    'Vérifie en recomptant': ['Je recompte. C\'est comme ça qu\'on est sûr.'],
  },
  'pc-ions': {
    'Lis la charge de chaque ion': ['Je lis la charge de chaque ion, en haut à droite.'],
    'Cherche le même total': ['Une solution est neutre. Il faut autant de charges plus que de charges moins.'],
    'Trouve les deux nombres': ['Combien d\'ions de chaque sorte ? Je divise.', [], 'On divise le total par la charge de l\'ion.'],
    'Vérifie et réponds': ['Je vérifie, puis j\'écris la formule de la solution.', [], 'Autant de charges plus que de charges moins : c\'est neutre.'],
  },
  'pc-electrolyse': {
    'Calcule le volume': [si(/ρ/, 'Il me faut d\'abord le volume du métal. C\'est la masse divisée par la masse volumique.', 'Il me faut d\'abord le volume du métal. C\'est la surface fois l\'épaisseur.')],
    'Calcule l\'épaisseur': ['L\'épaisseur, c\'est le volume divisé par la surface.'],
    'Calcule la masse': ['La masse, c\'est la masse volumique fois le volume.'],
  },
  'pc-eau': {
    'Écris l\'équation': [si(/coupe/, 'Je commence par l\'équation. L\'eau est à gauche.', 'Je commence par l\'équation. L\'eau est à droite.')],
    'Compare les deux gaz': ['Je compare les deux gaz, avec les nombres de l\'équation.'],
    'Calcule et réponds': ['Il ne reste qu\'un petit calcul.'],
    'Cherche le gaz en trop': ['Y a-t-il assez de dioxygène ? Je calcule ce qu\'il en faut.'],
    'Calcule ce qui est utilisé': ['Combien de chaque gaz a servi ?'],
    'Calcule ce qui reste': ['Ce qui reste, c\'est le départ moins ce qui a servi.'],
  },
  'pc-alcanes': {
    'Écris la formule générale': ['Tous les alcanes ont la même formule générale.'],
    'Écris l\'égalité': ['Je traduis la question par une égalité.'],
    'Calcule n': ['Je résous, comme en maths.', [], si(/côté/, 'Le nombre qui change de côté change de signe.', null)],
    'Écris la formule et le nom': ['J\'ai n. Je calcule les atomes d\'hydrogène, et je donne le nom.', [], (c) => (c.d ? 'Regarde la formule développée. Chaque carbone a quatre liaisons.' : c.p)],
    'Équilibre l\'équation': ['D\'abord, l\'équation équilibrée.', [], 'Un alcane qui brûle bien donne toujours du dioxyde de carbone et de l\'eau.'],
    'Compare les deux gaz': ['Je compare les deux gaz, avec les nombres de l\'équation.'],
    'Calcule le volume de dioxygène': ['Je calcule le dioxygène qu\'il faut.'],
    'Calcule le volume d\'air': ['On demande de l\'air, pas du dioxygène. Je termine.'],
  },
  'pc-oxydation': {
    'Cherche qui perd des atomes O': ['Qui perd de l\'oxygène ? Je compare avant et après.'],
    'Cherche qui gagne des atomes O': ['Et qui gagne de l\'oxygène ?'],
    'Range les masses dans un tableau': ['Je range les masses dans un tableau. Comme ça, on ne se trompe pas de colonne.'],
    'Calcule la première masse': ['Je calcule la première masse, avec un produit en croix.', [], null],
    'Calcule la deuxième masse': ['Je passe à la deuxième masse.'],
  },
};

// La dernière phrase : ce qu'il faut garder en tête. On cherche dans les titres, les calculs et les raisons.
export const RETIENS_PC = {
  'pc-poids': [[/Lune/, 'la masse ne change jamais. Le poids, lui, change'], [/./, 'la masse en kilogrammes, le poids en newtons']],
  'pc-poulies': [[/même force/, 'une poulie fixe change le sens de la force, pas sa valeur'], [/./, 'ce qu\'on gagne en force, on le perd en distance']],
  'pc-travail': [[/𝒫/u, 'pour une puissance, la durée est en secondes'], [/./, 'le travail, c\'est la force fois la distance']],
  'pc-mecanique': [[/en bas/, 'en tombant, l\'énergie potentielle devient de l\'énergie cinétique'], [/Ep/, 'plus c\'est haut, plus il y a d\'énergie potentielle'], [/./, 'pour l\'énergie cinétique, on n\'oublie ni le carré, ni la division par 2']],
  'pc-rendement': [[/./, 'l\'énergie utile est toujours plus petite que l\'énergie reçue']],
  'pc-moteur': [[/dmission/, 'admission, compression, explosion, échappement. Toujours dans cet ordre']],
  'pc-circuits': [[/calibre/, 'on regarde toujours le calibre avant de lire'], [/Us/, 'la tension de sortie est plus petite que la tension d\'entrée'], [/U₁/, 'en série, les tensions s\'ajoutent'], [/I₁/, 'en dérivation, les courants s\'ajoutent']],
  'pc-ohm': [[/./, 'U égale R fois I, avec l\'intensité en ampères']],
  'pc-associations': [[/dérivation/, 'en dérivation, la résistance devient plus petite'], [/./, 'en série, les résistances s\'additionnent']],
  'pc-energie': [[/kWh/, 'pour des kilowattheures, il faut des kilowatts et des heures'], [/./, 'la puissance, c\'est la tension fois l\'intensité']],
  'pc-chaleur': [[/./, 'la masse est en kilogrammes, et on prend l\'élévation de la température']],
  'pc-lentilles': [[/C =/, 'dans cette formule, la distance focale est toujours en mètres'], [/G =/, 'l\'image en haut, l\'objet en bas']],
  'pc-lumiere': [[/normale/, 'les angles se mesurent avec la normale, pas avec le miroir'], [/miroir/, 'dans un miroir, l\'image est virtuelle'], [/renvoie/, 'on voit la couleur que l\'objet renvoie']],
  'pc-air': [[/cinq|80 %|5 L/, 'une part de dioxygène, quatre parts de diazote'], [/test/, 'chaque gaz a son test']],
  'pc-chimie': [[/./, 'on change les nombres devant, jamais les petits nombres']],
  'pc-ions': [[/total/, 'une solution a autant de charges plus que de charges moins'], [/soude/i, 'avec la soude, la couleur donne le nom de l\'ion']],
  'pc-electrolyse': [[/ρ/, 'la masse, c\'est la masse volumique fois le volume'], [/cathode/i, 'le métal se dépose toujours à la cathode']],
  'pc-eau': [[/équation|Compare|en trop/, 'deux volumes de dihydrogène pour un volume de dioxygène'], [/./, 'le dihydrogène détone, le dioxygène rallume une bûchette']],
  'pc-alcanes': [[/Calcule n/, 'n atomes de carbone, et deux n plus deux atomes d\'hydrogène'], [/volume/, 'on lit les nombres devant les formules'], [/incomplète/, 'une combustion avec trop peu d\'air est dangereuse']],
  'pc-oxydation': [[/colonne/, 'un tableau d\'abord, le produit en croix ensuite'], [/perd|gagne/, 'l\'oxydant perd l\'oxygène, le réducteur le gagne']],
};
