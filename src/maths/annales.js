// Les 20 sujets de maths des années passées, de 2017 à 2026 : 1er et 2nd tour.
// Les nombres, les lettres, l'ordre des questions et des choix, les points et les réponses sont ceux du vrai sujet. Les phrases et les corrections sont les nôtres.
// À faire relire par le professeur de maths.
import * as g1 from './gabarits.js';
import * as g2 from './gabarits2.js';
import * as g3 from './gabarits3.js';
import * as g4 from './gabarits4.js';
import * as g5 from './gabarits5.js';
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { point, rt } from './outils.js';

const g = { ...g1, ...g2, ...g3, ...g4, ...g5 }, { abcd, avec, renommer } = g, V = g.vec;
const NEG = 'Si un nombre est négatif, écris le signe − dans la case.', FRAC = 'Tu peux écrire une fraction, par exemple −2/3.';
const fig = (svg) => svg.replace('fig e-dessin', 'fig');

// Le barème de ces deux sujets n'est pas écrit sur les feuilles retrouvées : la répartition des points est la nôtre.
export const POINTS_CHOISIS = ['2018-1', '2018-2'];

export const partie = (titre, sous, x) => (Array.isArray(x) ? { titre, sous, questions: x } : { titre, sous, ...x });
export const QCM = 'Choisis la bonne réponse.', COURT = 'Calcule et écris le résultat.', I = 'Première partie, I', II = 'Première partie, II', EX = (n) => `Deuxième partie, exercice ${n}`;
const SEULE = 'Première partie';
export const pts = (t, n) => `${t} ${String(n).replace('.', ',')} points.`, ex = (n) => `${String(n).replace('.', ',')} points`;

// Un système dont la solution est une fraction : les étapes sont écrites à la main.
const systeme = (eq, methode, v, points, s) => g.question('systemes-directs', points, `Résous ce système par ${methode} :<br>${eq[0]}<br>${eq[1]}`, 'x = {0}<br>y = {1}', v, s, { note: `${NEG} ${FRAC}`, bareme: g.parts(2, points / 2) });

// Sur deux feuilles, deux choix sont justes : on le dit à l'élève, et on accepte les deux.
const DEUX = (x) => avec(x, { 'Les autres n\'ont pas cette forme.': 'La vraie feuille a deux bonnes réponses.' });

