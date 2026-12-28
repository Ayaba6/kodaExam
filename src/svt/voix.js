// La voix du prof en SVT : groupes sanguins, rangs et fractions, avant les règles de la physique-chimie et des maths.
import { simple } from '../maths/ecriture.js';
import { direPc } from '../pc/voix.js';

const UN = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const mots = (n) => (n < 17 ? UN[n] : n < 20 ? `dix-${UN[n - 10]}` : n === 20 ? 'vingt' : n === 21 ? 'vingt et un' : n < 30 ? `vingt-${UN[n - 20]}` : n === 30 ? 'trente' : n === 31 ? 'trente et un' : n < 40 ? `trente-${UN[n - 30]}` : String(n));
// 14e → quatorzième, 21e → vingt et unième.
const rang = (n) => (n === 1 ? 'premier' : `${mots(n).replace(/e$/, '').replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv')}ième`);

export const direSvt = (html) => direPc(simple(html.replace(/<br>/g, '. ').replace(/([.:;!?])\. /g, '$1 '))
  .replace(/\bRh(?=[⁺⁻])/g, 'Rhésus').replace(/⁺/g, ' plus').replace(/⁻/g, ' moins')
  .replace(/\b(\d{1,2})e(?!\p{L})/gu, (_, n) => rang(+n)).replace(/\b1re\b/g, 'première').replace(/\b1er\b/g, 'premier')
  .replace(/2\/3/g, 'deux tiers').replace(/1\/3/g, 'un tiers').replace(/\bmL\b/g, 'millilitres').replace(/mm³/g, 'millimètres cubes')
  .replace(/ → /g, ', puis ').replace(/[…·]/g, '...').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
