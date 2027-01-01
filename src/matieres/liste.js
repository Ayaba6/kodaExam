// Les matières et leurs chapitres, sans le contenu : léger, chargé partout.
import { SANS_QUESTION } from './bareme.js';

// Un chapitre par matière est gratuit : « libre », ou le premier. Les identifiants ne doivent plus changer (résultats, paiements).
const ch = (...l) => l.map(([id, t]) => ({ id, t }));
// Le programme de maths de 3e, trimestre par trimestre (docs/programme-maths-3e.md). Un chapitre sans leçon n'est pas encore écrit.
// Pour compléter un chapitre, on ajoute une leçon. Changer une leçon existante changerait les exercices déjà faits par les élèves.
const PROGRAMME = [
  { t: '1er trimestre', chapitres: [
    { t: 'Nombres réels', lecons: ch(['intervalles', 'Intervalles'], ['encadrements', 'Encadrer une somme, une différence, un produit'], ['absolue', 'Valeur absolue'], ['sans-barres', 'Distance et écriture sans les barres']) },
    { t: 'Racine carrée', lecons: ch(['racines', 'Racines carrées'], ['sommes-racines', 'Sommes de trois racines'], ['developper-racines', 'Développer avec des racines'], ['denominateur', 'Racines : dénominateurs et encadrements'], ['comparer-racines', 'Comparer des racines'], ['carre-egal', 'Équations x² = k']) },
    { t: 'Vecteurs et colinéarité', lecons: ch(['vecteurs-chasles', 'Relation de Chasles et parallélogramme'], ['vecteurs-calcul', 'Calculer avec les coordonnées'], ['colineaires', 'Vecteurs colinéaires et points alignés']) },
    { t: 'Équations et inéquations', lecons: ch(['equations', 'Équations et inéquations'], ['equations-fractions', 'Équations avec des fractions'], ['equations-produit', 'Équations à deux solutions'], ['problemes', 'Problèmes à une inconnue']) },
    { t: 'Triangle rectangle', lecons: ch(['pythagore', 'Théorème de Pythagore'], ['pythagore-reciproque', 'Réciproque, carré et triangle équilatéral'], ['relations-metriques', 'La hauteur du triangle rectangle'], ['projection', 'Projection et distance à une droite']) }] },
  { t: '2e trimestre', chapitres: [
    { t: 'Polynômes', lecons: ch(['reduire-ordonner', 'Développer, réduire, ordonner'], ['polynomes', 'Polynômes'], ['factoriser', 'Factoriser']) },
    { t: 'Théorème de Thalès', lecons: ch(['thales', 'Théorème de Thalès'], ['thales-papillon', 'La figure en papillon'], ['thales-reciproque', 'Prouver que deux droites sont parallèles'], ['partage-segment', 'Partager un segment']) },
    { t: 'Repère orthonormé', lecons: ch(['repere', 'Vecteurs et distances'], ['orthogonaux', 'Vecteurs orthogonaux'], ['quadrilatere', 'Milieu et quadrilatères'], ['cercle', 'Nature d\'un triangle et cercle circonscrit']) },
    { t: 'Équations de droites', lecons: ch(['droites', 'Équations de droites'], ['droites-points', 'Points et vecteur directeur'], ['droites-tracer', 'Tracer et lire une droite']) },
    { t: 'Angles inscrits', lecons: ch(['angles', 'Angles inscrits et angles au centre'], ['angles-figures', 'Quadrilatère inscrit et triangles']) },
    { t: 'Trigonométrie', lecons: ch(['trigo', 'Trigonométrie'], ['trigo-cotes', 'Hypoténuse et tangente'], ['trigo-angle', 'Trouver un angle'], ['trigo-exactes', 'Valeurs exactes']) },
    { t: 'Fonctions rationnelles', lecons: ch(['rationnelles', 'Fonctions rationnelles'], ['rationnelles-images', 'Image et antécédent']) },
    { t: 'Systèmes d\'équations', lecons: ch(['systemes-directs', 'Résoudre un système'], ['systemes-graphique', 'Résoudre avec un graphique'], ['systemes', 'Systèmes d\'équations']) }] },
  { t: '3e trimestre', chapitres: [
    { t: 'Applications linéaires et affines', lecons: ch(['affines-images', 'Image, antécédent, application linéaire'], ['affines', 'Applications affines'], ['affines-graphique', 'Lire un graphique'], ['affines-intervalles', 'Affine par intervalles']) },
    { t: 'Statistiques', lecons: ch(['stats', 'Statistiques'], ['classes', 'Classes et histogramme'], ['cumules', 'Effectifs cumulés et médiane'], ['diagrammes', 'Construire un diagramme']) },
    { t: 'Inéquations à deux inconnues', lecons: ch(['inequations-couple', 'Une inéquation, un demi-plan'], ['inequations-systeme', 'Systèmes d\'inéquations']) },
    { t: 'Droite et cercle', lecons: ch(['droite-cercle', 'Position d\'une droite et d\'un cercle'], ['tangente', 'Tangente à un cercle']) },
    { t: 'Isométries du plan', lecons: ch(['isometries-images', 'Image d\'un point'], ['isometries-proprietes', 'Propriétés des isométries']) },
    { t: 'Solides', lecons: ch(['solides', 'Pyramide et cône'], ['solides-longueurs', 'Longueurs dans un solide'], ['solides-section', 'Section d\'une pyramide']) }] },
];
// duree : examen rapide de 10 questions, en minutes. bepc : durée du sujet du BEPC, en minutes, si la matière a des examens blancs.
// sujets : nombre d'examens blancs prêts. auHasard : l'appli sait composer un sujet type BEPC toujours différent.
// parties : les grandes parties du programme, avec leur nombre de chapitres. Elles découpent le parcours (lib/parcours.js).
export const MATIERES = [
  // En maths, un chapitre du programme contient plusieurs leçons : « chapitres » est la liste des leçons, dans l'ordre de l'année.
  { id: 'maths', nom: 'Mathématiques', couleur: '#2f3ee6', duree: 45, bepc: 120, sujets: 40, auHasard: true, consigne: 'Sans calculatrice.', libre: 'racines', programme: PROGRAMME, chapitres: PROGRAMME.flatMap((x) => x.chapitres.flatMap((c) => c.lecons)) },
  { id: 'pc', nom: 'Physique-chimie', couleur: '#cf3a12', duree: 45, bepc: 90, sujets: 40, consigne: 'Calculatrice autorisée.', parties: [['Mécanique', 6], ['Électricité', 5], ['Optique', 2], ['Chimie : l\'air et les réactions', 2], ['Chimie : ions et électrolyse', 3], ['Chimie : combustion et oxydation', 2]], chapitres: ch(
    ['pc-poids', 'Poids et masse'], ['pc-poulies', 'Poulies et treuil'], ['pc-travail', 'Travail et puissance'], ['pc-mecanique', 'Énergie cinétique et potentielle'], ['pc-rendement', 'Rendement'],
    ['pc-moteur', 'Moteur à quatre temps'], ['pc-circuits', 'Intensité et tension'], ['pc-ohm', 'Loi d\'Ohm'], ['pc-associations', 'Association de résistances'], ['pc-energie', 'Énergie électrique'],
    ['pc-chaleur', 'Chauffer de l\'eau'], ['pc-lentilles', 'Lentilles'], ['pc-lumiere', 'Lumière, couleurs et miroir'], ['pc-air', 'L\'air et les gaz'], ['pc-chimie', 'Équations chimiques'],
    ['pc-ions', 'Les ions'], ['pc-electrolyse', 'Électrolyse et dépôt de métal'], ['pc-eau', 'Électrolyse et synthèse de l\'eau'], ['pc-alcanes', 'Alcanes et combustion'], ['pc-oxydation', 'Oxydation et réduction']) },
  // Le plan du programme officiel (docs/programme-svt-3e.md) : le corps, la relation, la nutrition, la reproduction, les microbes, les fléaux sociaux.
  { id: 'svt', nom: 'SVT', couleur: '#0a7d50', duree: 30, bepc: 90, sujets: 40, consigne: '', libre: 'svt-digestion', parties: [['Le corps en mouvement', 4], ['Les nerfs et la vue', 3], ['Manger et digérer', 3], ['Sang, respiration, urine', 6], ['La reproduction', 5], ['Les microbes', 5], ['Alcool, tabac, drogues', 3]], chapitres: ch(
    ['svt-cellule', 'Cellules, tissus, organes'], ['svt-squelette', 'Squelette et articulations'], ['svt-os', 'Les os : structure et croissance'], ['svt-muscle', 'Les muscles'], ['svt-nerveux', 'Système nerveux'], ['svt-reflexe', 'Sentir, vouloir, réagir'], ['svt-oeil', 'L\'œil et la vue'],
    ['svt-aliments', 'Les aliments et la ration'], ['svt-digestion', 'La digestion'], ['svt-dents', 'Dents et étapes de la digestion'], ['svt-sang', 'Le sang et les groupes sanguins'], ['svt-anomalies', 'Rhésus et maladies du sang'], ['svt-coeur', 'Le cœur et les vaisseaux'], ['svt-respiration', 'Respiration'], ['svt-poumons', 'Volumes d\'air et asphyxie'], ['svt-urinaire', 'Appareil urinaire et excrétion'],
    ['svt-puberte', 'Puberté et organes génitaux'], ['svt-reproduction', 'Cycle et fécondation'], ['svt-grossesse', 'Grossesse, naissance, allaitement'], ['svt-contraception', 'Contraception'], ['svt-avortement', 'Avortement'],
    ['svt-microbes', 'Les microbes'], ['svt-infection', 'De la plaie à l\'infection'], ['svt-immunite', 'Comment le corps se défend'], ['svt-maladies', 'Paludisme, VIH et autres maladies'], ['svt-vaccins', 'Sérum et vaccins'],
    ['svt-alcool', 'Alcoolisme'], ['svt-tabac', 'Tabagisme'], ['svt-drogues', 'Autres drogues']) },
  // Le plan du programme officiel (docs/programme-francais-3e.md) : grammaire, conjugaison, orthographe, vocabulaire, lire, écrire.
  { id: 'francais', nom: 'Français', couleur: '#cc1a66', duree: 30, bepc: 120, durees: '1 h 30 à 2 h 30', sujets: 40, consigne: '', libre: 'fr-participe', parties: [['La phrase et ses mots', 7], ['Relier et transformer', 6], ['Conjugaison', 4], ['Orthographe', 6], ['Vocabulaire', 4], ['Lire un texte', 2], ['Écrire', 7]], chapitres: ch(
    ['fr-nature', 'La nature des mots'], ['fr-fonctions', 'La fonction des mots'], ['fr-expansions', 'Développer un groupe nominal'], ['fr-phrases', 'Types et formes de phrases'], ['fr-registres', 'Les registres de langue'], ['fr-voix', 'Voix active et voix passive'], ['fr-relief', 'La mise en relief'],
    ['fr-degres', 'Les degrés de l\'adjectif'], ['fr-pronoms', 'Remplacer par un pronom'], ['fr-propositions', 'Propositions subordonnées'], ['fr-circonstances', 'Cause, but, conséquence, opposition'], ['fr-transformer', 'Du groupe nominal à la subordonnée'], ['fr-discours', 'Discours direct et indirect'],
    ['fr-conjugaison', 'Modes et temps'], ['fr-composes', 'Les temps composés'], ['fr-modes', 'Conditionnel, subjonctif, impératif'], ['fr-valeurs', 'Bien choisir le temps d\'un récit'],
    ['fr-participe', 'Accord du participe passé'], ['fr-pronominaux', 'Participe passé des verbes avec « se »'], ['fr-accords', 'Accords du verbe et de l\'adjectif'], ['fr-homophones', 'Mes, mais, met : les homophones'], ['fr-ponctuation', 'Ponctuation et majuscules'], ['fr-dictee', 'Réussir l\'orthographe et la dictée'],
    ['fr-derives', 'Familles de mots et mots dérivés'], ['fr-sens', 'Synonymes, antonymes, homonymes'], ['fr-champs', 'Champ lexical et sens des mots'], ['fr-figures', 'Figures de style'],
    ['fr-comprendre', 'Comprendre un texte'], ['fr-types', 'Les types de textes'],
    ['fr-lettre', 'Écrire à un proche'], ['fr-lettre-officielle', 'La lettre officielle'], ['fr-portrait', 'Récit avec portrait'], ['fr-dialogue', 'Récit avec dialogue'], ['fr-suite', 'Suite ou début d\'un texte'], ['fr-argumenter', 'Le texte argumentatif'], ['fr-debat', 'Le dialogue pour convaincre']) },
  // Le plan du programme officiel (docs/programme-hg-3e.md) : impérialisme, monde de 1914 à 1945, décolonisation ; Burkina Faso, Afrique occidentale, Afrique.
  { id: 'hg', nom: 'Histoire-géographie', couleur: '#9c5200', duree: 30, bepc: 120, sujets: 40, consigne: '', libre: 'hg-guerre1', parties: [['La conquête de l\'Afrique', 5], ['Le monde de 1914 à 1945', 7], ['Les indépendances', 8], ['Burkina : terre et population', 5], ['Burkina : l\'économie', 6], ['L\'Afrique occidentale', 7], ['Le continent africain', 7]], chapitres: ch(
    ['hg-imperialisme', 'Pourquoi l\'Europe a conquis l\'Afrique'], ['hg-berlin', 'Explorations et conférence de Berlin'], ['hg-conquetes', 'Conquêtes et résistances en Afrique de l\'Ouest'], ['hg-resistances', 'Conquêtes et résistances au Burkina Faso'], ['hg-partage', 'La carte de l\'Afrique en 1914'],
    ['hg-guerre1', 'Première Guerre mondiale'], ['hg-russie', 'Révolution russe'], ['hg-crise1929', 'Crise de 1929'], ['hg-fascismes', 'Les fascismes'], ['hg-guerre2', 'Seconde Guerre mondiale'], ['hg-afriqueguerre', 'L\'Afrique dans la Seconde Guerre mondiale'], ['hg-onu', 'L\'ONU'],
    ['hg-emancipation', 'Les mouvements d\'émancipation'], ['hg-anglophone', 'Indépendances : Afrique anglophone'], ['hg-francophone', 'Indépendances : Afrique francophone'], ['hg-lusophone', 'Indépendances : Afrique lusophone'], ['hg-hautevolta', 'De la Haute-Volta au Burkina Faso'], ['hg-ua', 'De l\'OUA à l\'Union africaine'], ['hg-conflits', 'Crises et conflits en Afrique'], ['hg-aes', 'La Confédération des États du Sahel'],
    ['hg-burkina', 'Le Burkina Faso'], ['hg-environnement', 'L\'homme et l\'environnement'], ['hg-population', 'Population et densité'], ['hg-demographie', 'Population et développement'], ['hg-amenagement', 'Aménager le territoire'], ['hg-agriculture', 'Agriculture au Burkina Faso'], ['hg-elevage', 'Élevage, chasse et pêche'], ['hg-artisanat', 'Artisanat'], ['hg-industrie', 'Industrie et mines'], ['hg-echanges', 'Transports et commerce'], ['hg-tourisme', 'Tourisme'],
    ['hg-ao-carte', 'Afrique occidentale : pays et capitales'], ['hg-ao-milieux', 'Afrique occidentale : les milieux'], ['hg-ao-population', 'Afrique occidentale : la population'], ['hg-ao-agriculture', 'Afrique occidentale : l\'agriculture'], ['hg-ao-industrie', 'Afrique occidentale : l\'industrie'], ['hg-ao-echanges', 'Afrique occidentale : les échanges'], ['hg-integration', 'UEMOA et CEDEAO'],
    ['hg-afrique', 'L\'Afrique : relief, climats, fleuves'], ['hg-afrique-population', 'La population de l\'Afrique'], ['hg-villes', 'Les villes d\'Afrique'], ['hg-afrique-agriculture', 'L\'agriculture en Afrique'], ['hg-afrique-industrie', 'L\'industrie en Afrique'], ['hg-organisations', 'CILSS, UMA, SADC'],
    ['hg-echelle', 'Échelle des cartes']) },
  // Le plan du programme officiel (docs/programme-anglais-3e.md) : les temps, la phrase, le nom, le vocabulaire, lire, écrire.
  { id: 'anglais', nom: 'Anglais', couleur: '#7430cf', duree: 30, bepc: 120, sujets: 40, consigne: '', libre: 'en-present', parties: [['Les temps', 9], ['La phrase', 9], ['Le nom et ses mots', 7], ['Vocabulaire', 6], ['Lire un texte', 2], ['Écrire', 3]], chapitres: ch(
    ['en-present', 'Present simple and continuous'], ['en-past', 'Past simple'], ['en-continuous', 'Past continuous'], ['en-perfect', 'Present perfect, for and since'], ['en-pluperfect', 'Past perfect'], ['en-future', 'Le futur'], ['en-modals', 'Can, must, may et leurs équivalents'], ['en-verbforms', 'To go, going ou go ?'], ['en-irregular', 'Verbes irréguliers'],
    ['en-questions', 'Questions et négation'], ['en-tags', 'Tag questions'], ['en-short', 'So do I, neither do I'], ['en-passive', 'Passive voice'], ['en-reported', 'Reported speech'], ['en-conditionals', 'Conditionals'], ['en-relatives', 'Who, which, whom, whose'], ['en-linkers', 'Mots de liaison'], ['en-exclamations', 'How ou what : s\'exclamer'],
    ['en-nouns', 'Le pluriel des noms'], ['en-articles', 'A, an, the'], ['en-quantifiers', 'Some, any, much, many'], ['en-pronouns', 'Pronoms et possessifs'], ['en-comparatives', 'Comparatives and superlatives'], ['en-prepositions', 'Prépositions'], ['en-makedo', 'Make ou do ?'],
    ['en-words', 'Familles de mots'], ['en-synonyms', 'Synonymes et contraires'], ['en-health', 'Santé et alimentation'], ['en-environment', 'Environnement et climat'], ['en-population', 'Émigration, population, travail'], ['en-society', 'École, famille, tolérance, Internet'],
    ['en-reading', 'Comprendre un texte'], ['en-answers', 'Répondre par une phrase complète'],
    ['en-opinion', 'Donner son avis'], ['en-letter', 'Écrire à un ami'], ['en-situation', 'La situation en trois consignes']) },
];
// « 2 heures », « 1 h 30 ».
export const dureeBepc = (m) => m.durees ?? (m.bepc % 60 ? `${Math.floor(m.bepc / 60)} h ${m.bepc % 60}` : `${m.bepc / 60} heures`);
export const matiere = (id) => MATIERES.find((m) => m.id === id);
export const matiereDe = (chapitre) => MATIERES.find((m) => m.chapitres.some((c) => c.id === chapitre)) ?? matiere(NOUVELLES[chapitre]?.matiere);
export const libre = (m) => m.chapitres.find((c) => c.id === m.libre) ?? m.chapitres[0];
export const gratuit = (chapitre) => MATIERES.some((m) => libre(m).id === chapitre);
// « 21 leçons » en maths, « 20 chapitres » ailleurs.
export const unite = (m) => (m.programme ? 'leçon' : 'chapitre');
// La place d'une leçon dans le programme : numéro du chapitre, titre, et ses leçons. Rien pour les autres matières.
export function place(m, id) {
  const chapitres = m.programme?.flatMap((x) => x.chapitres) ?? [], n = chapitres.findIndex((c) => c.lecons.some((l) => l.id === id));
  return n < 0 ? null : { n: n + 1, ...chapitres[n], rang: chapitres[n].lecons.findIndex((l) => l.id === id) + 1 };
}
export const NOMS = Object.fromEntries(MATIERES.flatMap((m) => m.chapitres.map((c) => [c.id, c.t])));

