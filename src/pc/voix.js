// La voix du prof en physique-chimie : unités, lettres des formules et formules chimiques, avant les règles des maths.
import { simple } from '../maths/ecriture.js';
import { dire } from '../maths/voix.js';

const UNITES = {
  'N/kg': 'newtons par kilogramme', 'g/cm³': 'grammes par centimètre cube', 'g/L': 'grammes par litre', 'km/h': 'kilomètres à l\'heure', 'm/s': 'mètres par seconde', 'cm³': 'centimètres cubes', 'cm²': 'centimètres carrés',
  'N·m': 'newtons-mètres', kWh: 'kilowattheures', Wh: 'wattheures', mm: 'millimètres', mg: 'milligrammes', kW: 'kilowatts', kJ: 'kilojoules', kg: 'kilogrammes', mA: 'milliampères', '°C': 'degrés', cm: 'centimètres', km: 'kilomètres',
  N: 'newtons', J: 'joules', W: 'watts', V: 'volts', A: 'ampères', Ω: 'ohms', δ: 'dioptries', L: 'litres', g: 'grammes', m: 'mètres', s: 'secondes', min: 'minutes', h: 'heures',
};
const TOUTES = Object.keys(UNITES).join('|'), LONGUES = 'N/kg|g/cm³|g/L|km/h|m/s|cm³|cm²|N·m|kWh|Wh|kW|kJ|kg|mg|mm|mA|°C|Ω|δ';
const singulier = (u) => u.replace(/s\b/g, (x, i) => (/(à l'heure|par)$/.test(u.slice(0, i)) ? x : ''));
const nommer = (n, u) => (parseFloat(n.replace(',', '.')) < 2 ? singulier(UNITES[u]) : UNITES[u]);
const RANGS = { '1er': 'premier', '2e': 'deuxième', '3e': 'troisième', '4e': 'quatrième' };
const ELEMENT = '(?:Cl|Na|Cu|Fe|Zn|Al|Ag|Au(?=[²³]|$| →|[,.])|Mn|Cr|Mg|Pb|Sn|Li|Br|Ca|[KI](?=[²³]?[⁺⁻])|(?:Si|Ni)(?=[O₀-₉²³]| [+→:=]|$|[,.])|[HCONSF])';
const CHARGES = { '⁺': 'plus', '⁻': 'moins', '²': '2', '³': '3' };
// « F » vaut « francs » après un nombre : dans « 3 Fe », on le cache le temps de lire.
const CACHE = '\uE000';
const nombre = (b) => [...b].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('');
// H₂O → « H 2 O », C₄H₁₀ → « C 4 H 10 », SO₄²⁻ → « S O 4, 2 moins ».
const lettres = (f) => f.match(/[₀-₉]+|./gu).map((c, i, l) => (c === 'F' ? CACHE : /[₀-₉]/.test(c) ? nombre(c) + (/[²³]/.test(l[i + 1]) ? ',' : '') : CHARGES[c] ?? c.toUpperCase())).join(' ');

export function direPc(html) {
  let t = simple(html.replace(/([^\s.,:;?!»])<br>/g, '$1. ')).replace(/\u00a0/g, ' ');
  const r = (a, b) => { t = t.replace(a, b); };
  r(/[«»]/g, ''); r(/ {2,}/g, ' ');
  r(/(\d) (?=\d{3}(?!\d))/g, '$1');
  r(/\b(1er|[234]e)\b/g, (x) => RANGS[x]); r(/\bfer II\b/g, 'fer 2'); r(/\bfer III\b/g, 'fer 3');
  r(/1\/5/g, 'un cinquième'); r(/4\/5/g, 'quatre cinquièmes');
  // « en newtons (N) » : le nom vient d'être dit.
  r(new RegExp(` \\((?:${TOUTES})\\)`, 'g'), '');
  r(new RegExp(`(\\d+(?:,\\d+)?) (${TOUTES})(?![\\p{L}₀-₉⁺⁻²³/])`, 'gu'), (_, n, u) => `${n} ${nommer(n, u)}`);
  r(new RegExp(`(?<![\\p{L}\\d])(${LONGUES})(?![\\p{L}/])`, 'gu'), (_, u) => UNITES[u]);
  // Lettres des formules.
  r(/[lL]a puissance 𝒫/gu, (x) => x.slice(0, 12)); r(/𝒫/gu, 'la puissance'); r(/ρ/g, 'rô'); r(/(\p{L})′/gu, '$1 prime');
  r(/(?<!\p{L})(U[se]|E[cpur])(?!\p{L})/gu, (x) => [...x.toUpperCase()].join(' '));
  // Formules chimiques : CₙH₂ₙ₊₂, H₂O, Cu²⁺, e⁻.
  r(/C_nH_2_n_\+_2/g, 'C N, H 2 N plus 2');
  r(/(\d+) e⁻/g, '$1 électrons'); r(/e⁻/g, 'électron');
  r(new RegExp(`(?<![\\p{L}])(?:${ELEMENT}[₀-₉]*)+(?:[²³]?[⁺⁻])?(?!\\p{L})`, 'gu'), (f) => (f.length > 1 ? lettres(f) : f)); r(/(plus|moins)(?= \+ )/g, '$1,'); r(/d'or Au\b/g, 'd\'or');
  r(/([A-Z])([₀-₉]+)/g, (_, a, b) => `${a} ${nombre(b)}`);
  r(/ → /g, ' donne '); r(/… /g, 'un nombre à trouver, ');
  return dire(t).replaceAll(CACHE, 'F');
}
