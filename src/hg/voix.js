// La voix du prof en histoire-géographie : siècles, dates, sigles et densités, avant les règles des autres matières.
import { simple } from '../maths/ecriture.js';
import { direPc } from '../pc/voix.js';

const SIECLES = { XVe: 'quinzième', XVIe: 'seizième', XVIIe: 'dix-septième', XVIIIe: 'dix-huitième', XIXe: 'dix-neuvième', XXe: 'vingtième', XXIe: 'vingt et unième' };
// Ces sigles se disent comme un mot ; les autres se disent lettre par lettre.
const MOTS = { ONU: 'Onu', CEDEAO: 'Cédéao', UEMOA: 'Uémoa', UNESCO: 'Unesco', UNICEF: 'Unicef', SOFITEX: 'Sofitex', DAFANI: 'Dafani', SOSUCO: 'Sossuco', SIAO: 'Siao', FESPACO: 'Fespaco', SITHO: 'Sito', CILSS: 'Cils', CEMAC: 'Cémac', FRELIMO: 'Frélimo', NEPAD: 'Népad', ZLECAf: 'Zlécaf', OTAN: 'Otan', UNITA: 'Unita', NEP: 'Nep' };
const UNITES = [['hab\\./km²', 'habitants par kilomètre carré', 'habitant par kilomètre carré'], ['t/ha', 'tonnes par hectare', 'tonne par hectare'], ['km²', 'kilomètres carrés', 'kilomètre carré'], ['ha', 'hectares', 'hectare'], ['t', 'tonnes', 'tonne']];

export function direHg(html) {
  let t = simple(html.replace(/ \(Chiffres inventés pour l'exercice\.\)/g, '').replace(/<table[\s\S]*?<\/table>/g, ' Regarde le tableau. ').replace(/\bau km²/g, 'au kilomètre carré').replace(/<br>/g, '. ').replace(/([.:;!?])\. /g, '$1 ')).replace(/\u00a0/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  const r = (a, b) => { t = t.replace(a, b); };
  r(/\b(?:XV|XX|XIX)I{0,3}e\b/g, (x) => SIECLES[x] ?? x);
  r(/(\p{Ll}) II\b/gu, '$1 2'); r(/(\p{Ll}) III\b/gu, '$1 3');
  r(/\bZLECAf\b|\b[A-Z]{2,}\b/g, (x) => MOTS[x] ?? [...x].join(' '));
  r(/\b1re\b/g, 'première'); r(/\b1er\b/g, 'premier');
  r(/\b(\d{4})[-–](\d{4})\b/g, '$1 à $2');
  r(/\b1\/(\d{4,})/g, '1 sur $1');
  for (const [u, n, un] of UNITES) { r(new RegExp(`(\\d+(?:,\\d+)?) ${u}(?![\\p{L}/²])`, 'gu'), (_, x) => `${x} ${parseFloat(x.replace(',', '.')) < 2 ? un : n}`); if (u.length > 2) r(new RegExp(`(?<![\\p{L}])${u}(?!\\p{L})`, 'gu'), n); }
  r(/‰/g, 'pour mille'); r(/[…·]/g, '...');
  return direPc(t.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
}
