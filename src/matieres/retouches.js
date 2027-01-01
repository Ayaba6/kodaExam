// Ce que les professeurs changent dans les cours, posé par-dessus nos textes. Nos fichiers ne bougent pas : on peut toujours revenir au cours d'origine.
// Une retouche, par leçon, ne contient que ce qui change :
//   { idee, regles: [], pieges: [], astuce, methodes: [{ quand, etapes: [] }],
//     exercices: { rang: exercice, ou null pour le cacher }, ajouts: [{ id, ...exercice }], auto: false (plus d'exercices tirés au hasard),
//     anime: { cache, scenes: { n: { dit, choix: [], oui, non } }, retiens: { n: phrase } } }
//   exercice : { q, mots, s: [], choix: [la bonne d'abord, …] ou reponses: [] }
// Un professeur n'écrit jamais de HTML. Les signes s'écrivent [gras: mot], [racine: 3], [vecteur: AB]… et tout le reste est affiché tel quel.
import { NOUVELLES } from './liste.js';
import { preparer } from './outils.js';

export const SIGNES = {
  gras: ['<b>', '</b>'], souligné: ['<u>', '</u>'], italique: ['<i>', '</i>'], indice: ['<sub>', '</sub>'],
  vecteur: ['<span class="vec">', '</span>'], racine: ['<span class="rac">√<span class="r">', '</span></span>'],
};
const echapper = (t) => t.replace(/[^\S\n]+/g, ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const brut = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const VERS = Object.entries(SIGNES).map(([nom, [a, b]]) => [nom, new RegExp(`${brut(a)}((?:(?!<).)*)${brut(b)}`, 'gs')]);

// De nos fichiers vers le texte du professeur. Chaque dessin devient [dessin 1], [dessin 2]…
export function enTexte(html, dessins = []) {
  let t = html.replace(/<svg[\s\S]*?<\/svg>/g, (s) => { let i = dessins.indexOf(s); if (i < 0) i = dessins.push(s) - 1; return `[dessin ${i + 1}]`; }).replace(/<br>/g, '\n'), avant;
  do { avant = t; for (const [nom, r] of VERS) t = t.replace(r, `[${nom}: $1]`); } while (t !== avant);
  return t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&(#160|nbsp);/g, '\u00a0').replace(/&amp;/g, '&');
}
// Et retour. Tout est neutralisé d'abord, puis seuls nos signes et nos dessins redeviennent du HTML.
export function enHtml(texte, dessins = []) {
  let t = echapper(String(texte ?? '').trim()), avant;
  do { avant = t; t = t.replace(/\[(gras|souligné|italique|indice|vecteur|racine): ([^[\]]*)\]/g, (_, nom, x) => SIGNES[nom][0] + x + SIGNES[nom][1]); } while (t !== avant);
  return t.replace(/\[dessin (\d+)\]/g, (x, n) => dessins[n - 1] ?? x).replace(/\n/g, '<br>');
}

// La base range les mots d'un objet dans un autre ordre : on compare sans en tenir compte.
export const pareil = (a, b) => a === b || (!!a && !!b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b) && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => k in b && pareil(a[k], b[k])));

// Une leçon ajoutée par un professeur part d'une page vide. Ses exercices sont tous des « ajouts ».
const vierge = (id, { CONTENU, METHODES }) => {
  CONTENU[id] = { cours: { idee: '', regles: [], pieges: [] }, g: Object.assign((R) => preparer(id, Object.values(CONTENU[id].ajouts ?? {})[0], R), { liste: [] }) };
  METHODES[id] = [{ quand: 'Répondre à une question', etapes: ['Trouve les mots importants', 'Rappelle-toi la leçon', 'Donne la réponse'] }];
};

const ORIGINE = {}; // leçon : ce que nos fichiers disent, gardé avant la première retouche
const lireOrigine = (id, { CONTENU, METHODES, ASTUCES }) => (ORIGINE[id] ??= { cours: CONTENU[id].cours, g: CONTENU[id].g, methodes: METHODES[id], astuce: ASTUCES[id] });

// La leçon d'origine, en texte que le professeur peut corriger.
export function source(id, tables) {
  const o = lireOrigine(id, tables);
  if (o.source) return o.source;
  const dessins = [], fideles = new Map(), T = (h) => { const t = enTexte(h, dessins); fideles.set(t.trim(), h); return t; };
  return (o.source = {
    dessins, fideles,
    idee: T(o.cours.idee), regles: o.cours.regles.map(T), pieges: o.cours.pieges.map(T), astuce: o.astuce ? T(o.astuce) : '',
    methodes: o.methodes.map((m) => ({ quand: m.quand, etapes: m.etapes.map(T) })),
    // Les leçons tirées au hasard (maths, calculs) n'ont pas de liste.
    exercices: o.g.liste?.map((x, i) => ({ q: T(x.q), mots: T(o.g.mots?.[i] ?? x.mots ?? ''), s: x.s.map(T), ...(x.reponses ? { reponses: x.reponses } : { choix: x.choix.map(T) }) })) ?? null,
  });
}
// Un texte non changé garde exactement notre écriture.
export const rendre = (id, texte, tables) => { const { dessins, fideles } = source(id, tables), t = String(texte ?? '').trim(); return fideles.get(t) ?? enHtml(t, dessins); };

