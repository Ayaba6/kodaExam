// Le prof d'anglais parle deux langues : la phrase est coupée en morceaux { en, t }, lus par la voix française ou par la voix anglaise.
import { simple } from '../maths/ecriture.js';
import { FRANCAIS, LES_DEUX } from './lexique.js';

const TROU = '…', SIGNES = { '+': 'plus', '=': 'c\'est', '÷': 'divisé par', '%': 'pour cent' };
const nu = (m) => m.replace(/^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu)'(?=\p{L})/u, '');
// vrai : anglais ; faux : français ; indéfini : on regarde autour.
function langue(m) {
  if (m === 'I') return true;
  if (FRANCAIS.has(m.toLowerCase())) return false;
  const k = m.toLowerCase().replace(/-/g, ' ').split(' ')[0];
  if (/^\d+[a-z]/.test(m)) return true; // 5th
  if (m === TROU || /^\d/.test(m) || LES_DEUX.has(k)) return undefined;
  if (FRANCAIS.has(k) || FRANCAIS.has(nu(k)) || /^\p{L}$/u.test(m)) return false;
  if (/^(?:[cdjlmnst]|qu)'/.test(k) && (LES_DEUX.has(nu(k)) || nu(k) === 'y')) return false; // l'instant, n'y
  return /[àâçéèêëîïôûùœ]/.test(k) ? false : true;
}

// « parPhrase », pour les cours animés : hors des guillemets, une phrase qui a un mot français est toute en français.
export function direEn(html, parPhrase) {
  // Les trous, les petites terminaisons et les signes d'abord. ⟨ ⟩ gardent les guillemets, simples ou anglais.
  let t = simple(html.replace(/([^\s.,:;?!»”])<br>/g, '$1. ')).replace(/<br>/g, ' ').replace(/\u00a0/g, ' ').replace(/[’‘]/g, "'");
  const r = (a, b) => { t = t.replace(a, b); };
  r(/[«“‹]|(^|[\s(])"(?=\S)/g, '$1⟨'); r(/[»”›"]/g, '⟩'); r(/(^|[\s(⟨])'(?=[^']+'(?:[\s.,!?)⟩]|$))/g, '$1');
  r(/\b([123])e\b/g, (_, k) => ['première', 'deuxième', 'troisième'][k - 1]); r(/(\p{L})…/gu, '$1, '); r(/\.\.\./g, TROU); r(/ \/ |\//g, ', '); r(/;/g, ','); r(/ ?[→—–] ?/g, ', '); r(/[()]/g, ', ');
  // « -ies » s'épelle ; « over- » se lit.
  r(/\b(an?) ou (an?)\b/g, '⟨$1⟩ ou ⟨$2⟩');
  r(/(?<![\p{L}\d])-(?!ful)(\p{L}{1,3})(?!\p{L})/gu, (_, m) => `⟦${m.toUpperCase().split('').join(' ')}⟧`); r(/(?<![\p{L}\d])-(?=\p{L})/gu, ''); r(/(\p{L})-(?!\p{L})/gu, '$1');
  const mots = []; // { t, l, cite, p : numéro du groupe entre deux ponctuations }
  let cite = 0, n = 0, p = 0, ouvert = false;
  for (const [x] of t.matchAll(/⟦[^⟧]*⟧|[⟨⟩]|\d+(?:st|nd|rd|th)\b|\d+(?:[.,:]\d+)*|\p{L}+(?:['-]\p{L}+)*'?|…|[+=÷%]|[.,:!?]/gu)) {
    if (x === '⟨') { cite = ++n; ouvert = true; p++; } else if (x === '⟩') { cite = 0; ouvert = false; p++; } else if (/^[.,:!?]$/.test(x)) { if (mots.length) mots.at(-1).fin = (mots.at(-1).fin ?? '') + x; if (!ouvert || x !== ',') p++; } else if (x[0] === '⟦') mots.push({ t: x.slice(1, -1), l: false, p, cite: 0 }); else if (SIGNES[x]) { p++; mots.push({ t: SIGNES[x], l: false, p, cite: 0 }); p++; } else mots.push({ t: x, l: langue(x), p, cite });
  }
  // Une citation a une seule langue : l'anglais, sauf si tous ses mots connus sont français.
  for (let c = 1; c <= n; c++) { const l = mots.filter((m) => m.cite === c), en = l.some((m) => m.l) || l.every((m) => m.l === undefined); l.forEach((m) => { m.l = en; }); }
  if (parPhrase) for (let i = 0; i < mots.length;) {
    let j = i;
    while (j < mots.length - 1 && !/[.!?]/.test(mots[j].fin ?? '')) j++;
    const l = mots.slice(i, i = j + 1).filter((m) => !m.cite);
    if (l.some((m) => m.l === false)) l.forEach((m) => { m.l = false; });
  }
  // « car » : une voiture après un mot anglais (by car), sinon le mot de liaison.
  mots.forEach((m, i) => { if (/^car$/i.test(m.t) && !m.cite) m.l = mots[i - 1]?.p === m.p && mots[i - 1].l === true; });
  // Après « to », « the » ou « my », le mot est anglais.
  mots.forEach((m, i) => { if (m.l === undefined && !/^\d|…/.test(m.t) && /^(to|the|my|your)$/i.test(mots[i - 1]?.t) && mots[i - 1].p === m.p) m.l = true; });
  const tout = !mots.some((m) => m.l === false);
  mots.forEach((m, i) => {
    if (m.l !== undefined || tout) { m.dit = m.l ?? true; return; }
    // Le mot sûr le plus proche, dans le même groupe. À égalité, celui de droite.
    for (let d = 1; d < mots.length && m.dit === undefined; d++) for (const v of [mots[i + d], mots[i - d]]) if (m.dit === undefined && v && v.p === m.p && v.l !== undefined) m.dit = v.l;
    m.dit ??= !/^\d/.test(m.t);
  });
  const l = [];
  for (const m of mots) {
    const mot = (m.t === TROU ? (m.dit ? 'blank' : 'mot à trouver') : m.t) + (m.fin ?? '').replace(/([.,:!?])[.,:!?]+/g, (x) => x.match(/[?!.]/)?.[0] ?? x[0]);
    if (l.length && l.at(-1).en === m.dit) l.at(-1).t += ` ${mot}`; else l.push({ en: m.dit, t: mot });
  }
  return l;
}
