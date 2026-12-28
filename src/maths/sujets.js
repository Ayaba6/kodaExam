// Les 40 examens blancs de maths. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// « D'après le BEPC » : même plan, mêmes notions et même barème que le vrai sujet. Les énoncés et les nombres sont les nôtres.
// À faire relire par le professeur de maths.
import * as g1 from './gabarits.js';
import * as g2 from './gabarits2.js';
import * as g3 from './gabarits3.js';
import * as g4 from './gabarits4.js';
import { KODAEXAM } from './kodaexam.js';
import { E } from '../matieres/outils.js';
import { repere as dessinRepere } from '../matieres/dessins.js';
import { point, rt } from './outils.js';

const g = { ...g1, ...g2, ...g3, ...g4 };

const ANNEES = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];
// Le barème officiel de ces trois sujets n'a pas été retrouvé : la répartition des points est la nôtre.
export const POINTS_CHOISIS = ['2024-2', '2018-1', '2018-2'];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Comme aux vrais sujets de 2017 à 2026 : mêmes notions, même format, avec d\'autres nombres.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets, au format le plus récent.'],
];
export const EXAMENS = [
  ...ANNEES.flatMap((a) => [1, 2].map((tour) => ({ id: `${a}-${tour}`, type: 'annales', t: `D'après le BEPC ${a}, ${tour === 1 ? '1er' : '2nd'} tour` }))),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(10, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const dessinThales = () => dessinRepere({ A: [-3, 4], B: [-1, -2], C: [5, 0], I: [2, -1], M: [1, 2] }, [['A', 'B'], ['B', 'C'], ['A', 'C'], ['M', 'I', 'var(--red)']]);
const partie = (titre, sous, x) => (Array.isArray(x) ? { titre, sous, questions: x } : { titre, sous, ...x });

const QCM = 'Choisis la bonne réponse.', COURT = 'Calcule et écris le résultat.', SEULE = 'Première partie', I = 'Première partie, I', II = 'Première partie, II', EX = (n) => `Deuxième partie, exercice ${n}`;
const pts = (t, n) => `${t} ${String(n).replace('.', ',')} points.`, ex = (n) => `${String(n).replace('.', ',')} points`;

// Chaque sujet est écrit une fois, et calculé seulement quand on en a besoin.
const SOURCES = {
  '2026-1': () => {
    const s = g.serieSimple([[8, 4], [10, 9], [13, 6], [15, 6]], ['Note', 'Élèves'], 'Voici les notes d\'une classe de 3e à un devoir de maths.');
    return [
      partie(I, pts(QCM, 6), [
        g.choisirVecteursEgaux(3, 3, 1, [9, 2], 1), g.choisirDirecteur(3, -2, 5, [[3, 2], [-2, 3], [3, -2]], 2), g.choisirRapport(['N', 'P', 'M'], '', 'NP / MP', ['MP / NP', 'MN / MP', 'NP / MN'], 3),
        g.choisirEncadre(-4, '<', -1, 0, '≤', 1, 4), g.choisirExpression('linéaire', `−(${rt(3)} / 5) x`, `Ici a = −${rt(3)} / 5`, ['5 / x', 'x + 2', `${rt(2)} x²`], 5),
        g.choisirCouple('Lequel de ces points est sur la droite d\'équation 3x + 2y − 4 = 0 ?', [['(2 ; −1)', '6 − 2 − 4 = 0'], ['(−1 ; 2)', '−3 + 4 − 4 = −3'], ['(1 ; 1)', '3 + 2 − 4 = 1'], ['(0 ; −2)', '0 − 4 − 4 = −8']], 1, 6, 'droites-points'),
      ]),
      partie(II, pts(COURT, 6), [
        g.hauteurProduit(['A', 'B', 'C'], `2${rt(5)}`, `4${rt(5)}`, '10', [`AH = 2${rt(5)} × 4${rt(5)} / 10`, 'AH = 40 / 10 = 4'], 4), g.thalesReste(6, 15, 5, 1), g.sansBarresPlus(2, 4, 3, 1), g.sensBarres(2, 4, 3, 1), s.total(1), s.moyenne(1),
      ]),
      partie(EX(1), ex(4), g.exerciceFactorise({ s: -1, p: 4, a: 2, b: -2, K: -3, r: 2, t: -1, y: [-1, 3], points: [1, 0.5, 0.5, 0.5, 0.5, 1] })),
      partie(`${EX(2)} : situation d'intégration`, ex(4), g.situationPlan([[2, -3], [-4, 5], [7, 9]], 500)),
    ];
  },
  '2026-2': () => {
    const s = g.serieSimple([[11, 3], [12, 4], [9, 2], [16, 1]], ['Valeur', 'Effectif'], 'On donne cette série statistique.'), r = g.repere({ A: [-4, 1], B: [-1, -3], C: [7, 3] }, [['A', 'B'], ['B', 'C']]);
    return [
      partie(I, pts(QCM, 6), [
        g.choisirDenominateur(2, 5, 2, 1), g.choisirDomaine('(x + 3)', 2, [-1, -5], '−5', ['−2 ; 5', '−3', '2 ; 5'], 2), g.choisirEncadrement(-1, 3, 2, 5, ['1/5', 1], [[-4, -1], [-1, 4], [2, 8]], 3),
        g.vecteurPoints('A', 'B', [2, -1], [-1, 4], 1, 4, [[3, -5], [1, 3], [-3, 3]]), g.coefficient(-2, [1, 3], 5, ['−2', '2/3', '−6'], 5), s.choisir([12, 10, 11], 1, 6),
      ]),
      partie(II, pts(COURT, 6), [
        g.systeme([3, 1, 5], [2, -5, 9], 1.5, [1, 'y']), g.pythagoreTextes(['P', 'N', 'M'], [`6${rt(2)}`, 72], [`2${rt(2)}`, 8], 1.5), g.differenceBarres(2, 6, 3, 3, 1.5), g.thalesInconnue(12, 8, 5, 1.5),
      ]),
      partie(EX(1), ex(4), { contexte: r.contexte('ABC'), questions: [r.placer('ABC', 1.5), r.distances(['AB', 'BC'], 1), r.orthogonaux('AB', 'BC', 1), r.milieu('A', 'C', 'I', 0.5)] }),
      partie(`${EX(2)} : situation d'intégration`, ex(4), g.situationPieces(22, 9, 100, 500, 5000)),
    ];
  },
  '2025-1': () => [
    partie('Première partie, I', 'Choisis la bonne réponse. 5 points.', [
      g.choisirDroite([2, 5], [[-4, 10, -3], [-2, -5, 1], [5, -2, 4], [-4, -1, 2]], 1),
      g.choisirDistance([-2, 5], [4, -3], ['√14', '14', '2'], 2),
      g.choisirDomaine('(3x + 1)(x + 5)', 6, [-4, 5], '5/4', ['−5/4 ; 6', '4/5 ; 6', '−5 ; −1/3'], 3),
      g.choisirConjugue(5, 2, (r, h, k) => [`${h} + ${k}${r}`, `−${h} + ${k}${r}`, `1 − ${k}${r}`], 4),
      g.choisirClasse('Voici le temps que des élèves mettent pour aller au collège.', ['Temps (min)', 'Élèves'], [[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60]], [8, 14, 5, 17, 9, 3], [1, 5, 2], 5),
    ]),
    partie('Première partie, II', 'Calcule et écris le résultat. 7 points.', [
      g.systemeConcret((T, S) => `Sur un parking de Bobo-Dioulasso, il y a x motos à 2 roues et y tricycles à 3 roues. On compte ${T} engins et ${S} roues en tout.`, 9, 6, 2, 3, ['motos', 'tricycles']),
      g.antecedentZero(2, 3, 4),
      g.hypotenuse30(7),
      g.hauteurPyramide(3, 2, 3, 6),
      g.factoriserCache(2, 5, 3, 1),
      g.angleInscrit('MNP', 146),
      g.vecteursEgaux(2, -1, 3, 5, 4),
    ]),
    partie('Deuxième partie, exercice 1', '4 points', g.exerciceTriangle([-2, 3], [4, 3], [-2, -5])),
    partie('Deuxième partie, exercice 2', '4 points', g.exerciceValeursAbsolues(1, 2)),
  ],
  '2025-2': () => {
    const s = g.serie([[0, 2], [2, 4], [4, 6], [6, 8], [8, 10]], [8, 12, 10, 6, 4], ['Temps (h)', 'Élèves']), r = g.repere({ A: [3, 5], B: [1, 1], C: [-3, 3] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]);
    return [
      partie(I, pts(QCM, 5), [
        g.enChoix('encadrements', 19, '7 &lt; x + y &lt; 13', ['9 &lt; x + y &lt; 11', '7 &lt; x + y &lt; 11', '−13 &lt; x + y &lt; −7']),
        g.choisirDeveloppe(3, 1, 4, 2, ['5x² − 2x + 1', '5x² + 6x + 1', '13x² + 14x + 1'], 2),
        g.choisirLecture(2, -1, 2, 3),
        g.enChoix('angles', 9, '67°', ['134°', '268°', '46°']),
        g.sens(`(${rt(5)} − 3)x`, `${rt(5)} − 3`, `${rt(5)} < 3, car 5 < 9`, false, 5),
      ]),
      partie(II, pts(COURT, 7), [
        g.systeme([2, -3, -13], [1, 2, 4]),
        g.tracer('droites-tracer', 1, 'g est l\'application linéaire telle que g(−2) = 3. Représente g dans un repère orthonormé, sur ta feuille (unité : 1 cm).', ['O(0 ; 0), car g est linéaire', 'A(−2 ; 3), car g(−2) = 3'], { O: [0, 0], A: [-2, 3] }, [-1.5, 0], 'Une droite linéaire passe par l\'origine.'),
        g.milieuCote(6, 'carré'),
        g.trigo({ T: ['F', 'G', 'E'], fn: 'cos', angle: 30, valeur: `${rt(3)} / 2`, donne: '10', cherche: 'FG', isole: 'FG = EG × cos G', calcul: [`FG = 10 × ${rt(3)} / 2`, `FG = 5${rt(3)} cm`], a: `{0}${rt(3)}`, v: [5] }),
        g.deja('droites-points', 17),
        g.isometrie(1, 'EFGH est un carré d\'aire 24 cm². E\'F\'G\'H\' est son image par une symétrie de centre O. Pourquoi l\'aire de E\'F\'G\'H\' est-elle 24 cm² ?', 'Une symétrie centrale garde les aires', ['Une symétrie centrale double les aires', 'Les deux carrés ont le même centre', 'O est un sommet du carré'], 6, ['C\'est une symétrie centrale', 'Elle garde les longueurs et les aires', 'C\'est une isométrie.']),
        g.deja('colineaires', 38),
      ]),
      partie(EX(1), ex(4), { contexte: `Des élèves d'une classe de 3e ont noté le temps qu'ils passent à lire en une semaine.${s.tableau}`, questions: [
        s.population('les élèves de cette classe', ['les livres de cette classe', 'les semaines'], 0.5), s.centres(1), s.cumuler(1), s.moyenne(1.5, 'Calcule le temps moyen de lecture d\'un élève, en heures, avec les centres des classes.')] }),
      partie(EX(2), ex(4), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1), r.vecteurs(['AB', 'BC'], 0.5), r.orthogonaux('AB', 'BC', 0.5, true), r.distances(['AB', 'BC', 'AC'], 0.75),
        r.nature('ABC', 'rectangle et isocèle en B', ['(AB) et (BC) sont perpendiculaires', 'AB = BC'], 0.75, 'Un angle droit, et deux côtés égaux.'), r.cosinus('ABC', 'A', 'AB', 'AC', 0.5)] }),
    ];
  },
  '2024-2': () => {
    const s = g.serie([[12, 13], [13, 14], [14, 15], [15, 16], [16, 17]], [8, 5, 12, 9, 6], ['Âge (ans)', 'Élèves']);
    return [
      partie(I, pts(QCM, 6), [
        g.choisirEncadre(-7, '<', -2, 1, '≤', 5, 1), g.choisirCarreFraction(3, ['(x + 9/4)²', '(x + 3/4)²', '(3/2 x + 1)²'], 2),
        g.isometrie(1, 'KLMN est un rectangle, KL = 7 cm et LM = 4 cm. Par une isométrie, K, L, M et N ont pour images P, Q, R et S. Quelle égalité est vraie ?', 'RS = 7 cm', ['QR = 7 cm', 'PQ = 4 cm', 'PS = 7 cm'], 3, ['C\'est une isométrie', '[RS] est l\'image de [MN], et MN = 7 cm', 'Une isométrie garde les longueurs.']),
        g.choisirRapport(['S', 'R', 'T'], ` RT = 3, RS = ${rt(7)} et ST = ${rt(2)}.`, `${rt(7)} / 3`, [`${rt(2)} / 3`, `3 / ${rt(7)}`, `3 / ${rt(2)}`], 4), g.choisirRelationFausse(5), g.choisirCondition(3, -4, 6),
      ]),
      partie(II, pts(COURT, 6), [
        g.multiplierRacine(3, 2, 5, 3, 1), g.pointRacine(5, 2, 3, 1), g.deuxDroites('parallèles', ['y = 1/3 x − 4', null, [1, 3]], [`−x + 3y + ${rt(2)} = 0`, [`3y = x − ${rt(2)}`, `y = 1/3 x − ${rt(2)} / 3`], [1, 3]]),
        g.reciproque({ TO: ['6', 36], TP: [`3${rt(3)}`, 27], OP: ['3', 9] }, 1), g.facture(900, 95, 1), g.signeRacine(7, 50, 1),
      ]),
      partie(EX(1), ex(4), { contexte: `Ce graphique donne l'âge des élèves présents à un cours de maths.${s.histogramme}`, questions: [
        g.nomDiagramme(0.5), g.caractere('l\'âge', ['le cours de maths', 'le nombre d\'élèves'], 0.5), s.total(0.5, 'Combien d\'élèves sont présents ? Appelle ce nombre x.'), s.modale(0.5), s.pourcentage(3, 1), s.moyenne(1, 'Calcule l\'âge moyen des élèves, avec les centres des classes.')] }),
      partie(EX(2), ex(4), g.exerciceDemiCercle(5)),
    ];
  },
  '2024-1': () => {
    const r = g.repere({ A: [-2, 3], B: [6, -1], C: [1, -1], E: [2, 1] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]);
    return [
      partie(I, pts(QCM, 6), [
        g.choisirDirecteur(3, -4, 5, [[3, 4], [4, -3], [-3, 4]], 1),
        g.enChoix('pythagore-reciproque', 11, `6${rt(2)} cm`, [`2${rt(6)} cm`, `6${rt(3)} cm`, `3${rt(6)} cm`]),
        g.enChoix('trigo', 12, '0,8', ['0,6', '0,75', '0,9']),
        g.choisirInequation(3, 5, 4),
        g.choisirMoyenne([7, 11, 15, 10, 13, 16], [10, 11, 14], 5),
        g.pointVecteur('w', ['H', [-3, 4]], [2, -5], 'B', 1, 6, [[5, -9], [-5, 9], [-6, -20]]),
      ]),
      partie(II, pts(COURT, 6), [
        g.developperProduit(3, 4, 2, 5, 1), g.systeme([1, -3, -7], [2, -1, 1]), g.deja('solides-longueurs', 11), g.pythagoreRacine(9, 3),
        g.sommeRacines([[[1, 1], 28], [[2, 1], 63], [[-1, 3], 252]], 7), g.deja('thales-papillon', 2),
      ]),
      partie(EX(1), ex(3), g.exerciceGenres([['Romans', 10], ['Contes', 27], ['BD', 20], ['Journaux', 15]])),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1.5), r.distances(['AB', 'AC', 'BC'], 1.5), r.nature('ABC', 'isocèle en C', ['AC = BC', 'AB est différent'], 0.75, 'Deux côtés égaux, issus de C.'), r.milieu('A', 'B', 'E', 0.5),
        r.droite('La droite (D) passe par E et elle est perpendiculaire à (AB). Trouve son équation y = ax + b.', 'E', 'AB', 'perpendiculaire', 0.75)] }),
    ];
  },
  '2023-1': () => {
    const r = g.repere({ A: [2, 3], B: [-1, 1], C: [3, -5] });
    return [
      partie(I, pts(QCM, 3), [
        g.choisirExpression('linéaire', '−7x', 'Dans −7x, a = −7', ['2x − 1', '−4x²', '3 / x'], 1),
        g.coefficient(3, [-1, 2], 4, ['3', '−3/2', '1/6'], 2),
        g.enChoix('sans-barres', 7, '17', ['1', '−17', '72']),
      ]),
      partie(II, pts(COURT, 9), [
        g.deja('denominateur', 10), g.systeme([4, 1, -5], [1, -2, -8]), g.factoriserOppose(3, 4, -1, 2), g.domaineFraction(5, 1, 4), g.vecteurPoints('M', 'P', [-4, 3], [-1.5, 8]), g.rapportTriangle(6, 10),
        g.deuxDroites('perpendiculaires', ['y = −1/3 x + 2', null, [-1, 3]], ['−3x + y − 5 = 0', 'y = 3x + 5', [3, 1]]), g.deja('angles', 11), g.trianglesThales(1, 9),
      ]),
      partie(EX(1), ex(3), g.exerciceTerrain(12, 7, 78)),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.vecteurs(['AB', 'AC', 'BC'], 1.5), r.orthogonaux('AB', 'BC', 1, true, 'les droites (AB) et (BC) sont perpendiculaires'), r.droite('Trouve l\'équation y = ax + b de la droite (AB).', 'B', 'AB', 'passe', 1),
        g.question('droites-points', 1.5, '(L) est la droite d\'équation y = −4x + 3. Les points E(a ; −5) et F(−1 ; b) sont sur (L). Trouve a et b.', 'a = {0}<br>b = {1}', [2, 7], [E('Remplace y par sa valeur', ['−5 = −4a + 3', '4a = 8, donc a = 2'], 'Pour E, on connaît y.'), E('Remplace x', ['b = −4 × (−1) + 3', 'b = 4 + 3 = 7'], 'Pour F, on connaît x.')], { bareme: g.parts(2, 0.75) })] }),
    ];
  },
  '2023-2': () => [
    partie(I, pts(QCM, 6), [
      g.enChoix('angles', 19, '42°', ['84°', '168°', '96°']),
      g.choisirExpression('affine', `${rt(3)} x − 2`, `a = ${rt(3)} et b = −2`, ['x² + 1', '4 / x', `5${rt('x')} + 2`], 2),
      g.coefficient(-5, [1, 1], -2, ['−5', '1', '2'], 3),
      g.sommeVecteurs([3, -2], [-1, -0.5], 4, [[2, 2.5], [4, -1.5], [-2, -2.5]]),
      g.choisirParalleles(5),
      g.choisirCouple('Lequel de ces couples est solution de l\'équation 2x + 5y − 1 = 0 ?', [['(3 ; −1)', '6 − 5 − 1 = 0'], ['(−2 ; −1)', '−4 − 5 − 1 = −10'], ['(1 ; 0)', '2 + 0 − 1 = 1'], ['(0 ; 5)', '0 + 25 − 1 = 24']], 1, 6),
    ]),
    partie(II, pts(COURT, 6), [
      g.ordonner([[3, 2], [-1, 3], [5, 0], [-7, 2], [4, 3], [2, 1]], 'croissantes', 1), g.systeme([1, 3, 7], [2, -3, -4]), g.deja('sans-barres', 5),
      g.deuxDroites('perpendiculaires', ['a pour coefficient directeur −4/3', null, [-4, 3]], ['a pour coefficient directeur 3/4', null, [3, 4]]),
      g.trigo({ T: ['B', 'E', 'P'], fn: 'cos', angle: 60, valeur: '1/2', donne: '14', cherche: 'BE', isole: 'BE = EP × cos E', calcul: ['BE = 14 × 1/2 = 7 cm'], a: '{0}', v: [7] }), g.deja('thales', 6),
    ]),
    partie(EX(1), ex(4), g.exerciceValeursAbsolues2(6, 2)),
    partie(EX(2), ex(4), g.exercicePolynomes(3, 2, 2, 5)),
  ],
  '2022-1': () => {
    const s = g.serie([[6, 8], [8, 10], [10, 12], [12, 14], [14, 16]], [5, 12, 18, 10, 5], ['Notes', 'Élèves']);
    return [
      partie(I, pts(QCM, 6), [
        g.choisirCroissante('f(−6) < f(2)', ['f(−3) > f(4)', 'f(7) < f(−1)', 'f(−2) ≥ f(5)'], '−6 < 2, donc f(−6) < f(2)', 1),
        g.vecteurPoints('A', 'B', [3.5, -1], [1, 1.5], 1, 2, [[2.5, -2.5], [4.5, 0.5], [-2.5, 0.5]]),
        g.trigo({ T: ['B', 'I', 'C'], fn: 'sin', valeur: '1/2', donne: '8', cherche: 'BC', isole: 'BC = IC × sin I', calcul: ['BC = 8 × 1/2 = 4 cm'], a: '4', choix: ['8', '16', '2'], graine: 3 }),
        g.choisirExpression('linéaire', `−${rt(5)} x`, `Ici, a = −${rt(5)}`, [`(${rt(2)} − 1)x + 3`, '4x²', '−2x + 1/2'], 4),
        g.enChoix('rationnelles-images', 4, '−1/6', ['1/6', '−7/6', '0']),
        g.directeurPente(-2, 5, [[-2, 5], [5, 2], [2, 5]], 6),
      ]),
      partie(II, pts(COURT, 6), [
        g.carreRacineMoins(3, 2), g.systeme([3, -1, -9], [1, -4, -14], 1, [2, 'x']), g.deja('colineaires', 30), g.deja('droites', 16),
        g.hauteurProduit(['C', 'A', 'B'], '6', `2${rt(3)}`, `4${rt(3)}`, [`CH = 6 × 2${rt(3)} / 4${rt(3)}`, 'CH = 12 / 4 = 3'], 3), g.angleDiametre(130),
      ]),
      partie(EX(1), ex(3), [g.encadrerSomme('Moussa', 2, 4, 45000, 60000)]),
      partie(EX(2), ex(5), { contexte: `Voici les notes des élèves d'une classe à une composition. L'effectif total est x.${s.tableau}`, questions: [
        s.total(1), s.histo(1.5, 'Prends 1 cm pour 2 points et 1 cm pour 2 élèves.'), s.moyenne(1.5), s.pourcentage(2, 1)] }),
    ];
  },
  '2022-2': () => {
    const notes = [5, 7, 9, 10, 8, 11, 12, 13, 14, 12, 15, 13, 9, 10, 6, 16, 14, 17, 11, 12], s = g.serie([[4, 8], [8, 12], [12, 16], [16, 20]], [3, 7, 8, 2], ['Notes', 'Élèves'], 'notes'), r = g.repere({ A: [-1, 5], B: [2, 1], C: [-2, -2] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), h = '(x − 2)² / [(x + 3)(x − 2)]';
    return [
      partie(SEULE, pts(COURT, 10), [
        g.choisirEssai('equations', 0.5, 'Le nombre −7 est solution d\'une seule de ces inéquations. Laquelle ?', [['3x + 5 < x − 4', '−16 < −11, c\'est vrai'], ['x < −7', '−7 < −7, c\'est faux'], ['2x − 1 > 3', '−15 > 3, c\'est faux'], ['4x + 2 ≥ 0', '−26 ≥ 0, c\'est faux']], 1),
        g.differenceCarres(4, 3, 1),
        g.domaine(`f est la fonction rationnelle définie par f(x) = ${h}. Pour quelles valeurs de x n'est-elle pas définie ?`, [[1, 3], [1, -2]], 1),
        g.question('rationnelles', 0.5, `f(x) = ${h}. Simplifie f(x), pour x différent de −3 et de 2.`, 'f(x) = (x + {0}) / (x + {1})', [-2, 3], [E('Barre la parenthèse commune', '(x − 2) est en haut et en bas', 'Un facteur, pas un terme.'), E('Écris la réponse', 'f(x) = (x − 2) / (x + 3)', '(x − 2)² = (x − 2)(x − 2) : il en reste une.')], { note: 'Pour « − 5 », écris −5 dans la case.' }),
        g.deja('sans-barres', 2, 1.5), g.systeme([3, -1, 9], [2, 3, -5], 1.25, [1, 'y']), g.tracerAffine(-4, 2, 0.75),
        g.reciproque({ BC: ['8', 64], AB: [`4${rt(3)}`, 48], AC: ['4', 16] }, 1.25),
        g.trigo({ T: ['H', 'T', 'S'], fn: 'sin', angle: 30, valeur: '1/2', donne: '9', cherche: 'SH', isole: 'SH = ST × sin T', calcul: ['SH = 9 × 1/2 = 4,5 cm'], a: '{0}', v: [4.5], points: 0.5 }),
        g.deja('droites', 13, 0.75), g.natureCube(6, 0.25), g.milieuCote(6, 'cube', 0.75),
      ]),
      partie(EX(1), ex(4.5), { contexte: `Voici les notes des élèves d'une classe à un devoir : ${notes.join(' ; ')}. On les range dans les classes [4 ; 8[, [8 ; 12[, [12 ; 16[ et [16 ; 20[.`, questions: [s.trier(notes, 2), s.moyenne(1.5), s.histo(1, 'Prends 1 cm pour 4 points et 1 cm pour 1 élève.')] }),
      partie(EX(2), ex(5.5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.75), r.distances(['AB', 'BC'], 1.5), r.orthogonaux('AB', 'BC', 1), r.nature('ABC', 'rectangle et isocèle en B', ['(AB) et (BC) sont perpendiculaires', 'AB = BC'], 0.5, 'Un angle droit, et deux côtés égaux.'),
        r.milieu('A', 'C', 'H', 1, 'On considère le cercle circonscrit au triangle ABC. Trouve les coordonnées de son centre H.', 'H est le milieu de l\'hypoténuse [AC]'), r.tracerCercle('ABC', 'AC', 'H', 0.25),
        g.question('droites', 0.5, 'E(0 ; y) est le point où la droite (AB) coupe l\'axe vertical. Trouve y.', 'y = {0}', [11 / 3], [E('Trouve le coefficient directeur', ['a = (1 − 5) / (2 + 1) = −4/3'], 'Changement de y divisé par changement de x.'), E('Trouve b avec le point B', ['1 = −4/3 × 2 + b', 'b = 1 + 8/3 = 11/3']), E('Conclus', 'Pour x = 0, y = b = 11/3', 'b se lit sur l\'axe vertical.')], { note: 'Tu peux écrire une fraction, par exemple −2/3.' })] }),
    ];
  },
  '2021-1': () => {
    const r = g.repere({ A: [-2, 1], B: [5, 2], C: [1, -2], I: [1.5, 1.5] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]);
    return [
      partie(I, pts(QCM, 1.5), [
        g.choisirCouple('Lequel de ces couples est solution de l\'inéquation 3x + 2y − 5 > 0 ?', [['(−1 ; 5)', '−3 + 10 − 5 = 2'], ['(1 ; 1)', '3 + 2 − 5 = 0'], ['(2 ; −2)', '6 − 4 − 5 = −3'], ['(0 ; 0)', '0 + 0 − 5 = −5']], 0.5, 1, 'inequations-couple'),
        g.trianglesThales(0.5, 2), g.choisirLineaire(-3, [1, 2], ['1/2 x', '−3x', '−3/2 x'], 0.5, 3),
      ]),
      partie(II, pts(COURT, 8.5), [
        g.factoriserCarre(2, 3),
        g.trigo({ T: ['I', 'O', 'T'], fn: 'tan', valeur: '1/4', donne: '3', cherche: 'OI', isole: 'OI = IT / tan O', calcul: ['OI = 3 × 4 = 12 cm'], a: '{0}', v: [12], points: 0.5 }),
        g.conjugueX(3, 2), g.cumulLu([[0, 5], [5, 10], [10, 15], [15, 20], [20, 25]], [0.1, 0.3, 0.7, 0.9, 1], 2, 0.5), g.abscisse(3, -1, 2, 4, -4, 0.5), g.carreParfait(5, 3),
        g.deuxDroites('parallèles', ['3x − 2y − 4 = 0', ['2y = 3x − 4', 'y = 3/2 x − 2'], [3, 2]], ['−6x + 4y + 1 = 0', ['4y = 6x − 1', 'y = 3/2 x − 1/4'], [3, 2]]),
        g.reciproque({ EO: ['4', 16], DO: ['3', 9], DE: [rt(7), 7] }, 1), g.deja('systemes-graphique', 5), g.milieuCote(8, 'cube'),
      ]),
      partie(EX(1), ex(6), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1), r.distances(['AB', 'AC', 'BC'], 1.5), r.rectanglePar('AB', 'AC', 'BC', 'C', 1), r.milieu('A', 'B', 'I', 0.5, 'On considère le cercle circonscrit au triangle ABC. Trouve les coordonnées de son centre I.', 'I est le milieu de l\'hypoténuse [AB]'),
        r.droite('(T) est la tangente à ce cercle au point C : elle est perpendiculaire à (IC). Trouve son équation y = ax + b.', 'C', 'IC', 'perpendiculaire', 1), r.tracerCercle('ABC', 'AB', 'I', 1, [-1 / 7, -13 / 7, 'C'])] }),
      partie(EX(2), ex(4), g.exerciceQuotient(3, 3, 2, 3, [1.732, 1.733], [-0.17, -0.16])),
    ];
  },
  '2021-2': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50]], [12, 25, 30, 18, 15], ['Âge', 'Visiteurs'], 'visiteurs'), r = g.repere({ E: [2, 3], F: [1, -1], G: [-3, 0], K: [-0.5, 1.5], H: [-2, 4] }, [['E', 'F'], ['F', 'G'], ['E', 'G']]);
    return [
      partie(I, pts(QCM, 5), [
        g.trigo({ T: ['N', 'M', 'P'], fn: 'sin', valeur: `${rt(3)} / 2`, donne: rt(15), unite: '', cherche: 'MP', isole: 'MP = NP / sin M', calcul: [`MP = ${rt(15)} × 2 / ${rt(3)}`, `MP = 2${rt(5)}`], a: `2${rt(5)}`, choix: [`3${rt(5)}`, `5${rt(2)}`, rt(5)], graine: 1 }),
        g.enChoix('encadrements', 5, '13 ≤ xy ≤ 42,5', ['8,5 ≤ xy ≤ 13,5', '13 ≤ xy ≤ 32,5', '17 ≤ xy ≤ 42,5']),
        g.choisirPerpendiculaire([-2, 1], 3, 'x − 3y + 5 = 0', ['y = −3x − 5', 'x + 3y − 1 = 0', 'y = 1/3 x − 2'], 3),
        g.choisirOrdonne([[-3, 3], [-4, 1], [-9, 2], [-20, 0], [1, 3], [10, 1], [-2, 0]], 'décroissantes', ['−2x³ − 9x² + 14x − 22', '−2x³ − 9x² + 6x + 22', '−4x³ − 9x² + 6x − 22'], 4),
        g.choisirAlignes([['BC', [-3, 1], 'BD', [6, -2]], ['BC', [2, 3], 'CD', [3, 2]], ['BC', [4, -1], 'BD', [1, 4]], ['BC', [2, 5], 'CD', [-2, 5]]], 5),
      ]),
      partie(II, pts(COURT, 7), [
        g.imagesPossibles(4, 2, 3, -2), g.memeArc(64), { ...s.moyenne(1.5), q: `Voici l'âge des visiteurs d'un musée de Ouagadougou pendant une semaine.${s.tableau}Calcule l'âge moyen, avec les centres des classes.` },
        g.deja('thales-reciproque', 10), g.carreMoinsRacine(4, 3, 0.5), g.hauteurProjection(12, 6), g.deja('trigo-cotes', 30),
      ]),
      partie(EX(1), ex(5), { contexte: r.contexte('EFG'), questions: [
        r.placer('EFG', 1.25), r.orthogonaux('FE', 'FG', 1.25), r.nature('EFG', 'rectangle et isocèle en F', ['(FE) et (FG) sont perpendiculaires', 'FE² = 1 + 16 = 17', 'FG² = 16 + 1 = 17'], 0.5, 'Un angle droit, et deux côtés égaux.'), r.milieu('E', 'G', 'K', 0.5), r.symetrique('F', 'K', 'H', 0.75),
        g.question('quadrilatere', 0.75, 'Montre que EFGH est un carré.', 'K est le milieu de [EG] et de {0}<br>Donc EFGH est {1}<br>En plus, l\'angle F est droit et FE = FG', ['[FH]', 'un parallélogramme'], [E('Regarde les diagonales', 'K est le milieu de [EG] et de [FH]', 'EFGH est donc un parallélogramme.', r.figure('EFGH', [['E', 'F'], ['F', 'G'], ['G', 'H'], ['E', 'H']])), E('Utilise la question d\'avant', ['L\'angle F est droit', 'FE = FG']), E('Conclus', 'EFGH est un carré', 'Angle droit et côtés égaux.')], { sel: { 0: ['[EF]', '[FG]', '[FH]'], 1: ['un parallélogramme', 'un trapèze', 'un triangle'] }, bareme: [[1, 0.5], [1, 0.25]] })] }),
      partie(EX(2), ex(3), g.exerciceBillets(280, 120, 100, 3)),
    ];
  },
  '2020-1': () => {
    const r = g.repere({ A: [-1, 1], B: [3, 2], C: [5, -2], D: [-2, 5] }, [['A', 'B'], ['A', 'D'], ['B', 'D']]);
    return [
      partie(I, pts(QCM, 5), [
        g.choisirIntervalle(-3, 4, 1), g.choisirLineaireRacine(3, 2),
        g.trigo({ T: ['Q', 'R', 'P'], fn: 'tan', valeur: rt(3), donne: '6', cherche: 'QR', isole: 'QR = PQ / tan R', calcul: [`QR = 6 / ${rt(3)} = 6${rt(3)} / 3`, `QR = 2${rt(3)} cm`], a: `2${rt(3)}`, choix: [`6${rt(3)}`, `3${rt(3)}`, '2'], graine: 3 }),
        g.multiplier([4, 1], [-1 / 4, 2], ['−1/4', '2'], 1, 4, [[-1, 2], [1, 8], [8, -1]]), g.choisirCarreRacine(2, 3, [`(4x + ${rt(3)})²`, '(2x + 3)²', `(2x² + ${rt(3)})²`], 5),
      ]),
      partie(II, pts(COURT, 5), [
        g.deja('systemes-graphique', 2), g.sens('(3 − π)x + 2', '3 − π', '3 < 3,14 et π vaut environ 3,14', false), g.reciproque({ AC: ['6', 36], AB: [rt(11), 11], BC: ['5', 25] }, 1),
        g.pointVecteur(null, ['A'], [3, -2], { nom: 'B', P: [4, 1.5] }), g.ages('Salif', 'Awa', 48, 60, 4),
      ]),
      partie(EX(1), ex(7), { contexte: r.contexte('ABCD'), questions: [
        r.placer('ABCD', 1), r.distances(['AB', 'AC', 'AD'], 1.5), r.orthogonaux('AB', 'AD', 1), r.nature('ABD', 'rectangle et isocèle en A', ['(AB) et (AD) sont perpendiculaires', 'AB = AD'], 1, 'Un angle droit, et deux côtés égaux.'),
        r.droite('La droite (L) passe par C et elle est parallèle à (BD). Trouve son équation y = ax + b.', 'C', 'BD', 'parallèle', 1), r.centreRayon('ABD', 'BD', 'I', 1), r.tracerCercle('ABD', 'BD', 'I', 0.5)] }),
      partie(EX(2), ex(3), g.exerciceRationnelle(2, 3, 4, 5, 0.5, -2)),
    ];
  },
  '2020-2': () => {
    const s = g.serie([[10, 15], [15, 20], [20, 25], [25, 30], [30, 35], [35, 40]], [2, 5, 4, 6, 2, 1], ['Hauteur (cm)', 'Plants'], 'plants'), r = g.repere({ A: [-3, 4], B: [-1, -2], C: [5, 0], I: [2, -1], M: [1, 2] }), V = g.vec;
    const [a, b] = g.sinusTable(6, 10, [[35, 0.5736], [36, 0.5878], [37, 0.6018], [38, 0.6157]], 0.5);
    return [
      partie(I, pts(QCM, 5), [
        g.enChoix('encadrements', 1, '17,5 &lt; xy &lt; 58,5', ['8,5 &lt; xy &lt; 15,5', '32,5 &lt; xy &lt; 31,5', '1,5 &lt; xy &lt; 2,5']),
        g.choisirExpression('linéaire', 'h(x) = 9x', 'Dans 9x, a = 9', ['f(x) = −3x + 4', 'g(x) = 6', 'k(x) = |2 − x| + 5x'], 2), g.choisirImageZero(-1, 6, 4, 3, ['1/2', '−2', '6'], 3),
        g.vecteurPoints('U', 'K', [8, 2], [3, 6], 1, 4, [[5, -4], [-5, -4], [11, 8]]),
        g.trigo({ T: ['E', 'D', 'F'], fn: 'sin', valeur: '1/2', donne: '10', cherche: 'EF', isole: 'EF = DF × sin D', calcul: ['EF = 10 × 1/2 = 5 cm'], a: '5', choix: ['20', '10', '2,5'], graine: 5 }),
      ]),
      partie(II, pts(COURT, 5), [
        g.sommeCarres(3, 2), g.memeArc(43), g.deja('colineaires', 9),
        g.deuxDroites('perpendiculaires', ['y = −3/4 x − 1', null, [-3, 4]], ['a pour vecteur directeur (3 ; 4)', 'a = 4 / 3 : y divisé par x', [4, 3]]), a, b,
      ]),
      partie(EX(1), ex(6), { contexte: `Le plan est muni d'un repère orthonormé d'origine O (unité : 1 cm). On donne A(−3 ; 4), B(−1 ; −2) et C(5 ; 0). (D) est la droite d'équation y = −3x + 5.`, questions: [
        r.placer('ABC', 0.5),
        g.question('droites-points', 0.5, `Le vecteur ${V('u')}(1 ; m) est un vecteur directeur de (D). Trouve m.`, 'm = {0}', [-3], [E('Lis le coefficient directeur', 'a = −3', 'C\'est le nombre devant x.'), E('Écris un vecteur directeur', '(1 ; −3), donc m = −3', 'Si x avance de 1, y change de a.')], { note: 'Si le nombre est négatif, écris le signe − dans la case.' }),
        g.tracer('droites-tracer', 0.5, 'Trace (D) dans le repère, sur ta feuille.', ['Pour x = 0, y = 5', 'Pour x = 2, y = −6 + 5 = −1'], { E: [0, 5], F: [2, -1] }, [-3, 5]),
        r.droite('La droite (L) passe par C et elle est perpendiculaire à (D). Trouve son équation y = ax + b.', 'C', [1, -3], 'perpendiculaire', 1),
        g.tracer('droites-tracer', 0.5, 'Trace (L) dans le repère, sur ta feuille.', ['C(5 ; 0) est sur (L)', 'B(−1 ; −2) : 1/3 × (−1) − 5/3 = −2'], { B: [-1, -2], C: [5, 0] }, [1 / 3, -5 / 3], 'B est aussi un point de (L).'),
        g.question('systemes-directs', 0.5, '(D) et (L) se coupent au point I. Trouve ses coordonnées.', 'I ( {0} ; {1} )', [2, -1], [E('Écris l\'équation', '−3x + 5 = 1/3 x − 5/3', 'Au point commun, les deux y sont égaux.'), E('Enlève la fraction', '−9x + 15 = x − 5', 'On multiplie les deux côtés par 3.'), E('Range et réduis', ['−10x = −20', 'x = 2']), E('Calcule y', 'y = −3 × 2 + 5 = −1')], { note: 'Si un nombre est négatif, écris le signe − dans la case.' }),
        r.distances(['AB', 'BC', 'CI'], 1.5),
        g.question('thales', 1, '(D) coupe [AC] en M, et (D) est parallèle à (AB). Calcule MI avec le théorème de Thalès.', 'MI = √{0}', [10], [E('Vérifie les conditions', ['M est sur [CA] et I est sur [CB]', '(MI) est parallèle à (AB)'], undefined, dessinThales()), E('Écris les rapports égaux', 'CI / CB = MI / AB'), E('Remplace et calcule', ['CI / CB = ' + rt(10) + ' / ' + rt(40) + ' = 1/2', 'MI = ' + rt(40) + ' / 2 = ' + rt(10)], rt(40) + ' = 2' + rt(10) + '.')])] }),
      partie(EX(2), ex(4), { contexte: `Des élèves mesurent la hauteur de 20 plants de tomate du jardin de l'école.${s.tableau}`, questions: [s.centres(1.5), s.modale(0.5), s.moyenne(1), s.histo(1, 'Prends 2 cm pour 5 cm de hauteur et 1 cm pour 1 plant.')] }),
    ];
  },
  '2019-1': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50]], [40, 50, 30, 60, 20], ['Durée (mois)', 'Piles'], 'piles'), r = g.repere({ A: [2, 1], B: [-1, -1], C: [5, -1], E: [5, 3] });
    return [
      partie(I, pts(QCM, 1.5), [
        g.choisirCouple('Un seul de ces couples est solution du système : 3x − 2y = 0 et x + y = 20. Lequel ?', [['(8 ; 12)', '24 − 24 = 0 et 8 + 12 = 20'], ['(10 ; 10)', '30 − 20 = 10'], ['(12 ; 8)', '36 − 16 = 20'], ['(5 ; 15)', '15 − 30 = −15']], 0.5, 1),
        g.droiteEtCercle(5, 4, 0.5, 2), g.choisirDansCube(0.5, 3),
      ]),
      partie(II, pts(COURT, 8.5), [
        g.equationFractions(2, -3, 5, 7, 3), g.distancePoints('M', 'P', [-1, 4], [-5, -1]), g.deja('rationnelles', 5), g.construirePartage(8, 5, 3), g.sinusRacine(3, 2, 13),
        g.isometrie(1, 'Un triangle APQ a une aire de 18 cm². A\'P\'Q\' est son image par une symétrie de centre O. Pourquoi l\'aire de A\'P\'Q\' est-elle 18 cm² ?', 'Une symétrie centrale garde les aires', ['Une symétrie centrale double les aires', 'O est le centre du triangle', 'Les deux triangles se touchent'], 6, ['C\'est une symétrie centrale', 'Elle garde les longueurs et les aires', 'C\'est une isométrie.']),
        g.sommeRacines([[[2, 1], 20], [[-3, 1], 45], [[-1, 1], 5]], 5, 0.5), g.deuxDroites('perpendiculaires', ['5x + y − 2 = 0', 'y = −5x + 2', [-5, 1]], ['y = 1/5 x + 3', null, [1, 5]]), g.lireLineaire(1, 3),
      ]),
      partie(EX(1), ex(5), { contexte: `On a mesuré la durée de vie de piles, en mois.${s.histogramme}`, questions: [s.effectifsLus(1), s.frequences(1), s.frequencesCumulees(1), s.centres(1), s.modale(0.5), s.moyenne(0.5, 'Calcule la durée de vie moyenne d\'une pile, en mois, avec les centres des classes.')] }),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.75), r.droite('Trouve l\'équation y = ax + b de la droite (AB).', 'A', 'AB', 'passe', 1, 'B'), r.surDroite('E', [2, 3], [-1, 3], 1), r.symetrique('C', 'A', 'S', 1.25, ' Place S dans le repère.'), { ...r.orthogonaux('CE', 'CB', 1), q: `Avec E${point(5, 3)}, montre que les vecteurs ${g.vec('CE')} et ${g.vec('CB')} sont orthogonaux.` }] }),
    ];
  },
  '2019-2': () => {
    const s = g.serie([[50, 55], [55, 60], [60, 65], [65, 70]], [7, 12, 8, 5], ['Masse (kg)', 'Élèves']), r = g.repere({ O: [0, 0], A: [1, 3], B: [4, 2], C: [6, -2] });
    return [
      partie(I, pts(QCM, 3.5), [
        g.choisirCouple('Lequel de ces couples est solution de l\'équation 4x − 3y − 2 = 0 ?', [['(2 ; 2)', '8 − 6 − 2 = 0'], ['(1 ; 1)', '4 − 3 − 2 = −1'], ['(0 ; 2)', '0 − 6 − 2 = −8'], ['(−1 ; 2)', '−4 − 6 − 2 = −12']], 1, 1),
        g.choisirExpression('affine', '4 − 5x', 'a = −5 et b = 4', ['5x² − 4', `4${rt('x')} + 5`, '−4 + x²'], 2, 0.5), g.coefficient(-1, [4, 1], -3, ['4', '−1/4', '−1'], 3),
        g.trigo({ T: ['F', 'E', 'G'], fn: 'cos', valeur: `${rt(2)} / 2`, donne: rt(14), unite: '', cherche: 'EF', isole: 'EF = EG × cos E', calcul: [`EF = ${rt(14)} × ${rt(2)} / 2 = ${rt(28)} / 2`, `EF = 2${rt(7)} / 2 = ${rt(7)}`], a: rt(7), choix: ['14', `2${rt(7)}`, `7${rt(2)}`], graine: 4 }),
      ]),
      partie(II, pts(COURT, 6.5), [
        g.ordonner([[-4, 1], [7, 3], [9, 0], [-2, 2]], 'décroissantes', 0.5), g.conjugueNombre(5, 3, 0.5), g.systeme([3, 1, 7], [1, -2, 7]), g.tracerAffine(-3, 4, 1), g.deja('sans-barres', 4),
        g.isometrie(0.5, 'A, B et C sont trois points alignés. A\', B\' et C\' sont leurs images par une symétrie centrale. Pourquoi A\', B\' et C\' sont-ils alignés ?', 'L\'image d\'une droite est une droite', ['L\'image d\'une droite est un cercle', 'A\' est le milieu de [B\'C\']', 'Les six points sont confondus'], 6, ['C\'est une symétrie centrale', 'Elle change une droite en droite', 'C\'est une isométrie.']),
        g.sommeVecteurs([3, -0.5], [-4, 2.5]), { ...s.histo(1, 'Prends 1 cm pour 5 kg, en partant de 50, et 1 cm pour 1 élève.'), q: `Voici la masse de 32 élèves.${s.tableau}Construis l'histogramme des effectifs, sur ta feuille. Prends 1 cm pour 5 kg, en partant de 50, et 1 cm pour 1 élève.` },
      ]),
      partie(EX(1), ex(6), { contexte: r.contexte('ABC', ' O est l\'origine du repère.'), questions: [
        r.placer('ABC', 0.75), r.vecteurs(['AB', 'OC'], 1), r.colineaires('AB', 'OC', 1, '(AB) et (OC) sont parallèles'), r.orthogonaux('AO', 'OC', 1),
        g.question('quadrilatere', 0.75, 'Quelle est la nature exacte du quadrilatère OABC ?', 'OABC est {0}', ['un trapèze rectangle'], [E('Utilise la question d\'avant', ['(AB) et (OC) sont parallèles', '(AO) et (OC) sont perpendiculaires']), E('Conclus', 'OABC est un trapèze rectangle', 'AB et OC n\'ont pas la même longueur.', r.figure('OABC', [['O', 'A'], ['A', 'B'], ['B', 'C'], ['O', 'C']]))], { sel: { 0: ['un carré', 'un losange', 'un rectangle', 'un trapèze rectangle'] } }),
        g.question('droites-points', 0.5, '(D) est la droite d\'équation 2x + y − 10 = 0. Trouve x pour y = 4.', 'x = {0}', [3], [E('Remplace y par sa valeur', '2x + 4 − 10 = 0'), E('Divise et réponds', ['2x = 6', 'x = 3'])]),
        g.question('droites-points', 0.5, '(D) est la droite d\'équation 2x + y − 10 = 0. Trouve y pour x = 6.', 'y = {0}', [-2], [E('Remplace x', '12 + y − 10 = 0'), E('Range et réduis', 'y = 10 − 12 = −2')], { note: 'Si le nombre est négatif, écris le signe − dans la case.' }),
        g.tracer('droites-tracer', 0.5, 'Construis la droite (D) dans le repère, sur ta feuille.', ['E(3 ; 4)', 'C(6 ; −2)'], { E: [3, 4], C: [6, -2] }, [-2, 10], 'Les deux questions d\'avant les donnent.')] }),
      partie(EX(2), ex(4), g.exerciceCercle(15, 9, [[52, 0.6157], [53, 0.6018], [54, 0.5878], [55, 0.5736]])),
    ];
  },
  '2018-1': () => {
    const c = [[6, 8], [8, 10], [10, 12], [12, 14], [14, 16], [16, 18]], l = [10, 30, 25, 15, 12, 8], s = g.serie(c, l, ['Heure', 'Malades (%)']), r = g.repere({ A: [4, 1], B: [1, 3], C: [-1, 0] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), t = `Un centre de santé note l'heure d'arrivée des malades, en pourcentage.${s.tableau}`;
    return [
      partie(I, pts(QCM, 5), [
        g.choisirCouple('Lequel de ces couples est solution de l\'inéquation 2x − y − 5 &lt; 0 ?', [['(1 ; 2)', '2 − 2 − 5 = −5'], ['(4 ; 1)', '8 − 1 − 5 = 2'], ['(3 ; 0)', '6 − 0 − 5 = 1'], ['(2 ; −4)', '4 + 4 − 5 = 3']], 1, 1, 'inequations-couple'),
        g.choisirCarreDemi(5, 2), g.choisirTangente(['R', 'S', 'T'], 12, 5, 13, 3), g.choisirPente(3, 4), g.choisirSablier(4.5, 9, 6, [2, 4, 13.5], 5),
      ]),
      partie(II, pts(COURT, 7), [
        g.representer([[']−2 ; 3[', [[-2, 'vide'], [3, 'vide']], [-2, 3]], [']−∞ ; −1]', [[-1, 'plein']], [-Infinity, -1]]], 1), g.systeme([3, -1, 7], [2, 3, 1], 1.5),
        { ...g.vecteurPoints('A', 'B', [3, -2], [-1, 4], 1), q: `Dans un repère, on donne A(3 ; −2) et B(−1 ; 4). Calcule les coordonnées du vecteur ${g.vec('AB')}, un vecteur directeur de la droite (AB).` },
        g.cumulerPourcent(c, l, 1.5, t), { ...s.modale(0.5), q: `${t}Quelle est la classe modale ?` }, g.deja('thales-reciproque', 5, 1.5),
      ]),
      partie(EX(1), ex(4.5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.5), r.distances(['AB', 'BC', 'AC'], 0.75), r.nature('ABC', 'rectangle et isocèle en B', ['AB = BC', 'AC² = AB² + BC², car 26 = 13 + 13'], 0.5, 'Deux côtés égaux, et un angle droit entre eux.'), g.imageTranslation('D', ['C', [-1, 0]], ['B', [1, 3]], ['A', [4, 1]], 0.5),
        r.droite('Trouve l\'équation y = ax + b de la droite (BC).', 'B', 'BC', 'passe', 0.75), r.droite('La droite (L) passe par A et elle est parallèle à (BC). Trouve son équation y = ax + b.', 'A', 'BC', 'parallèle', 0.5), g.bande([[-3, 2, -3, '≤'], [-3, 2, 10, '≥']], '3/2', 1.5, -5, ['(BC)', '(L)'], 1)] }),
      partie(EX(2), ex(3.5), g.exerciceFactorise({ s: 1, p: 2, a: -4, b: 1, K: -1, r: 2, t: -5, y: [4, 1], points: [1, 0.5, 0.5, 0.5, 1] })),
    ];
  },
  '2018-2': () => {
    const s = g.serieSimple([[6, 2], [9, 1], [10, 3], [12, 2], [15, 2]], ['Âge (ans)', 'Cousins'], 'Awa a noté l\'âge de ses cousins.'), r = g.repere({ A: [3, 1], B: [-1, 3], C: [1, 7], K: [2, 4], D: [5, 5] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), hyp = `4${rt(3)}`, cote = `3${rt(3)}`;
    return [
      partie(SEULE, pts(COURT, 12), [
        g.vecteursEgaux(2, 4, 3, -2, -5), g.denominateurRacine(2, 3, 1), g.pythagoreTextes(['A', 'B', 'I'], [hyp, 48], [cote, 27], 1), g.sinusTextes(['A', 'B', 'I'], hyp, cote, [3, 4], 0.5), g.lineaireFraction([3, 4], 6, 1), g.combinaisonIJ([3, -4], [-1, 2], 1),
        g.inequationDeux(8, 1, 3, 5, 2, 1), g.deja('orthogonaux', 24, 0.5), g.choisirFois(-3, -1, 3, [[-9, -3], [1, 3], [-3, -1]], 0.5, 9), g.developperDeux(3, 2, 4, 1), g.sansBarres(3, 9), s.moyenne(1, 'Calcule l\'âge moyen de ses cousins.'), g.natureDansPave(0.5), g.longueurDansPave(12, 10, 1),
      ]),
      partie(EX(1), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.5), r.distances(['AB', 'BC', 'AC'], 0.75), r.nature('ABC', 'rectangle et isocèle en B', ['AB = BC', 'AC² = AB² + BC², car 40 = 20 + 20'], 0.75, 'Deux côtés égaux, et un angle droit entre eux.'), r.milieu('A', 'C', 'K', 0.5),
        { ...r.rayon('AC', 0.5), q: 'Le cercle de diamètre [AC] est circonscrit au triangle ABC. Calcule son rayon.' }, r.symetrique('B', 'K', 'D', 0.5, ' K est le milieu de [AC].'), g.surCercle('D', 'K', [5, 5], [2, 4], 0.75), g.natureCarre('ABCD', 'K', 0.75)] }),
      partie(EX(2), ex(3), g.exerciceBillets(140, 80, 250, 2)),
    ];
  },
  '2017-1': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60]], [60, 50, 30, 24, 20, 16], ['Âge (ans)', 'Personnes']), r = g.repere({ E: [-1, -1], F: [-2, 2], G: [5, 1] }, [['E', 'F'], ['E', 'G'], ['F', 'G']]);
    return [
      partie(SEULE, pts(COURT, 10), [
        g.ordonner([[-6, 2], [2, 3], [4, 0], [-5, 1]], 'décroissantes', 0.5), g.sansBarres(4, 8), g.memeArc(38),
        g.trigo({ T: ['F', 'E', 'G'], fn: 'sin', valeur: `${rt(3)} / 2`, donne: '6', cherche: 'FG', isole: 'FG = EG × sin E', calcul: [`FG = 6 × ${rt(3)} / 2 = 3${rt(3)} cm`], a: `{0}${rt(3)}`, v: [3] }),
        g.deja('affines', 4, 1.5, { note: 'Si un nombre est négatif, écris le signe − dans la case.' }), g.hauteurProduit(['U', 'P', 'C'], '9', '12', '15', ['UH = 9 × 12 / 15', 'UH = 108 / 15 = 7,2'], 7.2),
        { ...s.frequences(1.5, true), q: `Un centre de santé a noté l'âge des personnes vaccinées pendant une semaine.${s.tableau}Calcule la fréquence de chaque classe, en pourcentage.` },
        g.deja('rationnelles', 8, 1.5),
        g.isometrie(1, `ABC est un triangle rectangle en B. Par la translation de vecteur ${g.vec('AC')}, A, B et C ont pour images C, D et E. Pourquoi l'angle CDE mesure-t-il 90° ?`, 'Une translation garde les angles', ['D est le milieu de [CE]', 'Une translation double les angles', 'CDE est un triangle équilatéral'], 9, ['C\'est une translation', 'Elle garde les longueurs et les angles', 'L\'angle CDE est l\'image de l\'angle ABC.']),
      ]),
      partie(EX(1), ex(5), g.exerciceTarifs(500, 300, 3000, [5, 10, 20, 30])),
      partie(EX(2), ex(5), { contexte: r.contexte('EFG'), questions: [
        r.placer('EFG', 1), r.orthogonaux('EF', 'EG', 1, false, 'les droites (EF) et (EG) sont perpendiculaires'), r.milieu('F', 'G', 'M', 0.5),
        g.question('cercle', 0.5, 'On considère le cercle circonscrit au triangle EFG. Pourquoi M est-il son centre ?', 'M est le milieu de {0}', ['l\'hypoténuse'], [E('Rappelle-toi la règle', 'EFG est rectangle en E', 'Le centre est au milieu de l\'hypoténuse.'), E('Conclus', 'M est le milieu de l\'hypoténuse [FG]')], { sel: { 0: ['l\'hypoténuse', 'la hauteur', 'un petit côté'] } }),
        r.rayon('FG', 0.5), r.droite('La droite (D) passe par F et elle est perpendiculaire à (FG). Trouve son équation y = ax + b.', 'F', 'FG', 'perpendiculaire', 1),
        g.question('tangente', 0.5, 'Que représente la droite (D) pour ce cercle ?', '(D) est {0} en F', ['la tangente'], [E('Rappelle-toi la règle', '[MF] est un rayon, et (D) est perpendiculaire à (MF)'), E('Conclus', '(D) est la tangente au cercle en F', 'Elle touche le cercle en un seul point.')], { sel: { 0: ['la tangente', 'une sécante', 'un diamètre'] } })] }),
    ];
  },
  '2017-2': () => [
    partie(SEULE, pts(COURT, 10), [
      g.tracerVecteur([-2, 1], [3, 2]), g.carreParfait(3, 2), g.factoriserSuite(3, 2, 4, 2), g.pointVecteur(null, ['A', [-4, -1]], [3, 5], 'B'),
      g.intervalle(null, [3, false], 0.5), g.intervalle([-4, true], [1, false], 0.5), g.intervalle([-2, true], [5, true], 0.5), g.multiplier([3, 2], [6, -2 / 3], ['6', '−2/3'], 0.5), g.deja('systemes-graphique', 1, 1.5), g.lineaire(3, -12, 1),
      g.choisirCouple('Lequel de ces couples est solution de l\'inéquation x + 3y − 2 < 1 ?'.replace('<', '&lt;'), [['(1 ; −1)', '1 − 3 − 2 = −4'], ['(0 ; 2)', '0 + 6 − 2 = 4'], ['(4 ; 1)', '4 + 3 − 2 = 5'], ['(3 ; 0)', '3 + 0 − 2 = 1']], 0.5, 8, 'inequations-couple'),
      g.deuxDroites('parallèles', ['y = −3x + 2', null, [-3, 1]], ['6x + 2y − 7 = 0', ['2y = −6x + 7', 'y = −3x + 7/2'], [-3, 1]]),
    ]),
    partie(EX(1), ex(4), g.exerciceMorceaux([[2, 2], [-1, 5], [1, -3]], [1, 4], [-1, 6], [-1, 6], 2, [0, 3, 5])),
    partie(EX(2), ex(4), g.exerciceAngle30(4)),
    partie(EX(3), ex(2), g.exerciceReunion(35, 15, 5, 2)),
  ],
};
// Les 10 sujets mélangés, au format de 2026 : 6 questions à choix, 6 points de calcul, puis deux exercices (8 points).
// Chaque ligne : questions à choix, questions à calculer (« sujet:numéro de la question »), exercices (« sujet:rang de l'exercice »).
// Une question ne sert que dans un seul sujet mélangé.
const MELANGES = [
  ['2025-2:2 2019-2:1 2024-1:5 2024-2:6 2019-2:3 2024-2:4', '2017-1:2 2023-1:7 2017-2:10 2018-2:3 2017-1:4 2023-1:11', '2025-1:1 2026-2:2'],
  ['2025-2:1 2023-2:2 2025-1:5 2021-2:5 2018-1:3 2026-1:3', '2019-1:10 2023-2:8 2022-2:3 2019-1:11 2026-2:8 2021-1:13', '2024-1:2 2020-1:2'],
  ['2021-2:4 2018-1:1 2022-1:5 2020-2:2 2023-1:2 2021-2:1', '2019-2:9 2026-1:12 2017-2:4 2017-1:6 2023-1:9 2020-2:7', '2025-2:2 2023-2:1'],
  ['2026-2:1 2024-2:1 2022-1:4 2023-2:5 2024-1:1 2017-1:9', '2026-2:7 2021-1:7 2020-1:8 2020-2:11 2023-2:12 2018-1:11', '2023-1:2 2021-2:2'],
  ['2018-1:2 2026-1:4 2024-1:4 2024-1:6 2023-1:12 2019-1:9', '2017-1:8 2018-2:5 2017-1:7 2021-1:8 2022-1:11 2021-1:5', '2026-2:1 2020-2:2'],
  ['2020-2:1 2026-2:2 2022-1:1 2026-1:1 2025-1:1 2025-2:11', '2019-2:6 2025-2:6 2018-1:9 2024-1:10 2019-1:8 2026-1:8', '2021-2:1 2023-1:1'],
  ['2026-2:3 2023-1:1 2026-2:4 2018-1:4 2020-2:5 2024-2:3', '2019-2:5 2021-1:4 2020-1:6 2021-2:8 2024-2:10 2021-2:9', '2019-1:2 2024-1:1'],
  ['2024-2:2 2025-2:3 2025-1:2 2026-1:6 2024-1:2 2018-1:5', '2018-1:6 2021-1:12 2019-1:6 2019-2:12 2023-2:11 2021-2:7', '2018-2:1 2022-1:1'],
  ['2020-1:5 2023-1:3 2023-2:4 2022-1:6 2019-2:4 2023-2:1', '2019-1:4 2021-2:6 2025-2:7 2018-2:12 2026-1:7 2019-1:7', '2024-2:2 2017-2:1'],
  ['2025-1:4 2020-2:3 2020-1:2 2026-2:6 2020-1:4 2022-1:3', '2017-2:7 2022-1:8 2023-1:10 2021-1:11 2026-2:10 2024-1:9', '2023-2:2 2026-1:2'],
];
const FORMAT_2026 = { qcm: pts(QCM, 6), court: pts(COURT, 6) };
MELANGES.forEach(([qcm, court, exos], n) => {
  const lire = (l, trouver) => l.split(' ').map((c) => { const [id, k] = c.split(':'); return trouver(SUJETS[id], k - 1, id); });
  const question = (parties, k, source) => ({ ...parties.flatMap((p) => p.questions)[k], source });
  const exercice = (parties, k, source) => { const p = parties.filter((x) => x.titre.startsWith('Deuxième'))[k]; return { ...p, questions: p.questions.map((x) => ({ ...x, source })) }; };
  SOURCES[`melange-${n + 1}`] = () => [partie(I, FORMAT_2026.qcm, lire(qcm, question)), partie(II, FORMAT_2026.court, lire(court, question)),
    ...lire(exos, exercice).map((p, i) => ({ ...p, titre: EX(i + 1) + (p.titre.split(' : ')[1] ? ` : ${p.titre.split(' : ')[1]}` : '') }))];
});