// Un exercice écrit par un professeur, prêt à être préparé comme les nôtres. avant : celui qu'il remplace.
function exercice(id, x, tables, avant) {
  const h = (t) => rendre(id, t, tables);
  return {
    // Sans mots importants, les titres de notre méthode ne vont pas toujours avec l'explication du professeur.
    libre: true, neutre: !x.mots?.trim() && x.s.length !== avant?.s.length, q: h(x.q), mots: x.mots?.trim() ? h(x.mots) : undefined, m: avant?.m, dessin: avant?.dessin, s: x.s.map(h),
    ...(x.reponses ? { a: avant?.a ?? '{0}', reponses: x.reponses, dit: h(x.reponses[0]) } : { choix: x.choix.map(h) }),
  };
}
const complet = (x) => !!x && !!String(x.q ?? '').trim() && Array.isArray(x.s) && x.s.length > 0 && ((x.choix?.length ?? 0) > 1 || (x.reponses?.length ?? 0) > 0);

export function composer(id, r, tables) {
  const o = lireOrigine(id, tables), h = (t) => rendre(id, t, tables), liste = (l, defaut) => (Array.isArray(l) && l.length ? l.map(h) : defaut);
  const cours = { ...o.cours, idee: r.idee?.trim() ? h(r.idee) : o.cours.idee, regles: liste(r.regles, o.cours.regles), pieges: liste(r.pieges, o.cours.pieges) };
  const astuce = r.astuce?.trim() ? h(r.astuce) : o.astuce;
  // Le nombre d'étapes ne change pas : les corrections les suivent une par une.
  const methodes = !r.methodes ? o.methodes : NOUVELLES[id] ? r.methodes.map((m) => ({ quand: m.quand.trim(), etapes: m.etapes.map(h) })) : o.methodes.map((m, i) => ({ ...m, quand: r.methodes[i]?.quand?.trim() || m.quand, etapes: m.etapes.map((e, j) => (r.methodes[i]?.etapes?.[j]?.trim() ? h(r.methodes[i].etapes[j]) : e)) }));
  const ajouts = Object.fromEntries((r.ajouts ?? []).filter(complet).map((x) => [x.id, exercice(id, x, tables)]));
  let g = o.g, visibles = o.g.liste?.length ?? 0;
  if (o.g.liste && r.exercices) {
    const l = o.g.liste.map((x, i) => (r.exercices[i] === null ? null : complet(r.exercices[i]) ? exercice(id, r.exercices[i], tables, x) : o.g.mots ? { ...x, mots: o.g.mots[i] } : x));
    visibles = l.filter(Boolean).length;
    // Même tirage qu'avant : une question déjà faite par un élève reste la même, sauf si elle est cachée.
    if (visibles) { g = (R) => { let i = R(0, l.length - 1); while (!l[i]) i = (i + 1) % l.length; return preparer(id, l[i], R); }; g.liste = l.filter(Boolean); g.origine = o.g.liste; }
  }
  const n = Object.keys(ajouts).length;
  return { contenu: { cours, g, ajouts, auto: !n || (r.auto !== false && (!o.g.liste || visibles > 0)) }, methodes, astuce };
}

// Pose les retouches sur les leçons d'une matière déjà chargée. Une retouche abîmée ne doit jamais bloquer un élève : on garde alors notre cours.
export function appliquer(ids, retouches, tables) {
  const { CONTENU, METHODES, ASTUCES } = tables;
  for (const id of ids) {
    if (!CONTENU[id]) vierge(id, tables);
    const r = retouches[id];
    if (!r && !ORIGINE[id]) continue;
    const o = lireOrigine(id, tables);
    let x = { contenu: { cours: o.cours, g: o.g }, methodes: o.methodes, astuce: o.astuce };
    if (r) try { x = composer(id, r, tables); } catch { /* le cours d'origine */ }
    CONTENU[id] = x.contenu; METHODES[id] = x.methodes;
    if (x.astuce) ASTUCES[id] = x.astuce;
  }
}

// Un exercice de professeur, avec ses réponses mêlées par le tirage R.
export const preparerAjout = (id, x, R) => preparer(id, x, R);
export const apercu = (id, x, tables, avant, R) => preparer(id, exercice(id, x, tables, avant), R);
