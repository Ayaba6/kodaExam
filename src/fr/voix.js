// La voix du prof en français : trous à compléter, homophones épelés, terminaisons, sigles de grammaire.
import { simple } from '../maths/ecriture.js';
import { dire } from '../maths/voix.js';

const ACCENTS = { à: 'A accent grave', ù: 'U accent grave', è: 'E accent grave', é: 'E accent aigu', ê: 'E accent circonflexe', û: 'U accent circonflexe', '\'': 'apostrophe' };
const epeler = (m) => { const l = [...m.toLowerCase()].map((c) => ACCENTS[c] ?? c.toUpperCase()); return l.join(l.some((x) => x.length > 1) ? ', ' : ' '); };
// À l'oreille, ces mots sont pareils. Quand deux d'entre eux sont comparés, la voix les épelle.
const PAREILS = ['a à', 'ou où', 'ces ses c\'est s\'est sait', 'et est ai', 'on ont', 'son sont', 'la là l\'a', 'ce se', 'leur leurs', 'mes mais met m\'est', 'peu peut', 'sans sang s\'en', 'quand quant qu\'en', 'ni n\'y', 'fil file', 'mil mille'].map((g) => g.split(' '));
// Ces terminaisons ne s'entendent pas, ou se confondent : on les épelle aussi.
const FINS = ['ent', 'aient', 'ait', 'ais', 'ai', 's', 'e', 'es', 'ez', 'er', 'é', 'ée', 'a', 'as', 'it', 'rai', 'rais', 'x', 't'];
const RANGS = { 1: 'première', 2: 'deuxième', 3: 'troisième', 4: 'quatrième', 5: 'cinquième', 6: 'sixième' };

export function direFr(html) {
  let t = simple(html.replace(/([^\s.,:;?!»])<br>/g, '$1. ')).replace(/\u00a0/g, ' ');
  const r = (a, b) => { t = t.replace(a, b); };
  const cites = new Set([...t.matchAll(/« ([^»]{1,8}) »/g)].map((x) => x[1].toLowerCase())), dits = new Set();
  const compares = PAREILS.flatMap((g) => { const l = g.filter((x) => cites.has(x)); return l.length > 1 ? l : []; });
  r(/« ([^»]{1,8}) »/g, (tout, m) => { const k = m.toLowerCase(); if (/^\p{L}{1,2}'$/u.test(m)) return `${m.slice(0, -1).toUpperCase().split('').join(' ')} apostrophe`; if (!compares.includes(k) || dits.has(k)) return tout; dits.add(k); return `${m}, ${epeler(m)},`; });
  r(/\bCC\b/g, 'complément circonstanciel'); r(/\b([1-6])r?e\b/g, (_, n) => RANGS[n]); r(/\b1er\b/g, 'premier');
  // Un trou dans la phrase. Collés à un mot, les trois points marquent une pause.
  r(/([jJ])'…/g, '$1e …'); r(/… \((\p{L}+)\)/gu, 'mot à trouver, avec $1,'); r(/(\p{L})… (?=\p{L})/gu, '$1, '); r(/(?<!\p{L})…/gu, 'mot à trouver,'); r(/…/g, '...');
  r(/(?<![\p{L}\d])-(\p{L}+)/gu, (_, m) => (FINS.includes(m) ? epeler(m) : m)); r(/(\p{L})-(?!\p{L})/gu, '$1');
  r(/ \+ (?:l')?(infinitif|indicatif)/g, ', suivi de l\'$1'); r(/ \+ (subjonctif|conditionnel|présent|imparfait|participe)/g, (_, m) => (/^i/.test(m) ? `, suivi de l'${m}` : `, suivi du ${m}`));
  r(/ ?→ ?/g, '. '); r(/»\. \./g, '».'); r(/— ?/g, ''); r(/ \/ /g, ', '); r(/(\p{L}) = /gu, '$1, c\'est '); r(/[()]/g, ', ');
  return dire(t.replace(/</g, '&lt;').replace(/>/g, '&gt;')).replace(/([.?!])\s*\.(?!\.)/g, '$1').replace(/,+(?= ?[.?!,])/g, '');
}
