import { bouge, construit } from '../maths/idees/films.js';
import { fleche, r, t } from '../maths/idees/traits.js';

// Les chapitres d'anglais qui se regardent avant de se toucher.
const mot = (x, y, w, texte, c = 'case') => r(x, y, w, 30, c) + t(x + w / 2, y + 21, texte, c === 'case' ? '' : 'gras blanc');

export const FILMS_EN = {
  'en-questions': construit(
    [6, '« She works here. » Je cherche be, can, will ou have.', [[0, mot(50, 24, 56, 'She', 'f1') + mot(112, 24, 70, 'works') + mot(188, 24, 60, 'here.')]]],
    [5.5, 'Il n\'y en a pas. Alors j\'appelle does.', [[1, mot(20, 100, 64, 'Does', 'f2') + t(52, 92, 'j\'arrive !', 'petit t2')]]],
    [6, 'Does passe devant. She vient juste après.', [[0.6, mot(90, 100, 56, 'she', 'f1') + fleche(78, 58, 114, 96, 'c1')]]],
    [6.5, 'Does a pris le -s. Le verbe redevient tout simple.', [[0.6, mot(152, 100, 62, 'work') + fleche(150, 58, 180, 96, 'c1')], [2.4, mot(220, 100, 70, 'here?')]]],
    [5.5, 'Au passé, c\'est pareil avec did.', [[0.6, t(160, 164, 'Did she work here?', 'gras')]]]),
  'en-passive': construit(
    [6, 'À la voix active, les paysans font l\'action.', [[0, t(160, 26, 'Active voice', 'gras')], [0.6, mot(20, 40, 90, 'Farmers', 'f1') + mot(122, 40, 76, 'grow') + mot(210, 40, 90, 'cotton.', 'f3')]]],
    [6, 'Au passif, le coton passe devant. Il devient sujet.', [[0.4, t(160, 184, 'Passive voice', 'gras')], [1.2, mot(14, 118, 78, 'Cotton', 'f3') + fleche(244, 76, 62, 114, 'c3')]]],
    [6, 'Le verbe : be au même temps, puis la troisième forme.', [[1, mot(100, 118, 90, 'is grown') + t(145, 164, 'grow, grew, grown', 'petit rouge')]]],
    [6, 'Les paysans passent derrière, avec by.', [[0.8, mot(198, 118, 112, 'by farmers.', 'f1') + fleche(76, 76, 248, 114, 'c1')]]],
    [5.5, 'Les mots changent de place. Le sens reste le même.', [[0.6, t(268, 184, 'même sens', 'petit t3')]]]),
  'en-relatives': construit(
    [6, 'Deux phrases parlent du même homme.', [[0, mot(20, 16, 70, 'The man', 'f1') + mot(96, 16, 126, 'is my uncle.')], [1.4, mot(20, 60, 46, 'He', 'f1') + mot(72, 60, 100, 'sells milk.')]]],
    [6, 'He, c\'est une personne. Il devient who.', [[1, mot(210, 60, 60, 'who', 'f2') + fleche(176, 75, 206, 75, 'c2')]]],
    [6, 'Who se colle juste après the man.', [[0.8, mot(10, 122, 72, 'The man', 'f1') + mot(86, 122, 46, 'who', 'f2') + mot(136, 122, 78, 'sells milk')]]],
    [5.5, 'Puis je finis la première phrase.', [[0.8, mot(218, 122, 96, 'is my uncle.')]]],
    [5.5, 'Pour une chose, on prend which.', [[0.6, t(160, 180, 'the bus which goes to Kaya', 'gras')]]]),
  'en-perfect': bouge({ k: 1 },
    [6, 'She has lived here : elle est arrivée, et elle est encore là.', { k: 4 }],
    [6, 'Since donne le départ. For donne la durée.', { k: 4 }],
    [6.5, 'Si elle arrive plus tôt, la durée grandit.', { k: 0 }],
    [6.5, 'Si elle arrive plus tard, la durée est plus courte.', { k: 7 }],
    [5, 'Since : une date. For : tu peux compter.', { k: 5 }]),
  'en-modals': bouge({ a: 1, b: 1 },
    [5.5, 'Can au passé devient could.', { a: 1, b: 0 }],
    [6, 'Au futur, can n\'existe pas. On dit will be able to.', { a: 2, b: 0 }],
    [6, 'Must au futur devient will have to.', { a: 2, b: 1 }],
    [5.5, 'Et au passé, must devient had to.', { a: 1, b: 1 }],
    [6, 'May : la permission. Au passé, was allowed to.', { a: 1, b: 2 }]),
  'en-reported': bouge({ a: 1, b: 1 },
    [6, 'Il parle. Entre guillemets, ses mots sont exacts.', { a: 0, b: 0 }],
    [6.5, 'Je rapporte ses mots : I devient he, am devient was.', { a: 1, b: 0 }],
    [6.5, 'Will recule aussi : il devient would.', { a: 1, b: 1 }],
    [6.5, 'Un ordre ? told me, puis to et le verbe.', { a: 1, b: 2 }]),
  'en-conditionals': bouge({ k: 1 },
    [6.5, 'If et le présent : c\'est possible. La suite prend will.', { k: 0 }],
    [6.5, 'If et le prétérit : j\'imagine. La suite prend would.', { k: 1 }],
    [7, 'If et had : c\'est trop tard. La suite prend would have.', { k: 2 }]),
};
