import { BLANC, BLEU, etiquette, NOIR, ROUGE, texte, vivant } from './outils.js';

// Deux camps, une étincelle, quatre ans de guerre. Les pays sont des boules à leurs couleurs de 1914.
const boule = (nom, dedans, ton) => vivant(`<clipPath id="a-${nom}"><circle r="21"/></clipPath><g clip-path="url(#a-${nom})">${dedans}</g><circle r="21" fill="none" stroke="${NOIR}" stroke-width="2"/><circle r="15" cy="1" fill="#fff" opacity=".78"/>`, [0, 0, 0.88], ton);
const debout = (a, b, c) => `<rect x="-21" y="-21" width="14" height="42" fill="${a}"/><rect x="-7" y="-21" width="14" height="42" fill="${b}"/><rect x="7" y="-21" width="14" height="42" fill="${c}"/>`;
const couche = (a, b, c) => `<rect x="-21" y="-21" width="42" height="14" fill="${a}"/><rect x="-21" y="-7" width="42" height="14" fill="${b}"/><rect x="-21" y="7" width="42" height="14" fill="${c}"/>`;
const page = (jour, mois, an) => ({ svg: `<rect x="-36" y="-38" width="72" height="78" rx="7" fill="${BLANC}" stroke="${NOIR}" stroke-width="2"/><path d="M-36 -20V-31Q-36 -38 -29 -38H29Q36 -38 36 -31V-20Z" fill="${ROUGE}"/>${texte(0, -24, an, 13, BLANC)}${texte(0, 10, jour, 27)}${texte(0, 30, mois, 14)}` });

