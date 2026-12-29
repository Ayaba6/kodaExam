import { BLANC, bulleMot, etiquette, ROUGE, VERT, vivant } from './outils.js';

// Le voyage d'une boule de tô, de la bouche jusqu'au sang.
const corps = `<rect width="320" height="210" fill="#ffe3d3"/><path d="M168 210V120C150 108 146 88 152 74C160 60 186 60 194 56V48C178 40 172 26 174 12C176 -4 242 -4 244 14C246 30 238 42 226 48V56C236 60 262 60 270 74C276 90 270 110 254 120V210Z" fill="#e9b48f"/>
<path d="M196 28Q208 36 222 28" stroke="#7d2434" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M210 34V74" stroke="#e8798a" stroke-width="11" fill="none"/>
<path d="M207 70C206 80 204 84 212 88C196 104 224 118 240 106C256 92 248 72 232 74C224 75 220 80 216 76V70Z" fill="#d9475f"/>
<path d="M180 184V126H244V178" stroke="#c98a9a" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M244 178Q244 188 226 188H212V206" stroke="#c98a9a" stroke-width="11" fill="none"/>
<path d="M194 140H228Q236 146 228 152H198Q190 158 198 164H228Q235 170 226 175H196" stroke="#f0a35c" stroke-width="8.5" fill="none" stroke-linecap="round"/>
<path d="M286 0V210" stroke="#d7263d" stroke-width="15"/><path d="M283 0V210" stroke="#f0707f" stroke-width="3"/>`;
const grain = (c) => [[-9, -5], [4, -9], [10, 2], [-3, 4], [5, 10], [-10, 9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke="#a8660c" stroke-width="1"/>`).join('');

export default {
  decors: { corps },
  objets: {
    bol: { svg: '<ellipse cx="0" cy="-8" rx="30" ry="9" fill="#5b8d3a"/><path d="M-32 -8H32C30 16 14 22 0 22S-30 16 -32 -8Z" fill="#c2532c"/><path d="M-26 4H26" stroke="#ffc933" stroke-width="3"/>' },
    to: vivant('<path d="M-23 4C-24 -16 -10 -24 2 -23C18 -22 25 -10 23 4C21 19 10 23 -1 23C-13 23 -22 18 -23 4Z" fill="#fff3cf" stroke="#d8b768" stroke-width="2"/>', [0, -1, 1.05]),
    grains: vivant(grain('#ffb000'), [0, 0, 0], 1.6),
    ciseaux: { svg: '<g fill="none" stroke-linecap="round"><path d="M-9 -12L8 9M9 -12L-8 9" stroke="#8791a8" stroke-width="4"/><circle cx="-10" cy="13" r="4.5" stroke="#2545e0" stroke-width="3"/><circle cx="10" cy="13" r="4.5" stroke="#2545e0" stroke-width="3"/></g>', effet: 'coupe' },
    fleche: { svg: '<path d="M-22 0H10" stroke="#0b7a60" stroke-width="6" stroke-linecap="round"/><path d="M24 0L6 -11V11Z" fill="#0b7a60"/>', effet: 'pousse' },
    bouche: etiquette('bouche', 74), oesophage: etiquette('œsophage', 88), estomac: etiquette('estomac', 82), grele: etiquette('intestin grêle', 116), gros: etiquette('gros intestin', 112), sang: etiquette('sang', 54, BLANC, ROUGE),
    glucose: bulleMot('glucose', 17, VERT), eclair: { svg: '<path d="M4 -24L-14 4H-2L-6 24L14 -6H2Z" fill="#ffc933" stroke="#b87a00" stroke-width="2" stroke-linejoin="round"/>', effet: 'flotte' },
  },
  scenes: [
    { decor: 'maison', qui: 'awa', humeur: 'rit', pose: 'explique', dit: 'J\'ai faim ! Un bon tô, et je révise après.', va: { awa: [64], bol: [150, 180, 1] } },
    { qui: 'to', humeur: 'surpris', dit: 'Moi, c\'est Tô. Elle va me manger ! Suis-moi.', va: { to: [150, 142, 1.1] }, autres: { awa: ['content', 'repos'] } },
    { decor: 'corps', qui: 'to', dit: 'La bouche. Les dents me coupent, la salive me mouille.', va: { bol: null, awa: null, to: [208, 28, 0.62], bouche: [122, 28] } },
    { qui: 'to', humeur: 'rit', dit: 'L\'œsophage, c\'est un toboggan. Je glisse !', va: { bouche: null, to: [210, 66, 0.5], oesophage: [114, 62] } },
    { qui: 'to', humeur: 'surpris', dit: 'L\'estomac me brasse, comme dans une marmite.', va: { oesophage: null, to: [231, 94, 0.55], estomac: [112, 94] }, remue: 'to' },
    { qui: 'to', humeur: 'triste', dit: 'L\'intestin grêle ! Des enzymes me découpent, comme des ciseaux.', va: { estomac: null, to: [212, 157, 0.6], grele: [94, 150], ciseaux: [172, 157, 1] } },
    { qui: 'prof', pose: 'montre', dit: 'Regarde : l\'amidon du tô est devenu du glucose.', va: { ciseaux: null, grele: null, to: null, grains: [212, 157, 1.1], glucose: [212, 118], prof: [58] } },
    { qui: 'prof', pose: 'pense', humeur: 'pense', dit: 'Et maintenant, où va ce glucose ?', q: { choix: ['Dans le sang', 'Il sort du corps'], bon: 0, oui: 'Oui ! Il est assez petit pour passer dans le sang.', non: 'Pas encore ! Ton corps en a besoin. Essaie l\'autre.' } },
    { qui: 'grains', dit: 'Je traverse la paroi, et hop, dans le sang ! C\'est l\'absorption.', va: { glucose: null, prof: null, grains: [286, 157, 0.8], fleche: [252, 157, 0.8], sang: [286, 116], grele: [94, 150] } },
    { qui: 'awa', humeur: 'rit', pose: 'bravo', dit: 'Le glucose arrive partout. J\'ai de l\'énergie !', va: { grele: null, fleche: null, grains: [286, 30, 0.8], awa: [66], eclair: [118, 96, 1.2] } },
    { qui: 'issa', humeur: 'pense', pose: 'pense', dit: 'Et ce qui n\'est pas digéré ?', va: { awa: null, eclair: null, sang: null, issa: [62] } },
    { qui: 'prof', pose: 'montre', dit: 'Cela va dans le gros intestin, puis sort par l\'anus.', va: { issa: null, prof: [40], gros: [116, 180] } },
    { qui: 'prof', pose: 'explique', dit: 'Dernière question. Couper les aliments en petites molécules, c\'est…', q: { choix: ['Digérer', 'Absorber'], bon: 0, oui: 'Bravo ! Digérer, c\'est couper. Absorber, c\'est passer dans le sang.', non: 'Absorber, c\'est passer dans le sang. Essaie encore.' }, va: { gros: null } },
  ],
  retiens: [
    ['ciseaux', 'Digérer : couper en petites molécules, les nutriments.', 24],
    ['grains', 'Absorber : passer dans le sang, dans l\'intestin grêle.', 20],
    ['to', 'Le trajet : bouche, œsophage, estomac, intestin grêle, gros intestin, anus.', 32],
  ],
};