// Les leçons ajoutées par les professeurs : { matiere, chapitre, prete, retire }. Une leçon pas prête n'est vue que du professeur.
// Dans la base, « titres-svt » garde aussi ajouts : [{ id, t, dans }] pour une leçon, [{ id, t, chapitre, apres }] pour la première leçon d'un nouveau chapitre.
// « dans » et « apres » nomment un chapitre par sa première leçon.
export const NOUVELLES = {};
export const DEBUTS = { maths: 'ma', pc: 'pc', svt: 'svt', hg: 'hg', francais: 'fr', anglais: 'en' };
export const MINIMUM = 3; // il faut 3 exercices justes pour finir une leçon
const ecrit = (t) => typeof t === 'string' && !!t.trim();
export const prete = (r) => !!r && ecrit(r.idee) && Array.isArray(r.regles) && r.regles.some(ecrit) && Array.isArray(r.ajouts) && r.ajouts.filter((x) => ecrit(x?.q) && x.s?.length && (x.choix?.length > 1 || x.reponses?.length)).length >= MINIMUM;

// Nos chapitres d'origine, puis m.groupes : les mêmes avec les ajouts, dans l'ordre. C'est la liste du professeur.
const BASE = Object.fromEntries(MATIERES.map((m) => {
  let i = 0;
  return [m.id, m.programme ? m.programme.flatMap((x, n) => x.chapitres.filter((c) => c.lecons.length).map((c) => ({ c, n, lecons: c.lecons, cle: c.lecons[0].id })))
    : m.parties.map((p) => { const lecons = m.chapitres.slice(i, i += p[1]); return { p, lecons, cle: lecons[0].id }; })];
}));
function agrandir(m, ajouts, retouches) {
  const base = BASE[m.id], connues = new Set(base.flatMap((g) => g.lecons.map((l) => l.id))), forme = new RegExp(`^${DEBUTS[m.id]}-n[a-z0-9]{4,20}$`);
  for (const id of Object.keys(NOUVELLES)) if (NOUVELLES[id].matiere === m.id) delete NOUVELLES[id];
  const groupes = base.map((g, rang) => ({ ...g, rang, lecons: [...g.lecons] }));
  for (const a of Array.isArray(ajouts) ? ajouts : []) {
    if (!a || !forme.test(a.id) || connues.has(a.id) || !ecrit(a.t)) continue;
    connues.add(a.id); NOMS[a.id] = a.t.trim(); SANS_QUESTION.add(a.id);
    const lecon = { id: a.id, t: a.t.trim(), neuf: true }, ou = (cle) => { const i = groupes.findIndex((g) => g.cle === cle); return i < 0 ? groupes.length - 1 : i; };
    NOUVELLES[a.id] = { matiere: m.id, retire: !!a.retire, prete: !a.retire && prete(retouches[a.id]), chapitre: a.chapitre ? a.id : groupes[ou(a.dans)].cle };
    if (a.retire) continue;
    if (!ecrit(a.chapitre)) { groupes[ou(a.dans)].lecons.push(lecon); continue; }
    // Un nouveau chapitre garde le lieu du chapitre d'avant : les cartes postales déjà gagnées ne changent pas.
    const i = ou(a.apres), g = groupes[i], t = a.chapitre.trim();
    groupes.splice(i + 1, 0, { ...(g.c ? { c: { t }, n: g.n } : { p: [t, 0] }), neuf: true, rang: g.rang, lecons: [lecon], cle: a.id });
  }
  m.groupes = groupes;
  const vus = groupes.map((g) => ({ ...g, lecons: g.lecons.filter((l) => !l.neuf || NOUVELLES[l.id].prete) })).filter((g) => g.lecons.length);
  m.rangs = vus.map((g) => g.rang); m.chapitres = vus.flatMap((g) => g.lecons);
  if (m.programme) { for (const g of vus) g.c.lecons = g.lecons; m.programme.forEach((x, n) => { x.chapitres = vus.filter((g) => g.n === n).map((g) => g.c); }); }
  else { for (const g of vus) g.p[1] = g.lecons.length; m.parties = vus.map((g) => g.p); }
}
for (const m of MATIERES) agrandir(m);