KODAEXAM.forEach((creer, n) => { SOURCES[`kodaexam-${n + 1}`] = () => { const [qcm, court, exercice, situation] = creer(); return [partie(I, FORMAT_2026.qcm, qcm), partie(II, FORMAT_2026.court, court), partie(EX(1), ex(4), exercice), partie(`${EX(2)} : situation d'intégration`, ex(4), situation)]; }; });

// La bonne réponse d'une question à choix ne doit pas être toujours à la même place : on la place ici, autant de fois à chaque rang.
const PLACES = ['1302', '2031', '0213', '3120', '1023', '2310', '0132', '3201'];
function placer(id, parties) {
  const n = EXAMENS.findIndex((x) => x.id === id); let j = 0;
  return parties.map((p) => ({ ...p, questions: p.questions.map((x) => {
    if (!x.qcm) return x;
    const l = x.sel[0].filter((o) => o !== x.v[0]); l.splice(+PLACES[(n + 3 * Math.floor(j / 4)) % 8][j++ % 4], 0, x.v[0]);
    return { ...x, sel: { 0: l } };
  }) }));
}
export const SUJETS = {};
for (const [id, creer] of Object.entries(SOURCES)) { let l; Object.defineProperty(SUJETS, id, { enumerable: true, get: () => (l ??= placer(id, creer())) }); }

const questions = (id) => SUJETS[id].flatMap(({ contexte, questions: l }, groupe) => l.map((x) => ({ ...x, contexte, groupe })));
export const composerSujet = (id) => questions(id).map((x, k) => ({ id: x.chapitre, graine: `a:${id}:${k}`, groupe: x.groupe }));
// Une question d'un sujet : « a:2025-1:rang ». Une question à tracer n'a pas de case à remplir.
export function relireSujet(id, rang) {
  const { contexte, ...x } = questions(id)[rang], ex = x.trace ? { a: '', v: [], ...x } : x;
  return contexte ? { ...ex, contexte, question: x.q, q: `<p>${contexte}</p><p>${x.q}</p>` } : ex;
}