const ANNALES = {
  '2026-1': () => {
    const s = g.serieSimple([[9, 5], [11, 12], [12, 7], [15, 6]], ['Note', 'Élèves'], 'Voici les notes d\'une classe de 3e à un devoir de maths.');
    return [
      partie(I, pts(QCM, 6), [
        abcd(g.choisirVecteursEgaux(2, 4, 2, [6, 2], 1), 'x = 1 et y = −1', 'x = 0 et y = 1', 'x = 1 et y = 0', 'x = 0 et y = −1'),
        { ...abcd(g.aChoix('droites-points', 1, 2, 'Quel vecteur est un vecteur directeur de la droite d\'équation x + 2y + 3 = 0 ?', [point(2, -1)], [
          E('Rappelle-toi la règle', ['ax + by + c = 0', 'vecteur directeur : (−b ; a)']), E('Lis les deux nombres', 'a = 1 et b = 2'), E('Écris la réponse', ['(−b ; a) = (−2 ; 1)', '(2 ; −1) = −1 × (−2 ; 1)'], 'b) et c) sont justes : la feuille a deux bonnes réponses.')]), point(2, 1), point(2, -1), point(-2, 1), point(1, -2)), aussi: [point(-2, 1)] },
        abcd(g.choisirRapport(['A', 'B', 'C'], '', 'AB / BC', [], 3), 'AB / BC', 'BC / AB', 'BC / AC', 'AB / AC'),
        abcd(g.choisirEncadre(-2, '<', -1, 0, '≤', 5, 4), 'E = ]−2 ; 5]', 'E = ]2 ; 5]', 'E = ]−5 ; 2]', 'E = [−5 ; 2['),
        abcd(g.choisirExpression('linéaire', `i(x) = −(${rt(2)} / 2) x`, `Ici a = −${rt(2)} / 2`, [], 5), 'f(x) = 1 / x', 'g(x) = 1 − x', `h(x) = ${rt(3)} x²`, `i(x) = −(${rt(2)} / 2) x`),
        abcd(avec(g.choisirCouple('Lequel de ces points est sur la droite d\'équation 2x + 3y − 1 = 0 ?', [['C(−1 ; 1)', '−2 + 3 − 1 = 0'], ['A(0 ; 3)', '0 + 9 − 1 = 8'], ['B(2 ; 3)', '4 + 9 − 1 = 12'], ['D(−0,5 ; 0)', '−1 + 0 − 1 = −2']], 1, 6, 'droites-points'), { '−0,5': '−1/2' }), 'A(0 ; 3)', 'B(2 ; 3)', 'C(−1 ; 1)', 'D(−1/2 ; 0)'),
      ]),
      partie(II, pts(COURT, 6), [
        g.hauteurProduit(['A', 'B', 'C'], `2${rt(3)}`, '6', `4${rt(3)}`, [`AH = 2${rt(3)} × 6 / 4${rt(3)}`, 'AH = 12 / 4 = 3'], 3), renommer(g.thalesReste(3, 10, 4, 1), { A: 'M', M: 'R', N: 'S', B: 'P', C: 'Q' }),
        g.sansBarresReste([-2, 1], [0, 2], 1, '1 − 2x'), g.sensSansBarres([-2, 1], [0, 2], 1, '1 − 2x'), s.total(1), s.moyenne(1),
      ]),
      partie(EX(1), ex(4), g.exerciceFactorise({ s: -1, p: 3, a: 2, b: 1, K: -2, r: 3, t: 1, y: [1, 2], points: [1, 0.5, 0.5, 0.5, 0.5, 1] })),
      partie(`${EX(2)} : situation d'intégration`, ex(4), g.situationPlan([[0, 4], [-6, -4], [5, -8]], 1000)),
    ];
  },
  '2026-2': () => {
    const s = g.serieSimple([[13, 3], [14, 4], [10, 2], [15, 1]], ['Valeur', 'Effectif'], 'On donne cette série statistique.'), r = g.repere({ A: [-5, 2], B: [3, -2], C: [6, 4] }, [['A', 'B'], ['B', 'C']]), R = rt(3);
    return [
      partie(I, pts(QCM, 6), [
        abcd(g.aChoix('denominateur', 1, 1, `A = 3 / (2 − ${R}). Lequel de ces nombres est égal à A ?`, [`6 + 3${R}`], [
          E('Trouve l\'expression conjuguée', `2 + ${R}`, 'On change le signe du milieu, en bas.'), E('Multiplie en haut et en bas', [`En haut : 3(2 + ${R}) = 6 + 3${R}`, `En bas : (2 − ${R})(2 + ${R})`], 'Le quotient ne change pas.'), E('Calcule en bas', `2² − (${R})² = 4 − 3 = 1`, '(A − B)(A + B) = A² − B².'), E('Écris la réponse', `A = 6 + 3${R}`, 'Diviser par 1 ne change rien.')]), `6 + 3${R}`, `6 − 3${R}`, `−6 + 3${R}`, `−6 − 3${R}`),
        abcd(avec(g.choisirDomaine('(x + 4)', -1, [-1, 7], '7', [], 2), { 'ℝ \\ {7 ; −1}': 'ℝ \\ {−1 ; 7}', '(x + 1)(−x + 7)': '(−x + 7)(x + 1)' }), 'ℝ \\ {1 ; 7}', 'ℝ \\ {−4}', 'ℝ \\ {−1 ; 7}', 'ℝ \\ {−1 ; −7}'),
        abcd(avec(g.choisirEncadrement(-0.5, -1, 2, 4, ['1/2', 2], [], 3), { '−0,5': '−1/2', '0,5': '1/2', '−1,5': '−3/2' }), '−3/2 &lt; y &lt; −1/2', '−1/2 &lt; y &lt; 1/2', '−1/2 &lt; y &lt; 3/2', '−3/2 &lt; y &lt; 1/2'),
        abcd(g.vecteurPoints('A', 'B', [-1, 2], [3, 1], 1, 4, []), point(2, -1), point(2, 1), point(4, -1), point(-4, 1)),
        abcd(g.aChoix('droites', 1, 1, 'Quel est le coefficient directeur de la droite d\'équation −3/2 x + 1/2 y − 7/2 = 0 ?', ['3'], [E('Enlève la fraction', '−3x + y − 7 = 0', 'On multiplie toute la ligne par 2.'), E('Garde les y à gauche', 'y = 3x + 7', 'Qui change de côté change de signe.'), E('Lis le coefficient directeur', 'C\'est 3', 'Le nombre devant x.')]), '−3/2', '3', '−2/3', '1/2'),
        abcd(s.choisir([], 1, 6), '12', '14', '10', '13'),
      ]),
      partie(II, pts(COURT, 6), [
        systeme(['2x + y = 3', '3x − 3y = −8'], 'substitution', [1 / 9, 25 / 9], 1.5, [E('Exprime y avec x', 'y = −2x + 3', 'Il n\'y a pas de nombre devant y : c\'est facile.'), E('Remplace y dans l\'autre équation', '3x − 3(−2x + 3) = −8', 'Il ne reste que x à trouver.'), E('Développe et réduis', ['3x + 6x − 9 = −8', '9x = 1']), E('Trouve x', 'x = 1/9'), E('Trouve y', ['y = −2 × 1/9 + 3', 'y = −2/9 + 27/9 = 25/9'], '3 = 27/9.'), E('Écris le couple solution', '(1/9 ; 25/9)', 'D\'abord x, ensuite y.')]),
        g.pythagoreTextes(['P', 'N', 'M'], [`3${rt(5)}`, 45], [`2${rt(5)}`, 20], 1.5), avec(g.differenceBarres(3, 10, 5, 4, 1.5), { '0,8': '4/5' }), g.thalesInconnue(10, 4, 3, 1.5),
      ]),
      partie(EX(1), ex(4), { contexte: r.contexte('ABC'), questions: [r.placer('ABC', 1.5), r.distances(['AB', 'BC'], 1), r.orthogonaux('AB', 'BC', 1), r.milieu('A', 'C', 'I', 0.5)] }),
      partie(`${EX(2)} : situation d'intégration`, ex(4), g.situationPieces(11, 21, 100, 250, 5000)),
    ];
  },
  '2025-1': () => [
    partie(I, pts(QCM, 5), [
      g.dansLOrdre(g.choisirDroite([3, 2], [[-6, 4, -3], [-3, -2, 1], [-6, -1, 2], '2/3 x − y + 3/2 = 0'], 1), [1, 2, 0, 3]),
      g.dansLOrdre(g.choisirDistance([3, -1], [-1, 2], ['√5', '4', '√7'], 2), [0, 1, 2, 3]),
      g.dansLOrdre(g.choisirDomaine('(2x + 3)(2 + x)', 4, [-2, 3], '3/2', ['4 ; 2/3', '−3/2 ; 4', '4 ; −2/3'], 3, 'q'), [1, 2, 0, 3]),
      g.dansLOrdre(g.choisirConjugue(3, 1, (r) => [`−2 − ${r}`, `−2 + ${r}`, `2 + ${r}`], 4), [1, 2, 3, 0]),
      g.dansLOrdre(g.choisirClasse('Voici l\'âge des malades reçus dans un CSPS en une journée.', ['Âge (ans)', 'Malades'], [[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60]], [12, 2, 6, 7, 9, 11], [2, 4, 5], 5), [1, 2, 0, 3]),
    ]),
    partie(II, pts(COURT, 7), [
      g.systemeConcret((T, S) => `Un chasseur a pris x lièvres et y perdrix. Il compte ${T} têtes et ${S} pattes en tout.`, 3, 7, 4, 2, ['lièvres', 'perdrix'], 'Un lièvre a 4 pattes, une perdrix en a 2.'),
      g.antecedentZero(1, 2, 2),
      g.hypotenuse30(5, ['A', 'B', 'C']),
      g.hauteurPyramide(2, 2, 6, 2, 'I'),
      g.factoriserCache(3, 1, 5, 3, 4, '3 + 5x'),
      g.angleInscrit('CBD', 110),
      g.vecteursEgaux(-1, 1, 1, 3, -6),
    ]),
    partie(EX(1), ex(4), g.exerciceTriangle([3, 4], [3, 0], [1, 4])),
    partie(EX(2), ex(4), g.exerciceValeursAbsoluesZero(2, [-2, 0, 4, 5])),
  ],
  '2025-2': () => {
    const s = g.serie([[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], [12, 5, 6, 3, 4], ['Temps (h)', 'Élèves'], 'élèves', true), r = g.repere({ A: [1, 4], B: [0, 1], C: [-3, 2] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]);
    return [
      partie(I, pts(QCM, 5), [
        abcd(g.choisirEncadrer('+', [-0.5, 2.1], [3.5, 3.6], '<', ['x', 'y']), '4 &lt; x + y &lt; 5,7', '3 &lt; x + y &lt; 5,7', '3 &lt; x + y &lt; 4', '−5,7 &lt; x + y &lt; −3'),
        abcd(g.choisirDeveloppe(2, 3, 2, 1, [], 2), '2x² + 2x − 9', '2x² + 10x + 9', '2x² + 14x + 9', '2x² − 2x − 9'),
        abcd(avec(g.choisirLecture(1, -0.5, 2, 3), { '1,5': '3/2' }), ']2 ; +∞[', ']−∞ ; 2]', ']−∞ ; 2[', '[2 ; +∞['),
        abcd(g.choisirInscrit('PQR', 75), '150°', '25°', '105°', '37,5°'),
        abcd(g.sens(`(${rt(3)} − 2)x`, `${rt(3)} − 2`, `${rt(3)} < 2, car 3 < 4`, false, 5), 'f est croissante', 'f est décroissante', 'f est constante', 'f n\'est ni croissante, ni décroissante'),
      ]),
      partie(II, pts(COURT, 7), [
        g.systeme([3, -2, -12], [1, 4, 10]),
        g.tracer('droites-tracer', 1, 'g est l\'application linéaire telle que g(−1) = 3/2. Représente g dans un repère orthonormé, sur ta feuille (unité : 1 cm). (Sur la feuille que nous avons, le nombre du haut de la fraction est effacé : nous avons pris 3.)', ['O(0 ; 0), car g est linéaire', 'A(−2 ; 3), car g(−2) = 2 × 3/2 = 3'], { O: [0, 0], A: [-2, 3] }, [-1.5, 0], 'Une droite linéaire passe par l\'origine.'),
        g.milieuCote(4, 'carré'),
        g.trigo({ T: ['F', 'G', 'E'], fn: 'cos', angle: 30, valeur: `${rt(3)} / 2`, donne: '4', cherche: 'FG', isole: 'FG = EG × cos G', calcul: [`FG = 4 × ${rt(3)} / 2`, `FG = 2${rt(3)} cm`], a: `{0}${rt(3)}`, v: [2] }),
        g.droiteVecteur([3, 5], [2, -3], '3x + 2y − 19 = 0'),
        g.isometrie(1, 'EFGH est un carré d\'aire 15 cm². E\'F\'G\'H\' est son image par une symétrie de centre O. Pourquoi l\'aire de E\'F\'G\'H\' est-elle 15 cm² ?', 'Une symétrie centrale garde les aires', ['Une symétrie centrale double les aires', 'Les deux carrés ont le même centre', 'O est un sommet du carré'], 6, ['C\'est une symétrie centrale', 'Elle garde les longueurs et les aires', 'C\'est une isométrie.']),
        avec(g.alignes(['M', [-2, 2]], ['N', [6, -1]], ['P', [-6, 3.5]]), { '3,5': '7/2', '1,5': '3/2' }),
      ]),
      partie(EX(1), ex(4), { contexte: `Des élèves de 3e ont noté le temps qu'ils passent devant la télévision pendant un week-end.${s.tableau}`, questions: [
        s.population('les élèves de 3e interrogés', ['les week-ends', 'les télévisions'], 0.5), s.centres(1), s.cumuler(1), s.moyenne(1.5, 'Calcule le temps moyen d\'un élève devant la télévision, en heures, avec les centres des classes.')] }),
      partie(EX(2), ex(4), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1), r.vecteurs(['AB', 'BC'], 0.5), r.orthogonaux('AB', 'BC', 0.5, true), r.distances(['AB', 'BC', 'AC'], 0.75),
        r.nature('ABC', 'rectangle et isocèle en B', ['(AB) et (BC) sont perpendiculaires', 'AB = BC'], 0.75, 'Un angle droit, et deux côtés égaux.'), r.cosinus('ABC', 'A', 'AB', 'AC', 0.5)] }),
    ];
  },
  '2024-1': () => {
    const r = g.repere({ A: [0, 3], B: [4, 1], C: [0, -2], E: [2, 2] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), K5 = rt(5);
    return [
      partie(I, pts(QCM, 6), [
        abcd(g.choisirDirecteur(2, -3, 7, [], 1), point(2, -3), point(-2, 3), point(3, 2), point(2, 3)),
        abcd(g.choisirDiagonale(5), `2${K5} cm`, `5${rt(2)} cm`, `3${K5} cm`, `5${rt(3)} cm`),
        abcd(g.rapportTrigo('sin', ['A', 'C', 'B'], { AB: '8', AC: '6', BC: '10' }, 'sin C = 8 / 10 = 0,8', { choix: '0,8' }), '0,6', '0,7', '0,8', '0,9'),
        abcd(g.choisirInequation(2, 3, 4), '[3/2 ; +∞[', ']−∞ ; 3/2]', ']−∞ ; 3/2[', ']−∞ ; −3/2]'),
        abcd(g.choisirMoyenne([9, 13, 14, 6, 12, 12], [], 5), '9', '10', '12', '11'),
        abcd(g.pointVecteur('w', ['H', [-2, 3]], [1, -2], 'B', 1, 6, []), point(1, -1), point(-1, 1), point(3, 4), point(3, -4)),
      ]),
      partie(II, pts(COURT, 6), [
        g.developperProduit(2, 6, 3, 3, 1),
        g.systeme([1, -2, -7], [2, -1, 1]),
        g.question('solides-longueurs', 1, 'Un cône a pour sommet I. [KS] est un diamètre de sa base, et O est le milieu de [KS]. KS = 10 cm et IO = 12 cm. Calcule IK.', 'IK = {0} cm', [13], [
          E('Trouve le triangle rectangle', 'IOK est rectangle en O', '[IO] est la hauteur du cône.', dessin.cone('5 cm', '12 cm')), E('Calcule le rayon', 'OK = 10 / 2 = 5 cm', 'O est le milieu de [KS].'), E('Écris le théorème de Pythagore', 'IK² = IO² + OK²'), E('Remplace par les nombres', 'IK² = 144 + 25 = 169'), E('Prends la racine carrée', `IK = ${rt(169)} = 13 cm`)]),
        g.pythagoreRacine(7, 2), g.sommeRacines([[[1, 1], 45], [[3, 1], 20], [[-1, 5], 125]], 5), g.papillonThales(9, 3, 2.5, 'MN = 10', { A: 'I', B: 'B', M: 'D', C: 'A', N: 'C' }),
      ]),
      partie(EX(1), ex(3), g.exerciceGenres([['Paludisme', 25], ['Dengue', 30], ['Dermatose', 15], ['Fièvre typhoïde', 20]], 'Un centre de santé a noté la maladie de 90 malades.', ['Maladie', 'Malades'], 'les 90 malades', ['les maladies', 'les infirmiers du centre'], 'La maladie, c\'est le caractère.')),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1.5), r.distances(['AB', 'AC', 'BC'], 1.5), r.nature('ABC', 'isocèle en C', ['AC = BC', 'AB est différent'], 0.75, 'Deux côtés égaux, issus de C.'), r.milieu('A', 'B', 'E', 0.5),
        r.droite('La droite (D) passe par E et elle est perpendiculaire à (AB). Trouve son équation y = ax + b.', 'E', 'AB', 'perpendiculaire', 0.75)] }),
    ];
  },
  '2024-2': () => {
    const s = g.serie([[14, 15], [15, 16], [16, 17], [17, 18], [18, 19]], [10, 6, 14, 3, 7], ['Âge (ans)', 'Élèves']), F = 'FH² = HE × HG';
    return [
      partie(I, pts(QCM, 6), [
        abcd(avec(g.choisirEncadre(-1, '<', -2, 3, '≤', 4, 1), { '−0,5': '−1/2' }), 'E = ]−1/2 ; 2]', 'E = [1/2 ; 2[', 'E = [−1/2 ; 2[', 'E = ]−2 ; 1/2]'),
        abcd(g.choisirCarreFraction(1, [], 2), '(1/2 x + 1/2)²', '(x + 1/2)²', '(x² + 1/2)²', '(x + 1/4)²'),
        abcd(g.isometrie(1, 'EFGH est un rectangle, EF = 6 cm et FG = 3 cm. Par une isométrie, E, F, G et H ont pour images I, J, K et L. Quelle égalité est vraie ?', 'KL = 6 cm', [], 3, ['C\'est une isométrie', '[KL] est l\'image de [GH], et GH = 6 cm', 'Une isométrie garde les longueurs.']), 'IL = 6 cm', 'IJ = 3 cm', 'KL = 6 cm', 'JK = 6 cm'),
        abcd(g.choisirRapport(['J', 'I', 'K'], ` KI = 4, KJ = ${rt(3)} et IJ = ${rt(13)}.`, `${rt(13)} / 4`, [], 4), `4 / ${rt(3)}`, `${rt(3)} / 4`, `4 / ${rt(13)}`, `${rt(13)} / 4`),
        abcd(g.aChoix('relations-metriques', 1, 5, 'EFG est un triangle rectangle en F. H est le pied de la hauteur issue de F. Quelle égalité est fausse ?', ['EH² = EF × FG'], [E('Rappelle-toi la règle', [`Hauteur au carré : ${F}`, 'Côté au carré : EF² = EH × EG', 'Aire de deux façons : EF × FG = FH × EG'], 'Ces trois égalités sont toujours vraies.'), E('Compare avec la règle', 'EH² = EF × FG n\'y est pas', '[EH] est un morceau de l\'hypoténuse.'), E('Écris la réponse', 'EH² = EF × FG est fausse')]), F, 'EH² = EF × FG', 'EF² = EH × EG', 'EF × FG = FH × EG'),
        abcd(g.choisirCondition(2, -5, 6), 'ab + 10 = 0', '2a − 5b = 0', '2a + 5b = 0', '5a + 2b = 0'),
      ]),
      partie(II, pts(COURT, 6), [
        g.multiplierRacine(4, 1, 3, 2, 1), g.pointRacine(3, 2, 2, 1), g.deuxDroites('parallèles', ['y = 1/2 x + 7', null, [1, 2]], [`−x + 2y + ${rt(3)} = 0`, [`2y = x − ${rt(3)}`, `y = 1/2 x − ${rt(3)} / 2`], [1, 2]]),
        g.reciproque({ IP: ['4', 16], ZI: [`2${rt(3)}`, 12], ZP: ['2', 4] }, 1), g.facture(1280, 75, 1), g.signeRacine(4, 17, 1),
      ]),
      partie(EX(1), ex(5), { contexte: `Ce graphique donne l'âge des élèves d'une classe de 3e présents à un cours de maths.${s.histogramme}`, questions: [
        g.nomDiagramme(0.5), g.caractere('l\'âge', ['le cours de maths', 'le nombre d\'élèves'], 0.5), s.total(1, 'Combien d\'élèves sont présents ? Appelle ce nombre x.'), s.modale(0.5), s.pourcentage(2, 1), s.moyenne(1.5, 'Calcule l\'âge moyen des élèves, avec les centres des classes.')] }),
      partie(EX(2), ex(3), renommer(g.exerciceDemiCercle(4, [0.5, 0.5, 1, 0.5, 0.5]), { A: 'E', B: 'F', M: 'G' })),
    ];
  },
  '2023-1': () => {
    const r = g.repere({ A: [1, 3], B: [-3, 1], C: [0, -5] });
    return [
      partie(I, pts(QCM, 3), [
        { ...abcd(DEUX(g.choisirExpression('linéaire', '−5x', ['−5x : a = −5', 'x / 2 + x = 3/2 x : a = 3/2'], [], 1)), '−3/4 x + y − 1', '−5x²', 'x/2 + x', '−5x'), aussi: ['x/2 + x'] },
        abcd(g.coefficient(2, [-1, 3], -3, [], 2), '1/3', '2', '6', '1/6'),
        abcd(g.choisirEcart(11, -3), '11', '14', '11/3', '−3/11'),
      ]),
      partie(II, pts(COURT, 9), [
        g.question('denominateur', 1, `Écris −2 / (2 + ${rt(3)}) sans racine carrée au dénominateur.`, '{0} √{1} + {2}', [2, 3, -4], [E('Trouve l\'expression conjuguée', `2 − ${rt(3)}`, 'On change le signe du milieu.'), E('Multiplie en haut et en bas', [`En haut : −2 × (2 − ${rt(3)})`, `En bas : (2 + ${rt(3)})(2 − ${rt(3)})`], 'Le quotient ne change pas.'), E('Calcule en bas', `2² − (${rt(3)})² = 4 − 3 = 1`, '(A + B)(A − B) = A² − B².'), E('Développe et réponds', `−2 × (2 − ${rt(3)}) = −4 + 2${rt(3)}`, '−2 multiplie les deux termes.')], { note: NEG }),
        g.systeme([3, 1, 5], [1, -2, -3]), g.factoriserOppose(2, 2, -3, 1), g.domaineFraction(2, 1, 2), avec(g.vecteurPoints('M', 'P', [-3, 5], [-2.5, 7]), { '−2,5': '−5/2', '0,5': '1/2' }), g.rapportTriangle(4, 5),
        g.deuxDroites('perpendiculaires', ['y = −1/2 x + 3', null, [-1, 2]], ['−2x + y − 6 = 0', 'y = 2x + 6', [2, 1]]),
        g.question('angles', 1, `E, F, G et H sont sur un cercle de centre O. L'angle EGH mesure 27°. Les angles EOH et EFH interceptent le même arc EH que lui. Calcule EOH, puis EFH.${fig(renommer(dessin.cercle('deux', { centre: '?', inscrit: '27°' }), { A: 'E', B: 'H', M: 'G', O: 'O' }))}`, 'EOH = {0}°<br>EFH = {1}°', [54, 27], [
          E('Regarde les deux angles', ['EGH et EFH : sommet sur le cercle', 'EOH : sommet au centre'], 'Ils interceptent le même arc EH.'), E('Écris la règle', ['Angle au centre = 2 × angle inscrit', 'Même arc : les angles inscrits sont égaux'], undefined, renommer(dessin.cercle('deux', { centre: '?', inscrit: '27°' }), { A: 'E', B: 'H', M: 'G', O: 'O' })), E('Calcule', ['EOH = 2 × 27 = 54°', 'EFH = EGH = 27°'])], { bareme: g.parts(2, 0.5) }),
        g.trianglesThales(1, 9),
      ]),
      partie(EX(1), ex(3), g.exerciceTerrain(10, 6, 96)),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.vecteurs(['AB', 'AC', 'BC'], 1.5), r.orthogonaux('AB', 'BC', 1, true, 'les droites (AB) et (BC) sont perpendiculaires'), r.droite('Trouve l\'équation y = ax + b de la droite (AB).', 'B', 'AB', 'passe', 1),
        g.question('droites-points', 1.5, '(L) est la droite d\'équation y = −5x + 2. Les points E(a ; 2) et F(−2 ; b) sont sur (L). Trouve a et b.', 'a = {0}<br>b = {1}', [0, 12], [E('Remplace y par sa valeur', ['2 = −5a + 2', '5a = 0, donc a = 0'], 'Pour E, on connaît y.'), E('Remplace x', ['b = −5 × (−2) + 2', 'b = 10 + 2 = 12'], 'Pour F, on connaît x.')], { bareme: g.parts(2, 0.75) })] }),
    ];
  },
  '2023-2': () => [
    partie(I, pts(QCM, 6), [
      abcd(g.choisirInscrit('HTG', 70), '70°', '106°', '35°', '53°'),
      { ...abcd(DEUX(g.choisirExpression('affine', `${rt(5)} x + 1`, [`${rt(5)} x + 1 : a = ${rt(5)} et b = 1`, '5 : a = 0 et b = 5'], [], 2)), '5', '5x² − 1', `${rt(5)} x + 1`, `5${rt('x')} + 1`), aussi: ['5'] },
      abcd(g.coefficient(-2, [1, 1], -4, [], 3), '−2', '1', point(-1, -2), '2'),
      abcd(g.sommeVecteurs([2, -3], [-1, -2 / 3], 4, []), '(1 ; 11/3)', '(3 ; −7/3)', '(1 ; −11/3)', '(−1 ; −11/3)'),
      abcd(g.aChoix('colineaires', 1, 5, 'Dans quel cas les droites (MN) et (OP) sont-elles parallèles ?', [`2${V('MN')} + 1/2 ${V('OP')} = ${V('0')}`], [E('Rappelle-toi la règle', [`${V('OP')} = k × ${V('MN')}`], 'Alors (MN) et (OP) sont parallèles.'), E('Cherche cette forme', [`2${V('MN')} + 1/2 ${V('OP')} = ${V('0')}`, `donne ${V('OP')} = −4${V('MN')}`]), E('Conclus', '(MN) et (OP) sont parallèles', 'Dans les autres cas, on n\'a pas cette forme.')]),
        `${V('OP')} = 2${V('OM')} + 1/2 ${V('ON')}`, `2${V('MN')} + 1/2 ${V('OP')} = ${V('0')}`, `${V('MP')} + ${V('ON')} = ${V('0')}`, `2${V('MO')} + ${V('OP')} + ${V('ON')} = ${V('0')}`),
      abcd(g.choisirCouple('Lequel de ces couples est solution de l\'équation 2x + 3/2 y − 1 = 0 ?', [['(1 ; −2/3)', '2 − 1 − 1 = 0'], ['(2/3 ; 0)', '4/3 + 0 − 1 = 1/3'], ['(−2/3 ; 0)', '−4/3 + 0 − 1 = −7/3'], ['(2 ; 2)', '4 + 3 − 1 = 6']], 1, 6), '(2/3 ; 0)', '(1 ; −2/3)', '(−2/3 ; 0)', '(2 ; 2)'),
    ]),
    partie(II, pts(COURT, 6), [
      g.ordonner([[1, 2], [-2, 3], [1, 4], [-5, 2], [3, 3], [3, 0]], 'croissantes', 1),
      systeme(['x + 2y = 4', '2x − 2y = −6'], 'combinaison', [-2 / 3, 7 / 3], 1, [E('Fabrique le même nombre de y', ['Première : x + 2y = 4', 'Deuxième : 2x − 2y = −6'], 'Rien à changer ici.'), E('Additionne les deux équations', ['x + 2x = 4 − 6', '3x = −2'], 'Les y s\'en vont.'), E('Trouve x', 'x = −2/3'), E('Remplace x pour trouver y', ['−2/3 + 2y = 4', '2y = 4 + 2/3 = 14/3', 'y = 7/3'], 'On utilise la première équation.'), E('Écris le couple solution', '(−2/3 ; 7/3)', 'D\'abord x, ensuite y.')]),
      g.sansBarresReste([-2, 1], [-5, 3], 1, '1 − 2x'),
      g.deuxDroites('perpendiculaires', ['a pour coefficient directeur −3/2', null, [-3, 2]], ['a pour coefficient directeur 2/3', null, [2, 3]]),
      g.trigo({ T: ['B', 'E', 'P'], fn: 'cos', angle: 60, valeur: '1/2', donne: '10', cherche: 'BE', isole: 'BE = EP × cos E', calcul: ['BE = 10 × 1/2 = 5 cm'], a: '{0}', v: [5] }),
      g.petitThales(3, 10, 8, { A: 'G', M: 'P', N: 'Q', B: 'E', C: 'F' }),
    ]),
    partie(EX(1), ex(4), g.exerciceValeursAbsolues2(4, 2)),
    partie(EX(2), ex(4), g.exercicePolynomes(2, 3, 2, 3, [1, 2])),
  ],
  '2022-1': () => {
    const s = g.serie([[7, 9], [9, 11], [11, 13], [13, 15], [15, 17]], [9, 15, 22, 16, 2], ['Notes', 'Élèves']), r2 = rt(2);
    return [
      partie(I, pts(QCM, 6), [
        abcd(g.choisirCroissante('f(−5) < f(8)', [], '−5 < 8, donc f(−5) < f(8)', 1), 'f(−8) > f(1)', 'f(5) &lt; f(−7)', 'f(−5) &lt; f(8)', 'f(−4) ≥ f(6)'),
        abcd(avec(g.vecteurPoints('A', 'B', [3.5, -2], [2, -1.5], 1, 2, []), { '3,5': '7/2', '−1,5': '−3/2', '0,5': '1/2' }), '(3/2 ; 1/2)', '(−3/2 ; −1/3)', '(−3/2 ; 1/2)', '(−3 ; 1)'),
        abcd(g.trigo({ T: ['B', 'I', 'C'], fn: 'sin', valeur: '1/2', donne: '6', cherche: 'BC', isole: 'BC = IC × sin I', calcul: ['BC = 6 × 1/2 = 3 cm'], a: '3', choix: [], graine: 3 }), '6 cm', '3 cm', '12 cm', '14 cm'),
        abcd(g.choisirExpression('linéaire', `−(1 / ${r2}) x`, `Ici, a = −1 / ${r2}`, [], 4), `(${r2} − 1)x + 1`, '−3x + 3/2', `−(1 / ${r2}) x`, '3x²'),
        abcd(g.aChoix('rationnelles-images', 1, 4, 'q(x) = (x − 1/2) / (x + 3), pour x différent de −3. Quelle est l\'image de −1/2 par q ?', ['−2/5'], [E('Remplace x par le nombre', 'q(−1/2) = (−1/2 − 1/2) / (−1/2 + 3)', 'En haut, et aussi en bas.'), E('Calcule le haut', '−1/2 − 1/2 = −1'), E('Calcule le bas', '−1/2 + 3 = −1/2 + 6/2 = 5/2'), E('Simplifie et réponds', 'q(−1/2) = −1 / (5/2) = −2/5', 'Diviser par 5/2, c\'est multiplier par 2/5.')]), '0', '−2/5', '−4/5', '−5/4'),
        abcd(g.aChoix('droites-points', 1, 6, 'La droite (D) a pour coefficient directeur −3/4. Lequel de ces vecteurs est un vecteur directeur de (D) ?', ['(1 ; −3/4)'], [E('Rappelle-toi la règle', '(1 ; a) est un vecteur directeur', 'Si x avance de 1, y change de a.'), E('Écris la réponse', '(1 ; −3/4), car a = −3/4')]), '(1 ; −3/4)', '(1 ; 3/4)', '(0 ; −3/4)', '(1 ; 4/3)'),
      ]),
      partie(II, pts(COURT, 6), [
        g.carreRacineMoins(2, 2),
        systeme(['2x − y = −3/2', 'x − 3y = −7'], 'substitution', [0.5, 2.5], 1, [E('Exprime x avec y', 'x = 3y − 7', 'Il n\'y a pas de nombre devant x : c\'est facile.'), E('Remplace x dans l\'autre équation', '2(3y − 7) − y = −3/2', 'Il ne reste que y à trouver.'), E('Développe et réduis', ['6y − 14 − y = −3/2', '5y = 14 − 3/2 = 25/2']), E('Trouve y', 'y = 25/2 / 5 = 5/2'), E('Trouve x', 'x = 3 × 5/2 − 7 = 15/2 − 14/2 = 1/2'), E('Écris le couple solution', '(1/2 ; 5/2)', 'D\'abord x, ensuite y.')]),
        avec(g.alignes(['A', [-1, 3]], ['B', [-4, 5]], ['C', [-2.5, 4]]), { '−2,5': '−5/2', '−1,5': '−3/2' }), g.droitePar('perpendiculaire', 'x + y − 2 = 0', [-1, 2], [3, 4]),
        g.hauteurProduit(['C', 'A', 'B'], '4', r2, `3${r2}`, [`CH = 4 × ${r2} / 3${r2}`, 'CH = 4/3'], 4 / 3), g.angleDiametre(110),
      ]),
      partie(EX(1), ex(3), [g.encadrerSomme('Jean', 2, 3, 45000, 50000)]),
      partie(EX(2), ex(5), { contexte: `Voici les notes des élèves d'une classe à une composition. L'effectif total est x.${s.tableau}`, questions: [
        s.total(1), s.histo(1.5, 'Prends 1 cm pour 2 points et 1 cm pour 2 élèves.'), s.moyenne(1.5), s.pourcentage(2, 1)] }),
    ];
  },
  '2022-2': () => {
    const notes = [6, 4, 8, 9, 10, 9, 8, 11, 12, 13, 13, 13, 13, 13, 11, 12, 12, 14, 15, 16, 14, 11, 11, 14, 13], cl = [[4, 8], [8, 12], [12, 16], [16, 20]], s = g.serie(cl, cl.map(([a, b]) => notes.filter((x) => x >= a && x < b).length), ['Notes', 'Élèves'], 'notes'), r = g.repere({ A: [-2, 6], B: [1, 1], C: [-4, -2] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), h = '(x − 1)² / [(x + 1)(x − 1)]';
    return [
      partie(SEULE, pts(COURT, 10), [
        abcd(g.choisirEssai('equations', 0.5, 'Le nombre −9 est solution d\'une seule de ces inéquations. Laquelle ?', [['8 + 2x < −2x + 9', '−10 < 27, c\'est vrai'], ['x < −9', '−9 < −9, c\'est faux'], [`2x − 2 > ${rt(3)}`, `−20 > ${rt(3)}, c'est faux`], ['4x + 3 ≥ 0', '−33 ≥ 0, c\'est faux']], 1), 'x &lt; −9', `2x − 2 > ${rt(3)}`, '4x + 3 ≥ 0', '8 + 2x &lt; −2x + 9'),
        g.differenceCarres(5, 2, 3),
        g.domaine(`f est la fonction rationnelle définie par f(x) = ${h}. Pour quelles valeurs de x n'est-elle pas définie ?`, [[1, 1], [1, -1]], 1),
        g.question('rationnelles', 0.5, `f(x) = ${h}. Simplifie f(x), pour x différent de −1 et de 1.`, 'f(x) = (x + {0}) / (x + {1})', [-1, 1], [E('Barre la parenthèse commune', '(x − 1) est en haut et en bas', 'Un facteur, pas un terme.'), E('Écris la réponse', 'f(x) = (x − 1) / (x + 1)', '(x − 1)² = (x − 1)(x − 1) : il en reste une.')], { note: 'Pour « − 5 », écris −5 dans la case.' }),
        g.sansBarresReste([7, -4], [-2, 3], 1.5), g.systeme([2, -1, 7], [5, 3, 1], 1.25, [1, 'y']), g.tracerAffine(-5, 3, 0.75),
        g.reciproque({ BC: ['12', 144], AB: [`6${rt(3)}`, 108], AC: ['6', 36] }, 1.25),
        g.trigo({ T: ['H', 'T', 'S'], fn: 'sin', angle: 30, valeur: '1/2', donne: '5', cherche: 'SH', isole: 'SH = ST × sin T', calcul: ['SH = 5 × 1/2 = 2,5 cm'], a: '{0}', v: [2.5], points: 0.5 }),
        g.droitePar('parallèle', '2x − y + 7 = 0', [2, 7], [3, -4], 0.75), g.natureCube(4, 0.25), g.milieuCote(4, 'cube', 0.75),
      ]),
      partie(EX(1), ex(4.5), { contexte: `Voici les notes des élèves d'une classe à un devoir : ${notes.join(' ; ')}. On les range dans les classes [4 ; 8[, [8 ; 12[, [12 ; 16[ et [16 ; 20[.`, questions: [s.trier(notes, 2), s.moyenne(1.5), s.histo(1, 'Prends 1 cm pour 4 points et 1 cm pour 1 élève.')] }),
      partie(EX(2), ex(5.5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.75), r.distances(['AB', 'BC'], 1.5), r.orthogonaux('AB', 'BC', 1), r.nature('ABC', 'rectangle et isocèle en B', ['(AB) et (BC) sont perpendiculaires', 'AB = BC'], 0.5, 'Un angle droit, et deux côtés égaux.'),
        r.milieu('A', 'C', 'H', 1, 'On considère le cercle circonscrit au triangle ABC. Trouve les coordonnées de son centre H.', 'H est le milieu de l\'hypoténuse [AC]'), r.tracerCercle('ABC', 'AC', 'H', 0.25),
        g.question('droites', 0.5, 'E(0 ; y) est le point où la droite (AB) coupe l\'axe vertical. Trouve y.', 'y = {0}', [8 / 3], [E('Trouve le coefficient directeur', ['a = (1 − 6) / (1 + 2) = −5/3'], 'Changement de y divisé par changement de x.'), E('Trouve b avec le point B', ['1 = −5/3 × 1 + b', 'b = 1 + 5/3 = 8/3']), E('Conclus', 'Pour x = 0, y = b = 8/3', 'b se lit sur l\'axe vertical.')], { note: FRAC })] }),
    ];
  },
  '2021-1': () => {
    const r = g.repere({ A: [-4, 1], B: [3, 0], C: [0, -3], I: [-0.5, 0.5] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), thales = renommer(g.trianglesThales(0.5, 2), { K: 'P', N: 'Q', M: 'F', L: 'E', I: 'O' });
    return [
      partie(I, pts(QCM, 1.5), [
        abcd(g.choisirCouple('Lequel de ces couples est solution de l\'inéquation 2x + 5y − 4 > 0 ?', [['(−2 ; 2)', '−4 + 10 − 4 = 2'], ['(2 ; −2)', '4 − 10 − 4 = −10'], ['(−1/2 ; 1)', '−1 + 5 − 4 = 0'], ['(0 ; 0)', '0 + 0 − 4 = −4']], 0.5, 1, 'inequations-couple'), '(2 ; −2)', '(−2 ; 2)', '(−1/2 ; 1)', '(0 ; 0)'),
        abcd({ ...thales, q: thales.q.replace('Quels sont', 'Les diagonales se coupent en O, et les droites (PE) et (QF) se coupent en A. Quels sont') }, 'OPE et OFQ', 'PFQ et PEQ', 'APF et AQE', 'OPQ et OFE'),
        abcd(g.choisirLineaire(-2, [1, 2], [], 0.5, 3), '1/2 x', '−x', '−2x', '−1/4 x'),
      ]),
      partie(II, pts(COURT, 8.5), [
        g.factoriserCarre(1, 5),
        g.trigo({ T: ['I', 'O', 'T'], fn: 'tan', valeur: '1/2', donne: '2', cherche: 'OI', isole: 'OI = IT / tan O', calcul: ['OI = 2 × 2 = 4 cm'], a: '{0}', v: [4], points: 0.5 }),
        g.conjugueX(2, 3), g.cumulLu([[0, 5], [5, 10], [10, 15], [15, 20], [20, 25]], [0.1, 0.2, 0.6, 0.9, 1], 2, 0.5), g.abscisse(2, -1, 3, 5, -3, 0.5), g.carreParfait(7, 1),
        g.deuxDroites('parallèles', ['2x − 3y − 3 = 0', ['3y = 2x − 3', 'y = 2/3 x − 1'], [2, 3]], ['−4x + 6y + 1 = 0', ['6y = 4x − 1', 'y = 2/3 x − 1/6'], [2, 3]]),
        g.reciproque({ EO: [rt(13), 13], DO: ['2', 4], DE: ['3', 9] }, 1), g.lireSysteme(['x + 3y − 1 = 0', '−x − y + 3 = 0'], [[1, 3, -1], [-1, -1, 3]], 1),
        avec(renommer(g.milieuCote(4, 'cube'), { A: 'G', B: 'B', C: 'C', D: 'H', E: 'F', F: 'A', G: 'D', H: 'E', I: 'I' }), { GBCHFADE: 'ABGFDCHE' }),
      ]),
      partie(EX(1), ex(6), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 1), r.distances(['AB', 'AC', 'BC'], 1.5), r.rectanglePar('AB', 'AC', 'BC', 'C', 1), r.milieu('A', 'B', 'I', 0.5, 'On considère le cercle circonscrit au triangle ABC. Trouve les coordonnées de son centre I.', 'I est le milieu de l\'hypoténuse [AB]'),
        r.droite('(T) est la tangente à ce cercle au point C : elle est perpendiculaire à (IC). Trouve son équation y = ax + b.', 'C', 'IC', 'perpendiculaire', 1), r.tracerCercle('ABC', 'AB', 'I', 1, [1 / 7, -3, 'C'])] }),
      partie(EX(2), ex(4), g.exerciceQuotient(2, 2, 1, 2, [1.414, 1.415], [-0.13, -0.12])),
    ];
  },
  '2021-2': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60], [60, 70]], [42, 120, 74, 110, 143, 75, 155], ['Âge (ans)', 'Malades'], 'malades'), r = g.repere({ E: [1, 4], F: [0, 1], G: [-3, 2], K: [-1, 3], H: [-2, 5] }, [['E', 'F'], ['F', 'G'], ['E', 'G']]), r2 = rt(2);
    return [
      partie(I, pts(QCM, 5), [
        abcd(g.trigo({ T: ['N', 'M', 'P'], fn: 'sin', valeur: `${rt(3)} / 2`, donne: rt(6), unite: '', cherche: 'MP', isole: 'MP = NP / sin M', calcul: [`MP = ${rt(6)} × 2 / ${rt(3)}`, `MP = 2${r2}`], a: `2${r2}`, choix: [], graine: 1 }), `2${r2}`, `3${r2}`, `2${rt(3)}`, r2),
        abcd(g.choisirEncadrer('×', [1.75, 2.02], [2.4, 3.5], '≤', ['u', 'v']), '7,07 ≤ uv ≤ 8,02', '4,2 ≤ uv ≤ 5,05', '4,2 ≤ uv ≤ 7,07', '4,2 ≤ uv ≤ 7,7'),
        abcd(g.choisirPerpendiculaire([-1, 2], 2, 'x − 2y + 5 = 0', [], 3), 'y = 1/2 x − 1', 'x + 2y − 5 = 0', 'x − 2y + 5 = 0', 'y = 1/2 x + 7/2'),
        abcd(g.choisirOrdonne([[-2, 3], [-5, 1], [-11, 2], [-24, 0], [1, 3], [12, 1], [-1, 0]], 'croissantes', [], 4), '−x³ + 22x − 11x² − 25', '−x³ − 11x² + 7x + 25', '−25 + 7x − 12x² − x³', '−25 + 7x − 11x² − x³'),
        g.dansLOrdre(avec(g.choisirAlignes([['BC', [-5, 1], 'BD', [1, -0.2]], ['BC', [-2, 3], 'CD', [1, 2]], ['BC', [4, -3], 'BD', [3, 4]], ['BC', [2, 4], 'CD', [-2, 4]]], 5), { '−0,2': '−1/5' }), [1, 0, 2, 3]),
      ]),
      partie(II, pts(COURT, 7), [
        g.imagesPossibles(3, 2, 5, -3), renommer(g.memeArc(57), { A: 'F', B: 'H', M: 'A', N: 'G', O: 'O' }), { ...s.moyenne(1.5), q: `Voici l'âge des malades du COVID-19 suivis dans un centre.${s.tableau}${s.moyenne(1.5, 'Calcule l\'âge moyen, avec les centres des classes.').q}` },
        g.reciproqueThales(true, [2, 3.2, 1.5, 2.4], { A: 'C', M: 'A', B: 'E', N: 'B', C: 'D' }), g.carreMoinsRacine(5, 2, 0.5), g.hauteurProjection(9, 6),
        g.rapportTrigo('tan', ['J', 'I', 'K'], { IJ: '8', JK: '6', IK: '10' }, 'tan I = 6 / 8 = 0,75', { v: [0.75] }),
      ]),
      partie(EX(1), ex(5), { contexte: r.contexte('EFG'), questions: [
        r.placer('EFG', 1.25), r.orthogonaux('FE', 'FG', 1.25), r.nature('EFG', 'rectangle et isocèle en F', ['(FE) et (FG) sont perpendiculaires', 'FE² = 1 + 9 = 10', 'FG² = 9 + 1 = 10'], 0.5, 'Un angle droit, et deux côtés égaux.'), r.milieu('E', 'G', 'K', 0.5), r.symetrique('F', 'K', 'H', 0.75),
        g.question('quadrilatere', 0.75, 'Montre que EFGH est un carré.', 'K est le milieu de [EG] et de {0}<br>Donc EFGH est {1}<br>En plus, l\'angle F est droit et FE = FG', ['[FH]', 'un parallélogramme'], [E('Regarde les diagonales', 'K est le milieu de [EG] et de [FH]', 'EFGH est donc un parallélogramme.', r.figure('EFGH', [['E', 'F'], ['F', 'G'], ['G', 'H'], ['E', 'H']])), E('Utilise la question d\'avant', ['L\'angle F est droit', 'FE = FG']), E('Conclus', 'EFGH est un carré', 'Angle droit et côtés égaux.')], { sel: { 0: ['[EF]', '[FG]', '[FH]'], 1: ['un parallélogramme', 'un trapèze', 'un triangle'] }, bareme: [[1, 0.5], [1, 0.25]] })] }),
      partie(EX(2), ex(3), g.exerciceBillets(300, 200, 200, 600, 'Une école organise une soirée.')),
    ];
  },
  '2020-1': () => {
    const r = g.repere({ A: [1, 1], B: [5, 0], C: [7, -2], D: [2, 5] }, [['A', 'B'], ['A', 'D'], ['B', 'D']]), r2 = rt(2);
    return [
      partie(I, pts(QCM, 5), [
        abcd(g.choisirIntervalle(-2, 3, 1), 'E = [−2/3 ; +∞[', 'E = ]−∞ ; −2/3[', 'E = ]−2/3 ; +∞[', 'E = ]−∞ ; −2/3]'), abcd(g.choisirLineaireRacine(2, 2), '2x', `${r2} x`, `2${r2} x`, `${r2} / 2 x`),
        abcd(g.trigo({ T: ['Q', 'R', 'P'], fn: 'tan', valeur: rt(3), donne: '4', cherche: 'QR', isole: 'QR = PQ / tan R', calcul: [`QR = 4 / ${rt(3)}`, `QR = 4${rt(3)} / 3 cm`], a: `4${rt(3)} / 3`, choix: [], graine: 3 }), `4${rt(3)} / 3 cm`, '4/3 cm', `${rt(3)} / 4 cm`, `4${rt(3)} cm`),
        abcd(g.multiplier([2, 1], [-1 / 2, 3], ['−1/2', '3'], 1, 4, []), '(−1 ; 3)', '(−1/2 ; 6)', '(−1 ; 6)', '(6 ; −1)'), abcd(g.choisirCarreRacine(3, 2, [], 5), `(9x + ${r2})²`, '(3x + 2)²', `(3x² + ${r2})²`, `(3x + ${r2})²`),
      ]),
      partie(II, pts(COURT, 5), [
        avec(g.lireSysteme(['x + 2y − 2 = 0', '−2x + 2y + 1 = 0'], [[1, 2, -2], [-2, 2, 1]], 1), { '0,5': '1/2' }), g.sens('(2 − π)x + 1', '2 − π', '2 < 3,14 et π vaut environ 3,14', false), g.reciproque({ AC: ['5', 25], AB: [`2${r2}`, 8], BC: [rt(17), 17] }, 1),
        avec(g.pointVecteur(null, ['A'], [2, -1], { nom: 'B', P: [3, 0.5] }), { '0,5': '1/2', '1,5': '3/2' }), g.ages('Raogo', 'Paul', 51, 60, 3, 'son fils'),
      ]),
      partie(EX(1), ex(7), { contexte: r.contexte('ABCD'), questions: [
        r.placer('ABCD', 1), r.distances(['AB', 'AC', 'AD'], 1.5), r.orthogonaux('AB', 'AD', 1), r.nature('ABD', 'rectangle et isocèle en A', ['(AB) et (AD) sont perpendiculaires', 'AB = AD'], 1, 'Un angle droit, et deux côtés égaux.'),
        r.droite('La droite (L) passe par C et elle est parallèle à (BD). Trouve son équation y = ax + b.', 'C', 'BD', 'parallèle', 1), r.centreRayon('ABD', 'BD', 'I', 1), r.tracerCercle('ABD', 'BD', 'I', 0.5)] }),
      partie(EX(2), ex(3), g.exerciceRationnelle(3, 2, 2, 3, 0.5, -6)),
    ];
  },
  '2020-2': () => {
    const s = g.serie([[150, 155], [155, 160], [160, 165], [165, 170], [170, 175], [175, 180]], [3, 4, 3, 6, 1, 1], ['Taille (cm)', 'Élèves']), r = g.repere({ A: [-4, 3], B: [-2, -1], C: [4, 2], L: [1, 0.5], M: [0, 2.5] }), ij = (a, b) => `${a}${V('i')} + ${b}${V('j')}`;
    const [a, b] = g.sinusTable(3, 5, [[34, 0.5592], [35, 0.5776], [36, 0.5878], [37, 0.6018]], 0.5, 2);
    return [
      partie(I, pts(QCM, 5), [
        abcd(g.choisirEncadrer('×', [0.2, 5], [1.02, 2.05], '≤', ['x', 'y']), '1,22 ≤ xy ≤ 7,05', '20,4 ≤ xy ≤ 12,5', '0,204 ≤ xy ≤ 10,25', '0,82 ≤ xy ≤ 2,95'),
        abcd(g.choisirExpression('linéaire', 'h(x) = 8x', 'Dans 8x, a = 8', [], 2), 'f(x) = −2x + 3', 'g(x) = 5', 'h(x) = 8x', 'k(x) = |1 − x| + 15x − 7'), abcd(g.choisirImageZero(-1, 2, 3, 1, [], 3), '1/2', '−2', '−1/3', '2'),
        abcd(g.vecteurPoints('U', 'K', [7, 3], [2, 5], 1, 4, []), '(−5 ; 2)', '(5 ; −2)', '(−5 ; −2)', '(9 ; 8)'),
        abcd(g.trigo({ T: ['E', 'D', 'F'], fn: 'sin', valeur: '1/2', donne: '4', cherche: 'EF', isole: 'EF = DF × sin D', calcul: ['EF = 4 × 1/2 = 2 cm'], a: '2', choix: [], graine: 5 }), '1/8 cm', '2 cm', '9/2 cm', '2/4 cm'),
      ]),
      partie(II, pts(COURT, 5), [
        g.sommeCarres(5, 3), renommer(g.memeArc(50), { A: 'K', B: 'L', M: 'I', N: 'J', O: 'O' }), avec(g.colineairesUV([2, 5], [-1, 2.5]), { '2,5': '5/2' }),
        g.deuxDroites('perpendiculaires', ['y = −2/5 x − 4/5', null, [-2, 5]], ['a pour vecteur directeur (2 ; 5)', 'a = 5 / 2 : y divisé par x', [5, 2]]), a, b,
      ]),
      partie(EX(1), ex(6), { contexte: `Le plan est muni d'un repère orthonormé d'origine O (unité : 1 cm). On donne ${V('OA')} = ${ij('−4', 3)}, ${V('BO')} = 2${V('i')} + ${V('j')} et C(4 ; 2). On trouve donc A(−4 ; 3) et B(−2 ; −1). (D) est la droite d'équation y = −2x + 5/2.`, questions: [
        r.placer('ABC', 0.5),
        g.question('droites-points', 0.5, `Le vecteur ${V('u')}(1 ; m) est un vecteur directeur de (D). Trouve m.`, 'm = {0}', [-2], [E('Lis le coefficient directeur', 'a = −2', 'C\'est le nombre devant x.'), E('Écris un vecteur directeur', '(1 ; −2), donc m = −2', 'Si x avance de 1, y change de a.')], { note: NEG }),
        g.tracer('droites-tracer', 0.5, 'Trace (D) dans le repère, sur ta feuille.', ['Pour x = 0, y = 5/2', 'Pour x = 1, y = −2 + 5/2 = 1/2'], { M: [0, 2.5], L: [1, 0.5] }, [-2, 2.5]),
        r.droite('La droite (Δ) passe par C et elle est perpendiculaire à (D). Trouve son équation y = ax + b.', 'C', [1, -2], 'perpendiculaire', 1),
        g.tracer('droites-tracer', 0.5, 'Trace (Δ) dans le repère, sur ta feuille.', ['C(4 ; 2) est sur (Δ)', 'B(−2 ; −1) : 1/2 × (−2) = −1'], { B: [-2, -1], C: [4, 2] }, [1 / 2, 0], 'B est aussi un point de (Δ).'),
        g.question('systemes-directs', 0.5, '(D) et (Δ) se coupent au point L. Trouve ses coordonnées.', 'L ( {0} ; {1} )', [1, 0.5], [E('Écris l\'équation', '−2x + 5/2 = 1/2 x', 'Au point commun, les deux y sont égaux.'), E('Enlève la fraction', '−4x + 5 = x', 'On multiplie les deux côtés par 2.'), E('Range et réduis', ['5x = 5', 'x = 1']), E('Calcule y', 'y = 1/2 × 1 = 1/2')], { note: FRAC }),
        g.question('repere', 1.5, 'Calcule les distances AB, BC et CL.', 'AB = √{0}<br>BC = √{1}<br>CL = √{2} / 2', [20, 45, 45], [E('Calcule le carré de chaque distance', ['AB² = (−2 + 4)² + (−1 − 3)² = 4 + 16 = 20', 'BC² = (4 + 2)² + (2 + 1)² = 36 + 9 = 45', 'CL² = (1 − 4)² + (1/2 − 2)² = 9 + 9/4 = 45/4'], 'Différence des x au carré, plus celle des y.'), E('Prends la racine carrée', [`AB = ${rt(20)}`, `BC = ${rt(45)}`, `CL = ${rt(45)} / 2`], `${rt(4)} = 2.`)], { bareme: g.parts(3, 0.5) }),
        g.question('thales', 1, '(D) coupe [AC] en M, et (D) est parallèle à (AB). Calcule ML avec le théorème de Thalès.', 'ML = √{0}', [5], [E('Vérifie les conditions', ['M est sur [CA] et L est sur [CB]', '(ML) est parallèle à (AB)'], undefined, r.figure('ABCLM', [['A', 'B'], ['B', 'C'], ['A', 'C'], ['M', 'L', 'var(--red)']])), E('Écris les rapports égaux', 'CL / CB = ML / AB'), E('Remplace et calcule', [`CL / CB = (${rt(45)} / 2) / ${rt(45)} = 1/2`, `ML = ${rt(20)} / 2 = ${rt(5)}`], `${rt(20)} = 2${rt(5)}.`)])] }),
      partie(EX(2), ex(4), { contexte: `On a mesuré la taille de 18 élèves d'une classe de 4e.${s.tableau}`, questions: [s.centres(1.5), s.modale(0.5), s.moyenne(1, 'Calcule la taille moyenne, avec les centres des classes.'), s.histo(1, 'Prends 2 cm pour 5 cm de taille et 1 cm pour 1 élève.')] }),
    ];
  },
  '2019-1': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50]], [60, 30, 40, 50, 20], ['Durée (mois)', 'Lampes'], 'lampes'), r = g.repere({ A: [1, 2], B: [-2, 0], C: [4, 0], E: [4, 4] }), cube = () => renommer(dessin.cube({ milieu: false }), { A: 'A', B: 'B', C: 'C', D: 'D', E: 'F', F: 'G', G: 'H', H: 'E' }), r5 = rt(5);
    return [
      partie(I, pts(QCM, 1.5), [
        abcd(g.choisirCouple('Un seul de ces couples est solution du système : 5x − 3y = 0 et x + y = 24. Lequel ?', [['(9 ; 15)', '45 − 45 = 0 et 9 + 15 = 24'], ['(11 ; 13)', '55 − 39 = 16'], ['(8 ; 16)', '40 − 48 = −8'], ['(10 ; 14)', '50 − 42 = 8']], 0.5, 1), '(11 ; 13)', '(8 ; 16)', '(9 ; 15)', '(10 ; 14)'),
        abcd(g.droiteEtCercle(4, 3, 0.5, 2), 'un point', 'deux points', 'trois points', 'aucun point'),
        abcd(g.aChoix('solides-longueurs', 0.5, 3, `ABCDFGHE est un cube. I, J, K et M sont les milieux de [AB], [BC], [CD] et [GH]. Lequel de ces triangles est rectangle ?${fig(cube())}`, ['IDA'], [E('Cherche un angle droit', '(AB) et (AD) sont perpendiculaires', 'Deux arêtes d\'un cube qui se touchent.', cube()), E('Conclus', 'IDA est rectangle en A', 'I est sur [AB].')]), 'AJH', 'BKH', 'IDA', 'AKH'),
      ]),
      partie(II, pts(COURT, 8.5), [
        g.equationFractions(3, -5, 2, 4, 3), g.distancePoints('M', 'P', [-1, 3], [-4, -2]), g.domaine('f est la fonction rationnelle définie par f(x) = (3x² − 4) / [(1 + x)(2x − 3)]. Pour quelles valeurs de x n\'est-elle pas définie ?', [[1, 1], [2, -3]], 1),
        renommer(g.construirePartage(9, 4, 3), { A: 'M', B: 'N', M: 'A' }), g.rapportTrigo('sin', ['E', 'P', 'B'], { BE: '4', EP: '2', BP: `2${r5}` }, [`sin P = 4 / (2${r5}) = 2 / ${r5}`, `sin P = 2${r5} / 5`], { a: `{0}${r5} / {1}`, v: [2, 5] }),
        g.isometrie(1, 'Un triangle APQ a une aire de 14 cm². A\'P\'Q\' est son image par une symétrie de centre O. Pourquoi l\'aire de A\'P\'Q\' est-elle 14 cm² ?', 'Une symétrie centrale garde les aires', ['Une symétrie centrale double les aires', 'O est le centre du triangle', 'Les deux triangles se touchent'], 6, ['C\'est une symétrie centrale', 'Elle garde les longueurs et les aires', 'C\'est une isométrie.']),
        g.sommeRacines([[[3, 1], 12], [[-2, 1], 75], [[-4, 1], 3]], 3, 0.5), g.deuxDroites('perpendiculaires', ['4x + y − 1 = 0', 'y = −4x + 1', [-4, 1]], ['y = 1/4 x − 3/5', null, [1, 4]]), g.lireLineaire(1, 2),
      ]),
      partie(EX(1), ex(5), { contexte: `On a mesuré la durée de vie de lampes électriques, en mois.${s.histogramme}`, questions: [s.effectifsLus(1), s.frequences(1), s.frequencesCumulees(1), s.centres(1), s.modale(0.5), s.moyenne(0.5, 'Calcule la durée de vie moyenne d\'une lampe, en mois, avec les centres des classes.')] }),
      partie(EX(2), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.75), r.droite('Trouve l\'équation y = ax + b de la droite (AB).', 'A', 'AB', 'passe', 1, 'B'), r.surDroite('E', [2, 3], [4, 3], 1), r.symetrique('C', 'A', 'C\'', 1.25, ' Place C\' dans le repère.'), { ...r.orthogonaux('CE', 'CB', 1), q: `Avec E${point(4, 4)}, montre que les vecteurs ${V('CE')} et ${V('CB')} sont orthogonaux.` }] }),
    ];
  },
  '2019-2': () => {
    const s = g.serie([[45, 50], [50, 55], [55, 60], [60, 65]], [9, 11, 9, 6], ['Taille (cm)', 'Bébés']), r = g.repere({ O: [0, 0], A: [2, 3], B: [6.5, 0], C: [7.5, -5] }), h = 'Prends 1 cm pour 5 cm de taille, en partant de 45, et 1 cm pour 1 bébé.';
    return [
      partie(I, pts(QCM, 3.5), [
        abcd(g.choisirCouple('Lequel de ces couples est solution de l\'équation 7x − 5y − 3 = 0 ?', [['(0 ; −3/5)', '0 + 3 − 3 = 0'], ['(2 ; 4)', '14 − 20 − 3 = −9'], ['(1 ; −2)', '7 + 10 − 3 = 14'], ['(−4 ; 5)', '−28 − 25 − 3 = −56']], 1, 1), '(2 ; 4)', '(1 ; −2)', '(0 ; −3/5)', '(−4 ; 5)'),
        abcd(g.choisirExpression('affine', '2 − 3x', 'a = −3 et b = 2', [], 2, 0.5), '2 − 3x', '3x² − 1', `3${rt('x')} + 4`, '−2 + x²'), abcd(g.coefficient(-1, [3, 1], 5, [], 3), '3', '−1/3', '−1', '1/3'),
        abcd(g.trigo({ T: ['F', 'E', 'G'], fn: 'cos', valeur: `${rt(2)} / 2`, donne: rt(10), unite: '', cherche: 'EF', isole: 'EF = EG × cos E', calcul: [`EF = ${rt(10)} × ${rt(2)} / 2 = ${rt(20)} / 2`, `EF = 2${rt(5)} / 2 = ${rt(5)}`], a: rt(5), choix: [], graine: 4 }), '10', rt(5), `2${rt(5)}`, `4${rt(5)}`),
      ]),
      partie(II, pts(COURT, 6.5), [
        g.ordonner([[-12, 3], [-1, 0], [7, 1], [1, 5], [-3, 2], [7, 4]], 'décroissantes', 0.5), g.conjugueNombre(3, 2, 0.5), g.systeme([2, 1, 5], [1, -3, 6]), g.tracerAffine(-2, 3, 1), g.sansBarresReste([2, -4], [1, 1]),
        g.isometrie(0.5, 'A, B et C sont trois points alignés. A\', B\' et C\' sont leurs images par une symétrie centrale. Pourquoi A\', B\' et C\' sont-ils alignés ?', 'L\'image d\'une droite est une droite', ['L\'image d\'une droite est un cercle', 'A\' est le milieu de [B\'C\']', 'Les six points sont confondus'], 6, ['C\'est une symétrie centrale', 'Elle change une droite en droite', 'C\'est une isométrie.']),
        avec(g.sommeVecteurs([2, -1.5], [-1, 2.5]), { '−1,5': '−3/2', '2,5': '5/2' }), { ...s.histo(1, h), q: `Voici la taille de 35 nouveau-nés.${s.tableau}Construis l'histogramme des effectifs, sur ta feuille. ${h}` },
      ]),
      partie(EX(1), ex(6), { contexte: r.contexte('ABC', ' O est l\'origine du repère.'), questions: [
        r.placer('ABC', 0.75), r.vecteurs(['AB', 'OC'], 1), r.colineaires('AB', 'OC', 1, '(AB) et (OC) sont parallèles'), r.orthogonaux('AO', 'OC', 1),
        g.question('quadrilatere', 0.75, 'Quelle est la nature exacte du quadrilatère OABC ?', 'OABC est {0}', ['un trapèze rectangle'], [E('Utilise la question d\'avant', ['(AB) et (OC) sont parallèles', '(AO) et (OC) sont perpendiculaires']), E('Conclus', 'OABC est un trapèze rectangle', 'AB et OC n\'ont pas la même longueur.', r.figure('OABC', [['O', 'A'], ['A', 'B'], ['B', 'C'], ['O', 'C']]))], { sel: { 0: ['un carré', 'un losange', 'un rectangle', 'un trapèze rectangle'] } }),
        g.question('droites-points', 0.5, '(D) est la droite d\'équation 8x + 5,5y − 33,5 = 0. Trouve x pour y = 3.', 'x = {0}', [2.125], [E('Remplace y par sa valeur', ['8x + 5,5 × 3 − 33,5 = 0', '8x + 16,5 − 33,5 = 0']), E('Divise et réponds', ['8x = 17', 'x = 17/8 = 2,125'])]),
        g.question('droites-points', 0.5, '(D) est la droite d\'équation 8x + 5,5y − 33,5 = 0. Trouve y pour x = 7,5.', 'y = {0}', [-53 / 11], [E('Remplace x', ['8 × 7,5 + 5,5y − 33,5 = 0', '60 + 5,5y − 33,5 = 0']), E('Range et réduis', '5,5y = 33,5 − 60 = −26,5'), E('Divise et réponds', 'y = −26,5 / 5,5 = −53/11', 'Environ −4,8.')], { note: `${NEG} ${FRAC}` }),
        g.tracer('droites-tracer', 0.5, 'Construis la droite (D) dans le repère, sur ta feuille.', ['E(2,125 ; 3)', 'F(7,5 ; −53/11), environ (7,5 ; −4,8)'], { E: [2.125, 3], F: [7.5, -53 / 11] }, [-16 / 11, 67 / 11], 'Les deux questions d\'avant les donnent.')] }),
      partie(EX(2), ex(4), g.exerciceCercle(10, 8, [[34, 0.8290], [35, 0.8192], [36, 0.8090], [37, 0.7986], [38, 0.7880]])),
    ];
  },
  '2018-1': () => {
    const c = [[0, 4], [4, 8], [8, 12], [12, 16], [16, 20], [20, 24]], l = [5, 11, 14, 20, 35, 15], s = g.serie(c, l, ['Heure', 'Accidents (%)']), r = g.repere({ A: [3, -1], B: [2, 3], C: [-2, 2] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), t = `Voici les accidents de la route d'une journée, heure par heure, en pourcentage.${s.tableau}`, r2 = rt(2);
    return [
      partie(I, pts(QCM, 5), [
        abcd(g.choisirCouple('Lequel de ces couples est solution de l\'inéquation x + 2y − 3 &lt; 0 ?', [['(1 ; −2)', '1 − 4 − 3 = −6'], ['(3 ; 0)', '3 + 0 − 3 = 0'], ['(1 ; 4)', '1 + 8 − 3 = 6'], ['(−1 ; 7/2)', '−1 + 7 − 3 = 3']], 1, 1, 'inequations-couple'), '(3 ; 0)', '(1 ; 4)', '(−1 ; 7/2)', '(1 ; −2)'),
        abcd(g.choisirCarreDemi(3, 2), '1/4 + 9x²', '1/4 − 9x²', '1/4 − 3x + 9x²', '9x² + 3x + 1/4'), abcd(g.choisirTangente(['F', 'G', 'T'], 8, 6, 10, 3), '4/5', '3/5', '3/4', '4/3'), abcd(avec(g.choisirPente(2, 0.5, 2, 4), { '0.5': '1/2' }), `−${r2}`, `2 / ${r2}`, '1/2', '1'), g.choisirSablier(4.2, 6, 4, [6.3, 5.7, 2], 5),
      ]),
      partie(II, pts(COURT, 7), [
        g.representer([[']1 ; 4[', [[1, 'vide'], [4, 'vide']], [1, 4]], [']−∞ ; −3]', [[-3, 'plein']], [-Infinity, -3]]], 1), g.systeme([4, -1, 9], [3, 2, 4], 1.5),
        { ...g.vecteurPoints('A', 'B', [2, -3], [-1, 5], 1), q: `Dans un repère, on donne A(2 ; −3) et B(−1 ; 5). Calcule les coordonnées du vecteur ${V('AB')}, un vecteur directeur de la droite (AB).` },
        g.cumulerPourcent(c, l, 1.5, t), { ...s.modale(0.5), q: `${t}Quelle est la classe modale ?` }, g.reciproqueThales(false, [7.5, 12, 5, 8], { A: 'A', M: 'B', B: 'F', N: 'C', C: 'E' }, 1.5),
      ]),
      partie(EX(1), ex(4.5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.5), r.distances(['AB', 'AC', 'BC'], 0.75), r.nature('ABC', 'rectangle et isocèle en B', ['AB = BC', 'AC² = AB² + BC², car 34 = 17 + 17'], 0.5, 'Deux côtés égaux, et un angle droit entre eux.'), g.imageTranslation('D', ['C', [-2, 2]], ['B', [2, 3]], ['A', [3, -1]], 0.5),
        r.droite('Trouve l\'équation y = ax + b de la droite (BC).', 'B', 'BC', 'passe', 0.75), r.droite('La droite (Δ) passe par A et elle est parallèle à (BC). Trouve son équation y = ax + b.', 'A', 'BC', 'parallèle', 0.5), g.bande([[-1, 4, -10, '≤'], [-1, 4, 7, '≥']], '1/4', 2.5, -1.75, ['(BC)', '(Δ)'], 1)] }),
      partie(EX(2), ex(3.5), g.exerciceFactorise({ s: 1, p: 3, a: -4, b: 1, K: -1, r: 2, t: -1, y: [2, 3], points: [1, 0.5, 0.5, 0.5, 1] })),
    ];
  },
  '2018-2': () => {
    const s = g.serieSimple([[9, 1], [10, 3], [12, 1], [14, 2], [17, 1], [3, 1]], ['Âge (ans)', 'Cousins'], 'Alexis a noté l\'âge de ses cousins.'), r = g.repere({ A: [2, 0], B: [-3, 3], C: [0, 8], K: [1, 4], D: [5, 5] }, [['A', 'B'], ['B', 'C'], ['A', 'C']]), hyp = `3${rt(2)}`, cote = `2${rt(2)}`;
    return [
      partie(SEULE, pts(COURT, 12), [
        { ...g.vecteursEgaux(1, 1, 1, 3, -6) }, g.denominateurRacine(1, 2, 1), g.pythagoreTextes(['A', 'B', 'I'], [hyp, 18], [cote, 8], 1), g.sinusTextes(['A', 'B', 'I'], hyp, cote, [2, 3], 0.5), g.lineaireFraction([2, 3], 3, 1), g.combinaisonIJ([-5, 3], [-2, -1], 1),
        g.inequationDeux(9, 4, 2, 1, 3, 1), g.orthogonauxUV([-2, 5], [10, 4], 0.5), abcd(g.choisirFois(-4, -2, 2, [], 0.5, 9), '[4 ; 8]', '[1 ; 2]', '[−8 ; −4]', '[−2 ; −1]'), g.developperDeux(2, 5, 3, 1), g.sansBarresReste([-5, 1], [0, 0], 1, '1 − 5x'), s.moyenne(1, 'Calcule l\'âge moyen de ses cousins.'), g.natureDansPave(0.5), g.longueurDansPave(4, 2, [2, 5], 1),
      ]),
      partie(EX(1), ex(5), { contexte: r.contexte('ABC'), questions: [
        r.placer('ABC', 0.5), r.distances(['AB', 'AC', 'BC'], 0.75), r.nature('ABC', 'rectangle et isocèle en B', ['AB = BC', 'AC² = AB² + BC², car 68 = 34 + 34'], 0.75, 'Deux côtés égaux, et un angle droit entre eux.'), r.milieu('A', 'C', 'K', 0.5),
        { ...r.rayon('AC', 0.5), q: 'Le cercle de diamètre [AC] est circonscrit au triangle ABC. Calcule son rayon.' }, r.symetrique('B', 'K', 'D', 0.5, ' K est le milieu de [AC].'), g.surCercle('D', 'K', [5, 5], [1, 4], 0.75), g.natureCarre('ABCD', 'K', 0.75)] }),
      partie(EX(2), ex(3), g.exerciceBillets(200, 100, 1000, 500, 'Un club organise un match.')),
    ];
  },
  '2017-1': () => {
    const s = g.serie([[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60]], [80, 40, 10, 30, 15, 25], ['Âge (ans)', 'Malades'], 'malades'), r = g.repere({ E: [-2, -2], F: [-3, 2], G: [6, 0] }, [['E', 'F'], ['E', 'G'], ['F', 'G']]);
    return [
      partie(SEULE, pts(COURT, 10), [
        g.ordonner([[4, 3], [5, 4], [3, 0], [-2, 1]], 'décroissantes', 0.5), g.sansBarresReste([-3, 6], [0, 0]), renommer(g.memeArc(34), { A: 'B', B: 'C', M: 'D', N: 'A', O: 'O' }),
        g.trigo({ T: ['F', 'E', 'G'], fn: 'sin', valeur: `${rt(3)} / 2`, donne: '2', cherche: 'FG', isole: 'FG = EG × sin E', calcul: [`FG = 2 × ${rt(3)} / 2 = ${rt(3)} cm`], a: '√{0}', v: [3] }),
        g.affineDeux('h', 1, [2, -2], 1.5), g.hauteurProduit(['U', 'P', 'C'], '6', '8', '10', ['UH = 6 × 8 / 10', 'UH = 48 / 10 = 4,8'], 4.8),
        { ...s.frequences(1.5, true), q: `Un CSPS a noté l'âge des malades du paludisme.${s.tableau}Calcule la fréquence de chaque classe, en pourcentage.` },
        g.question('rationnelles', 1.5, 'f(x) = (4x² − 25) / [(2x − 5)(x + 3)], pour x différent de −3 et de 5/2. Simplifie f(x).', 'f(x) = ({0}x + {1}) / (x + {2})', [2, 5, 3], [E('Factorise le haut', ['4x² − 25 = (2x)² − 5²', '4x² − 25 = (2x − 5)(2x + 5)'], 'A² − B² = (A − B)(A + B).'), E('Remplace dans f(x)', 'f(x) = (2x − 5)(2x + 5) / [(2x − 5)(x + 3)]'), E('Cherche le facteur commun', '(2x − 5) est en haut et en bas', 'On peut le simplifier : il n\'est pas nul.'), E('Simplifie et réponds', 'f(x) = (2x + 5) / (x + 3)', 'On s\'arrête là.')]),
        g.isometrie(1, `ABC est un triangle rectangle en B. Par la translation de vecteur ${V('AC')}, A, B et C ont pour images C, D et E. Pourquoi l'angle CDE mesure-t-il 90° ?`, 'Une translation garde les angles', ['D est le milieu de [CE]', 'Une translation double les angles', 'CDE est un triangle équilatéral'], 9, ['C\'est une translation', 'Elle garde les longueurs et les angles', 'L\'angle CDE est l\'image de l\'angle ABC.']),
      ]),
      partie(EX(1), ex(5), g.exerciceTarifs(600, 350, 3500, [5, 10, 20, 30], 'Un club de judo propose deux tarifs.')),
      partie(EX(2), ex(5), { contexte: r.contexte('EFG'), questions: [
        r.placer('EFG', 1), r.orthogonaux('EF', 'EG', 1, false, 'les droites (EF) et (EG) sont perpendiculaires'), r.milieu('F', 'G', 'M', 0.5),
        g.question('cercle', 0.5, 'On considère le cercle circonscrit au triangle EFG. Pourquoi M est-il son centre ?', 'M est le milieu de {0}', ['l\'hypoténuse'], [E('Rappelle-toi la règle', 'EFG est rectangle en E', 'Le centre est au milieu de l\'hypoténuse.'), E('Conclus', 'M est le milieu de l\'hypoténuse [FG]')], { sel: { 0: ['l\'hypoténuse', 'la hauteur', 'un petit côté'] } }),
        r.rayon('FG', 0.5), r.droite('La droite (D) passe par F et elle est perpendiculaire à (FG). Trouve son équation y = ax + b.', 'F', 'FG', 'perpendiculaire', 1),
        g.question('tangente', 0.5, 'Que représente la droite (D) pour ce cercle ?', '(D) est {0} en F', ['la tangente'], [E('Rappelle-toi la règle', '[MF] est un rayon, et (D) est perpendiculaire à (MF)'), E('Conclus', '(D) est la tangente au cercle en F', 'Elle touche le cercle en un seul point.')], { sel: { 0: ['la tangente', 'une sécante', 'un diamètre'] } })] }),
    ];
  },
  '2017-2': () => [
    partie(SEULE, pts(COURT, 10), [
      g.tracerVecteur([-1, 2], [-4, 3]), g.carreParfait(2, 3), g.factoriserSuite(2, 1, 3, 2), g.pointVecteur(null, ['A', [-5, -2]], [2, 3], 'B'),
      g.intervalle(null, [2, false], 0.5), g.intervalle([-2, true], [0, false], 0.5), g.intervalle([-3, true], [4, true], 0.5), g.multiplier([3, 2], [4, -2 / 9], ['4', '−2/9'], 0.5), g.lireSysteme(['2x + y = −3', 'x + 2y = 0'], [[2, 1, 3], [1, 2, 0]], 1.5), g.lineaire(2, -6, 1),
      abcd(g.choisirCouple('Lequel de ces couples est solution de l\'inéquation x + 2y − 1 &lt; 2 ?', [['(1 ; −2)', '1 − 4 − 1 = −4'], ['(1 ; 4)', '1 + 8 − 1 = 8'], ['(−1 ; 7/2)', '−1 + 7 − 1 = 5'], ['(3 ; 0)', '3 + 0 − 1 = 2']], 0.5, 8, 'inequations-couple'), '(1 ; 4)', '(−1 ; 7/2)', '(1 ; −2)', '(3 ; 0)'),
      g.deuxDroites('parallèles', ['y = −2x + 1', null, [-2, 1]], ['4x + 2y − 5 = 0', ['2y = −4x + 5', 'y = −2x + 5/2'], [-2, 1]]),
    ]),
    partie(EX(1), ex(4), g.exerciceMorceaux([[2, 1], [-1, 4], [1, -2]], [1, 3], [-1, 5], [0, 5], 2, [0.5, 2, 4])),
    partie(EX(2), ex(4), renommer(g.exerciceAngle30(2), { A: 'A', B: 'B', M: 'F', N: 'E', O: 'O' })),
    partie(EX(3), ex(2), g.exerciceReunion(38, 8, 7, 3)),
  ],
};

