// Les matières et leurs chapitres, sans le contenu : léger, chargé partout.
// Un chapitre par matière est gratuit : « libre », ou le premier. Les identifiants ne doivent plus changer (résultats, paiements).
const ch = (...l) => l.map(([id, t]) => ({ id, t }));
// Le programme de maths de 3e, trimestre par trimestre (docs/programme-maths-3e.md). Un chapitre sans leçon n'est pas encore écrit.
// Pour compléter un chapitre, on ajoute une leçon. Changer une leçon existante changerait les exercices déjà faits par les élèves.
const PROGRAMME = [
  { t: '1er trimestre', chapitres: [
    { t: 'Nombres réels', lecons: ch(['intervalles', 'Intervalles'], ['encadrements', 'Encadrer une somme, une différence, un produit'], ['absolue', 'Valeur absolue'], ['sans-barres', 'Distance et écriture sans les barres']) },
    { t: 'Racine carrée', lecons: ch(['racines', 'Racines carrées'], ['denominateur', 'Racines : dénominateurs et encadrements']) },
    { t: 'Vecteurs et colinéarité', lecons: [] },
    { t: 'Équations et inéquations', lecons: ch(['equations', 'Équations et inéquations']) },
    { t: 'Triangle rectangle', lecons: ch(['pythagore', 'Théorème de Pythagore']) }] },
  { t: '2e trimestre', chapitres: [
    { t: 'Polynômes', lecons: ch(['polynomes', 'Polynômes']) },
    { t: 'Théorème de Thalès', lecons: ch(['thales', 'Théorème de Thalès']) },
    { t: 'Repère orthonormé', lecons: ch(['repere', 'Vecteurs et distances'], ['cercle', 'Nature d\'un triangle et cercle circonscrit']) },
    { t: 'Équations de droites', lecons: ch(['droites', 'Équations de droites']) },
    { t: 'Angles inscrits', lecons: ch(['angles', 'Angles inscrits et angles au centre']) },
    { t: 'Trigonométrie', lecons: ch(['trigo', 'Trigonométrie']) },
    { t: 'Fonctions rationnelles', lecons: ch(['rationnelles', 'Fonctions rationnelles']) },
    { t: 'Systèmes d\'équations', lecons: ch(['systemes', 'Systèmes d\'équations']) }] },
  { t: '3e trimestre', chapitres: [
    { t: 'Applications linéaires et affines', lecons: ch(['affines', 'Applications affines']) },
    { t: 'Statistiques', lecons: ch(['stats', 'Statistiques'], ['classes', 'Classes et histogramme']) },
    { t: 'Inéquations à deux inconnues', lecons: [] },
    { t: 'Droite et cercle', lecons: [] },
    { t: 'Isométries du plan', lecons: [] },
    { t: 'Solides', lecons: ch(['solides', 'Pyramide et cône']) }] },
];
// duree : examen rapide de 10 questions, en minutes. bepc : durée du sujet type BEPC, s'il existe.
export const MATIERES = [
  // En maths, un chapitre du programme contient plusieurs leçons : « chapitres » est la liste des leçons, dans l'ordre de l'année.
  { id: 'maths', nom: 'Mathématiques', couleur: '#1d3fb0', duree: 45, bepc: 120, consigne: 'Sans calculatrice.', libre: 'racines', programme: PROGRAMME, chapitres: PROGRAMME.flatMap((x) => x.chapitres.flatMap((c) => c.lecons)) },
  { id: 'pc', nom: 'Physique-chimie', couleur: '#9c2f1b', duree: 45, consigne: 'Calculatrice autorisée.', chapitres: ch(
    ['pc-poids', 'Poids et masse'], ['pc-poulies', 'Poulies et treuil'], ['pc-travail', 'Travail et puissance'], ['pc-mecanique', 'Énergie cinétique et potentielle'], ['pc-rendement', 'Rendement'],
    ['pc-moteur', 'Moteur à quatre temps'], ['pc-circuits', 'Intensité et tension'], ['pc-ohm', 'Loi d\'Ohm'], ['pc-associations', 'Association de résistances'], ['pc-energie', 'Énergie électrique'],
    ['pc-chaleur', 'Chauffer de l\'eau'], ['pc-lentilles', 'Lentilles'], ['pc-lumiere', 'Lumière, couleurs et miroir'], ['pc-air', 'L\'air et les gaz'], ['pc-chimie', 'Équations chimiques'],
    ['pc-ions', 'Les ions'], ['pc-electrolyse', 'Électrolyse et dépôt de métal'], ['pc-eau', 'Électrolyse et synthèse de l\'eau'], ['pc-alcanes', 'Alcanes et combustion'], ['pc-oxydation', 'Oxydation et réduction']) },
  { id: 'svt', nom: 'SVT', couleur: '#1b6840', duree: 30, consigne: '', chapitres: ch(
    ['svt-digestion', 'Aliments et digestion'], ['svt-respiration', 'Respiration'], ['svt-sang', 'Sang et circulation'],
    ['svt-nerveux', 'Système nerveux'], ['svt-immunite', 'Microbes et immunité'], ['svt-reproduction', 'Reproduction humaine']) },
  { id: 'francais', nom: 'Français', couleur: '#8a2350', duree: 30, consigne: '', chapitres: ch(
    ['fr-participe', 'Accord du participe passé'], ['fr-voix', 'Voix active et voix passive'], ['fr-discours', 'Discours direct et indirect'],
    ['fr-propositions', 'Propositions subordonnées'], ['fr-figures', 'Figures de style'], ['fr-conjugaison', 'Modes et temps']) },
  { id: 'hg', nom: 'Histoire-géographie', couleur: '#7a4a08', duree: 30, consigne: '', chapitres: ch(
    ['hg-guerre1', 'Première Guerre mondiale'], ['hg-guerre2', 'Seconde Guerre mondiale'], ['hg-hautevolta', 'De la Haute-Volta au Burkina Faso'],
    ['hg-burkina', 'Le Burkina Faso'], ['hg-population', 'Population et densité'], ['hg-echelle', 'Échelle des cartes']) },
  { id: 'anglais', nom: 'Anglais', couleur: '#52389c', duree: 30, consigne: '', chapitres: ch(
    ['en-present', 'Present simple and continuous'], ['en-past', 'Past simple and present perfect'], ['en-passive', 'Passive voice'],
    ['en-reported', 'Reported speech'], ['en-conditionals', 'Conditionals'], ['en-comparatives', 'Comparatives and superlatives']) },
];
export const matiere = (id) => MATIERES.find((m) => m.id === id);
export const matiereDe = (chapitre) => MATIERES.find((m) => m.chapitres.some((c) => c.id === chapitre));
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
