// Les 10 sujets KodaExam : nos propres examens, au format de 2026, avec des nombres nouveaux.
// À eux dix, ils passent par tous les chapitres du programme.
// Chaque sujet : [6 questions à choix, 6 questions à calculer, un exercice de 4 points, une situation d'intégration].
// À faire relire par le professeur de maths.
import * as g1 from './gabarits.js';
import * as g2 from './gabarits2.js';
import * as g3 from './gabarits3.js';
import * as g4 from './gabarits4.js';
import * as S from './situations.js';
import { rt } from './outils.js';

const g = { ...g1, ...g2, ...g3, ...g4 }, { deja: d, enChoix: q, vec } = g;
// Une question à choix des leçons a trois propositions : on en ajoute une quatrième.
const avec4 = (chapitre, graine, faux) => { const x = d(chapitre, graine); return { ...x, sel: { 0: [...new Set([...x.sel[0], faux])] } }; };
const repere = (P, traits, exercice) => { const r = g.repere(P, traits); return { contexte: r.contexte(exercice.points), questions: exercice.questions(r) }; };

export const KODAEXAM = [
  () => {
    const s = g.serieSimple([[6, 5], [9, 3], [12, 8], [15, 4]], ['Note', 'Élèves'], 'Voici les notes de 20 élèves à une interrogation.');
    return [
      [q('encadrements', 42, '16 &lt; xy &lt; 44', ['10 &lt; xy &lt; 15', '22 &lt; xy &lt; 32', '32 &lt; xy &lt; 44']), g.choisirDenominateur(3, 10, 3, 2), avec4('vecteurs-chasles', 40, vec('PN')),
        g.coefficient(-3, [1, 2], 5, ['−3', '−6', '3/2'], 4), g.choisirTangente(['R', 'S', 'T'], 8, 15, 17, 5), s.choisir(['10,5', '12', '5'].map((x) => +x.replace(',', '.')), 1, 6)],
      [d('racines', 42), d('sans-barres', 41), d('equations-fractions', 40), d('affines', 40), d('thales-reciproque', 41), d('solides-longueurs', 40)],
      g.exerciceTriangle([-2, 1], [2, 1], [-2, 4]), S.cantine(),
    ];
  },
  () => {
    const s = g.serie([[0, 2], [2, 4], [4, 6], [6, 8]], [9, 12, 6, 3], ['Distance (km)', 'Élèves']);
    return [
      [g.choisirEncadre(-5, '≤', -3, 4, '<', 10, 1), g.choisirCarreFraction(5, ['(x + 25/4)²', '(x + 5/4)²', '(5/2 x + 1)²'], 2), g.choisirDomaine('(2x − 1)', 3, [2, 7], '−7/2', ['−3 ; 7/2', '1/2', '−3 ; −7/2'], 3),
        g.choisirCouple('Lequel de ces couples est solution de l\'équation 3x − 4y − 5 = 0 ?', [['(3 ; 1)', '9 − 4 − 5 = 0'], ['(1 ; 3)', '3 − 12 − 5 = −14'], ['(5 ; 0)', '15 − 0 − 5 = 10'], ['(−1 ; 2)', '−3 − 8 − 5 = −16']], 1, 4), q('angles', 40, 'AOB = 132° et ANB = 66°', ['AOB = 33° et ANB = 66°', 'AOB = 66° et ANB = 132°', 'AOB = 132° et ANB = 132°']), q('isometries-proprietes', 42, '16 cm', ['8 cm', '4 cm', '32 cm'])],
      [d('developper-racines', 41), d('droites', 41), d('affines-graphique', 41), d('inequations-systeme', 41), d('trigo-cotes', 42), d('solides', 41)],
      { contexte: `Des élèves de 3e ont donné la distance entre leur maison et le collège.${s.tableau}`, questions: [s.population('les élèves de 3e interrogés', ['les distances', 'les maisons'], 0.5), s.centres(1), s.cumuler(1), s.moyenne(1.5, 'Calcule la distance moyenne, en kilomètres, avec les centres des classes.')] }, S.antenne(),
    ];
  },
  () => [
    [q('developper-racines', 40, '−18', ['32', '18', '2']), q('comparer-racines', 42, 'entre 8 et 9', ['entre 7 et 8', 'entre 9 et 10', 'entre 34 et 36']), g.choisirExpression('affine', '7 − 2x', 'a = −2 et b = 7', ['7x² − 2', '2 / x + 7', `7${rt('x')} − 2`], 3), q('orthogonaux', 40, 'm = 9', ['m = −9', 'm = −4', 'm = 4']),
      g.choisirRapport(['E', 'F', 'G'], ' EF = 6, EG = 8 et FG = 10.', '0,6', ['0,8', '0,75', '1,2'], 5), g.choisirClasse('Voici l\'âge des arbres d\'un verger de Bobo-Dioulasso.', ['Âge (ans)', 'Arbres'], [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25]], [7, 13, 19, 11, 6], [1, 4, 3], 6)],
    [d('carre-egal', 41), d('vecteurs-calcul', 40), d('systemes-graphique', 40), g.tracerAffine(2, -3, 1), d('pythagore', 41), d('angles-figures', 41)],
    g.exerciceFactorise({ s: -1, p: 3, a: 2, b: -8, K: -2, r: 3, t: 2, y: [-1, 2], points: [1, 0.5, 0.5, 0.5, 0.5, 1] }), S.marigot(),
  ],
  () => [
    [g.choisirFois(1, 4, 3, [[3, 12], [-3, -12], [-1, 2]], 1, 1), g.choisirDeveloppe(2, 3, 3, 1, ['x² + 9x + 9', '7x² + 15x + 9', 'x² + 15x + 6'], 2), g.choisirImageZero(2, 5, 4, -10, ['1/2', '−2', '5'], 3), g.choisirDirecteur(2, -5, 3, [[2, 5], [-5, 2], [2, -5]], 4),
      q('pythagore-reciproque', 41, `6${rt(3)} cm`, [`12${rt(3)} cm`, `6${rt(2)} cm`, `3${rt(6)} cm`]), g.droiteEtCercle(7, 5, 1, 6)],
    [d('denominateur', 40), d('problemes', 41), d('colineaires', 41), d('stats', 41), d('thales-papillon', 41), d('tangente', 41)],
    g.exerciceValeursAbsolues(3, 1), S.reservoir(),
  ],
  () => [
    [g.choisirCarreRacine(4, 3, [`(16x + ${rt(3)})²`, '(4x + 3)²', `(4x² + ${rt(3)})²`], 1), g.choisirVecteursEgaux(2, 6, 5, [12, 2], 2), g.choisirCouple('Lequel de ces couples est solution de l\'inéquation 2x − 3y + 1 < 0 ?'.replace('<', '&lt;'), [['(1 ; 2)', '2 − 6 + 1 = −3'], ['(1 ; 1)', '2 − 3 + 1 = 0'], ['(3 ; 0)', '6 − 0 + 1 = 7'], ['(0 ; −1)', '0 + 3 + 1 = 4']], 1, 3, 'inequations-couple'),
      g.trigo({ T: ['K', 'L', 'M'], fn: 'cos', valeur: '1/2', donne: '18', cherche: 'KL', isole: 'KL = LM × cos L', calcul: ['KL = 18 × 1/2 = 9 cm'], a: '9', choix: ['36', '18', '6'], graine: 4 }), g.isometrie(1, 'Dans un triangle RST, l\'angle R mesure 35°. R\'S\'T\' est l\'image de ce triangle par une rotation. Pourquoi l\'angle R\' mesure-t-il 35° ?', 'Une rotation garde les angles', ['Une rotation double les angles', 'RST est un triangle équilatéral', 'R\' est le centre de la rotation'], 5, ['C\'est une rotation', 'Elle garde les longueurs et les angles', 'C\'est une isométrie.']), q('cumules', 40, '26 élèves et 52 %', ['6 élèves et 12 %', '20 élèves et 40 %', '26 élèves et 26 %'])],
    [d('comparer-racines', 40), d('equations-produit', 40), d('rationnelles', 41), d('droites-points', 41), d('relations-metriques', 41), d('solides-section', 40)],
    repere({ A: [3, 3], B: [1, -1], C: [-3, 1], K: [0, 2], D: [-1, 5] }, [['A', 'B'], ['B', 'C'], ['A', 'C']], { points: 'ABC', questions: (r) => [
      r.placer('ABC', 0.5), r.distances(['AB', 'BC', 'AC'], 0.75), r.nature('ABC', 'rectangle et isocèle en B', ['AB² + BC² = 20 + 20 = 40 = AC²', 'AB = BC'], 0.75, 'Un angle droit, et deux côtés égaux.'), r.milieu('A', 'C', 'K', 0.5),
      r.symetrique('B', 'K', 'D', 0.75, ' K est le milieu de [AC].'), g.natureCarre('ABCD', 'K', 0.75)] }), S.maillots(),
  ],
  () => [
    [g.choisirIntervalle(5, 2, 1), g.choisirOrdonne([[4, 3], [-2, 1], [6, 2], [-5, 0], [-1, 3], [7, 1], [1, 0]], 'décroissantes', ['3x³ + 6x² + 9x − 4', '5x³ + 6x² + 5x − 4', '3x³ + 6x² + 5x − 6'], 2), g.choisirLecture(1, 2, 1, 3), g.choisirDistance([1, -2], [6, 10], ['17', '7', '√119'], 4),
      q('thales', 41, '12 cm', ['15 cm', '11 cm', '14 cm']), q('relations-metriques', 40, '10 cm', ['25 cm', '100 cm', '12,5 cm'])],
    [d('sommes-racines', 42), d('absolue', 42), g.antecedentZero(3, 4, 6), g.systeme([2, 1, 4], [3, -2, 13]), d('projection', 41), d('isometries-images', 41)],
    g.exerciceDemiCercle(4), S.attente(),
  ],
  () => [
    [q('sommes-racines', 41, `18${rt(7)}`, [`6${rt(7)}`, `18${rt(21)}`, `20${rt(7)}`]), g.choisirInequation(4, 9, 2), g.choisirCondition(5, -2, 3), g.choisirPerpendiculaire([4, 1], 2, 'x − 2y − 2 = 0', ['y = −2x + 9', 'x + 2y − 6 = 0', 'y = 1/2 x + 3'], 4), q('diagrammes', 40, '12 habitants', ['8 habitants', '10 habitants', '15 habitants']), q('solides', 42, '565,2 cm³', ['1695,6 cm³', '188,4 cm³', '282,6 cm³'])],
    [d('factoriser', 40), d('reduire-ordonner', 42), d('inequations-couple', 42), d('vecteurs-calcul', 42), d('quadrilatere', 40), d('trigo', 42)],
    g.exerciceMorceaux([[1, 3], [-2, 6], [1, -6]], [1, 4], [-4, 7], [-1, 6], 0, [-3, 3, 6]), S.relais(),
  ],
  () => [
    [avec4('absolue', 41, '−√6 − 4'), g.choisirCarreFraction(7, ['(x + 49/4)²', '(x + 7/4)²', '(7/2 x + 1)²'], 2), g.choisirDomaine('(x − 4)(x + 2)', 5, [3, 6], '−2', ['4 ; −2', '−5 ; 2', '4'], 3), g.pointVecteur('w', ['K', [5, -1]], [-3, 4], 'L', 1, 4, [[8, -5], [-8, 5], [-15, -4]]),
      q('trigo', 41, 'sin B = 0,96', ['sin B = 0,72', 'sin B = 0,28', 'sin B = 1,28']), d('quadrilatere', 41)],
    [d('intervalles', 42), d('systemes', 40), d('classes', 42), g.construirePartage(7, 7, 4), d('angles', 41), g.deja('isometries-proprietes', 41)],
    repere({ A: [-2, 0], B: [4, 3], C: [1, 4], M: [1, 1.5], E: [6, 4] }, [['A', 'B'], ['B', 'C'], ['A', 'C']], { points: 'ABC', questions: (r) => [
      r.placer('ABC', 0.75), r.droite('Trouve l\'équation y = ax + b de la droite (AB).', 'B', 'AB', 'passe', 1), r.surDroite('E', [1, 2], [1, 1], 0.5), r.milieu('A', 'B', 'M', 0.75), r.droite('La droite (L) passe par C et elle est perpendiculaire à (AB). Trouve son équation y = ax + b.', 'C', 'AB', 'perpendiculaire', 1)] }), S.engrais(),
  ],
  () => [
    [g.choisirCarreDemi(4, 1), g.choisirEncadrement(-4, 4, 3, 2, ['−1', -2], [[-4, -2], [1, 4], [2, 6]], 2), g.choisirLineaire(-4, [2, 3], ['−8/3 x', '2/3 x', '1/6 x'], 1, 3), g.choisirDroite([3, 4], [[-6, 8, -5], [-3, -4, 1], [4, -3, 2], [-8, -6, 1]], 4), q('partage-segment', 41, 'AM = 16 cm et MB = 12 cm', ['AM = 12 cm et MB = 16 cm', 'AM = 7 cm et MB = 21 cm', 'AM = 14 cm et MB = 14 cm']), q('tangente', 40, '25 cm', ['31 cm', '17 cm', '23 cm'])],
    [g.inequationDeux(7, 1, 2, 5, 2, 1), d('systemes-graphique', 42), d('affines-intervalles', 41), d('diagrammes', 41), d('orthogonaux', 41), d('pythagore-reciproque', 40)],
    g.exercicePolynomes(2, 1, 2, 3), S.rampe(),
  ],
  () => {
    const s = g.serie([[0, 5], [5, 10], [10, 15], [15, 20]], [4, 10, 16, 10], ['Note', 'Élèves']);
    return [
      [g.choisirConjugue(10, 3, (r, h, k) => [`${h} + ${k}${r}`, `−${h} + ${k}${r}`, `1 − ${k}${r}`], 1), g.choisirCroissante('f(−5) &lt; f(1)', ['f(−2) &gt; f(3)', 'f(6) &lt; f(0)', 'f(−4) ≥ f(2)'], '−5 < 1, donc f(−5) < f(1)', 2), g.choisirAlignes([['BC', [2, -3], 'BD', [-4, 6]], ['BC', [1, 4], 'CD', [4, 1]], ['BC', [3, 2], 'BD', [2, -3]], ['BC', [5, 1], 'CD', [5, -1]]], 3), q('isometries-images', 40, 'N(3 ; 5)', ['N(−3 ; −5)', 'N(−3 ; 5)', 'N(5 ; 3)']), q('solides-section', 41, '12 cm²', ['30 cm²', '45 cm²', '6 cm²']), g.choisirEssai('equations', 1, 'Le nombre −2 est solution d\'une seule de ces inéquations. Laquelle ?', [['4x + 3 < 0', '−5 < 0, c\'est vrai'], ['x > −2', '−2 > −2, c\'est faux'], ['3x − 1 ≥ 0', '−7 ≥ 0, c\'est faux'], ['−x + 1 < 2', '3 < 2, c\'est faux']], 6)],
      [d('sans-barres', 40), d('rationnelles-images', 40), g.vecteursEgaux(3, -2, 4, 7, 6), d('systemes-directs', 41), d('trigo-exactes', 41), d('droite-cercle', 40)],
      { contexte: `Voici les notes d'une classe de 3e de Koupéla à un devoir commun.${s.histogramme}`, questions: [g.nomDiagramme(0.5), s.effectifsLus(1), s.modale(0.5), s.pourcentage(2, 1), s.moyenne(1, 'Calcule la note moyenne, avec les centres des classes.')] }, S.tuyau(),
    ];
  },
];