// Les titres changés par un professeur. Une leçon garde son identifiant ; un chapitre se reconnaît à sa première leçon.
// La liste [{ cle, t, poser }] de tous les titres d'une matière, avec nos titres d'origine.
const TITRES = Object.fromEntries(MATIERES.map((m) => {
  let i = 0;
  const lecons = [...m.chapitres, ...(m.programme ?? []).flatMap((x) => x.chapitres.flatMap((c) => c.lecons))].map((c) => ({ genre: 'lecons', cle: c.id, t: c.t, poser: (t) => { c.t = t; NOMS[c.id] = t; } }));
  const chapitres = m.programme ? m.programme.flatMap((x) => x.chapitres).filter((c) => c.lecons.length).map((c) => ({ genre: 'chapitres', cle: c.lecons[0].id, t: c.t, poser: (t) => { c.t = t; } }))
    : m.parties.map((p) => { const cle = m.chapitres[i].id; i += p[1]; return { genre: 'chapitres', cle, t: p[0], poser: (t) => { p[0] = t; } }; });
  return [m.id, [...lecons, ...chapitres]];
}));
export const titreOrigine = (m, genre, cle) => TITRES[m].find((x) => x.genre === genre && x.cle === cle).t;
export function titrer(retouches) {
  for (const m of MATIERES) agrandir(m, retouches[`titres-${m.id}`]?.ajouts, retouches);
  for (const [m, l] of Object.entries(TITRES)) for (const x of l) { const t = retouches[`titres-${m}`]?.[x.genre]?.[x.cle]; x.poser(typeof t === 'string' && t.trim() ? t.trim() : x.t); }
}
