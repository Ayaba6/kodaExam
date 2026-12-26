// Les matières et leurs chapitres, sans le contenu : léger, chargé partout.
// Le premier chapitre de chaque matière est gratuit. Les identifiants ne doivent plus changer (résultats, paiements).
const ch = (...l) => l.map(([id, t]) => ({ id, t }));
// duree : examen rapide de 10 questions, en minutes. bepc : durée du sujet type BEPC, s'il existe.
export const MATIERES = [
  { id: 'maths', nom: 'Mathématiques', couleur: '#1d3fb0', duree: 45, bepc: 120, consigne: 'Sans calculatrice.', chapitres: ch(
    ['racines', 'Racines carrées'], ['denominateur', 'Racines : dénominateurs et encadrements'], ['absolue', 'Valeur absolue'], ['equations', 'Équations et inéquations'], ['polynomes', 'Polynômes'],
    ['rationnelles', 'Fonctions rationnelles'], ['systemes', 'Systèmes d\'équations'], ['affines', 'Applications affines'], ['pythagore', 'Théorème de Pythagore'], ['trigo', 'Trigonométrie'],
    ['thales', 'Théorème de Thalès'], ['angles', 'Angles inscrits et angles au centre'], ['solides', 'Pyramide et cône'], ['repere', 'Vecteurs et distances'], ['droites', 'Équations de droites'],
    ['cercle', 'Nature d\'un triangle et cercle circonscrit'], ['stats', 'Statistiques'], ['classes', 'Classes et histogramme']) },
  { id: 'pc', nom: 'Physique-chimie', couleur: '#9c2f1b', duree: 45, consigne: 'Calculatrice autorisée.', chapitres: ch(
    ['pc-poids', 'Poids et masse'], ['pc-travail', 'Travail et puissance'], ['pc-ohm', 'Loi d\'Ohm'], ['pc-associations', 'Association de résistances'],
    ['pc-energie', 'Énergie électrique'], ['pc-lentilles', 'Lentilles'], ['pc-chimie', 'Équations chimiques']) },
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
export const gratuit = (chapitre) => MATIERES.some((m) => m.chapitres[0].id === chapitre);
export const NOMS = Object.fromEntries(MATIERES.flatMap((m) => m.chapitres.map((c) => [c.id, c.t])));
