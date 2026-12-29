// Les résultats sont d'abord écrits sur le téléphone, puis envoyés quand il y a du réseau.
// Un journal par élève, car un téléphone peut servir à plusieurs personnes.
const cle = (id) => `kodaexam-journal-${id || 'invite'}`;

export function lire(k, defaut) {
  try { return JSON.parse(localStorage.getItem(k)) ?? defaut; } catch { return defaut; }
}
export function ecrire(k, v) {
  try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* mémoire pleine ou bloquée */ }
}

export const lireJournal = (id) => { const j = lire(cle(id), []); return Array.isArray(j) ? j : []; };
export function ecrireJournal(id, journal) {
  // On ne coupe jamais un résultat pas encore envoyé.
  const trie = [...journal].sort((a, b) => (a.fait_le < b.fait_le ? 1 : -1));
  const garde = trie.filter((r, i) => i < 4000 || (id && !r.envoye));
  ecrire(cle(id), garde);
  return garde;
}
export const viderJournal = (id) => ecrire(cle(id), null);

export function fusionner(local, distant) {
  const m = new Map(local.map((r) => [r.id, r]));
  distant.forEach((r) => m.set(r.id, { ...m.get(r.id), ...r, envoye: true }));
  return [...m.values()];
}

// randomUUID n'existe qu'en https ou sur localhost.
export const nouvelId = () => crypto.randomUUID?.() ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));

const jour = (d) => { const x = new Date(d); return `${x.getFullYear()}-${x.getMonth()}-${x.getDate()}`; };

export function bilan(journal, maintenant = new Date()) {
  const debut = new Date(maintenant); debut.setHours(0, 0, 0, 0); debut.setDate(debut.getDate() - 6);
  const l = journal.filter((r) => new Date(r.fait_le) >= debut);
  const parCh = new Map();
  l.forEach((r) => { const c = parCh.get(r.chapitre) || { chapitre: r.chapitre, total: 0, reussis: 0 }; c.total++; if (r.reussi) c.reussis++; parCh.set(r.chapitre, c); });
  return { total: l.length, reussis: l.filter((r) => r.reussi).length, jours: new Set(l.map((r) => jour(r.fait_le))).size, chapitres: [...parCh.values()] };
}