export default {
  objets: {
    france: boule('fr', debout('#2b47a8', '#fff', '#d7263d'), 1.35), uk: boule('uk', '<rect x="-21" y="-21" width="42" height="42" fill="#26408f"/><path d="M-21 -21L21 21M21 -21L-21 21" stroke="#fff" stroke-width="8"/><path d="M0 -21V21M-21 0H21" stroke="#fff" stroke-width="12"/><path d="M0 -21V21M-21 0H21" stroke="#d7263d" stroke-width="7"/>', 0.9), russie: boule('ru', couche('#fff', '#2b47a8', '#d7263d'), 0.7),
    allemagne: boule('de', couche('#222', '#fff', '#d7263d'), 0.7), autriche: boule('ah', couche('#d7263d', '#fff', '#d7263d'), 1), italie: boule('it', debout('#1d8a4e', '#fff', '#d7263d'), 1.4),
    entente: etiquette('Triple Entente', 122, '#dce6ff', BLEU), alliance: etiquette('Triple Alliance', 124, '#ffdfe3', ROUGE),
    nfr: etiquette('France', 60, BLANC, NOIR, 12), nuk: etiquette('Royaume-Uni', 88, BLANC, NOIR, 12), nru: etiquette('Russie', 56, BLANC, NOIR, 12), nde: etiquette('Allemagne', 72, BLANC, NOIR, 12), nah: etiquette('Autriche-Hongrie', 106, BLANC, NOIR, 12), nit: etiquette('Italie', 50, BLANC, NOIR, 12),
    canon: { svg: '<path d="M-12 -8L26 -22L30 -11L-6 6Z" fill="#4a5169"/><circle cx="-6" cy="8" r="12" fill="#8a5a34"/><circle cx="-6" cy="8" r="5" fill="#5b371b"/>' },
    tonneau: { svg: `<path d="M-22 -26H22Q29 0 22 26H-22Q-29 0 -22 -26Z" fill="#a5682f"/><path d="M-25 -13H25M-25 13H25" stroke="#4a5169" stroke-width="5"/>${texte(0, 6, 'POUDRE', 11, BLANC)}` },
    flamme: { svg: '<path d="M0 -20C4 -8 14 -4 12 8C10 18 -10 18 -12 8C-13 0 -4 -4 0 -20Z" fill="#ff8a1f"/><path d="M0 -6C2 0 7 2 6 8C5 14 -5 14 -6 8C-6 4 -2 2 0 -6Z" fill="#ffd95a"/>', effet: 'flotte' },
    boum: { svg: `<path d="M0 -40L10 -16L34 -26L22 -4L44 10L18 12L20 36L0 20L-20 36L-18 12L-44 10L-22 -4L-34 -26L-10 -16Z" fill="#ff8a1f" stroke="${ROUGE}" stroke-width="3" stroke-linejoin="round"/>`, effet: 'flotte' },
    sarajevo: page('28', 'juin', '1914'), armistice: page('11', 'nov.', '1918'), traite: page('28', 'juin', '1919'),
    tirailleur: vivant('<path d="M-17 40V12Q0 4 17 12V40Z" fill="#c9a24e"/><path d="M-14 14L14 38" stroke="#6b3a1c" stroke-width="4"/><circle cy="-6" r="18" fill="#5f361f"/><path d="M-14 -17L-10 -38H10L14 -17Q0 -23 -14 -17Z" fill="#d7263d"/><path d="M8 -37Q18 -34 17 -22" stroke="#ffc933" stroke-width="2.5" fill="none"/>', [0, -4, 0.85], 0.85),
    tombes: { svg: [-30, 0, 30].map((x) => `<path d="M${x} -20V20M${x - 9} -8H${x + 9}" stroke="#fffefa" stroke-width="5"/>`).join('') + '<path d="M-48 20H48" stroke="#3cb46b" stroke-width="6" stroke-linecap="round"/>' },
    verdun: etiquette('1916 : Verdun', 116), usa: etiquette('1917 : États-Unis', 134), colombe: { svg: '<path d="M-26 2C-16 6 -12 -6 -14 -20C0 -16 6 -8 8 -4C12 -12 22 -12 24 -6L32 -3L24 0C22 14 6 18 -6 14L-22 18Z" fill="#fff" stroke="#14205c" stroke-width="2" stroke-linejoin="round"/><circle cx="21" cy="-4" r="1.8" fill="#14205c"/><path d="M28 -1Q34 8 28 14" stroke="#0b7a60" stroke-width="2.5" fill="none"/>', effet: 'flotte' },
    date1915: etiquette('1915', 52, BLANC, ROUGE),
  },
  scenes: [
    { decor: 'carte', qui: 'prof', pose: 'explique', dit: 'Nous sommes en 1914. L\'Europe est coupée en deux camps.', va: { prof: [160], france: [54, 90, 1], uk: [54, 148, 1], russie: [100, 178, 1], allemagne: [266, 90, 1], autriche: [266, 148, 1], italie: [220, 178, 1] } },
    { qui: 'france', humeur: 'rit', dit: 'Nous, c\'est la Triple Entente : France, Royaume-Uni, Russie.', va: { prof: null, allemagne: null, autriche: null, italie: null, entente: [160, 30], france: [62, 96, 1.25], uk: [160, 96, 1.25], russie: [258, 96, 1.25], nfr: [62, 142], nuk: [160, 142], nru: [258, 142] } },
    { qui: 'allemagne', dit: 'Et nous, la Triple Alliance : Allemagne, Autriche-Hongrie, Italie.', va: { entente: null, france: null, uk: null, russie: null, nfr: null, nuk: null, nru: null, alliance: [160, 30], allemagne: [58, 96, 1.25], autriche: [160, 96, 1.25], italie: [262, 96, 1.25], nde: [58, 142], nah: [160, 142], nit: [262, 142] } },
    { qui: 'issa', humeur: 'pense', pose: 'montre', dit: 'Ils veulent les mêmes colonies. Et chacun achète des armes.', va: { alliance: null, nde: null, nah: null, nit: null, allemagne: [284, 60, 0.9], autriche: [284, 110, 0.9], italie: [284, 160, 0.9], france: [150, 60, 0.9], uk: [150, 110, 0.9], russie: [150, 160, 0.9], canon: [214, 90, 1], issa: [54] } },
    { qui: 'awa', humeur: 'surpris', pose: 'oups', dit: 'C\'est un tonneau de poudre. Il manque juste une étincelle !', va: { issa: null, canon: null, awa: [54], tonneau: [216, 112, 1.1] } },
    { qui: 'prof', humeur: 'triste', pose: 'montre', dit: '28 juin 1914, à Sarajevo : l\'archiduc François-Ferdinand est tué.', voix: 'Le 28 juin 1914, à Sarajevo, l\'archiduc François-Ferdinand est assassiné.', va: { awa: null, france: null, uk: null, russie: null, allemagne: null, autriche: null, italie: null, prof: [50], sarajevo: [142, 104, 1.1], tonneau: [248, 128, 1.1], flamme: [248, 82, 1] } },
    { qui: 'prof', humeur: 'pense', pose: 'pense', dit: 'Cet attentat, quelle cause de la guerre est-ce ?', q: { choix: ['La cause immédiate', 'Une cause profonde'], bon: 0, oui: 'Oui, l\'étincelle ! Les causes profondes : les colonies, les armes, les nationalismes.', non: 'Une cause profonde dure depuis longtemps. Ici, c\'est l\'étincelle.' } },
    { qui: 'issa', humeur: 'surpris', pose: 'oups', dit: 'Chacun défend ses alliés. L\'Europe entière prend feu !', va: { prof: null, sarajevo: null, flamme: null, tonneau: null, boum: [204, 106, 1.5], issa: [54], france: [136, 70, 0.8], uk: [128, 122, 0.8], russie: [148, 170, 0.8], allemagne: [276, 70, 0.8], autriche: [284, 122, 0.8] } },
    { qui: 'italie', humeur: 'rit', dit: 'Piège ! En 1914, je reste neutre. En 1915, je change de camp.', va: { boum: null, issa: null, entente: [80, 30], alliance: [240, 30], france: [50, 86, 1], uk: [50, 146, 1], russie: [102, 86, 1], allemagne: [218, 86, 1], autriche: [270, 86, 1], italie: [104, 146, 1.15], date1915: [104, 186] } },
    { qui: 'tirailleur', dit: 'Les colonies aussi se battent. Je suis un tirailleur africain.', va: { entente: null, alliance: null, date1915: null, france: null, uk: null, russie: null, allemagne: null, autriche: null, italie: null, tirailleur: [160, 112, 1.6] } },
    { decor: 'nuit', qui: 'prof', humeur: 'triste', pose: 'repos', dit: '1916, Verdun. 1917, les États-Unis arrivent. Des millions de morts.', voix: '1916 : la bataille de Verdun. 1917 : les États-Unis entrent en guerre. Il y a des millions de morts.', va: { tirailleur: null, prof: [46], verdun: [190, 50], usa: [190, 88], tombes: [190, 150, 1.2] } },
    { decor: 'carte', qui: 'awa', humeur: 'rit', pose: 'bravo', dit: '11 novembre 1918 : l\'armistice ! Les armes se taisent.', va: { prof: null, verdun: null, usa: null, tombes: null, awa: [60], armistice: [160, 110, 1.2], colombe: [258, 90, 1.2] } },
    { qui: 'prof', humeur: 'pense', pose: 'pense', dit: 'L\'armistice arrête les combats. Et qui signe la paix ?', va: { awa: null, prof: [54] }, q: { choix: ['Le traité de Versailles', 'La bataille de Verdun'], bon: 0, oui: 'Bravo ! Le traité de Versailles, le 28 juin 1919.', non: 'Verdun, c\'est une bataille de 1916. Essaie l\'autre.' } },
    { qui: 'prof', humeur: 'rit', pose: 'montre', dit: 'D\'abord l\'armistice, ensuite le traité. Ne les confonds jamais !', va: { colombe: [214, 34, 1], armistice: [140, 116, 1], traite: [248, 116, 1] } },
  ],
  decors: { nuit: '<rect width="320" height="210" fill="#26305e"/><circle cx="276" cy="32" r="14" fill="#f4e7b8"/><g fill="#fff"><circle cx="40" cy="26" r="1.5"/><circle cx="110" cy="18" r="1.5"/><circle cx="210" cy="20" r="1.5"/><circle cx="78" cy="48" r="1.5"/></g><path d="M0 172Q90 156 180 170T320 164V210H0Z" fill="#3a4a3e"/>' },
  retiens: [
    ['flamme', '28 juin 1914 : l\'attentat de Sarajevo, la cause immédiate.', 26],
    ['france', 'Entente : France, Royaume-Uni, Russie. Alliance : Allemagne, Autriche-Hongrie, Italie.', 28],
    ['colombe', '11 novembre 1918 : armistice. 28 juin 1919 : traité de Versailles.', 36],
  ],
};