// Le numéro de chaque question sur la vraie feuille, dans le même ordre que nos questions.
const jusqua = (n) => Array.from({ length: n }, (_, i) => i + 1), EXS = { '2025-1': [['1a', '1b', '1c', '1d', '2a', '2b', '2c'], [1, 2, 3, 4]] };
// Première partie : [numéros du I, numéros du II], ou une seule liste.
const NUMEROS = {
  '2026-1': [jusqua(6), [1, 2, '3a', '3b', 4, 4]], '2026-2': [jusqua(6), jusqua(4)], '2025-1': [jusqua(5), jusqua(7)], '2025-2': [jusqua(5), jusqua(7)], '2024-1': [jusqua(6), jusqua(6)], '2024-2': [jusqua(6), jusqua(6)],
  '2023-1': [jusqua(3), jusqua(9)], '2023-2': [jusqua(6), jusqua(6)], '2022-1': [jusqua(6), jusqua(6)], '2022-2': [[1, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10, 10]], '2021-1': [jusqua(3), jusqua(10)], '2021-2': [jusqua(5), jusqua(7)],
  '2020-1': [jusqua(5), jusqua(5)], '2020-2': [jusqua(5), [1, 2, 3, 4, '5a', '5b']], '2019-1': [jusqua(3), jusqua(9)], '2019-2': [jusqua(4), jusqua(8)], '2018-1': [jusqua(5), [1, 2, 3, '4a', '4b', 5]], '2018-2': [[1, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12]],
  '2017-1': [jusqua(9)], '2017-2': [[1, 2, 2, 3, 4, 4, 4, 5, 6, 7, 8, 9]],
};
const placeDe = (id, rang, k) => { const l = NUMEROS[id], n = l.length; if (rang < n) return n === 1 ? `1re partie, ${l[0][k]}` : `${['I', 'II'][rang]}, ${l[rang][k]}`; const e = EXS[id]?.[rang - n]?.[k]; return `ex. ${rang - n + 1}${e ? `, ${e}` : ''}`; };

export const SOURCES = Object.fromEntries(Object.entries(ANNALES).map(([id, creer]) => [id, () => creer().map((p, rang) => ({ ...p, questions: p.questions.map((x, k) => ({ ...x, place: placeDe(id, rang, k) })) }))]));
