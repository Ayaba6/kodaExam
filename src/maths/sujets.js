// Les 40 examens blancs de maths. Chaque sujet est fixe : l'élève peut le refaire et comparer ses notes.
// « D'après le BEPC » : même plan, mêmes notions et même barème que le vrai sujet. Les énoncés et les nombres sont les nôtres.
// À faire relire par le professeur de maths.
import * as g from './gabarits.js';

const ANNEES = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];
const suite = (n, type, t) => Array.from({ length: n }, (_, i) => ({ id: `${type}-${i + 1}`, type, t: `${t} ${i + 1}` }));
export const FAMILLES = [
  ['annales', 'Années passées', 'Comme aux vrais sujets de 2017 à 2026 : mêmes notions, mêmes points, avec d\'autres nombres.'],
  ['melange', 'Sujets mélangés', 'Des exercices de plusieurs années dans un même sujet.'],
  ['kodaexam', 'Sujets Kodaexam', 'Nos propres sujets, au format le plus récent.'],
];
export const EXAMENS = [
  ...ANNEES.flatMap((a) => [1, 2].map((tour) => ({ id: `${a}-${tour}`, type: 'annales', t: `D'après le BEPC ${a}, ${tour === 1 ? '1er' : '2nd'} tour` }))),
  ...suite(10, 'melange', 'Sujet mélangé'), ...suite(10, 'kodaexam', 'Sujet Kodaexam'),
].map((x, i) => ({ ...x, numero: i + 1 }));

const partie = (titre, sous, x) => (Array.isArray(x) ? { titre, sous, questions: x } : { titre, sous, ...x });

export const SUJETS = {
  '2025-1': [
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
};

const questions = (id) => SUJETS[id].flatMap(({ contexte, questions: l }, groupe) => l.map((x) => ({ ...x, contexte, groupe })));
export const composerSujet = (id) => questions(id).map((x, k) => ({ id: x.chapitre, graine: `a:${id}:${k}`, groupe: x.groupe }));
// Une question d'un sujet : « a:2025-1:rang ». Une question à tracer n'a pas de case à remplir.
export function relireSujet(id, rang) {
  const { contexte, ...x } = questions(id)[rang], ex = x.trace ? { a: '', v: [], ...x } : x;
  return contexte ? { ...ex, contexte, question: x.q, q: `<p>${contexte}</p><p>${x.q}</p>` } : ex;
}
