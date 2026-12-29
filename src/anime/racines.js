import { BLANC, bulleMot, etiquette, JAUNE, NOIR, ROUGE, texte, VIOLET, vivant } from './outils.js';

// Une racine, c'est le côté d'un carré. Puis les carrés parfaits sortent de la racine.
const champ = (n, c) => Array.from({ length: n * n }, (_, i) => `<rect x="${c * (i % n) - (c * n) / 2}" y="${c * Math.floor(i / n) - (c * n) / 2}" width="${c - 1}" height="${c - 1}" fill="${(i + Math.floor(i / n)) % 2 ? '#3cb46b' : '#58c983'}"/>`).join('');
const racine = (w) => `<path d="M${-w / 2 - 26} 4L${-w / 2 - 18} 0L${-w / 2 - 8} 26L${-w / 2 + 2} -28H${w / 2 + 6}" fill="none" stroke="${BLANC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const nombre = (n, fond, ton) => vivant(`<rect x="-19" y="-26" width="38" height="52" rx="12" fill="${fond}"/>${texte(0, -5, n, 21, fond === JAUNE ? NOIR : BLANC)}`, [0, 9, 0.72], ton);
const blanc = (mot, taille = 26) => ({ svg: texte(0, taille / 3, mot, taille, BLANC) });

export default {
  objets: {
    champ: { svg: champ(7, 13) }, aire: etiquette('49 m²', 62), cote: { svg: `<path d="M-45 0H45M-45 -6V6M45 -6V6" stroke="${ROUGE}" stroke-width="3"/>` }, inconnu: bulleMot('?', 26, ROUGE),
    egal49: blanc('√49 = 7', 30), sept2: blanc('7 × 7 = 49', 20),
    toit: { svg: racine(46) }, grandtoit: { svg: racine(104) }, petittoit: { svg: racine(40) }, douze: blanc('12', 32), fois: blanc('×'),
    quatre: nombre('4', JAUNE, 1.5), trois: nombre('3', VIOLET, 0.8), deux: nombre('2', JAUNE, 1.5),
    dixhuit: blanc('√18 = √(9 × 2)', 19),
    somme: blanc('√9 + √16', 24), vrai: blanc('3 + 4 = 7', 24), faux: blanc('√25 = 5', 24), barre: { svg: `<path d="M-40 0H40" stroke="#ff8593" stroke-width="5" stroke-linecap="round"/>` }, resultat: blanc('√12 = 2√3', 20),
  },
  scenes: [
    { decor: 'champ', qui: 'awa', pose: 'montre', dit: 'Mon champ est un carré. Il mesure 49 mètres carrés.', va: { awa: [50], champ: [160, 124, 1], aire: [160, 124] } },
    { qui: 'issa', humeur: 'pense', pose: 'pense', dit: 'Quelle est la longueur d\'un côté ?', va: { issa: [272], cote: [160, 184], inconnu: [160, 197, 0.9] } },
    { qui: 'awa', humeur: 'pense', pose: 'pense', dit: 'Je cherche un nombre qui, fois lui-même, donne 49.', q: { choix: ['24,5', '7'], bon: 1, oui: 'Oui ! 7 fois 7 égale 49. Le côté mesure 7 mètres.', non: '24,5, c\'est la moitié de 49. Cherche un nombre fois lui-même.' } },
    { decor: 'classe', qui: 'prof', pose: 'montre', dit: 'On écrit √49 = 7. La racine carrée, c\'est le côté du carré !', voix: 'On écrit : racine carrée de 49 égale 7. La racine carrée, c\'est le côté du carré !', va: { champ: null, aire: null, cote: null, inconnu: null, awa: null, issa: null, prof: [42], egal49: [160, 58], sept2: [160, 96] } },
    { qui: 'issa', humeur: 'triste', pose: 'oups', dit: 'Et √12 ? Aucun nombre entier ne marche !', voix: 'Et racine de 12 ? Aucun nombre entier ne marche !', va: { egal49: null, sept2: null, issa: [278], toit: [166, 66], douze: [166, 68] } },
    { qui: 'prof', pose: 'explique', dit: 'On simplifie. 12, c\'est 4 × 3. Et 4 est un carré : 2 × 2.', voix: 'On simplifie. 12, c\'est 4 fois 3. Et 4 est un carré : 2 fois 2.', va: { toit: null, douze: null, grandtoit: [172, 66], quatre: [140, 72, 0.85], fois: [168, 72], trois: [198, 72, 0.85] }, autres: { issa: ['pense', 'pense'] } },
    { qui: 'quatre', humeur: 'rit', dit: 'Je suis un carré parfait : j\'ai le droit de sortir !', va: { quatre: [106, 72, 0.95], fois: null } },
    { qui: 'deux', humeur: 'content', dit: 'Et dehors, je deviens 2.', va: { quatre: null, deux: [106, 72, 0.95], grandtoit: null, petittoit: [176, 66], trois: [176, 72, 0.8] } },
    { qui: 'trois', humeur: 'triste', dit: 'Moi, 3, je ne suis pas un carré. Je reste à la maison.', va: { resultat: [160, 108] } },
    { qui: 'prof', pose: 'montre', dit: 'À toi. Dans √18, il y a 9 × 2. Qui sort ?', voix: 'À toi. Dans racine de 18, il y a 9 fois 2. Qui sort ?', va: { deux: null, petittoit: null, trois: null, resultat: null, dixhuit: [160, 56] }, autres: { issa: ['pense', 'pense'] }, q: { choix: ['9 sort et devient 3', '9 sort et reste 9'], bon: 0, oui: 'Oui ! Dehors, 9 devient 3, car 3 fois 3 égale 9.', non: 'En sortant, un carré devient son côté. Essaie encore.' } },
    { qui: 'issa', pose: 'explique', dit: 'Donc √9 + √16, c\'est √25 ?', voix: 'Donc racine de 9 plus racine de 16, c\'est racine de 25 ?', va: { dixhuit: null, somme: [160, 44] } },
    { qui: 'prof', humeur: 'surpris', pose: 'oups', dit: 'Piège ! 3 + 4 = 7, mais √25 = 5. On n\'ajoute jamais sous la racine.', voix: 'Piège ! 3 plus 4 égale 7, mais racine de 25 égale 5. On n\'ajoute jamais sous la racine.', va: { vrai: [160, 72], faux: [160, 101], barre: [160, 101] }, autres: { issa: ['surpris', 'oups'] } },
  ],
  retiens: [
    ['champ', 'La racine carrée, c\'est le côté du carré : √49 = 7.'],
    ['quatre', 'Un carré parfait sort, et il devient son côté : √12 = 2√3.', 26],
    ['trois', 'Le reste ne sort pas. Et on n\'ajoute jamais sous la racine.', 26],
  ],
};
